import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, getPostBySlug, clusters, author, readingTimeMinutes } from "@/lib/posts";
import { useCases } from "@/lib/useCases";
import { clusterUseCases } from "@/lib/internalLinks";
import Breadcrumbs from "@/components/Breadcrumbs";
import { renderInline, plainText } from "@/components/InlineText";
import { xHandle } from "@/lib/social";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://simplyhumanize.com").replace(/\/$/, "");

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [author.name],
    },
    twitter: {
      card: "summary_large_image",
      site: xHandle,
      creator: xHandle,
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function buildJsonLd(post) {
  const url = `${siteUrl}/blog/${post.slug}`;
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@type": "Organization", name: author.name, url: `${siteUrl}${author.url}` },
    publisher: { "@type": "Organization", name: "Simply Humanize", url: siteUrl },
  };
  if (!post.faqs?.length) return [blogPosting];
  return [
    blogPosting,
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];
}

function Block({ block }) {
  if (block.p) {
    return <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{renderInline(block.p)}</p>;
  }
  if (block.h3) {
    return (
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-6 mb-3">{block.h3}</h3>
    );
  }
  if (block.list) {
    return (
      <ul className="list-disc pl-6 space-y-2 mb-4 text-slate-600 dark:text-slate-300 leading-relaxed">
        {block.list.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  if (block.ol) {
    return (
      <ol className="list-decimal pl-6 space-y-2 mb-4 text-slate-600 dark:text-slate-300 leading-relaxed">
        {block.ol.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ol>
    );
  }
  if (block.table) {
    return (
      <div className="overflow-x-auto mb-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800">
              {block.table.headers.map((h) => (
                <th key={h} className="px-4 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, i) => (
              <tr key={i} className="border-t border-slate-200 dark:border-slate-700">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-2.5 text-slate-600 dark:text-slate-300 align-top">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const cluster = clusters[post.cluster];
  const related = (post.related ?? [])
    .map((s) => getPostBySlug(s))
    .filter(Boolean)
    .slice(0, 3);
  // Other posts in the same cluster that "Keep reading" doesn't already show.
  const shown = new Set([post.slug, ...related.map((r) => r.slug)]);
  const moreInCluster = posts
    .filter((p) => p.cluster === post.cluster && !shown.has(p.slug))
    .slice(0, 4);
  const forUseCases = (clusterUseCases[post.cluster] ?? [])
    .map((s) => useCases.find((u) => u.slug === s))
    .filter(Boolean);

  return (
    <>
      {buildJsonLd(post).map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Hero */}
      <section className="bg-gradient-to-b from-violet-50 to-white dark:from-slate-900 dark:to-slate-950 py-12 sm:py-16 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
            {cluster.label}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            {post.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            By {author.name} · Updated {formatDate(post.dateModified)} · {readingTimeMinutes(post)} min read
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-12 sm:py-16 bg-slate-50 dark:bg-slate-950">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TL;DR — speakable summary */}
          <div className="mb-10 rounded-2xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 p-5">
            <p className="text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider mb-2">
              TL;DR
            </p>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{post.tldr}</p>
          </div>

          {post.sections.map((section) => (
            <div key={section.heading} className="mb-10">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {section.heading}
              </h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ))}

          {/* FAQ */}
          {post.faqs?.length > 0 && (
            <div className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {post.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">{faq.q}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                      {renderInline(faq.a)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related posts */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Keep reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
                  >
                    <p className="text-xs text-violet-600 dark:text-violet-400 mb-1">
                      {clusters[r.cluster].label}
                    </p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* More from the same cluster */}
          {moreInCluster.length > 0 && (
            <div className="mt-8">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-3">
                More on {cluster.label}
              </h2>
              <ul className="space-y-2">
                {moreInCluster.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-sm text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 underline decoration-slate-300 dark:decoration-slate-600 underline-offset-4 transition-colors"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Use-case pages that fit this topic */}
          {forUseCases.length > 0 && (
            <div className="mt-8">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-3">
                Put it to work
              </h2>
              <div className="flex flex-wrap gap-2">
                {forUseCases.map((u) => (
                  <Link
                    key={u.slug}
                    href={`/ai-humanizer-for/${u.slug}`}
                    className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 text-sm text-slate-700 dark:text-slate-200 hover:border-violet-400 hover:text-violet-600 dark:hover:border-violet-500 dark:hover:text-violet-400 transition-colors"
                  >
                    {u.h1}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all shadow-sm"
            >
              Humanize your text free →
            </Link>
            <Link
              href="/tools/ai-content-detector"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
            >
              Check text for AI patterns
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
