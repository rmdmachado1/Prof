import type { APIRoute } from "astro";
import { ROUTES, LOCALES } from "../i18n/content";

const SITE = "https://realmediadesign.com";

/** Both languages, with reciprocal alternates so each URL declares the pair. */
const PAGES = ["home", "book"] as const;

export const GET: APIRoute = () => {
  const urls = PAGES.flatMap((page) =>
    LOCALES.map((locale) => {
      const alternates = LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${ROUTES[l][page]}"/>`,
      ).join("\n");
      return `  <url>
    <loc>${SITE}${ROUTES[locale][page]}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES.de[page]}"/>
    <changefreq>monthly</changefreq>
    <priority>${page === "home" ? "1.0" : "0.8"}</priority>
  </url>`;
    }),
  ).join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
