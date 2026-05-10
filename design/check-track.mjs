import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import * as path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPA = path.join(path.dirname(__dirname), 'dist', 'index.html');

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

for (const t of ['jr', 'sr']) {
  await page.goto('file://' + SPA, { waitUntil: 'load' });
  await page.evaluate((tr) => localStorage.setItem('en50.track.v1', tr), t);
  await page.goto('file://' + SPA + '#/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  const state = await page.evaluate(() => {
    const seal = document.querySelector('.seal');
    const accent = document.querySelector('.hero-title .accent');
    const cs = seal ? getComputedStyle(seal).backgroundColor : null;
    const ca = accent ? getComputedStyle(accent).color : null;
    return {
      bodyClass: document.body.className,
      sealBg: cs,
      accentColor: ca,
      cssVarAccent: getComputedStyle(document.body).getPropertyValue('--accent').trim(),
    };
  });
  console.log(`track=${t}:`, state);
}
await browser.close();
