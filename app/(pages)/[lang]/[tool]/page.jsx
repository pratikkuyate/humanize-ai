import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { renderInline, plainText } from "@/components/InlineText";
import { xHandle } from "@/lib/social";
import {
  detectorPages,
  detectorAlternates,
  ENGLISH_DETECTOR_PATH,
} from "@/lib/detectorPages";

/**
 * Localized free tools under a landing-page language, e.g. /fr/detecteur-ia,
 * /de/ki-detektor (the full list is lib/detectorPages.js). Content lives in lib/detectorPages.js; the English
 * original is app/(pages)/tools/ai-content-detector/page.jsx.
 *
 * The URL sits under the language prefix on purpose: components/usePaywallLocale.js
 * reads that prefix, so a visitor who goes on from here to the humanizer
 * keeps a paywall in their own language.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://simplyhumanize.com").replace(/\/$/, "");

const AiDetectorTool = dynamic(() => import("@/components/AiDetectorTool"), {
  loading: () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <div className="h-[400px] sm:h-[520px] rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
      <div className="h-[400px] sm:h-[520px] rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
    </div>
  ),
});

// Only the pages defined in lib/detectorPages.js exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return detectorPages.map((d) => ({ lang: d.lang, tool: d.tool }));
}

function findPage(lang, tool) {
  return detectorPages.find((d) => d.lang === lang && d.tool === tool) ?? null;
}

export async function generateMetadata({ params }) {
  const { lang, tool } = await params;
  const d = findPage(lang, tool);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: {
      canonical: `${siteUrl}${d.path}`,
      languages: detectorAlternates(siteUrl),
    },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      url: `${siteUrl}${d.path}`,
      type: "website",
      locale: d.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      site: xHandle,
      creator: xHandle,
      title: d.metaTitle,
      description: d.metaDescription,
    },
  };
}

function buildFaqSchema(d) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: d.hreflang,
    mainEntity: d.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
    })),
  };
}

// BreadcrumbList JSON-LD comes from <Breadcrumbs> below — don't add a second copy here.
function buildAppSchema(d) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: d.appName,
    url: `${siteUrl}${d.path}`,
    inLanguage: d.hreflang,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    description: d.appDescription,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: d.appFeatures,
    isAccessibleForFree: true,
    publisher: { "@type": "Organization", name: "Simply Humanize", url: siteUrl },
  };
}

export default async function LocalizedToolPage({ params }) {
  const { lang, tool } = await params;
  const d = findPage(lang, tool);
  if (!d) notFound();

  const siblings = detectorPages.filter((x) => x.path !== d.path);

  return (
    <div lang={d.hreflang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(d)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildAppSchema(d)) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-violet-50 to-white dark:from-slate-900 dark:to-slate-950 py-12 sm:py-16 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs crumbs={[
            { label: d.breadcrumbHome, href: `/${d.lang}` },
            { label: d.breadcrumbLabel },
          ]} />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            {d.h1}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {d.hero}
          </p>
        </div>
      </section>

      {/* Tool — scored with this language's word lists */}
      <section className="py-10 sm:py-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-4">
            {d.toolLabel}
          </p>
          <AiDetectorTool lang={d.lang} />
        </div>
      </section>

      {/* Body */}
      <section className="py-12 sm:py-16 bg-slate-50 dark:bg-slate-950">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {d.sections.map((section) => (
            <div key={section.heading} className="mb-10">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {section.heading}
              </h2>
              {section.intro && (
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {section.intro}
                </p>
              )}
              {section.body && (
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {renderInline(section.body)}
                </p>
              )}
              {section.items && (
                <ul className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {section.items.map((item) => (
                    <li key={item.term}>
                      <strong className="text-slate-800 dark:text-slate-200">{item.term}</strong>
                      {" — "}
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* FAQ */}
          <div className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
              {d.faqTitle}
            </h2>
            <div className="space-y-6">
              {d.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                    {faq.q}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                    {renderInline(faq.a)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* The same detector in other languages */}
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              {d.moreLanguages}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {siblings.map((s) => (
                <Link
                  key={s.path}
                  href={s.path}
                  hrefLang={s.hreflang}
                  className="group rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
                >
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {s.nativeName}
                  </p>
                  <p className="text-violet-600 dark:text-violet-400 mt-1 text-xs" lang={s.hreflang}>
                    {s.breadcrumbLabel} →
                  </p>
                </Link>
              ))}
              <Link
                href={ENGLISH_DETECTOR_PATH}
                hrefLang="en"
                className="group rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
              >
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  English
                </p>
                <p className="text-violet-600 dark:text-violet-400 mt-1 text-xs" lang="en">
                  AI Content Detector →
                </p>
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4">
            <Link
              href={d.ctaPrimaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all shadow-sm"
            >
              {d.ctaPrimary}
            </Link>
            <Link
              href={d.ctaSecondaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
            >
              {d.ctaSecondary}
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
