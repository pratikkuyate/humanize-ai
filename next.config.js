/**
 * Language sections and the language they are written in. The root layout
 * renders <html lang="en"> on every page, so without this header the /es, /fr,
 * /de, /pt, /it and /pl pages tell crawlers they are English. Bing reads the
 * Content-Language header and the html lang attribute as language signals and
 * gives hreflang little weight. Keep the values in step with `hreflang` in
 * lib/languages.js. Each `/xx/:path*` pattern also matches `/xx` itself, so
 * the landing page and its tool pages (e.g. /fr/detecteur-ia) are covered.
 */
const LANGUAGE_SECTIONS = [
  { prefix: 'es', contentLanguage: 'es' },
  { prefix: 'fr', contentLanguage: 'fr' },
  { prefix: 'de', contentLanguage: 'de' },
  { prefix: 'pt', contentLanguage: 'pt' },
  { prefix: 'it', contentLanguage: 'it' },
  { prefix: 'pl', contentLanguage: 'pl' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,

  // www is a live duplicate of the apex domain — both returned 200, which is why
  // Search Console reports www URLs as "Alternate page with proper canonical tag".
  // Canonicals already point at the apex; this makes the redirect explicit.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.simplyhumanize.com' }],
        destination: 'https://simplyhumanize.com/:path*',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
        ],
      },
      ...LANGUAGE_SECTIONS.map(({ prefix, contentLanguage }) => ({
        source: `/${prefix}/:path*`,
        headers: [{ key: 'Content-Language', value: contentLanguage }],
      })),
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=3600' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
