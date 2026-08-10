/**
 * Quality gate. Runs axe-core against every page at both widths, checks for
 * horizontal scroll at the narrow sizes that actually break, verifies heading
 * order, and drives the booking form's validation and success paths.
 *
 * Run: node scripts/verify.mjs   (with the preview server on :4321)
 */
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:4321";
const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");

const PAGES = ["/de/", "/en/", "/de/buchen/", "/en/book/", "/de/404/"];
const WIDTHS = [320, 360, 390, 414, 768, 1440];

const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium",
});
const fail = [];
const note = (m) => fail.push(m);

/* ------------------------------------------------ axe + structure per page */
for (const path of PAGES) {
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 900 },
    });
    const page = await ctx.newPage();
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(900);

    await page.addScriptTag({ content: axeSource });
    const results = await page.evaluate(async () => {
      // @ts-ignore
      return await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
      });
    });
    for (const v of results.violations) {
      note(
        `axe ${path} @${width}: [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length} node(s))\n      ${v.nodes[0]?.html?.slice(0, 120)}`,
      );
    }

    const structure = await page.evaluate(() => {
      const heads = Array.from(
        document.querySelectorAll("h1,h2,h3,h4,h5,h6"),
      ).map((h) => ({ level: Number(h.tagName[1]), text: h.textContent.trim().slice(0, 40) }));
      let jumps = [];
      for (let i = 1; i < heads.length; i++) {
        if (heads[i].level - heads[i - 1].level > 1)
          jumps.push(`${heads[i - 1].level}->${heads[i].level} at "${heads[i].text}"`);
      }
      return {
        h1: heads.filter((h) => h.level === 1).length,
        jumps,
        lang: document.documentElement.lang,
        canonical: document.querySelector('link[rel=canonical]')?.href ?? null,
        hreflang: Array.from(document.querySelectorAll('link[rel=alternate]')).map(
          (l) => l.hreflang + "=" + l.getAttribute("href"),
        ),
        title: document.title,
        imgsNoAlt: Array.from(document.images).filter((i) => !i.hasAttribute("alt")).length,
      };
    });
    if (structure.h1 !== 1) note(`${path} @${width}: expected exactly one h1, found ${structure.h1}`);
    if (structure.jumps.length) note(`${path} @${width}: heading level jump ${structure.jumps.join("; ")}`);
    if (structure.imgsNoAlt) note(`${path} @${width}: ${structure.imgsNoAlt} img without alt`);
    if (width === 1440) {
      console.log(`${path}\n  lang=${structure.lang} title="${structure.title}"\n  canonical=${structure.canonical}\n  alternates=${structure.hreflang.join(" | ") || "(none)"}`);
    }
    await ctx.close();
  }
}

/* ------------------------------------------------------- horizontal scroll */
for (const width of WIDTHS) {
  for (const path of PAGES) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const r = await page.evaluate(() => ({
      s: document.documentElement.scrollWidth,
      c: document.documentElement.clientWidth,
    }));
    if (r.s > r.c + 1) note(`overflow ${path} @${width}: ${r.s} > ${r.c}`);
    await ctx.close();
  }
}

/* --------------------------------------------------------- hero fits 390 */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/de/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  const bottom = await page.evaluate(() => {
    const trust = document.querySelector(".hero-trust");
    return trust ? trust.getBoundingClientRect().bottom : 1e9;
  });
  if (bottom > 844) note(`hero does not fit 390x844: last element bottom at ${Math.round(bottom)}px`);
  else console.log(`hero fits 390x844 (last element bottom ${Math.round(bottom)}px)`);
  await ctx.close();
}

/* ------------------------------------------------------- form validation */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/de/buchen/", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  // Blur an empty required field -> inline error, no error before blur.
  await page.click("#bf-name");
  await page.click("#bf-business");
  const nameErr = await page.textContent("#bf-name-err");
  if (!nameErr?.trim()) note("form: blurring empty Name produced no inline error");

  // Bad email -> the "check it" message, not the "empty" one.
  await page.fill("#bf-email", "nope@");
  await page.click("#bf-name");
  const emailErr = (await page.textContent("#bf-email-err"))?.trim();
  if (!emailErr?.includes("scheint nicht")) note(`form: bad email gave "${emailErr}"`);

  // Fixing it while invalid should clear the error without waiting for blur.
  await page.fill("#bf-email", "a@b.ch");
  await page.waitForTimeout(120);
  const cleared = await page.getAttribute("#bf-email", "aria-invalid");
  if (cleared === "true") note("form: valid email did not clear the error state");

  // Submitting with the radio groups unset must block and focus the first bad field.
  await page.fill("#bf-name", "Test");
  await page.fill("#bf-business", "Test AG");
  await page.click("button[type=submit]");
  await page.waitForTimeout(400);
  const summaryShown = await page.isVisible("[data-summary]");
  if (!summaryShown) note("form: submit with unset radio groups did not show the error summary");
  const successShown = await page.isVisible("[data-success]");
  if (successShown) note("form: success panel shown despite invalid submit");

  // Complete it; the POST 404s locally (no Netlify), so the failure path must
  // surface the fallback address rather than silently doing nothing.
  await page.check('input[name=need]');
  await page.check('input[name=budget]');
  await page.click("button[type=submit]");
  await page.waitForTimeout(700);
  const summaryText = (await page.textContent("[data-summary]"))?.trim();
  const btnDisabled = await page.getAttribute("button[type=submit]", "disabled");
  if (btnDisabled !== null) note("form: submit button left disabled after a failed POST");
  if (!summaryText?.includes("@")) note(`form: failed POST did not surface the fallback email (got "${summaryText}")`);
  else console.log("form: failure path surfaces fallback address, button re-enabled");

  await ctx.close();
}

/* ------------------------------------------------ reduced motion behaviour */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(BASE + "/de/", { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  const heroVisible = await page.evaluate(() => {
    const el = document.querySelector(".hero-line");
    return el ? getComputedStyle(el).opacity : "0";
  });
  if (heroVisible !== "1") note(`reduced-motion: hero headline opacity is ${heroVisible}, should be 1`);
  else console.log("reduced-motion: hero renders at final state");
  await ctx.close();
}

await browser.close();

console.log("\n" + "=".repeat(70));
if (fail.length) {
  console.log(`${fail.length} issue(s):`);
  fail.forEach((f) => console.log("  - " + f));
  process.exitCode = 1;
} else {
  console.log("all checks passed");
}
