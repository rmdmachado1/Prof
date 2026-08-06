# Real Media Design

Static bilingual site for RMD, a Swiss web design studio. Astro + Tailwind, no
runtime framework, no motion library.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build
npm run media        # re-encode the case-study reel (needs ffmpeg)
```

## Before this replaces the live site

Four things need a real answer — they are marked `TODO(rmd)` in the source:

Nothing. The site deploys and the booking form delivers as it stands.

The contact address is `realmediadesignweb@gmail.com`, taken from the footer of
the live site.

**Optional, when convenient:**

| What | Where | Effect |
|---|---|---|
| Formspree form ID | `PUBLIC_FORMSPREE_ID` env var | Enquiries post straight to your inbox instead of opening the visitor's mail programme. Strictly an upgrade — the form already works without it. |
| Process durations | `src/i18n/content.ts` → `process.steps` | 30 min / 3–5 days / 1–2 weeks. Change them if they are not what you actually do. |
| Support turnaround | `src/i18n/content.ts` → `services.items[3]` | "usually by the next working day" is a promise the page makes on your behalf. |
| Blog and FAQ | `public/_redirects` | The old site had both; this one has neither, so they redirect to `/de`. |

## The booking form

With `PUBLIC_FORMSPREE_ID` set, the form posts over `fetch` and shows a
confirmation stating what happens next and when.

Without it, submitting hands the seven answers to the visitor's mail programme
as a prefilled message — correct address, correct subject, fields labelled in
the reader's own language. The confirmation panel says something different in
that case, because "we have your enquiry" and "your mail client has your
enquiry" are not the same promise.

Either way an enquiry cannot be silently swallowed by a misconfigured deploy.

Also in `src/i18n/content.ts`: the third LeoBlendz paragraph is deliberately an
argument about owning your own address rather than a results claim, because
there is no data to back a results claim. Replace it if real numbers exist.

`public/_redirects` maps the old navigation — Arbeit, Prozess, Blog, Über uns,
FAQ, Projekt starten — onto the new structure, covering the likely slug
spellings since the exact paths were never confirmed. A catch-all to `/de`
backs it up. Tighten it if the real URL list turns up.

## Language routing

German is canonical — the market is German-speaking Switzerland.

- `/de` and `/en` are real, separately indexable routes. Text is never swapped
  with JavaScript on one URL.
- `/` is a doorway only: `noindex`, canonical to `/de`, and a blocking
  `<head>` script that redirects before paint. A stored manual choice wins;
  otherwise `navigator.language` decides, with `gsw` (Swiss German) counted as
  German.
- Explicit `/de` and `/en` URLs are **never** redirected, so a link sent to a
  German prospect opens in German whatever their phone is set to.
- The header switcher is on every page and writes the choice to
  `localStorage`. Without JS the links still navigate; they just don't persist.

## The case-study reel

`scripts/build-media.sh` concatenates the two source recordings in
`assets-src/` into one ~12s reel and encodes MP4 (H.264) and WebM (VP9), both
around 1.3 MB. The poster is extracted from frame 0 of the encoded MP4, so the
still and the first painted frame are the same image and nothing pops.

Playback follows visibility via `IntersectionObserver`. It does not autoplay on
phones or under `prefers-reduced-motion`, and the pause control is always
visible — WCAG 2.2.2 requires a pause mechanism for content that autoplays for
longer than five seconds.

## Brand assets

`scripts/build-brand.py` regenerates everything from
`assets-src/logo-original.png`: traced SVGs, favicons and the OG image.

The source mark reads `WEB DEVELOPEMENT`. The script cuts the extra `E` out of
the bitmap and slides the rest of the word left by 11px to close the gap, so
the original letterforms and tracking survive. `assets-src/logo-corrected.png`
is the fixed master — worth pushing back into whatever tool the logo was made
in, so the file itself stops carrying the typo.

## Type

- **Bodoni Moda** (variable, `opsz` + `wght`) for display only, never below
  32px. White-on-oxblood blooms optically and a Didone's hairlines vanish at
  text sizes on this background.
- **IBM Plex Sans** for body and UI.
- **IBM Plex Mono** for section indices, field labels, CHF figures, durations.

Latin subsets only, self-hosted, 112 KB total, the two above-the-fold faces
preloaded.
