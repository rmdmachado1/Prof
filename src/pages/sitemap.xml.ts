import type { APIRoute } from 'astro';
import { SITE, ROUTES, LOCALES } from '../config';

/** Both languages, with reciprocal alternates on every entry. Generated from
 *  ROUTES so adding a page or a locale cannot silently miss the sitemap. */
export const GET: APIRoute = () => {
  const pages = ['home', 'book'] as const;
  const abs = (p: string) => new URL(p, SITE).href;

  const entries = pages
    .flatMap((page) =>
      LOCALES.map((locale) => {
        const alternates = LOCALES.map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(ROUTES[l][page])}"/>`
        ).join('\n');
        return [
          '  <url>',
          `    <loc>${abs(ROUTES[locale][page])}</loc>`,
          alternates,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(ROUTES.de[page])}"/>`,
          `    <priority>${page === 'home' ? '1.0' : '0.8'}</priority>`,
          '  </url>',
        ].join('\n');
      })
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
