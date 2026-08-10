/**
 * Screenshots the built site at the two review widths and reports any page that
 * scrolls horizontally. Run after `npm run build`, with `npx serve dist` (or the
 * bundled static server) on :4321.
 *
 * Run: node scripts/shots.mjs [outDir]
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = process.argv[2] ?? "shots";
mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["de", "/de/"],
  ["en", "/en/"],
  ["de-buchen", "/de/buchen/"],
  ["en-book", "/en/book/"],
];

const WIDTHS = [
  ["390", 390, 844],
  ["1440", 1440, 900],
];

const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium",
});

const problems = [];

for (const [wname, width, height] of WIDTHS) {
  for (const [pname, path] of PAGES) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 2,
      reducedMotion: "no-preference",
    });
    const page = await ctx.newPage();
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1200);

    // Horizontal scroll is a hard fail at every width, not a nice-to-have.
    const overflow = await page.evaluate(() => {
      const d = document.documentElement;
      return {
        scrollW: d.scrollWidth,
        clientW: d.clientWidth,
        offenders: Array.from(document.querySelectorAll("*"))
          .filter((el) => el.getBoundingClientRect().right > d.clientWidth + 1)
          .slice(0, 5)
          .map((el) => el.tagName + "." + (el.className || "").toString().slice(0, 40)),
      };
    });
    if (overflow.scrollW > overflow.clientW + 1) {
      problems.push(
        `${pname} @${wname}: scrollWidth ${overflow.scrollW} > ${overflow.clientW} :: ${overflow.offenders.join(", ")}`,
      );
    }

    // Above the fold, then the whole page.
    await page.screenshot({ path: `${OUT}/${pname}-${wname}-fold.png` });
    await page.screenshot({
      path: `${OUT}/${pname}-${wname}-full.png`,
      fullPage: true,
    });
    await ctx.close();
  }
}

await browser.close();

if (problems.length) {
  console.log("HORIZONTAL SCROLL:");
  problems.forEach((p) => console.log("  " + p));
  process.exitCode = 1;
} else {
  console.log("no horizontal scroll at 390 or 1440");
}
