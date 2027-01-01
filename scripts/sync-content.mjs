import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const contentPath = path.join(rootDir, 'content.json');

if (!fs.existsSync(contentPath)) {
  console.error('Missing root content.json');
  process.exit(1);
}

const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'));

if (content.whatsapp?.numberE164 !== '923184400920') {
  console.error('Invalid WhatsApp E164 number in content.json');
  process.exit(1);
}

const unconsented = (content.reviews || []).filter((r) => r.consent !== true);
if (unconsented.length > 0) {
  console.error('Found unconsented reviews in content.json. Remove before publishing.');
  process.exit(1);
}

console.log('content.json validated cleanly.');
