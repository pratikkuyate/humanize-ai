/**
 * Cross-links between the blog and the use-case pages. The blog and the
 * use-case pages each link within themselves already; these maps add the
 * links between the two, so every post and every use case gets several
 * topical inlinks instead of relying on the index pages alone.
 *
 * Keep entries topical: a link should help a reader of that page. Slugs
 * that don't exist are skipped by the templates, so a renamed post or use
 * case drops its link instead of breaking the page.
 */

/** Blog cluster -> use-case slugs shown on that cluster's posts. */
export const clusterUseCases = {
  "ai-writing-patterns": ["content-writers", "marketers"],
  "ai-detectors": ["students", "essays"],
  "how-to": ["content-writers", "bloggers"],
  comparisons: ["students", "content-writers"],
  "data-research": ["content-writers", "marketers"],
  "professional-writing": ["businesses", "agencies"],
  "seo-ai-content": ["seo-writers", "bloggers"],
  students: ["students", "essays"],
  "writing-craft": ["bloggers", "content-writers"],
};

/** Use-case slug -> blog post slugs shown as guides on that page. */
export const useCasePosts = {
  students: ["how-to-prove-you-didnt-use-ai", "is-using-chatgpt-cheating", "what-is-turnitin-clarity"],
  essays: ["how-to-use-ai-for-homework", "grammarly-authorship", "does-turnitin-detect-ai-humanizers"],
  bloggers: ["does-google-penalize-ai-content", "ai-generated-vs-ai-assisted-content", "what-is-llms-txt"],
  "seo-writers": ["ai-generated-vs-ai-assisted-content", "what-is-llms-txt", "does-google-penalize-ai-content"],
  "content-writers": ["make-chatgpt-write-like-me", "write-like-a-human-claude-skill", "why-everything-sounds-like-chatgpt"],
  marketers: ["why-everything-sounds-like-chatgpt", "most-common-ai-words", "does-this-sound-like-ai"],
  agencies: ["ai-workslop", "ai-checker-that-doesnt-store-data", "why-we-dont-promise-100-human-score"],
  businesses: ["ai-workslop", "make-ai-resume-sound-like-you", "ai-cover-letters-do-recruiters-notice"],
};
