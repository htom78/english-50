import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import * as path from 'node:path';
import * as fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPA = path.join(path.dirname(__dirname), 'dist', 'index.html');
const OUT = path.join(__dirname, 'screenshots');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', e => errs.push(String(e)));
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });

const routes = [
  { name: '01-profile',     url: '#/profile', track: null },
  { name: '02-jr-home',     url: '#/',        track: 'jr' },
  { name: '03-jr-course',   url: '#/course',  track: 'jr' },
  { name: '04-jr-grid',     url: '#/grid',    track: 'jr' },
  { name: '05-jr-lesson-1', url: '#/lesson/1', track: 'jr' },
  { name: '06-sr-home',     url: '#/',        track: 'sr' },
  { name: '07-sr-lesson-1', url: '#/lesson/1', track: 'sr' },
  { name: '08-sr-search',   url: '#/search?q=regret', track: 'sr' },
];

for (const r of routes) {
  // First navigate so origin is established, then set / clear localStorage, reload.
  await page.goto('file://' + SPA, { waitUntil: 'load' });
  await page.evaluate((t) => {
    try {
      if (t) localStorage.setItem('en50.track.v1', t);
      else localStorage.removeItem('en50.track.v1');
    } catch {}
  }, r.track);
  await page.goto('file://' + SPA + r.url, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  const out = path.join(OUT, r.name + '.png');
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  console.log('✓', r.name);
}

console.log('\nerrors:', errs.length ? errs : 'none');
await browser.close();
