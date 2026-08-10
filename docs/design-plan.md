# Real Media Design — Design Plan (v2)

Status: **approved and built.** Stack decision: Netlify + Netlify Forms.

This document is the spec the build follows. It records the type pairing, the
wireframes, the signature treatment, and — in §7 — the places where the first
draft matched what a generic AI would produce and was changed. §9 records the
deltas between this plan and the built site.

---

## 1. The central decision

The brief's real problem: cold technical copy (*infrastructure*, *precision-engineered*)
sitting on a warm oxblood, high-contrast-serif identity. The instruction is to resolve
it by keeping the language and keeping the palette — technical rigour in a warm
editorial shell.

**So the type pairing encodes that tension rather than decorating around it.** One face
is the warm editorial shell, the other is the engineering. That is the whole argument of
the site expressed in two typefaces.

### Display — Bodoni Moda (variable, OFL, self-hosted)

- A true Didone: extreme stroke contrast and flat unbracketed serifs, which is what the
  logo's letterforms actually are. Not a "serif that feels fancy" — the same species.
- Has a real **optical size axis**, which matters here specifically. Light-on-dark makes
  hairline strokes render *thinner* than they measure, and a Didone set at display opsz
  on `#40160D` will shimmer and drop strokes on low-DPI screens. Bodoni Moda lets us set
  a **lower `opsz` than the nominal size and weight 500 instead of 400**, thickening the
  hairlines just enough to survive the dark ground. This is the reason to pick it over
  a static Didone.
- Wide-tracked uppercase Bodoni is also the small-caps label style throughout
  (`01 / ARBEIT`), which reuses the logo's lockup as connective tissue.

**Not Playfair Display.** Playfair is the reflex answer, its hairlines are weaker on dark,
and it carries a distinctly 2016-template association that works against the "more
expensive than whoever built your current site" job.

### Body — IBM Plex Sans (variable, OFL, self-hosted)

- Drawn to an explicitly engineering brief. It reads as *specified* rather than *styled* —
  which is exactly the register of "precision-engineered" — while its humanist terminals
  keep it from going cold and fighting the oxblood.
- Excellent Latin Extended coverage; umlauts and long compounds set cleanly, which is
  a practical requirement, not a nicety.
- **Not Inter** (excluded, and the default answer anyway), and not the same family as the
  display face.

Two families, two roles, no overlap.

### Type scale

| Role | Size | Face / settings |
|---|---|---|
| `display-xl` (hero H1) | `clamp(3.25rem, 13vw, 7.5rem)` | Bodoni Moda 500, `opsz` ~48, tracking `-0.02em`, LH `0.92` |
| `display-l` (section + work title) | `clamp(2.25rem, 6vw, 4rem)` | Bodoni Moda 500, tracking `-0.015em`, LH `1.02` |
| `display-m` | `clamp(1.5rem, 3vw, 2rem)` | Bodoni Moda 500 |
| `label` | `0.75rem` | Bodoni Moda 500, uppercase, tracking `0.18em` |
| `body` | `1.0625rem` / `1.125rem` desktop | Plex Sans 400, LH `1.6`–`1.65` |
| `body-s` | `0.9375rem` | Plex Sans 400 |

Measure capped at **34ch mobile / 62ch desktop**. `hyphens: auto` with correct `lang`,
`text-wrap: balance` on headings, and manual `&shy;` in the known-bad compounds
(`Marketing&shy;abteilung`, `Präzisions&shy;gefertigte`). Every button, nav item and
headline gets checked in German at 390px — that is where bilingual layouts break.

---

## 2. Palette and the metallic allowance

Tokens exactly as specified. Action colour is white; primary CTAs are solid `#FFFFFF`
blocks with `#40160D` text.

**I am declining the one metallic hairline tone.** Restraint is stated as the flex, and
adding a bronze earns a fourth colour to solve a hierarchy problem that opacity already
solves. Instead, a three-step hairline ladder — same hue, structural difference:

| Token | Value | Use |
|---|---|---|
| `--hairline-faint` | `rgba(255,255,255,0.08)` | Interior rules of the Why RMD grid |
| `--hairline` | `rgba(255,255,255,0.14)` | Section dividers, general frames |
| `--hairline-strong` | `rgba(255,255,255,0.28)` | **The signature frame only** |

The signature frame is then the only element on the page drawn at that weight, which is
a stronger way to make it the focal object than giving it a different colour.

**Contrast, verified** (target: Lighthouse a11y 100):

| Pair | Ratio |
|---|---|
| `--bone` on `--oxblood` | 15.7 : 1 |
| `--bone-muted` on `--oxblood` | 9.2 : 1 |
| `--bone` on `--oxblood-raised` | 12.4 : 1 |
| `--bone-muted` on `--oxblood-raised` | 7.3 : 1 |

All pass AAA, including the muted tone — so captions and labels never fall back to a
"decorative text" exemption.

**Border radius is 0 site-wide.** Buttons, frames, inputs, the video mask. A single
committed decision that echoes the logo's square and removes the softest tell of a
template build.

---

## 3. Signature treatment — the LeoBlendz video

The brief suggests a device frame inside a hairline square that comes alive on scroll.
That is right, but on its own it is also what a generic build produces (browser chrome,
three fake traffic-light dots, 3D tilt, fade-in). Three changes make it specific:

**a. The frame draws itself, and the device breaks out of it.**
On enter, four 1px rules scale out from their midpoints (700ms) to form the square, then
the video reveals inside via a `clip-path` wipe rather than an opacity fade. The device
frame **overlaps and crosses the hairline square** at top and bottom — directly quoting
the logo, where the letterforms break out of their box. The frame is not a border around
the video; it is a box the work is escaping. That is the connective tissue, used here and
in the hero, and nowhere else.

**b. A timecode rail turns 28 seconds into evidence.**
Alongside (desktop) or beneath (mobile) the video, three timecoded labels that highlight
as playback passes them, driven by `timeupdate`:

```
● 00:00 Startseite    ○ 00:09 Buchung    ○ 00:19 Shop · CHF
```

This is the answer to "make one project look deliberate rather than sparse." A silent
loop is decoration; a loop that *names what it is showing you* is proof of scope —
booking flow, product shop, CHF checkout — without a stat grid we cannot back up. It is
~25 lines of JS and no dependency.

**c. No tinting, no blending.** LeoBlendz is cold and dark; the frame is warm. The video
sits in `--oxblood-deep` letterboxing, full saturation, clearly a separate object. The
warm/cold collision is the point.

**Scroll behaviour:** `IntersectionObserver` → frame draws → video plays. Leaves viewport
→ pauses. No scroll-scrubbing: it janks, it is expensive, and iOS Safari handles it badly.

**Reduced motion / mobile:** poster frame + a real play button, no autoplay, frame appears
already drawn.

---

## 4. Wireframes

### Hero — 390 × 844, must be understood without scrolling

```
┌──────────────────────────────────┐
│ RMD▫              DE|EN  ▐Buchen▌│  sticky header, 64px
├──────────────────────────────────┤
│                                  │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐  │  hairline frame, inset 20px
│  │ WEBENTWICKLUNG · SCHWEIZ   │  │  label
│  │                            │  │
│  │  Bauen wir                 │  │  H1, Bodoni Moda 500
│  │  etwas                     │  │
│  ╪═══ Echtes.                 │  │  ← last line crosses the frame
│  │                            │  │
│  │  Wir bauen die digitale    │  │  Plex Sans, max 34ch
│  │  Infrastruktur für Schwei- │  │
│  │  zer Unternehmen ohne      │  │
│  │  eigene Marketingabteilung.│  │
│  │  Präzisionsgefertigte      │  │
│  │  Websites, die Besucher zu │  │
│  │  Kunden machen.            │  │
│  │                            │  │
│  │  ▐▐▐▐▐ Jetzt buchen ▐▐▐▐▐  │  │  solid #FFF / #40160D, 52px
│  │  Arbeiten ansehen  ↓       │  │  48px tap area
│  │  ─────────────────         │  │
│  │  Antwort in 24 Stunden.    │  │  ← the single trust line
│  │  Direkt von mir.           │  │
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘  │
└──────────────────────────────────┘
```

Vertical budget ≈ 640px of 844. Fits with room, including German's extra length.

**Tagline placement:** `Let's build something real.` / `Bauen wir etwas Echtes.` is the
H1 — used **once**, here. It is three words, which is what a huge tightly-tracked Didone
line needs; the long positioning sentence directly beneath does the explaining, so the
hero is not a slogan wall. The closing block gets a different, action-specific line.

**Positioning line rewrite.** `world-class businesses` → `Schweizer Unternehmen ohne
eigene Marketingabteilung` / `Swiss businesses without a marketing department`. True,
specific, unbluffable, and it tells the reader "you" without flattering them. Structure
and `precision-engineered` / `präzisionsgefertigt` are kept.

### Work — 1440, the signature

```
  02 / ARBEIT                                          LEOBLENDZ
  ──────────────────────────────────────────────────────────────
   ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐     Barbershop · Schweiz
   │       ┌──────────────┐      │     ─────────────────────
   │      ┌┤▓▓▓▓▓▓▓▓▓▓▓▓▓▓├┐     │     Was sie brauchten
   │      ││▓            ▓│|     │     <2 short paragraphs>
   │      ││▓  28s loop  ▓│|     │
   │      ││▓  cold/dark ▓│|     │     Was ich gebaut habe
   │      ││▓            ▓│|     │     <booking / shop / CHF>
   │      └┤▓▓▓▓▓▓▓▓▓▓▓▓▓▓├┘     │
   │       └──────────────┘      │     Was es bringt
   └ ─ ─ ─ ─ ─↑─ ─ ─ ─ ─ ─ ─ ─ ─ ┘     <2 short paragraphs>
        device crosses the frame
   ● 00:00 Startseite ○ 00:09 Buchung ○ 00:19 Shop · CHF
                                        leoblendz.ch ↗ live ansehen
  ──────────────────────────────────────────────────────────────
```

**Extensibility:** the section is `<article class="case">` inside a `<section>`. Case two
and three drop in as further `<article>`s — same frame, same rail, alternating video/text
sides. Nothing about the layout assumes there is exactly one, and nothing looks like an
empty slot when there is.

### What I do — editorial index, not icon cards

```
  03 / LEISTUNGEN
  ──────────────────────────────────────────────────────────────
   Website        Eine Seite, die Anrufe und Anfragen bringt.  ↗
  ──────────────────────────────────────────────────────────────
   Onlineshop     Verkaufen in CHF, ohne monatliche Fessel.    ↗
  ──────────────────────────────────────────────────────────────
   Redesign       Ihre bestehende Seite, schnell und klar.     ↗
  ──────────────────────────────────────────────────────────────
   Betreuung      Updates, Backups, Änderungen. Ohne Vertrag.  ↗
  ──────────────────────────────────────────────────────────────
```

Full-bleed rows, hairline rules, generous rhythm. Hover: row fills `--oxblood-raised`,
label shifts 8px right, 180ms. On mobile the outcome sentence wraps under the label.
Written as outcomes, never features.

### How it works — different geometry, deliberately

```
  04 / ABLAUF
  ────●──────────────●──────────────●──────────────●────────────
     01             02             03             04
   Gespräch       Entwurf        Aufbau         Live
   20 Minuten     3–5 Tage       1–2 Wochen     + Betreuung
   <2 lines>      <2 lines>      <2 lines>      <2 lines>
```

Numerals set large and thin in Bodoni, hairline running through the nodes. Mobile: the
rail rotates to a vertical line down the left. Horizontal-vs-list keeps this section from
reading as a repeat of §3. Timelines stated honestly.

### Why RMD — a spec sheet, drawn in rules only

```
  05 / WARUM RMD
  ┌────────────────────────────┬────────────────────────────┐
  │ Sie sprechen mit der       │ Kein Agentur-Overhead      │
  │ Person, die baut           │                            │
  │ <4 lines of substance>     │ <4 lines>                  │
  ├────────────────────────────┼────────────────────────────┤
  │ Keine Template-Farm        │ In der Schweiz             │
  │ <4 lines>                  │ <4 lines>                  │
  └────────────────────────────┴────────────────────────────┘
```

No fills, no shadows, no radius — a grid drawn entirely with `--hairline-faint`. This
section carries the weight testimonials normally would, so each cell gets real
paragraphs, not one-liners.

### Close + footer

```
  ──────────────────────────────────────────────────────────────
     (--oxblood-deep)
     Sagen Sie mir, was Sie vorhaben.
     ▐▐▐ Jetzt buchen ▐▐▐        hallo@realmediadesign.com
  ──────────────────────────────────────────────────────────────
     RMD▫   Leistungen  Arbeit  Ablauf  Buchen   DE|EN
            © 2026 Real Media Design · Schweiz · Impressum
```

**No testimonial section, and no empty slot where one would go.** The trust work is
carried by three real things: the 24-hour response line under the hero, the live
`leoblendz.ch` link (a working site a prospect can visit beats a quote we do not have),
and the substance in §5.

---

## 5. Bilingual architecture

Real routes, German canonical:

```
/                 → decision page, no content
/de/  /en/        → home
/de/buchen  /en/book
/de/404  /en/404
/sitemap.xml  /robots.txt  /_redirects
```

**Detection — one deviation from the brief, flagged.** The brief suggests doing the
redirect at the edge where the host supports it. I am **not** doing it at the edge, and
the reason is rule 2: an edge redirect fires before any JavaScript, so it cannot read
`localStorage`, which means a stored manual choice would be silently overridden on every
visit to `/`. Netlify's `Language=` condition cannot read a cookie either.

Instead `/` is a real page with an empty body and a blocking inline script in `<head>`:

```
localStorage.rmdLang  →  else navigator.language.startsWith('de') ? '/de/' : '/en/'
                      →  location.replace()
```

It runs before paint, so there is no flash, it is ~400 bytes, and it satisfies all three
rules exactly. `<noscript>` gets two plain links. `/de/` and `/en/` contain **no**
redirect logic at all, so an explicit link always opens in the language it names.

Switcher in the header on every page, writes `localStorage`, and links to the current
page's counterpart (not to the homepage).

**SEO:** reciprocal `hreflang` on both versions plus `x-default` → `/de/`, `canonical`
per page, correct `<html lang>`, both languages in the sitemap.

**Translation:** German is written first as the primary version, not translated from
English. `ss` throughout, never `ß`. CHF. Same clipped register in both.

---

## 6. Build, performance, compliance

**Stack:** Astro + Tailwind, `output: 'static'`. Copy lives in `src/i18n/de.ts` / `en.ts`
so both languages are written together and neither can drift.

**No motion library.** There are exactly three orchestrated moments (hero load, frame
draw, timecode rail). CSS transitions plus a ~15-line `IntersectionObserver` covers all
of them; GSAP or Motion One would add 10–30KB of blocking work for zero capability gain
and put the Lighthouse 95 target at risk. Easing `cubic-bezier(0.16, 1, 0.3, 1)` for
reveals, `cubic-bezier(0.2, 0, 0, 1)` at 180ms for hovers. Never linear.

**Total client JS budget: under 5KB.** Language decision ~0.4KB, video + observer ~1.5KB,
form validation ~2KB, switcher ~0.5KB. No framework runtime.

**Fonts:** self-hosted woff2, subset to `latin` + `latin-ext`, `preload` only the two
faces used above the fold, with `size-adjust`ed fallback metrics so the hero H1 does not
shift on swap.

**Video pipeline** (run once the `.mov` arrives):

```
ffmpeg -i leoblendz.mov -vf "scale=-2:1280" -c:v libx264 -crf 26 -preset slow \
       -profile:v high -pix_fmt yuv420p -movflags +faststart -an leoblendz.mp4
ffmpeg -i leoblendz.mov -vf "scale=-2:1280" -c:v libvpx-vp9 -crf 38 -b:v 0 \
       -row-mt 1 -an leoblendz.webm
ffmpeg -i leoblendz.mov -ss 00:00:01 -frames:v 1 -q:v 2 leoblendz-poster.jpg
```

Both under 4MB, verified before commit. `<source>` fallbacks, `muted loop playsinline
preload="metadata"`, poster always present. The raw ~60MB `.mov` is never shipped.

**Head, carried over:** title `REAL MEDIA DESIGN — Web Development`, PWA tags
(`mobile-web-app-capable`, `apple-mobile-web-app-title` = `Real Media Design`,
`apple-mobile-web-app-status-bar-style` = `black`), plus `theme-color` `#40160D`.
New OG image at 1200×630: logo, oxblood ground, hairline frame.

**Accessibility floor:** semantic landmarks, one `<h1>` per page with unbroken heading
order, alt text everywhere, `:focus-visible` rings in `--bone` at 2px offset (visible
against every surface), full keyboard operation including the timecode rail and video
control, `prefers-reduced-motion` honoured on every animated property.

**Mobile:** designed at 390 first. `overflow-x: clip` on `body` as a guard, every tap
target ≥ 44px (CTAs 52px), and a horizontal-scroll check at 320/360/390/414 before any
screenshot is shown.

---

## 7. Critique — what a generic AI would have produced, and what changed

Run against the reject list. Nine places where the first pass matched the default:

| # | The generic output | Changed to | Why |
|---|---|---|---|
| 1 | Playfair Display + Inter | Bodoni Moda + IBM Plex Sans | Inter is excluded; Playfair is the reflex and its hairlines fail on dark. The new pair *is* the brief's argument — editorial shell, engineering body. |
| 2 | Centred hero, radial glow behind the headline | Left-anchored, hairline frame inset from the viewport, H1's last line crossing it | The glow is decoration that would survive a logo swap. The frame-break is the logo's own idea at page scale. |
| 3 | Rounded card, screenshot, "View project →" | Frame that draws itself; device crosses the frame; `clip-path` wipe | A bordered video is a border. A box the work escapes from is the mark. |
| 4 | Silent 28s loop as ambience | Timecode rail naming booking / shop / CHF as it plays | Turns the only asset into evidence of scope. Directly answers "one project, made deliberate." |
| 5 | Three-column icon cards, rounded, drop shadow | Full-bleed editorial index rows with hairline rules | Explicitly on the reject list, and it is the single strongest template tell. |
| 6 | Steps as four more cards, same shape as §3 | Horizontal timeline, large thin Bodoni numerals on a rule | Two adjacent card grids read as one undifferentiated block. Different geometry earns the section. |
| 7 | `slide-up-fade` on every element | Three orchestrated moments; everything else static | On the reject list. Scattered reveals read as nervous, not premium. |
| 8 | Take the metallic allowance — bronze hairlines | Declined; three-step opacity ladder instead | The allowance was conditional on justification. Hierarchy without a fourth colour is the more disciplined answer, and it keeps the identity two-colour. |
| 9 | Testimonial section with one card and two placeholders | No section; 24h response line + live `leoblendz.ch` link + substantive §5 | An empty slot is worse than no slot. A site a prospect can open beats a quote that does not exist. |

Two further defaults pre-empted: **pill buttons with a gradient** → square, solid white,
zero radius site-wide; and **edge-based language redirect** → client-side decision page,
because the edge cannot honour a stored manual choice (§5).

---

## 8. Blocked on you

**Missing assets — the repository is empty.** Neither file is here, so these are stubbed
and swapped in on receipt:

1. `logo.png` — needed for the header mark, favicon set, and the OG image. Also: the mark
   reads `WEB DEVELOPEMENT`; correct spelling is **DEVELOPMENT**. Worth fixing before it
   goes live, since a typo on your own brand asset is precisely what a sceptical owner
   notices, and it undercuts the argument the whole site is making.
2. `leoblendz.mov` — needed for the signature section. Until it arrives the frame, rail
   and controls are built against a placeholder poster.

**Legacy URLs.** The network policy in this environment blocks `realmediadesign.com`, so
I could not enumerate what is currently indexed. Send the paths (or a Search Console
export) and they go into `_redirects`; otherwise the root is the only guaranteed mapping.

**Assumed unless you say otherwise:** contact address `hallo@realmediadesign.com`; the
LeoBlendz live domain is `leoblendz.ch`; the timelines in §4 (20 min call, 3–5 day draft,
1–2 week build) are real; the screen recording is portrait, so the device frame is a
phone — it becomes a browser frame if the recording is landscape.

---

## 9. Deltas between this plan and the built site

Five changes, all made during the build and all deliberate.

**1. Sections renumbered 01–04, not 02–05.** The plan numbered the work section
`02` on the reasoning that the hero was `01`. On the page the hero carries no
visible number, so a first section labelled `02` reads as a bug rather than a
system. Work is `01 / Arbeit`, services `02`, process `03`, why `04`.

**2. No hamburger menu at mobile.** The plan's wireframe showed a header with the
mark, the switcher and the CTA; it did not say what happens to the four nav links
below 960px. They are simply absent. On a single-scroll page a menu button that
opens four in-page anchors is chrome pretending to be navigation — the hero's
secondary CTA covers the one jump that matters and the footer carries the full
list.

**3. The timecode rail is a column at every width, not a row on mobile.** Three
chapters do not fit one row at 390px and the ragged two-line wrap read as an
accident rather than a layout.

**4. Two confirmation pages added — `/de/danke/` and `/en/thank-you/`.** The plan
specified an inline success state, which the `fetch` path still uses. But with
JavaScript unavailable Netlify redirects the POST to the form's `action`, and the
planned `?ok=1` target would have re-rendered an empty form — the worst possible
answer to someone who just submitted. The real pages carry the same copy, so both
paths end on the same statement of what happens next.

**5. Error states use weight and a bone rule, not red.** Not specified either way
in the plan. Red does not read against `#40160D` — it muddies into the background
at exactly the moment the message needs to be loudest. A 3px bone rule and a
weight shift are louder here than a hue.

### Verified, not asserted

| Check | Result |
|---|---|
| Lighthouse — `/de/` and `/de/buchen/`, mobile **and** desktop | performance **100**, accessibility **100**, best practices **100**, SEO **100** |
| axe-core (wcag2a/aa, wcag21a/aa, best-practice), 5 pages × 2 widths | 0 violations |
| Horizontal scroll at 320 / 360 / 390 / 414 / 768 / 1440 | none |
| Hero fits 390 × 844 unscrolled | yes — last element bottom at 694px |
| Heading order, one `<h1>` per page, alt text | passes |
| Language routing — 12 rules | all pass (`npm run lang`) |
| Form: blur validation, error specificity, invalid submit blocked, failure path | passes |
| `prefers-reduced-motion` | hero renders at final state, video does not autoplay |

Lighthouse ran against the local preview build with its default simulated
throttling. Real-world numbers depend on hosting, and adding the video will move
the performance figure — re-run `npm run lighthouse` against the deployed URL
once the encoded files are in.
