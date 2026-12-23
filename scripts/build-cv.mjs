// Builds public/arfion-rizki-diotama-cv.pdf from src/content.js, so the CV
// always matches the site. No phone number: the brief keeps it off the web.
// Run: npm run cv
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import {
  profile,
  hero,
  experience,
  skills,
  education,
  certifications,
  demoRepo,
  loveopoly,
  qaKit,
} from '../src/content.js';

// The brief lists this address for contact. It is in the CV only, not on the site.
const EMAIL = 'diotama2arfi@gmail.com';
const OUT = new URL('../public/arfion-rizki-diotama-cv.pdf', import.meta.url);

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]
  );
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const link = (url, text = bare(url)) => `<a href="${esc(url)}">${esc(text)}</a>`;

const jobPoints = (job) => (job.groups ? job.groups.flatMap((g) => g.points) : job.points);

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(profile.name)} CV</title>
<style>
  @page { size: A4; margin: 11mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Helvetica, Arial, sans-serif; color: #17222d; font-size: 9.2pt; line-height: 1.32; margin: 0; }
  a { color: #17222d; text-decoration: none; white-space: nowrap; }
  h1 { font-size: 21pt; margin: 0; letter-spacing: -0.01em; }
  .role { font-size: 11.5pt; color: #17703f; font-weight: 700; margin-top: 2pt; }
  .contact { margin-top: 5pt; color: #4a5866; }
  .contact span + span::before { content: " | "; color: #c9d2db; }
  h2 { font-size: 10.5pt; margin: 9pt 0 4pt; padding-bottom: 2pt; border-bottom: 1px solid #c9d2db; }
  .job { margin-bottom: 5pt; break-inside: avoid; }
  .job-head { display: flex; justify-content: space-between; gap: 8pt; }
  .job-head b { font-size: 10pt; }
  .muted { color: #4a5866; }
  ul { margin: 3pt 0 0; padding-left: 13pt; }
  li { margin-bottom: 1pt; }
  .skills p { margin: 0 0 2pt; }
  .two { display: grid; grid-template-columns: 1fr 1.15fr; gap: 0 16pt; }
  .item { margin-bottom: 2.5pt; }
</style></head><body>
  <h1>${esc(profile.name)}</h1>
  <div class="role">${esc(profile.role)}</div>
  <div class="contact">
    <span>${esc(profile.location)}</span>
    <span>${link(`mailto:${EMAIL}`, EMAIL)}</span>
    <span>${link(profile.linkedin)}</span>
  </div>

  <h2>Summary</h2>
  <p style="margin:0">${esc(hero.sub)} Testing the NOICE streaming app on Android, iOS, web, Android TV, Android Auto and Huawei watches, by hand and with code. AI drafts. I decide.</p>

  <h2>Experience</h2>
  ${experience
    .map(
      (j) => `<div class="job">
    <div class="job-head"><span><b>${esc(j.role)}</b>, ${esc(j.company)}</span><span class="muted">${esc(j.period)}</span></div>
    ${j.place || j.domain ? `<div class="muted">${esc([j.domain, j.place].filter(Boolean).join(', '))}</div>` : ''}
    <ul>${jobPoints(j)
      .map((p) => `<li>${esc(p)}</li>`)
      .join('')}</ul>
  </div>`
    )
    .join('')}

  <h2>Projects</h2>
  <div class="item"><b>${esc(loveopoly.title)}</b>, ${esc(loveopoly.tagline)}. ${link(loveopoly.playUrl)} | ${link(loveopoly.codeUrl)}<br>
    <span class="muted">Tested with AI-vs-AI rule simulations, Playwright flows, monkey tests, axe-core and Firebase rules in the emulator, all in GitHub Actions.</span></div>
  <div class="item"><b>${esc(qaKit.title)}</b>, ${esc(qaKit.tagline)} Made-up data, no company code. ${link(qaKit.codeUrl)}</div>
  ${demoRepo?.url ? `<div class="item"><b>Public Playwright suite with CI</b>, my own example against public demo sites, not employer code. ${link(demoRepo.url)}</div>` : ''}

  <h2>Skills</h2>
  <div class="skills">${skills
    .map((s) => `<p><b>${esc(s.group)}:</b> ${esc(s.items.join(', '))}</p>`)
    .join('')}
    <p><b>Languages:</b> ${esc(profile.languages.join(', '))}</p></div>

  <div class="two">
    <div><h2>Education</h2>${education
      .map(
        (e) =>
          `<div class="item"><b>${esc(e.school)}</b>, ${esc(e.degree.replace(/^(Bachelor|Associate)'s Degree, /, (m, d) => `${d}'s, `))}<br><span class="muted">${esc(e.period)}, ${esc(e.note)}</span></div>`
      )
      .join('')}</div>
    <div><h2>Certifications</h2>${certifications
      .map(
        (c) =>
          `<div class="item">${esc(c.name)} <span class="muted">(${esc(c.issuer)}, ${esc(c.year)})</span></div>`
      )
      .join('')}</div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
writeFileSync(OUT, pdf);
console.log(`Wrote ${OUT.pathname} (${Math.round(pdf.length / 1024)} KB)`);
