import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../src/lib/whatsapp.js';

const rootDir = process.cwd();
const content = JSON.parse(fs.readFileSync(path.join(rootDir, 'content.json'), 'utf8'));
const distDir = path.join(rootDir, 'dist');

function countWords(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

console.log('1. Checking word-count laws (<= 6 words/scene, <= 4 words/button)...');
assert.ok(countWords(content.scenes.night.h1) <= 6, 'Night H1 exceeds 6 words');
assert.ok(countWords(content.scenes.night.beginCta) <= 4, 'beginCta exceeds 4 words');
assert.ok(countWords(content.scenes.night.demoCta) <= 4, 'demoCta exceeds 4 words');
assert.ok(countWords(content.scenes.night.hearWelcomeCta) <= 4, 'hearWelcomeCta exceeds 4 words');

assert.ok(countWords(content.scenes.whoIsLearning.heading) <= 6, 'WhoIsLearning heading exceeds 6 words');
assert.equal(content.scenes.whoIsLearning.options.length, 4, 'Must have 4 learner doorways');
for (const opt of content.scenes.whoIsLearning.options) {
  assert.ok(countWords(opt.label) <= 4, `Option label "${opt.label}" exceeds 4 words`);
}

const twilightTotal =
  countWords(content.scenes.twilightArches.heading) +
  countWords(content.scenes.twilightArches.subline);
assert.ok(twilightTotal <= 6, `Twilight arches visible text (${twilightTotal} words) exceeds 6 words`);

assert.ok(countWords(content.scenes.dawn.waitingChild) <= 6, 'Dawn waitingChild exceeds 6 words');
assert.ok(countWords(content.scenes.dawn.waitingAdult) <= 6, 'Dawn waitingAdult exceeds 6 words');
assert.ok(countWords(content.scenes.dawn.ctaButton) <= 4, 'Dawn CTA exceeds 4 words');

console.log('2. Checking Section 0 & Section 7 facts integrity...');
assert.equal(content.ownerFlags.students3000Plus, true);
assert.equal(content.ownerFlags.parentsWelcomeInClass, true);
assert.equal(content.ownerFlags.surahMemorisationKahfMulk, true);
assert.equal(content.ownerFlags.teacherRepliesToWhatsAppRecording, true);
assert.equal(content.courses.length, 9, 'Must list all 9 official courses');
const hifzCourse = content.courses.find((c) => c.id === 'surah-memorisation');
assert.ok(
  hifzCourse?.note.includes('Surah Al-Kahf') && hifzCourse?.note.includes('Surah Al-Mulk'),
  'Surah Memorisation must specify Surah Al-Kahf and Surah Al-Mulk'
);
assert.equal((content.reviews || []).length, 0, 'No fabricated reviews may exist without real recordings');

console.log('3. Running WhatsApp Path Test across all 4 learners...');
for (const opt of content.scenes.whoIsLearning.options) {
  const state = {
    learnerId: opt.id,
    firstName: opt.isChild ? 'Amina' : '',
    level: 'Not started yet',
    courseId: 'noorani-qaida',
    timeZone: 'Europe/London',
    preferredTime: '5 PM',
    question: 'Can parents sit in?'
  };
  const msg = buildWhatsAppMessage(content, state);
  const url = buildWhatsAppUrl(content, state);
  assert.ok(msg.includes(opt.label), `Message missing learner label ${opt.label}`);
  assert.ok(msg.includes('Europe/London'), 'Message missing time zone');
  assert.ok(url.startsWith('https://wa.me/923184400920?text='), 'Invalid wa.me base URL');
  assert.ok(url.includes(encodeURIComponent(opt.label)), 'URL not properly encoded');
}

console.log('4. Checking dist/ static build, subpath safety, SEO & gzipped bundle budget...');
assert.ok(fs.existsSync(distDir), 'dist/ missing — run npm run build first');
const requiredDistFiles = [
  'index.html',
  'content.json',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'favicon.svg',
  'og-banner.png'
];
for (const file of requiredDistFiles) {
  assert.ok(fs.existsSync(path.join(distDir, file)), `Missing dist/${file}`);
}

const distHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const h1Matches = distHtml.match(/<h1[\s>]/g) || [];
assert.equal(h1Matches.length, 1, 'index.html must contain exactly one <h1>');
assert.ok(distHtml.includes('EducationalOrganization'), 'Missing EducationalOrganization JSON-LD');
assert.ok(distHtml.includes('FAQPage'), 'Missing FAQPage JSON-LD');
assert.ok(distHtml.includes('https://wa.me/923184400920?text='), 'Missing no-JS WhatsApp link');
assert.ok(!/src="\/assets\//.test(distHtml), 'Asset path must be relative ./ for subpath compatibility');

const assetsDir = path.join(distDir, 'assets');
const assetFiles = fs.readdirSync(assetsDir);
let totalJsGzip = 0;
let totalCssGzip = 0;
for (const file of assetFiles) {
  const buf = fs.readFileSync(path.join(assetsDir, file));
  const gz = zlib.gzipSync(buf).length;
  if (file.endsWith('.js')) totalJsGzip += gz;
  if (file.endsWith('.css')) totalCssGzip += gz;
}

const jsKb = (totalJsGzip / 1024).toFixed(2);
const cssKb = (totalCssGzip / 1024).toFixed(2);
console.log(`   Initial JS gzipped: ${jsKb} KB (budget < 150 KB)`);
console.log(`   Initial CSS gzipped: ${cssKb} KB`);
assert.ok(totalJsGzip < 150 * 1024, `Initial JS gzipped (${jsKb} KB) exceeds 150 KB budget`);

console.log('ALL VERIFICATION CHECKS PASSED.');
