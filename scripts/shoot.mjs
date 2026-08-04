import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const OUT = process.env.SHOT_DIR ?? 'shots';
const BASE = 'http://localhost:4321';
mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: '390', width: 390, height: 844, dpr: 3, mobile: true },
  { name: '1440', width: 1440, height: 900, dpr: 2, mobile: false },
];
const pages = [
  { name: 'de-home', path: '/de' },
  { name: 'en-home', path: '/en' },
  { name: 'de-book', path: '/de/buchen' },
  { name: 'en-book', path: '/en/book' },
];

// The environment ships a Chromium that the pinned Playwright doesn't know
// about by build number, so point at it rather than downloading another.
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
});
const problems = [];

for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.dpr,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
    locale: 'de-CH',
    reducedMotion: 'no-preference',
  });

  for (const p of pages) {
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));

    await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);

    // Above the fold, which is the whole eight-second test on a phone.
    await page.screenshot({ path: `${OUT}/${p.name}-${vp.name}-fold.png` });
    await page.screenshot({
      path: `${OUT}/${p.name}-${vp.name}-full.png`,
      fullPage: true,
    });

    const audit = await page.evaluate(() => {
      const de = document.documentElement;
      const overflow = de.scrollWidth - de.clientWidth;
      // Anything wider than the viewport is a horizontal-scroll bug.
      const wide = [...document.querySelectorAll('*')]
        .filter((el) => el.getBoundingClientRect().right > de.clientWidth + 1)
        .slice(0, 6)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className || '-'}`.slice(0, 70));
      // Tap targets below 44px. Three documented exemptions: visually hidden
      // controls (the skip link), inputs whose wrapping label is itself the
      // target, and links inline in a sentence (WCAG 2.5.8 inline exception).
      const small = [...document.querySelectorAll('a,button,input,textarea')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0 || r.height >= 44) return false;
          if (el.className && String(el.className).includes('sr-only')) return false;
          const lbl = el.closest('label');
          if (lbl && lbl.getBoundingClientRect().height >= 44) return false;
          if (el.tagName === 'A' && el.closest('p')) return false;
          return true;
        })
        .slice(0, 8)
        .map((el) => `${el.tagName.toLowerCase()}:${(el.textContent || '').trim().slice(0, 24)} h=${Math.round(el.getBoundingClientRect().height)}`);
      const h = [...document.querySelectorAll('h1,h2,h3,h4')].map((e) =>
        Number(e.tagName[1])
      );
      let order = true;
      for (let i = 1; i < h.length; i++) if (h[i] - h[i - 1] > 1) order = false;
      const noAlt = [...document.querySelectorAll('img')].filter(
        (i) => !i.getAttribute('alt')
      ).length;
      return {
        overflow,
        wide,
        small,
        h1: document.querySelectorAll('h1').length,
        headingOrder: order,
        noAlt,
      };
    });

    const tag = `${p.name} @${vp.name}`;
    if (audit.overflow > 0)
      problems.push(`${tag}: horizontal overflow ${audit.overflow}px → ${audit.wide.join(', ')}`);
    if (audit.small.length)
      problems.push(`${tag}: tap targets <44px → ${audit.small.join(' | ')}`);
    if (audit.h1 !== 1) problems.push(`${tag}: ${audit.h1} h1 elements`);
    if (!audit.headingOrder) problems.push(`${tag}: heading level skipped`);
    if (audit.noAlt) problems.push(`${tag}: ${audit.noAlt} img without alt`);
    if (errs.length) problems.push(`${tag}: console → ${errs.slice(0, 3).join(' | ')}`);

    await page.close();
  }
  await ctx.close();
}

await browser.close();
console.log(problems.length ? '✗ ' + problems.join('\n✗ ') : '✓ no automated issues found');
