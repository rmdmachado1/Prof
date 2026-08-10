# Real Media Design

Studio site for Real Media Design — bilingual (DE canonical / EN), static, built
with Astro + Tailwind and deployed to Netlify.

The design spec this follows is [`docs/design-plan.md`](docs/design-plan.md).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview    # serve dist/ on :4321

# quality gates — need `npm run preview` running in another shell
npm run verify     # axe-core, heading order, overflow, form paths, reduced motion
npm run lang       # the twelve language-routing rules
npm run lighthouse # perf / a11y / best-practices / SEO, mobile + desktop
npm run shots      # screenshots at 390 and 1440 -> shots/
```

## Two assets are still placeholders

Both are marked in code and swap in without touching layout.

### 1. The logo

`public/favicon.svg`, `src/components/Logo.astro` and the wordmark in
`scripts/render-assets.mjs` are stand-ins built from the logo's structural idea
(a hairline square the letterforms break out of) rather than its letterforms.

**Before this goes live:** the mark reads `WEB DEVELOPEMENT`. The correct spelling
is `DEVELOPMENT`. A spelling error on your own brand asset is the exact thing a
sceptical business owner notices, and it undercuts the precision argument the
whole site is making.

Once the corrected artwork exists, drop it in and re-run:

```bash
node scripts/render-assets.mjs   # regenerates og.png + the icon set
```

### 2. The LeoBlendz video

`src/components/Work.astro` checks for `public/video/leoblendz.mp4` at build time.
Until it is there the frame renders a placeholder at the same aspect ratio, so
the layout under review is the real one — no code changes needed when it lands.

Encode from the source `.mov` (never ship the raw ~60 MB file):

```bash
ffmpeg -i leoblendz.mov -vf "scale=-2:1280" -c:v libx264 -crf 26 -preset slow \
       -profile:v high -pix_fmt yuv420p -movflags +faststart -an \
       public/video/leoblendz.mp4

ffmpeg -i leoblendz.mov -vf "scale=-2:1280" -c:v libvpx-vp9 -crf 38 -b:v 0 \
       -row-mt 1 -an public/video/leoblendz.webm

ffmpeg -i leoblendz.mov -ss 00:00:01 -frames:v 1 -q:v 2 \
       public/video/leoblendz-poster.jpg
```

Check both stay under 4 MB. If the recording is landscape rather than portrait,
change the `aspect-ratio` on `.screen` in `Work.astro` and the device frame reads
as a browser instead of a phone.

The three timecodes on the chapter rail (`00:00 / 00:09 / 00:19` in
`src/i18n/content.ts`) are estimates — check them against the real cut.

## Content

All copy lives in `src/i18n/content.ts`, both languages in one file. `en` is typed
as the structural mirror of `de`, so a missing or renamed key is a build error and
the two versions cannot silently drift.

German is the primary version and is written as Swiss-market business German, not
translated from English: `ss` never `ß`, prices in CHF with the apostrophe
separator.

## Language routing

Real routes, German canonical: `/de/…` and `/en/…`, with reciprocal `hreflang`,
`x-default` → `/de/`, and both languages in the sitemap.

`/` is a decision page, not an edge redirect. Netlify's `Language=` condition
would fire before any JavaScript and so cannot read `localStorage`, which would
silently override a visitor's stored manual choice on every visit. Instead a
blocking inline script in `src/pages/index.astro` checks `localStorage` first,
then `navigator.language`, and redirects before paint.

Three rules, all covered by `npm run lang`:

1. the switcher is in the header on every page
2. a stored manual choice beats detection, forever
3. `/de/…` and `/en/…` carry no redirect logic — an explicit link always opens in
   the language it names

## Form

Netlify Forms, form name `booking`, one inbox for both languages (a hidden `lang`
field records which). Field `name` attributes stay English in both versions so the
submission columns are consistent.

Submitting uses `fetch`; if JavaScript is unavailable, Netlify redirects the POST
to the form's `action` — `/de/danke/` or `/en/thank-you/` — which carries the same
confirmation copy. Either path ends on a statement of what happens next and when.

**Netlify only registers a form it can see in the deployed HTML.** After the first
deploy, check Forms → `booking` exists in the site dashboard, then send a real test
submission.

## Redirects

`public/_redirects` maps the previous Base44 URLs. The list is a best guess: the
network policy in the build environment blocks `realmediadesign.com`, so the live
site could not be crawled. Replace it with the real indexed paths (Search Console →
Pages) before cutting DNS over.

## Deploy

Netlify picks up `netlify.toml`: build `npm run build`, publish `dist`, Node 22,
and `NPM_FLAGS="--omit=dev"` so the Playwright/Lighthouse harness is not installed
on the build machine.

## Before this replaces the live site

Two legal pages are missing and are not optional in Switzerland:

- **Impressum** — required for a commercial site. Name, address, email.
- **Datenschutzerklärung** — the booking form collects personal data, which
  brings it under the revised Swiss FADP (and the GDPR for EU visitors). It needs
  to say what is collected, why, where it is processed (Netlify, US), and how long
  it is kept.

Both need to exist in German and English and be linked from the footer. I have not
written them because the content is legal rather than editorial — but the site
should not go live on the domain without them.

Also outstanding:

- Confirm `hallo@realmediadesign.com` is the address you want on the site (it is
  currently assumed, in `src/i18n/content.ts`).
- Confirm the LeoBlendz live domain is `leoblendz.ch`.
- Confirm the timelines in the process section (20 min call, 3–5 day draft,
  1–2 week build) are ones you will actually hold to.
