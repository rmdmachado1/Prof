import lighthouse from "lighthouse";
import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://localhost:4321";
const URLS = ["/de/", "/de/buchen/"];
const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium",
  args: ["--remote-debugging-port=9222"],
});
const port = 9222;

for (const preset of ["mobile", "desktop"]) {
  for (const path of URLS) {
    const res = await lighthouse(
      BASE + path,
      { port, output: "json", logLevel: "error" },
      preset === "desktop"
        ? (await import("lighthouse/core/config/desktop-config.js")).default
        : undefined,
    );
    const c = res.lhr.categories;
    const s = (k) => Math.round((c[k]?.score ?? 0) * 100);
    console.log(
      `${preset.padEnd(8)} ${path.padEnd(14)} perf ${s("performance")}  a11y ${s("accessibility")}  bp ${s("best-practices")}  seo ${s("seo")}`,
    );
    const bad = Object.values(res.lhr.audits).filter(
      (a) => a.score !== null && a.score < 1 && ["performance","accessibility","seo","best-practices"].some(cat =>
        c[cat]?.auditRefs?.some(r => r.id === a.id && r.weight > 0)),
    );
    for (const a of bad.slice(0, 6)) console.log(`           - ${a.id}: ${a.title}`);
  }
}
await browser.close();
