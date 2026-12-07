// Assemble recipe records from segments + manual decisions (overrides.txt) and write the text collection.
//   node build.js write <output.txt>   — write the collection
//   node build.js list | untitled | titles | peek <id...> | suspicious — review helpers
const fs = require('fs');
const path = require('path');
const { SEGS, norm, similar, overlap } = require('./process.js');

// ---- overrides ----
// "rec.k J|N|X" — boundary decision for a segment (X = drop the segment)
// "XG rec.k"    — drop the whole record that starts at this segment (not a recipe)
// "T rec.k Title" — title for the record that starts at this segment (later lines win)
const dec = {}, titles = {}, excl = new Set();
for (const raw of fs.readFileSync(path.join(__dirname, 'overrides.txt'), 'utf8').split(/\r?\n/)) {
  const l = raw.trim(); if (!l || l.startsWith('#')) continue;
  let m;
  if ((m = l.match(/^T\s+(\d+\.\d+)\s+(.+)$/))) { titles[m[1]] = m[2].trim(); continue; }
  if ((m = l.match(/^(\d+\.\d+)\s+([JNX])$/))) { if (m[2] === 'X') excl.add(m[1]); else dec[m[1]] = m[2]; continue; }
  if ((m = l.match(/^XG\s+(\d+\.\d+)$/))) { excl.add('G' + m[1]); continue; }
}

// ---- grouping ----
const groups = [];
let cur = null;
for (const s of SEGS) {
  const id = `${s.rec}.${s.k}`;
  if (excl.has(id)) continue;
  if (!s.lines.length) continue;
  let d = dec[id] || (s.cls === 'J' || s.cls === 'J?' ? 'J' : 'N');
  if (!cur) d = 'N';
  if (d === 'N') { cur = { id, segs: [s], lines: s.lines.slice(), files: [s.name] }; groups.push(cur); continue; }
  // append with de-duplication (scroll overlap, repeated carousel captions)
  const ov = overlap(cur.lines, s.lines);
  let add = s.lines.slice(ov.skip);
  const seen = new Set(cur.lines.map(norm));
  const out = [];
  for (let i = 0; i < add.length; i++) {
    const n = norm(add[i]);
    const dupLong = n.length >= 25 && (seen.has(n) || cur.lines.some(q => norm(q).length >= 25 && similar(q, add[i])));
    const dupPair = n.length >= 8 && i + 1 < add.length && seen.has(n) && seen.has(norm(add[i + 1]));
    if (dupLong) continue;
    if (dupPair) { i++; continue; }
    out.push(add[i]);
  }
  cur.lines.push(...out);
  cur.segs.push(s);
  if (!cur.files.includes(s.name)) cur.files.push(s.name);
}

// ---- text shaping ----
const PROMO = /(подпис|закладк|лайк|смайл|коммент|сохраня[йияе]|сохрани\b|поставьте|ставьте|репост|видите мою публикацию|для меня (это )?(очень )?важно|хочу видеть тех|не пропустить|шапке профиля|тг.?канал|telegram|директ|поддержи|маленькая просьба|благодарю|спасибо за (ваш|подписк|лайк|актив)|отметьте|поделит[ье]с|друзьям|подружк|сотрудничеств|переходи|ссылк[аеу]|в профиле|включайте звук|листайте|activity|save this|follow)/i;
const MEASURE = /\d+\s*(г|гр|грамм\S*|мл|кг|шт|ст\.?\s?л|ч\.?\s?л|стакан\S*|минут\S*|мин|°|градус\S*)\b/i;
const ENDP = /[.!?:;)»"…]$/;

// join lines broken by a line wrap into paragraphs
function toParagraphs(lines) {
  const lens = lines.map(l => l.length).sort((a, b) => a - b);
  const p90 = lens[Math.floor(lens.length * 0.9)] || 50;
  const res = [];
  for (const l of lines) {
    const prev = res[res.length - 1];
    const startsLower = /^[a-zа-яё(«"]/.test(l);
    if (prev !== undefined && startsLower && !ENDP.test(prev) && (prev.length >= p90 * 0.72 || /[,\-—–]$/.test(prev))) {
      res[res.length - 1] = prev.replace(/-$/, '') + (prev.endsWith('-') ? '' : ' ') + l;
    } else res.push(l);
  }
  return res;
}
function dropPromo(paras) {
  return paras.filter(p => !(PROMO.test(p) && !MEASURE.test(p) && p.length < 400 && !/^(ингредиент|приготовлен|для |тесто|крем|начинк)/i.test(p)));
}

// ---- titles ----
const BAD_TITLE = /(подпис|закладк|лайк|смайл|коммент|сохран|ставьте|репост|публикац|автор|важно|просьба|reels|друзья|рецепт в карусели|включайте|листайте|видео|ссылк|канал|профил|благодар|спасибо|привет|девочки|друзья|^ингредиент|^ингридиент|^приготовлени|^способ|^что нужно|^нам понадобится|^понадобится|^продукты|^состав|^рецепт:?$|^итак|^тесто|^для |^крем|^начинка|^соус|^готовим|^как готовить|^кбжу|ккал|^на \d|^\d)/i;
function autoTitle(lines) {
  const cand = [];
  for (let i = 0; i < Math.min(lines.length, 14); i++) {
    let t = lines[i].replace(/^[^A-Za-zА-Яа-яЁё0-9«"]+/, '').replace(/[@#&$%*•ф]+$/, '').trim();
    if (t.length < 4 || t.length > 75) continue;
    if (BAD_TITLE.test(t)) continue;
    if (/^[а-яёa-z]/.test(t)) continue; // starts lowercase: mid-sentence
    if (MEASURE.test(t)) continue;
    if (/(\d|щепотк|по вкусу|\bшт\b|ст\.?\s?л|ч\.?\s?л|\s[-—–]\s*\d|[-—–:]\s*$|@|https?:|\.ru|\.com|•.*•|ингредиент|ингридиент|понадобит|пошагов|найти рецепт|описание|фото:|перевод|поехали|приятного|готово|наслажда|^(соль|сахар|мука|яйц|молоко|вода|масло|сливки|творог|сметан|ванилин|разрыхлит|перец|чеснок|лук|морковь|желатин|какао|крахмал|кефир|сыр|орехи|мед|мёд)\b)/i.test(t)) continue;
    if (t.split(/\s+/).length > 9) continue;
    let score = 0;
    if (t === t.toUpperCase() && /[А-ЯЁA-Z]{4}/.test(t)) score += 3;
    if (t.length <= 45) score += 2;
    if (!/[.,]$/.test(t)) score += 1;
    if (/(рецепт|торт|пирог|салат|суп|кекс|печенье|зефир|крем|десерт|котлет|блин|олад|сырник|запеканк|булочк|хлеб|паста|соус|мармелад|пастил|чизкейк|пицц|рулет|маффин|брауни|вафл|пончик|эклер|меренг|безе|паштет|плов|хинкали|чебурек|манник|ватрушк|ганаш|глазур|мусс|пудинг|каша|омлет|запеч|курин|рыб|мясо|свинин|говяд|индейк|фарш|ролл|лаваш|тесто|cake|cookie|recipe|bread|muffin)/i.test(t)) score += 3;
    score -= i * 0.4;
    cand.push({ t, score });
  }
  cand.sort((a, b) => b.score - a.score);
  if (cand.length && cand[0].score > 1) {
    let t = cand[0].t.replace(/\s+/g, ' ');
    if (t === t.toUpperCase()) t = t.charAt(0) + t.slice(1).toLowerCase();
    return t.replace(/[.:,;!]+$/, '');
  }
  return null;
}

for (const g of groups) {
  g.paras = dropPromo(toParagraphs(g.lines));
  if (titles[g.id]) { g.title = titles[g.id]; continue; } // titles written by hand are used as is
  g.title = autoTitle(g.lines) || null;
  if (g.title) g.title = g.title.replace(/^[ФЕОРВбе•*]\s?[.,]?\s?(?=[А-ЯЁ][а-яё])/, '').replace(/["'“”„‘’`]+/g, '').replace(/[@&ХхXx\s]+$/, '').replace(/\s+[еeфбВ]$/, '').trim();
  if (g.title && g.title === g.title.toUpperCase()) g.title = g.title.charAt(0) + g.title.slice(1).toLowerCase();
}
// merge exact/near duplicate recipes (same post screenshotted twice)
for (let i = 0; i < groups.length; i++) {
  const A = groups[i]; if (A.dupOf) continue;
  const setA = new Set(A.lines.map(norm).filter(x => x.length >= 12));
  if (setA.size < 3) continue;
  for (let j = i + 1; j < groups.length; j++) {
    const B = groups[j]; if (B.dupOf) continue;
    const lb = B.lines.map(norm).filter(x => x.length >= 12);
    if (lb.length < 3) continue;
    const hit = lb.filter(x => setA.has(x)).length;
    if (hit / lb.length >= 0.7) { B.dupOf = A; A.files.push(...B.files.filter(f => !A.files.includes(f))); }
  }
}
for (let i = groups.length - 1; i >= 0; i--) if (groups[i].dupOf) groups.splice(i, 1);
// fuzzy duplicates: word-set containment
const wordsOf = g => new Set(g.lines.join(' ').toLowerCase().replace(/ё/g, 'е').match(/[а-яa-z]{4,}/g) || []);
for (const g of groups) if (!g.dupOf) g.words = wordsOf(g);
for (let i = 0; i < groups.length; i++) {
  const A = groups[i]; if (A.dupOf) continue;
  for (let j = i + 1; j < groups.length; j++) {
    const B = groups[j]; if (B.dupOf) continue;
    const [S, L] = A.words.size <= B.words.size ? [A.words, B.words] : [B.words, A.words];
    if (S.size < 25) continue;
    let inter = 0; for (const w of S) if (L.has(w)) inter++;
    if (inter / S.size >= 0.85) {
      // keep the more complete text at the earlier position
      if (B.lines.length > A.lines.length) { A.lines = B.lines; A.segs = B.segs; A.words = B.words; A.paras = B.paras; if (!titles[A.id] && (titles[B.id] || B.title)) A.title = B.title; }
      A.files.push(...B.files.filter(f => !A.files.includes(f)));
      B.dupOf = A;
    }
  }
}
for (let i = groups.length - 1; i >= 0; i--) if (groups[i].dupOf) groups.splice(i, 1);
// drop junk groups (only a music/location line, etc.) unless explicitly titled
for (let i = groups.length - 1; i >= 0; i--) {
  const g = groups[i];
  const chars = g.paras.join('').length;
  if (excl.has('G' + g.id) || (!titles[g.id] && (g.paras.length < 3 && chars < 90))) {
    if (!excl.has('G' + g.id) && i > 0) { const p = groups[i - 1]; p.files.push(...g.files.filter(f => !p.files.includes(f))); }
    groups.splice(i, 1);
  }
}

const mode = process.argv[2] || 'list';
if (mode === 'list') {
  const [a, b] = (process.argv.slice(3).map(Number));
  groups.forEach((g, n) => {
    if (a !== undefined && (n < a || n > b)) return;
    const first = g.paras.slice(0, 3).map(x => x.slice(0, 50)).join(' / ');
    console.log(`${n + 1}\t${g.id}\t${g.title || '???'}\t|| ${first}`);
  });
  console.error('groups:', groups.length, 'no title:', groups.filter(g => !g.title).length);
}
if (mode === 'untitled') {
  const [a, b] = process.argv.slice(3).map(Number);
  groups.filter(g => !g.title).slice(a, b).forEach(g => console.log(`${g.id} | ${g.paras.slice(0, 7).map(x => x.slice(0, 38)).join(' / ')}`));
}
if (mode === 'titles') {
  groups.forEach(g => { if (g.title) console.log(`${g.id}\t${g.title}`); });
}
if (mode === 'peek') {
  const ids = new Set(process.argv.slice(3));
  groups.filter(g => ids.has(g.id)).forEach(g => console.log(`${g.id} [${g.title}] ${g.paras.slice(0, 7).map(x => x.slice(0, 34)).join(' / ')}`));
}
if (mode === 'suspicious') {
  const SUS = /(•|смотреть|шаблон|не нравится|перейти|^[a-z]|\?|!|если|хочу|подпиш|^рецепт\b|^это\b|^как\b|^вот\b|^сегодня|^так\b|^а\b|^но\b|^не\b|^я\b|^ну\b|^очень вкусн|^самый вкусн|^обязательно|^ловите|^держите|^забирай)/i;
  const BADEND = /\s(с|и|в|на|для|от|по|без|который|которые|что|чтобы|не|из|к|о|а|но|или|под|как|это|же|за|можно|очень|если|рецепт)$/i;
  groups.filter(g => !titles[g.id] && g.title && (g.title.length > 38 || SUS.test(g.title) || BADEND.test(g.title)))
    .forEach(g => console.log(`${g.id} [${g.title}] ${g.paras.slice(0, 6).map(x => x.slice(0, 36)).join(' / ')}`));
}
if (mode === 'write') {
  const outPath = process.argv[3];
  const L = [];
  L.push('РЕЦЕПТЫ');
  L.push(`Собрано из ${new Set(groups.flatMap(g => g.files)).size} скриншотов папки «Рецепты». Текст распознан автоматически (OCR) —`);
  L.push('возможны опечатки в цифрах и отдельных словах; под каждым рецептом указаны исходные скриншоты для сверки.');
  L.push('');
  groups.forEach((g, n) => {
    L.push('='.repeat(70));
    L.push(`${n + 1}. ${g.title || 'Без названия'}`);
    L.push('='.repeat(70));
    L.push(...g.paras);
    L.push('');
    L.push(`[Скриншоты: ${g.files.join(', ')}]`);
    L.push('');
  });
  fs.writeFileSync(outPath, '﻿' + L.join('\r\n'), 'utf8');
  console.log('written', groups.length, 'recipes to', outPath);
}
module.exports = { groups };
