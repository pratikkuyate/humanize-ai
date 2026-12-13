"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { countWords } from "@/lib/wordCount";
import {
  FREE_MAX_WORDS,
  PREVIEW_WORDS,
  MIN_LENGTH,
  MAX_CHARACTERS,
  LONG_DOCUMENT_WORDS,
} from "@/lib/freeTier";
import { useQuota } from "@/components/useQuota";
import UpgradeModal from "@/components/UpgradeModal";
import { usePaywall } from "@/components/usePaywall";
import { track, wordBucket } from "@/lib/analytics";
import { saveDraft, takeDraft } from "@/lib/upgradeDraft";
import { getHumanizerUi } from "@/lib/humanizerUi";
import { countLabel, formatCount } from "@/lib/currency";

// Sample passages (deliberately AI-sounding, one set per language) live in
// lib/humanizerUi.js with the rest of the tool's text.

/**
 * @param {{
 *   ref?: React.Ref<{ openUpgrade: () => void }>;
 *   onResult: (result: {
 *     humanizedText: string;
 *     metadata: import('../lib/types.js').Stage1Metadata;
 *     partial: import('./HumanizedOutput.jsx').PartialResult | null;
 *   }) => void;
 *   onLoadingChange: (loading: boolean, words?: number) => void;
 *   isLoading: boolean;
 *   ui?: ReturnType<typeof getHumanizerUi>;
 *   lang?: string;
 *   locale?: string;
 * }} props
 *
 * `ref.openUpgrade()` lets the output panel's unlock button open the same
 * upgrade dialog this form owns, so checkout, the saved draft, and the re-run
 * after payment all live in one place.
 */
export default function HumanizerForm({
  ref,
  onResult,
  onLoadingChange,
  isLoading,
  ui = getHumanizerUi(),
  lang = "en",
  locale = "en-US",
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [upgrade, setUpgrade] = useState(null);
  const [upgraded, setUpgraded] = useState(false);
  const sampleIndexRef = useRef(0);
  // Set when the text came back from the upgrade detour, so it runs by itself
  // once the quota confirms the purchase went through.
  const runAfterUpgradeRef = useRef(false);
  const { quota, apply, refresh: refreshQuota } = useQuota("humanize");
  // Also records the page's language (/fr, /pt…) for the tab, so the paywall
  // stays in that language through the signup and account pages.
  const { t } = usePaywall();

  useImperativeHandle(ref, () => ({ openUpgrade: () => setUpgrade({ reason: null }) }), []);

  // One-time hand-offs that pre-fill the box: the AI detector's "Humanize it"
  // CTA, and the text saved before leaving to sign up and pay for Pro.
  useEffect(() => {
    try {
      const prefill = sessionStorage.getItem("humanize_prefill");
      if (prefill) {
        setText(prefill);
        sessionStorage.removeItem("humanize_prefill");
        track("humanize_prefilled", { source: "detector" });
        return;
      }
    } catch {}

    const draft = takeDraft();
    if (draft) {
      setText(draft);
      runAfterUpgradeRef.current = true;
      track("humanize_prefilled", { source: "upgrade" });
    }
  }, []);

  // Back from signup and checkout with a live pass: run the full text without
  // making them click again — unlocking is what they paid for. Without a pass
  // (they came back without buying) the text just waits in the box.
  useEffect(() => {
    if (!runAfterUpgradeRef.current || !quota?.pro || !text) return;
    runAfterUpgradeRef.current = false;
    handleSubmit();
    // handleSubmit is recreated every render; this only needs to fire once the
    // quota and the restored text are both in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quota, text]);

  // Paid inside the upgrade dialog: close it, lift the free limits in place,
  // and run the full text straight away. It never left the box.
  async function handleUpgraded() {
    setUpgrade(null);
    setUpgraded(true);
    await refreshQuota();
    handleSubmit();
  }

  const charCount = text.length;
  // Same function the API uses, so the number on screen is the number enforced.
  const wordCount = countWords(text);
  // The free word cap does not apply to Pro; the server enforces the same rule
  // (api/humanize). Until the quota loads, treat the user as free.
  const isPro = quota?.pro === true;
  // Waits for the quota so a Pro user is never shown the free cap while it
  // loads; a click in that gap goes to the server, which applies the same rule.
  const isOverWordLimit = quota != null && !isPro && wordCount > FREE_MAX_WORDS;
  // The character ceiling applies to everyone, Pro included, and the server
  // checks the trimmed text.
  const isOverCharLimit = text.trim().length > MAX_CHARACTERS;
  const isOverLimit = isOverWordLimit || isOverCharLimit;
  const isLongDocument = wordCount > LONG_DOCUMENT_WORDS && !isOverLimit;
  const isTooShort = charCount > 0 && charCount < MIN_LENGTH;
  const isExhausted = quota?.metered === true && quota.remaining <= 0;
  // Deliberately NOT gated on isExhausted or isOverWordLimit: past either limit
  // the server still returns a partial result (or the upgrade dialog once that
  // is spent too), so the button stays clickable. Only the character ceiling,
  // which Pro shares, disables it.
  const canSubmit = charCount >= MIN_LENGTH && !isOverCharLimit && !isLoading;

  /** @param {React.ChangeEvent<HTMLTextAreaElement>} e */
  function handleChange(e) {
    setText(e.target.value);
    if (error) setError("");
  }

  /** Fill the textarea with a sample AI passage; cycles on repeat clicks. */
  function loadSample() {
    if (isLoading) return;
    setText(ui.samples[sampleIndexRef.current % ui.samples.length]);
    sampleIndexRef.current += 1;
    if (error) setError("");
    track("sample_loaded", { tool: "humanize", lang });
  }

  async function handleSubmit() {
    if (!canSubmit) return;

    setError("");
    // What the server will actually humanize, so the loading screen does not
    // warn about a long wait for a run that only covers part of the text.
    onLoadingChange(
      true,
      isExhausted
        ? Math.min(PREVIEW_WORDS, wordCount)
        : isOverWordLimit
        ? FREE_MAX_WORDS
        : wordCount
    );

    const words = wordBucket(wordCount);
    const startedAt = Date.now();
    track("humanize_submit", { words });

    try {
      const response = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (response.status === 429 && data.error === "quota_exceeded") {
        const next = { remaining: 0, limit: data.limit, resetAt: data.resetAt, metered: true };
        apply(next);
        track("quota_hit", { tool: "humanize" });
        // The dialog writes its own message in the visitor's language and
        // currency; data.message is English and quotes USD.
        setUpgrade({ reason: "quota" });
        return;
      }

      if (!data.success) {
        track("humanize_error", { status: response.status, words });
        // The API writes its errors in English. Other languages get their own
        // wording for the two cases a visitor can hit: busy, or anything else.
        setError(
          lang === "en"
            ? data.error ?? ui.errorGeneric
            : response.status === 503
            ? ui.errorBusy
            : ui.errorGeneric
        );
        return;
      }

      // The API already spent the attempt; adopt its count rather than
      // decrementing here, or the run would be charged twice.
      apply(data.quota);
      track("humanize_success", {
        words,
        duration_ms: Date.now() - startedAt,
        pro: Boolean(data.quota?.pro),
        remaining: data.quota?.metered ? data.quota.remaining : undefined,
      });
      if (data.partial) {
        // A preview means the runs ran out, the same moment quota_hit has always
        // marked; keeping it lets the funnel compare before and after.
        track(data.partial.reason === "preview" ? "quota_hit" : "word_limit_hit", {
          tool: "humanize",
        });
        track("preview_shown", { reason: data.partial.reason, words });
      }
      onResult({
        humanizedText: data.humanizedText,
        metadata: data.metadata,
        partial: data.partial ?? null,
      });
    } catch {
      track("humanize_error", { status: 0, words });
      setError(ui.errorNetwork);
    } finally {
      onLoadingChange(false);
    }
  }

  /** Allow Ctrl+Enter / Cmd+Enter to submit */
  /** @param {React.KeyboardEvent<HTMLTextAreaElement>} e */
  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden h-full">
      {/* Card header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-500" />
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {ui.inputTitle}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadSample}
            disabled={isLoading}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold
              text-white shadow-md shadow-violet-500/30
              bg-gradient-to-r from-violet-600 to-indigo-600
              hover:from-violet-700 hover:to-indigo-700 hover:scale-105 active:scale-95
              disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
              ${charCount === 0 && !isLoading ? "animate-attention" : ""}`}
          >
            <SparkleIcon />
            {ui.trySample}
          </button>
          <span className="hidden sm:inline text-xs text-slate-400 dark:text-slate-500">
            {ui.shortcut}
          </span>
        </div>
      </div>

      {/* Textarea */}
      <div className="flex-1 relative min-h-0">
        <textarea
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder={ui.placeholder}
          className={`w-full h-full min-h-[300px] sm:min-h-[500px] lg:min-h-0 resize-none p-5 text-sm leading-relaxed
            bg-transparent text-slate-700 dark:text-slate-300
            placeholder:text-slate-300 dark:placeholder:text-slate-600
            focus:outline-none transition-colors
            disabled:opacity-60 disabled:cursor-not-allowed
            ${isOverCharLimit ? "text-rose-600 dark:text-rose-400" : ""}`}
        />
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        {/* Error message */}
        {error && (
          <div className="flex items-start gap-2 rounded-xl bg-rose-50 dark:bg-rose-950 border border-rose-200 dark:border-rose-800 px-4 py-3">
            <AlertIcon className="text-rose-500 mt-0.5 shrink-0" />
            <p className="text-xs text-rose-700 dark:text-rose-300">{error}</p>
          </div>
        )}

        {upgraded && !error && (
          <p className="rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300">
            {t.proActive}
          </p>
        )}

        {/* Counters + button row */}
        <div className="flex items-center justify-between gap-4">
          {/* Counters */}
          <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
            <span>
              <span
                className={
                  isOverWordLimit
                    ? "text-rose-500 font-semibold"
                    : isTooShort
                    ? "text-amber-500"
                    : "text-slate-600 dark:text-slate-400"
                }
              >
                {formatCount(wordCount, locale)}
              </span>
              {!isPro && (
                <span className="text-slate-300 dark:text-slate-600">
                  /{formatCount(FREE_MAX_WORDS, locale)}
                </span>
              )}{" "}
              {/* The label follows the last number shown: the limit, if there is one. */}
              {countLabel(ui.words, isPro ? wordCount : FREE_MAX_WORDS, locale)}
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className={isOverCharLimit ? "text-rose-500 font-semibold" : undefined}>
              {formatCount(charCount, locale)} {countLabel(ui.chars, charCount, locale)}
            </span>
          </div>

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
              transition-all duration-150 active:scale-95
              disabled:opacity-40 disabled:cursor-not-allowed
              bg-violet-600 hover:bg-violet-700 active:bg-violet-800
              text-white shadow-sm shadow-violet-500/20
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
          >
            {isLoading ? (
              <>
                <SpinnerIcon />
                {ui.submitting}
              </>
            ) : (
              <>
                <WandIcon />
                {ui.submit}
              </>
            )}
          </button>
        </div>

        {/* Hint when text is too short */}
        {isTooShort && !error && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            {ui.tooShort(MIN_LENGTH)}
          </p>
        )}

        {isOverCharLimit && !error && (
          <p className="text-xs text-rose-600 dark:text-rose-400">
            {ui.overChars(formatCount(MAX_CHARACTERS, locale))}
          </p>
        )}

        {isLongDocument && !isLoading && !error && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {ui.longDocument}
          </p>
        )}
      </div>

      <UpgradeModal
        open={Boolean(upgrade)}
        onClose={() => setUpgrade(null)}
        reason={upgrade?.reason}
        onUpgraded={handleUpgraded}
        onLeave={() => saveDraft(text)}
      />
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17l-1.9-5.1L4.5 10l5.6-1.4L12 3z" />
      <path d="M19 15l.7 2.1L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.9L19 15z" />
    </svg>
  );
}

function WandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="animate-spin"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

/** @param {{ className?: string }} props */
function AlertIcon({ className = "" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
