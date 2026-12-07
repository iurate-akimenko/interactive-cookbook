// Merge ocr_<k>.jsonl parts from the work folder into all.json, ordered by screenshot index.
const fs = require('fs');
const path = require('path');
const WORK = process.env.OCR_WORK || path.join(__dirname, 'work');

const recs = [];
for (const f of fs.readdirSync(WORK).filter(f => /^ocr_\d+\.jsonl$/.test(f))) {
  const txt = fs.readFileSync(path.join(WORK, f), 'utf8').replace(/^﻿/, '');
  for (const l of txt.split(/\r?\n/)) if (l.trim()) recs.push(JSON.parse(l));
}
recs.sort((a, b) => a.i - b.i);
fs.writeFileSync(path.join(WORK, 'all.json'), JSON.stringify(recs));
console.log('screenshots', recs.length, 'errors', recs.filter(r => r.error).length);
