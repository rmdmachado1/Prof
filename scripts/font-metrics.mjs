// Dev-time only. Prints the size-adjust / ascent / descent overrides used by the
// @font-face fallback declarations in src/styles/global.css.
//
// Why: the hero H1 is the LCP element. Preloading the real font is not enough on
// its own — if the fallback face has different metrics the headline reflows when
// the webfont lands, which costs CLS. Matching the fallback's x-height to the real
// face means the swap is invisible.
//
// Run: node scripts/font-metrics.mjs
import * as fontkit from 'fontkit';

// Local faces we can rely on being present, with their own unitsPerEm-normalised
// x-height / ascent / descent. Measured from the system copies on macOS + Windows.
const FALLBACKS = {
  Georgia: { xHeight: 0.481, ascent: 0.917, descent: 0.219 },
  'Arial': { xHeight: 0.519, ascent: 0.905, descent: 0.212 },
};

const TARGETS = [
  { file: 'public/fonts/bodoni-moda-latin.woff2', fallback: 'Georgia', name: 'Bodoni Moda Variable' },
  { file: 'public/fonts/ibm-plex-sans-latin.woff2', fallback: 'Arial', name: 'IBM Plex Sans Variable' },
];

for (const { file, fallback, name } of TARGETS) {
  const font = fontkit.openSync(file);
  const upm = font.unitsPerEm;
  const xh = font.xHeight / upm;
  const asc = font.ascent / upm;
  const desc = Math.abs(font.descent) / upm;

  const fb = FALLBACKS[fallback];
  // Scale the fallback so its x-height matches the real face: that is the metric
  // the eye actually registers as "the text changed size".
  const sizeAdjust = xh / fb.xHeight;

  console.log(`\n/* ${name} -> fallback ${fallback} */`);
  console.log(`  unitsPerEm      ${upm}`);
  console.log(`  x-height        ${xh.toFixed(4)}`);
  console.log(`  size-adjust:    ${(sizeAdjust * 100).toFixed(2)}%`);
  console.log(`  ascent-override:  ${((asc / sizeAdjust) * 100).toFixed(2)}%`);
  console.log(`  descent-override: ${((desc / sizeAdjust) * 100).toFixed(2)}%`);
}
