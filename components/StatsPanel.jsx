"use client";

import { getHumanizerUi } from "@/lib/humanizerUi";
import { formatCount } from "@/lib/currency";

/**
 * @param {{
 *   metadata: import('../lib/types.js').Stage1Metadata | null;
 *   ui?: ReturnType<typeof getHumanizerUi>;
 *   locale?: string;
 * }} props
 */
export default function StatsPanel({ metadata, ui = getHumanizerUi(), locale = "en-US" }) {
  if (!metadata) return null;

  const { sentenceCount, averageSentenceLength, burstiness, frequentWords } =
    metadata;

  /**
   * Describes the burstiness score in plain words.
   * @param {number} score
   * @returns {{ label: string; color: string }}
   */
  function burstinessLabel(score) {
    if (score >= 0.4) return { label: ui.burstLabels.excellent, color: "text-emerald-600 dark:text-emerald-400" };
    if (score >= 0.1) return { label: ui.burstLabels.good, color: "text-sky-600 dark:text-sky-400" };
    if (score >= -0.2) return { label: ui.burstLabels.moderate, color: "text-amber-600 dark:text-amber-400" };
    return { label: ui.burstLabels.uniform, color: "text-rose-600 dark:text-rose-400" };
  }

  const burst = burstinessLabel(burstiness);

  const stats = [
    {
      label: ui.sentences,
      value: formatCount(sentenceCount, locale),
      description: ui.sentencesDesc,
    },
    {
      label: ui.avgLength,
      value: `${averageSentenceLength}w`,
      description: ui.avgLengthDesc,
    },
    {
      label: ui.burstiness,
      value: burstiness.toFixed(2),
      description: ui.burstinessDesc,
      badge: burst,
    },
  ];

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
        {ui.statsTitle}
      </h3>

      <div className="grid grid-cols-3 gap-4">
        {stats.map(({ label, value, description, badge }) => (
          <div key={label} className="text-center space-y-0.5">
            <p
              className="text-2xl font-bold text-slate-800 dark:text-slate-100 tabular-nums"
              title={description}
            >
              {value}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
            {badge && (
              <p className={`text-xs font-medium ${badge.color}`}>{badge.label}</p>
            )}
          </div>
        ))}
      </div>

      {frequentWords.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-2">
            {ui.overused}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {frequentWords.map((word) => (
              <span
                key={word}
                className="px-2 py-0.5 rounded-full text-xs bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
