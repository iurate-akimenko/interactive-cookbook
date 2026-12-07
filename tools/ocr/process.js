// Clean OCR lines, split screenshots into post segments, classify segment boundaries.
// Input: <work>/all.json from merge.js. Used as a module by build.js; can also be run for review:
//   node process.js stats | show <rec...> | pairs <from> <to> [classes]
const fs = require('fs');
const path = require('path');
const WORK = process.env.OCR_WORK || path.join(__dirname, 'work');
const recs = JSON.parse(fs.readFileSync(path.join(WORK, 'all.json'), 'utf8'));

// map Cyrillic lookalikes to Latin (for UI matching only)
const LAT = { 'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'к': 'k', 'і': 'i', 'І': 'I', 'т': 't', 'в': 'b', 'м': 'm', 'н': 'h', 'А': 'A', 'Е': 'E', 'О': 'O', 'Р': 'P', 'С': 'C', 'У': 'Y', 'Х': 'X', 'К': 'K', 'Т': 'T', 'В': 'B', 'М': 'M', 'Н': 'H', 'l': 'l', 'ѕ': 's', 'ј': 'j' };
const latin = s => s.replace(/[а-яА-ЯіІѕј]/g, ch => LAT[ch] || ch);

const MONTHS = 'января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря|january|february|march|april|may|june|july|august|september|october|november|december';
const NUM = '[\\dЗзОоOo][\\dЗзОоOo\\s.,/]*';
const LIKES_RE = new RegExp(`^(${NUM}\\s*(тыс\\.?|k|к)?\\s*(likes?|iikes?|iike|ilkes?|ilke|views?|просмотр\\S*|отметок.*)|нравится:?\\s*${NUM}.*|view [li]i?kes|liked by .*|нравится .* и (ещ[её] )?.*)\\s*$`, 'i');
const DATE_RE = new RegExp(`^\\d{1,2}\\s+(${MONTHS})(\\s+\\d{4}\\s*г?\\.?)?$|^\\d+\\s*(days?|hours?|weeks?|minutes?|дн\\S*|час\\S*|нед\\S*|мин\\S*)\\s*(ago|адо|назад)\\s*$|^(вчера|сегодня)$|^(${MONTHS})\\s+\\d{1,2}(,\\s*\\d{4})?$`, 'i');
const DATE2_RE = new RegExp(`^\\d{1,2}\\s+(${MONTHS})(\\s+\\d{4}\\s*г?\\.?)?\\s*[•·.]`, 'i');
const CUT_RE = [/(view|vlew|viеw) a\S* .*comments?/i, /^\S{0,2}\s*(view|vlew) a[l1I]{2}/i, /(посмотреть|смотреть) (все|ещ[её]).*коммент/i, /добавьте комментарий/i, /введите комментарий/i, /^add a comment/i, DATE_RE, DATE2_RE, /так как вы смотрели/i];
const HEADER_RE = /^([a-z0-9._]{3,})\s*[•·.]?\s*(подписаться|follow|foiiow|fo[il1|]{2}ow|подписки|following)\b.*$/i;
const DROP_RE = [
  /^(подписаться|подписки|follow|foiiow|fo[il1]{2}ow|following|reels|ree[il]s|реклама|sponsored|друзья|комментарии|instagram|ещ[её]|more|ответить|reply|перевести|see translation|показать перевод|посмотреть перевод|скрыть перевод|оригинальное аудио|original audio|изменить|аудио|audio)$/i,
  /\.\.\.\s*(more|ещ[её])$/i,
  /рекомендуемые\s*\S*\s*(публ|\.\.\.)/i,
  /ранние публикации/i,
  /^\S{0,2}\s*все публикации/i,
  /не интересует|^\S{0,3}\s*интересует$/i,
  /оригинальн\S* (аудио|аудиодорожка)|original audio/i,
  /^\d+\s*(тыс\.|млн)?\s*$/,
  /^\d+[,.]\d+\s*(тыс\.|млн|k)\s*$/i,
  /^[\d\s.,]+\s*%?\s*$/,
  /^\S{0,4}(stag|nstag|nbtay|n\.st|yvst|vstag)\S*$/i,
  /^\S*\s?(stag\S*a\S*m|stagaa\S*|stag\.'t\S*)$/i,
  /^[ОO0Q]?\s*(https?:\/\/)?[\w\-.]+\.(com|ru|net|org|рф|ua|by|kz|me|info|club|tv|su|io)(\/\S*)?\s*\S{0,6}$/i,
  /^[ОO]\s+[\w\-.]+\.(com|ru|net|org|рф|ua|by|kz|me|info|club|tv|su|io|сот|теп|ги)\b/i,
  /^[ОO]\s+google\.com/i,
  /^[ОO]\s+\S+\.\S+$/,
  /^\S{0,2}\s*комментарии$/i,
  /опубликовать$/i,
  /комментарии к этой публикации ограничены/i,
  /потому что вы поставили/i,
  /^использовать приложение$/i,
  /объявление закрыто/i,
  /^заблокировано/i,
  /^отправить сообщение$/i,
  /^\d{1,2}:\d{2}\s*\/\s*\d{1,2}(:\d{2})?$/,
  /^(open|открыть)( в приложении| app)?$/i,
  /^(смотреть|watch) (ещ[её]|more)/i,
  /^(поделиться|share|save|сохранить|like|dislike|remix|ремикс)$/i,
  /^[ПAАВB]\s+\S.{0,50}•\s*\S.{0,40}$/, // music line "П artist • song"
  /^[ПAАВB]\s+(аудио|audio)$/i,
  /^\S{0,2}\s*подписчики:/i, /подписаны .* и ещ[её]/i, /^отправить в чат$/i, /введите комментарий/i,
  /^комментарии\s+[\d,.]+/i, /^shorts$/i, /главная\s+подписки/i, /^рекомендуемое$/i, /^\S{0,3}\s*[—-]?\s*reels$/i,
  /автор шаблона/i, /^\S{0,3}\s*(в эфире|покупки|одписки)\b/i, /^отметки «?нравится»?/i,
  // ads / site chrome
  /^РЕКЛАМА\b/, /реклама\s*[•·]/i, /^реклама\s*\S{0,3}\s*\S?$/i, /магнит/i, /\bMETRO\b/, /клик15/i, /промокод/i, /^ПЕРЕЙТИ$/, /^скачать\s+открыть$/i,
  /^МОЛОКО,?$/, /^СЫРЫ И ТВОРОГ$/, /на дачу/i, /^от 30 минут$/, /к вашему дому/i, /^перейти\b/i, /пропустить\s*\d*$/i, /lorealprof/i,
  /^готовим$/i, /^дома$/i, /присоединяйся к нам/i, /^не сейчас$/i, /подпишитесь на уведомления/i, /согласие на обработку/i, /^хорошо$/i,
  /приложение сайта/i, /разблокируйте умную кухню/i, /поиск рецептов\s+помощник/i, /^\S*\s*установить$/i,
  // instagram 2024+ ui
  /оставьте комментарий для/i, /вас интересует эта публикация/i, /threads/i, /рекомендации для вас/i, /^\d+\s*(дн|нед|ч|мин|мес)\.?\s*[•·]\s*автор/i,
  /^\S{0,2}\s*watch (more reels|again)/i, /отправил\(-а\)/i, /^создать общий/i, /^ответить\s+показать перевод/i, /^показать перевод/i,
  /^\S{0,2}\s*[\d\s.,]+\s*тыс\.?\s*$/i, /^меньше$/i, /^М\s?еН[ЬЪ][ШИ]\S*$/,
  /^[Э9]\s+[A-ZА-ЯЁ][^\d]{2,45}$/, // location pin
  /^\d+\s*(часов|часа|час|дней|дня|день|недел\S*|минут\S*)\s+назад/i,
  /^\d+\s*(day|days|week|weeks|hour|hours)\s+ago/i,
  /^\S{0,3}\s*reels\s*[—-]?\s*\S{0,2}друзья$/i, /^\S{0,3}\s*reels\b.{0,12}$/i, /^смотреть другие видео/i,
];

function alnumCount(s) { return (s.match(/[A-Za-zА-Яа-яЁё0-9]/g) || []).length; }

// Light fixes of typical OCR errors in numbers ("З" for 3, "о" for 0, "1 5" for 15, "0/0" for %), emoji remnants.
function fixText(t) {
  let s = t.replace(/\s+/g, ' ').trim();
  s = s.replace(/(^|[\s(\-—–:+=])З(?=\s*(?:[,.]\d|\d|ст\.?|ч\.|шт|г\b|гр|кг|мл|л\b|%|-|—|\)|\.|x|х\b|минут|мин|час|раз|яйц|ложк|стакан|зуб|см\b|ш|с\b))/g, '$13');
  s = s.replace(/(\d)З/g, '$13').replace(/З(\d)/g, '3$1');
  s = s.replace(/(^|[\s(\-—–:+=])([1-9З])\s?([оОoO]{1,2})(?=\s?(г|гр|грамм|мл|кг|мин|минут|%|\s|$|[,.;)]))/g, (m, p, d, z) => p + (d === 'З' ? '3' : d) + '0'.repeat(z.length));
  s = s.replace(/(\d)([оОoO]{1,2})(\d)/g, (m, a, z, b) => a + '0'.repeat(z.length) + b);
  s = s.replace(/(^|[\s(\-—–:+=•*'"])([1-9З])\s?([оОoO0]{1,2})\s?(г|гр|мл|кг|грамм)(?=[\s.,;:)\-—]|$)/gi, (m, p, d, z, u) => p + (d === 'З' ? '3' : d) + '0'.repeat(z.length) + ' ' + u.toLowerCase());
  s = s.replace(/(^|[^\d,.\/])1 (\d{1,2})(?=\s?(%|мин|минут|г\b|гр|грамм|мл|л\b|шт|°|градус|см|ст\b|ст\.|ч\.|кг|сек|час|\)|$))/g, '$11$2');
  s = s.replace(/(\d) (0{1,2})(?=\s?(г|гр|мл|кг)\b)/g, '$1$2');
  s = s.replace(/(^|[^\d,.\/])1 (00?)(?!\d)/g, '$11$2');
  s = s.replace(/\b1 (\d{2})(?=\s?(г|гр|мл|кг|°|градус))/g, '1$1');
  s = s.replace(/\b(\d{1,2})0\/0(?!\d)/g, '$1%');
  s = s.replace(/^[еeфбЬ]\s?(?=[А-ЯЁ])/, '');
  s = s.replace(/\s*[хХxX](\s[хХxX])+\s*$/, '');
  s = s.replace(/([а-яё.)])[хХ]\s[хХ]$/, '$1');
  s = s.replace(/([.!)])[хХxXеe@ф]$/, '$1');
  s = s.replace(/\s*М\s?еН[ЬЪ][ШИ]\S*$/, '').replace(/\s*(\.\.\.|…)\s*(more|ещ[её])$/i, '');
  s = s.replace(/[хХ]{2,3}(?=[А-ЯЁ])/g, '\n').replace(/([а-яё]{3,})[хХ]\s?\n/g, '$1\n');
  return s.split('\n').map(x => x.trim()).filter(Boolean).join('\n');
}

function isUser(tok) { return /^[a-z0-9._]{3,}$/i.test(tok) && /[a-z]/i.test(tok); }

// Split one screenshot into segments: a new segment starts at a post header ("username Follow") or a likes line.
function segmentRecord(r) {
  let lines = Array.isArray(r.lines) ? r.lines.slice() : (r.lines ? [r.lines] : []);
  const H = r.hgt || 2280, W = r.w || 1080;
  lines = lines.filter(l => !(l.y < 85 && l.h < 50));                   // status bar
  lines = lines.filter(l => !(l.x > W * 0.82 && alnumCount(l.t) <= 8)); // counters on the right
  lines = lines.filter(l => !(l.y > H - 160 && alnumCount(l.t) <= 4));  // bottom navigation
  lines.sort((a, b) => (a.y - b.y) || (a.x - b.x));
  const rows = [];
  for (const l of lines) {
    const prev = rows[rows.length - 1];
    if (prev && Math.abs(prev.y - l.y) < 12 && l.x > prev.x) { prev.t += ' ' + l.t; continue; }
    rows.push({ ...l });
  }
  { const hs = rows.map(r => r.h).sort((a, b) => a - b); const medH = hs[Math.floor(hs.length / 2)] || 30;
    rows.forEach((r, k) => { r.medH = medH; r.isTop = k === 0 || (k === 1 && rows[0].y < 120); r.isBottom = k === rows.length - 1; }); }
  const segs = [];
  let cur = { header: false, user: null, likes: false, lines: [], cap: null, endMark: false };
  segs.push(cur);
  let skip = false;
  const newSeg = (user) => { cur = { header: true, user, likes: false, lines: [], cap: null, endMark: false }; segs.push(cur); skip = false; };
  for (const row of rows) {
    const t = row.t.trim();
    const tl = latin(t);
    const hm = t.match(HEADER_RE) || tl.match(HEADER_RE) || t.match(/^([a-z0-9._]{3,})\s*[•·.]?\s*подписаться\b/i);
    if (hm) { newSeg(t.split(/[\s•]/)[0]); continue; }
    if (LIKES_RE.test(tl) || LIKES_RE.test(t)) {
      if (skip || cur.likes) newSeg(null);
      cur.likes = true; cur.header = true; continue;
    }
    if (CUT_RE.some(re => re.test(tl) || re.test(t))) { skip = true; cur.endMark = true; continue; }
    if (skip) continue;
    if (DROP_RE.some(re => re.test(t) || re.test(tl))) continue;
    if (alnumCount(t) <= 2) continue;
    const toks = t.split(/\s+/);
    if (toks.length >= 2 && toks.filter(x => x.startsWith('#')).length / toks.length >= 0.5) continue;
    if (toks.length === 1 && isUser(t) && !/[а-яё]/i.test(t) && t.length >= 5 && /[._\d]/.test(t)) { if (!cur.lines.length) cur.user = cur.user || t; continue; }
    { const letters = (t.match(/[A-Za-zА-Яа-яЁё]/g) || []).length, digits = (t.match(/\d/g) || []).length; if (letters <= 1 && digits >= 3 && !/\d\s*\/\s*\d/.test(t) && !/\d\s*[-–—]\s*\d/.test(t)) continue; }
    if (/^\/amp\/|^1000\.(тепи|menu|теп)|^cookpad\b|найти рецепт за \d|присоединиться$/i.test(t)) continue;
    if (!process.env.NOCROP && (row.isTop || row.isBottom) && row.h < row.medH * 0.62) continue; // line cut off by the screen edge
    let text = t;
    // caption start "username text" right after likes line (or as first line of a header segment)
    if (cur.header && !cur.cap && isUser(toks[0]) && toks.length > 1 && /[а-яёА-ЯЁ]/.test(t)) {
      cur.user = cur.user || toks[0];
      text = t.slice(toks[0].length).trim();
      cur.cap = text;
    } else if (!cur.header && !cur.lines.length && segs.length === 1 && isUser(toks[0]) && toks.length > 2 && /[а-яёА-ЯЁ]/.test(t) && /[._\d]/.test(toks[0])) {
      // caption start at very top of screenshot (header scrolled off)
      cur.user = toks[0]; cur.captionTop = true; text = t.slice(toks[0].length).trim(); cur.cap = text;
    }
    for (const f of fixText(text).split('\n')) if (alnumCount(f) > 2) cur.lines.push(f);
  }
  return segs.filter((s, k) => s.lines.length || k === 0).map((s, k) => ({ ...s, rec: r.i, k }));
}

function norm(s) { return s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, ''); }
function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j), cur = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
function similar(a, b) {
  const x = norm(a), y = norm(b);
  if (!x.length || !y.length) return false;
  if (x === y) return true;
  const L = Math.max(x.length, y.length);
  if (L < 6) return false;
  if (Math.abs(x.length - y.length) / L > 0.3) return false;
  return lev(x, y) / L <= 0.2;
}
// Find how many leading lines of B duplicate text already in A (scroll overlap / repeated caption).
function overlap(A, B) {
  let best = { skip: 0, k: 0, chars: 0 };
  const tailStart = Math.max(0, A.length - 60);
  for (let j = 0; j <= Math.min(4, B.length - 1); j++) {
    for (let p = A.length - 1; p >= tailStart; p--) {
      if (!similar(A[p], B[j])) continue;
      let k = 1; while (p + k < A.length && j + k < B.length && similar(A[p + k], B[j + k])) k++;
      const chars = B.slice(j, j + k).reduce((s, x) => s + norm(x).length, 0);
      const reachesEnd = p + k === A.length;
      if ((k >= 2 || chars >= 20) && (reachesEnd || k >= 3) && chars > best.chars) best = { skip: j + k, k, chars, reachesEnd };
    }
  }
  return best;
}

function ts(key) {
  const y = +key.slice(0, 4), mo = +key.slice(4, 6) - 1, d = +key.slice(6, 8), h = +key.slice(8, 10), mi = +key.slice(10, 12), s = +key.slice(12, 14);
  return Date.UTC(y, mo, d, h, mi, s) / 1000;
}

const END_RE = /(^|\s)(автор|author|by:|ву:|repost|рецепт от|за рецепт|спасибо (автору|за)|video:|видео:)|приятного\s*(вам\s*)?(аппетит|чаепит)|наслаждай|bon app|#\S+$/i;
const START_RE = /^\W{0,3}(ингредиенты|ингридиенты|что нужно|нам понадобится|тебе понадобится|понадобится|для теста|тесто:|продукты|состав|рецепт)/i;

// Build segment list with per-segment metadata
const SEGS = [];
for (const r of recs) {
  const segs = segmentRecord(r);
  for (const s of segs) { s.key = r.key; s.app = r.app; s.name = r.name; SEGS.push(s); }
}
// Boundary classes: 'J' continues the previous recipe, 'N' starts a new one, 'J?' / '?' were reviewed by hand (overrides.txt).
let lastNE = null;
for (let n = 0; n < SEGS.length; n++) {
  const s = SEGS[n];
  const p = lastNE;
  s.idx = n;
  s.prevIdx = p ? p.idx : -1;
  s.gap = p ? Math.round((ts(s.key) - ts(p.key)) / 60) : 99999;
  if (s.lines.length) lastNE = s;
  s.ov = p && p.lines.length && s.lines.length ? overlap(p.lines, s.lines) : { skip: 0, k: 0, chars: 0 };
  const sameUser = p && s.user && p.user && norm(s.user) === norm(p.user);
  const sameCap = p && s.cap && p.cap && similar(s.cap, p.cap);
  const shared = p ? s.lines.filter(l => norm(l).length >= 15 && p.lines.some(q => similar(q, l))).length : 0;
  s.shared = shared;
  if (!p) s.cls = 'N';
  else if (!s.lines.length) s.cls = 'J';
  else if (s.k > 0) { // segment that starts at a header inside a screenshot -> new post (unless same post as previous)
    s.cls = (sameCap || (s.ov.k && s.ov.chars >= 40) || (sameUser && shared >= 1 && s.gap <= 3)) ? 'J' : (sameUser && s.gap <= 3 ? '?' : 'N');
  } else if (s.gap > 15 || s.app !== p.app) s.cls = 'N';
  else if (s.ov.k && s.ov.chars >= 25) s.cls = 'J';
  else if (sameCap || (sameUser && shared >= 1)) s.cls = 'J';
  else if (s.header) s.cls = sameUser ? '?' : 'N';
  else if (s.captionTop) s.cls = sameUser ? '?' : 'N';
  else {
    const prevEnd = p.endMark || (p.lines.length && END_RE.test(p.lines[p.lines.length - 1]));
    const curStart = s.lines.slice(0, 3).some(l => START_RE.test(l));
    if (prevEnd && curStart) s.cls = 'N';
    else if (!prevEnd && !curStart) s.cls = 'J?';
    else s.cls = '?';
  }
}

module.exports = { SEGS, norm, similar, overlap, alnumCount, END_RE, START_RE };

if (require.main === module) {
  const mode = process.argv[2];
  if (mode === 'stats') {
    const cnt = {}; for (const s of SEGS) cnt[s.cls] = (cnt[s.cls] || 0) + 1;
    console.log('segments', SEGS.length, cnt);
  }
  if (mode === 'show') {
    const ids = process.argv.slice(3).map(Number);
    for (const s of SEGS.filter(x => ids.includes(x.rec))) {
      console.log(`=== ${s.rec}.${s.k} [${s.cls}] u=${s.user || ''} g${s.gap}`);
      console.log(s.lines.map(l => '  ' + l.slice(0, 90)).join('\n'));
    }
  }
  if (mode === 'pairs') {
    const [a, b] = process.argv.slice(3, 5).map(Number);
    const filt = process.argv[5] ? new Set(process.argv[5].split(',')) : null;
    for (const s of SEGS.filter(x => x.rec >= a && x.rec <= b)) {
      if (filt && !filt.has(s.cls)) continue;
      const p = SEGS[s.prevIdx];
      const id = `${s.rec}.${s.k}`;
      console.log(`## ${id} [${s.cls}] g${s.gap > 999 ? '∞' : s.gap} ${s.app.slice(0, 4)}${s.ov.k ? ' OV' + s.ov.k : ''}${s.header ? ' H' : ''} u=${s.user || ''}/${p ? p.user || '' : ''}`);
      if (p) console.log('   prev… ' + p.lines.slice(-2).map(x => x.slice(0, 70)).join(' / '));
      console.log('   cur:  ' + s.lines.slice(s.ov.skip, s.ov.skip + 3).map(x => x.slice(0, 70)).join(' / '));
    }
  }
}
