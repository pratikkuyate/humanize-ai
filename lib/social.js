/**
 * Official Simply Humanize profiles. The footer, the contact page and the
 * Organization schema's `sameAs` all read from this list, so a new profile
 * only needs adding here (and to public/llms.txt, which is static).
 */
export const socialProfiles = [
  { id: "x", name: "X", url: "https://x.com/SimplyHumanize", handle: "@SimplyHumanize" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/simplyhumanize/", handle: "@simplyhumanize" },
  // TODO: add the LinkedIn company page once its URL is confirmed, e.g.
  // { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/<page-slug>/", handle: "Simply Humanize" },
];

/** X handle used for twitter:site / twitter:creator. */
export const xHandle = "@SimplyHumanize";

/** Profile URLs for schema.org `sameAs`. */
export const sameAs = socialProfiles.map((p) => p.url);
