import { chromium } from "playwright";
const BASE = "http://localhost:4321";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const out = [];
const check = (name, got, want) =>
  out.push(`${got === want ? "PASS" : "FAIL"}  ${name}\n        got ${got}  want ${want}`);

// Rule: detection on bare root
for (const [locale, want] of [["de-CH", "/de/"], ["de", "/de/"], ["en-US", "/en/"], ["fr-CH", "/en/"]]) {
  const ctx = await b.newContext({ locale });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  check(`root with navigator.language=${locale}`, new URL(p.url()).pathname, want);
  await ctx.close();
}

// Rule 2: a stored manual choice beats detection, on every later visit
{
  const ctx = await b.newContext({ locale: "en-US" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/en/", { waitUntil: "networkidle" });
  await p.evaluate(() => localStorage.setItem("rmdLang", "de"));
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  check("stored DE beats an English device at /", new URL(p.url()).pathname, "/de/");
  await ctx.close();
}
{
  const ctx = await b.newContext({ locale: "de-CH" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/de/", { waitUntil: "networkidle" });
  await p.evaluate(() => localStorage.setItem("rmdLang", "en"));
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  check("stored EN beats a German device at /", new URL(p.url()).pathname, "/en/");
  await ctx.close();
}

// Rule 3: an explicit URL is never redirected, whatever the device says
for (const [locale, path] of [["en-US", "/de/"], ["en-US", "/de/buchen/"], ["de-CH", "/en/"], ["de-CH", "/en/book/"]]) {
  const ctx = await b.newContext({ locale });
  const p = await ctx.newPage();
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(400);
  check(`explicit ${path} on a ${locale} device stays put`, new URL(p.url()).pathname, path);
  await ctx.close();
}

// Rule 1: the switcher links to the counterpart of the current page
{
  const ctx = await b.newContext({ locale: "de-CH" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/de/buchen/", { waitUntil: "networkidle" });
  const href = await p.getAttribute('header a[data-lang="en"]', "href");
  check("switcher on /de/buchen/ points at the EN booking page", href, "/en/book/");
  await p.click('header a[data-lang="en"]');
  await p.waitForTimeout(500);
  const stored = await p.evaluate(() => localStorage.getItem("rmdLang"));
  check("clicking the switcher stores the choice", stored, "en");
  await ctx.close();
}
await b.close();
console.log(out.join("\n"));
console.log(out.some(o => o.startsWith("FAIL")) ? "\nSOME FAILED" : "\nall language rules hold");
