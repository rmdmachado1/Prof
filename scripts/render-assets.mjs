/**
 * Renders the Open Graph image and the PWA icon set with Chromium, so they use
 * the real webfont and the real palette rather than an approximation.
 *
 * The link preview is the first thing a prospect sees when the URL is sent in a
 * message, so it is built from the same tokens as the site.
 *
 * PLACEHOLDER: the wordmark here is typeset from Bodoni Moda. Swap in the real
 * logo artwork when it lands (and note the mark's DEVELOPEMENT -> DEVELOPMENT fix).
 *
 * Run: node scripts/render-assets.mjs
 */
import { chromium } from "playwright";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const OX = "#40160D";
const BONE = "#FFFFFF";
const MUTED = "#CFC4C2";
const HAIRLINE = "rgba(255,255,255,0.28)";

const fontB64 = readFileSync(
  resolve("public/fonts/bodoni-moda-latin.woff2"),
).toString("base64");
const plexB64 = readFileSync(
  resolve("public/fonts/ibm-plex-sans-latin.woff2"),
).toString("base64");

const fontCss = `
@font-face{font-family:B;src:url(data:font/woff2;base64,${fontB64}) format('woff2');font-weight:400 900;}
@font-face{font-family:P;src:url(data:font/woff2;base64,${plexB64}) format('woff2');font-weight:100 700;}
`;

const page = (body, css) => `<!doctype html><meta charset="utf-8">
<style>
${fontCss}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:${OX};}
${css}
</style>${body}`;

/* ---------------------------------------------------------------- OG image */
const og = page(
  `<div class="wrap">
     <div class="frame"></div>
     <div class="stack">
       <div class="name"><span>REAL MEDIA</span><span class="brk">DESIGN</span></div>
       <div class="sub">WEB DEVELOPMENT</div>
     </div>
     <div class="foot">Präzisionsgefertigte Websites · Schweiz</div>
   </div>`,
  `.wrap{position:relative;width:1200px;height:630px;display:flex;flex-direction:column;
     justify-content:center;padding:96px}
   .frame{position:absolute;inset:48px;border:1px solid ${HAIRLINE}}
   .stack{position:relative;display:flex;flex-direction:column;gap:22px}
   .name{display:flex;flex-direction:column;font-family:B;font-weight:500;
     font-variation-settings:"opsz" 18,"wght" 500;font-size:104px;line-height:.94;
     letter-spacing:-.01em;color:${BONE}}
   /* The letterforms break the frame, as they do in the mark itself. */
   .brk{align-self:flex-start;margin-left:-64px;padding-left:64px;background:${OX}}
   .sub{font-family:B;font-variation-settings:"opsz" 8,"wght" 500;font-size:22px;
     letter-spacing:.34em;color:${MUTED}}
   .foot{position:absolute;left:96px;bottom:88px;font-family:P;font-size:20px;
     letter-spacing:.02em;color:${MUTED}}`,
);

/* ------------------------------------------------------------------- icons */
const icon = (size, maskable) =>
  page(
    `<div class="i"><div class="fr"></div><div class="m">RMD</div></div>`,
    `.i{position:relative;width:${size}px;height:${size}px;display:grid;place-items:center;
       background:${OX}}
     .fr{position:absolute;inset:${Math.round(size * (maskable ? 0.24 : 0.16))}px;
       border:${Math.max(1, Math.round(size / 96))}px solid ${HAIRLINE}}
     .m{position:relative;font-family:B;font-variation-settings:"opsz" 8,"wght" 500;
       font-size:${Math.round(size * (maskable ? 0.15 : 0.19))}px;letter-spacing:.14em;
       text-indent:.14em;color:${BONE};background:${OX};
       padding:0 ${Math.round(size * 0.04)}px}`,
  );

const tmp = mkdtempSync(join(tmpdir(), "rmd-assets-"));
const write = (name, html) => {
  const p = join(tmp, name);
  writeFileSync(p, html);
  return "file://" + p;
};

// The environment pre-installs Chromium and pins it behind this symlink; the
// npm playwright version expects a different revision, so point at it directly
// rather than downloading a second browser.
const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium",
});

async function shot(html, w, h, out) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
  });
  const p = await ctx.newPage();
  await p.goto(write(`${out}.html`, html));
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/${out}`, type: "png" });
  await ctx.close();
  console.log("wrote public/" + out);
}

await shot(og, 1200, 630, "og.png");
await shot(icon(512, false), 512, 512, "icon-512.png");
await shot(icon(192, false), 192, 192, "icon-192.png");
await shot(icon(512, true), 512, 512, "icon-maskable-512.png");
await shot(icon(180, false), 180, 180, "apple-touch-icon.png");

await browser.close();
