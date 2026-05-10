import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import * as path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPA = path.join(path.dirname(__dirname), 'dist', 'index.html');

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
page.on('pageerror', e => console.log('PAGE ERROR:', e.message));
page.on('console', m => console.log('CONSOLE:', m.type(), m.text()));

await page.goto('file://' + SPA, { waitUntil: 'load' });
await page.evaluate(() => localStorage.setItem('en50.track.v1', 'jr'));
await page.goto('file://' + SPA + '#/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(1500);

const state = await page.evaluate(() => ({
  bodyClass: document.body.className,
  ls: localStorage.getItem('en50.track.v1'),
  hash: location.hash,
  hasLessons: typeof window.__LESSONS,
  lessonsLen: window.__LESSONS?.length,
  hasFooter: !!document.querySelector('.site-footer-inner'),
  hasApp: !!document.getElementById('app').innerHTML.length,
}));
console.log('STATE:', state);

await browser.close();
