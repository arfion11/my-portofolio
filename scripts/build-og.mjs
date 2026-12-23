// Builds public/og-image.png (1200x630), the preview shown when the site link is
// shared on LinkedIn, WhatsApp or Slack. Text comes from src/content.js.
// Run: npm run og
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { profile, hero, workflowMessage } from '../src/content.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const font = (pkg, file) =>
  pathToFileURL(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(${font('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2')}); font-weight: 200 800; }
@font-face { font-family: Body; src: url(${font('instrument-sans', 'instrument-sans-latin-wght-normal.woff2')}); font-weight: 400 700; }
@font-face { font-family: Mono; src: url(${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}); font-weight: 400 700; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #e9edf1; font-family: Body; color: #17222d;
  background-image: linear-gradient(#c9d2db55 1px, transparent 1px), linear-gradient(90deg, #c9d2db55 1px, transparent 1px);
  background-size: 40px 40px; display: grid; grid-template-columns: 1fr 400px; gap: 48px; padding: 64px 72px; }
.chip { display: inline-flex; align-items: center; gap: 10px; border: 1px solid #c9d2db; background: #f7f9fb;
  border-radius: 999px; padding: 8px 18px; font-size: 22px; }
.dot { width: 12px; height: 12px; border-radius: 50%; background: #17703f; }
h1 { font-family: Display; font-weight: 750; font-size: 76px; line-height: 0.98; letter-spacing: -0.03em; margin-top: 30px; }
.name { margin-top: 34px; font-size: 30px; font-weight: 650; }
.role { font-size: 26px; color: #4a5866; margin-top: 4px; }
.run { background: #1b2733; border-radius: 22px; padding: 30px 30px; color: #dce4ec; font-family: Mono; font-size: 21px;
  align-self: center; box-shadow: 0 30px 60px -30px #17222d99; }
.run p { margin: 0 0 14px; white-space: nowrap; }
.ok { color: #6fd49b; } .warn { color: #f6dc4c; } .muted { color: #a9baca; }
.verdict { margin-top: 22px; padding-top: 20px; border-top: 1px solid #ffffff22; font-family: Display; font-size: 34px;
  font-weight: 700; color: #fff; white-space: normal; }
.verdict span { color: #f6dc4c; }
</style></head><body>
  <div>
    <span class="chip"><span class="dot"></span>${esc(profile.role)}</span>
    <h1>${esc(hero.headline)}</h1>
    <p class="name">${esc(profile.name)}</p>
    <p class="role">Playwright · Mobilewright · Appium · Claude Code</p>
  </div>
  <div class="run">
    <p class="muted">$ qa --summary</p>
    <p><span class="ok">✓</span> −33% manual regression</p>
    <p><span class="ok">✓</span> 6 platforms per release</p>
    <p><span class="ok">✓</span> Web + Android in CI</p>
    <p><span class="warn">✓</span> Flaky ≠ bug, triaged</p>
    <p class="verdict">AI drafts. <span>I decide.</span></p>
  </div>
</body></html>`;

// Keep the workflow message in sync with the site.
if (!html.includes(workflowMessage.headline.split('.')[0]))
  throw new Error('workflow message changed');

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const file = join(dir, 'og.html');
writeFileSync(file, html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
const out = join(root, 'public/og-image.png');
await page.screenshot({ path: out });
await browser.close();
rmSync(dir, { recursive: true, force: true });
console.log(`Wrote ${out}`);
