import { toPng } from 'html-to-image';

const CARD_SIZE = { width: 1080, height: 1920 };
const COMPATIBILITY_CARD_SIZE = { width: 1080, height: 1440 };
const FONT_SANS = '"NotoSansKRLocal", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const FONT_STACK = FONT_SANS;
const ELEMENT_COLORS = { 목: '#4f8b66', 화: '#d66b55', 토: '#bd9851', 금: '#8c9ba6', 수: '#577da2' };
let zodiacFontsPromise;
const LOCAL_FONT_FACES = [
  { family: 'Do Hyeon', url: '/fonts/DoHyeon-Regular.ttf', weight: '400' },
  { family: 'JuaLocal', url: '/fonts/Jua-Regular.ttf', weight: '400' },
  { family: 'NotoSerifKRLocal', url: '/fonts/NotoSerifKR-Korean-Variable.woff2', weight: '700 900', unicodeRange: 'U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF' },
  { family: 'NotoSerifKRLocal', url: '/fonts/NotoSerifKR-Latin-Variable.woff2', weight: '700 900', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'NotoSansKRLocal', url: '/fonts/NotoSansKR-Korean-Variable.woff2', weight: '500 700', unicodeRange: 'U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF' },
  { family: 'NotoSansKRLocal', url: '/fonts/NotoSansKR-Latin-Variable.woff2', weight: '500 700', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
];

function ensureZodiacFonts() {
  if (!document.fonts || typeof FontFace === 'undefined') return Promise.resolve();
  if (!zodiacFontsPromise) zodiacFontsPromise = (async () => {
    await Promise.all(LOCAL_FONT_FACES.map(async ({ family, url, weight, unicodeRange }) => {
      const face = new FontFace(family, `url("${url}")`, { weight, ...(unicodeRange ? { unicodeRange } : {}) });
      document.fonts.add(await face.load());
    }));
    await Promise.all([
      document.fonts.load('400 40px "Do Hyeon"'),
      document.fonts.load('400 56px "JuaLocal"'),
      document.fonts.load('900 128px "NotoSerifKRLocal"'),
      document.fonts.load('500 38px "NotoSansKRLocal"'),
      document.fonts.load('700 36px "NotoSansKRLocal"'),
    ]);
    await document.fonts.ready;
  })();
  return zodiacFontsPromise;
}
const ZODIAC_IMAGE_BY_EMOJI = { '🐭': 'rat', '🐮': 'ox', '🐯': 'tiger', '🐰': 'rabbit', '🐉': 'dragon', '🐍': 'snake', '🐴': 'horse', '🐑': 'sheep', '🐵': 'monkey', '🐔': 'rooster', '🐶': 'dog', '🐷': 'pig' };
const ZODIAC_IMAGE_BY_NAME = { 쥐: 'rat', rat: 'rat', 소: 'ox', ox: 'ox', 호랑이: 'tiger', tiger: 'tiger', 토끼: 'rabbit', rabbit: 'rabbit', 용: 'dragon', dragon: 'dragon', 뱀: 'snake', snake: 'snake', 말: 'horse', horse: 'horse', 양: 'sheep', sheep: 'sheep', goat: 'sheep', 원숭이: 'monkey', monkey: 'monkey', 닭: 'rooster', rooster: 'rooster', 개: 'dog', dog: 'dog', 돼지: 'pig', pig: 'pig' };

async function loadZodiacImage(data) {
  const label = String(data.subtitle || data.title || '').trim().toLowerCase();
  const name = ZODIAC_IMAGE_BY_EMOJI[data.emoji] || Object.entries(ZODIAC_IMAGE_BY_NAME).find(([sign]) => label.includes(sign))?.[1];
  if (!name) return null;
  try {
    const image = new Image();
    const loaded = new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
    image.src = new URL(`/images/zodiac/${name}.png`, document.location.origin).href;
    if (image.decode) await image.decode(); else await loaded;
    return image;
  } catch { return null; }
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  if (ctx.roundRect) { ctx.roundRect(x, y, width, height, radius); return; }
  const r = Math.min(radius, width / 2, height / 2);
  ctx.moveTo(x + r, y); ctx.lineTo(x + width - r, y); ctx.arcTo(x + width, y, x + width, y + r, r);
  ctx.lineTo(x + width, y + height - r); ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
  ctx.lineTo(x + r, y + height); ctx.arcTo(x, y + height, x, y + height - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = [...String(text || '')];
  let line = '', lines = [];
  for (const character of words) {
    const next = line + character;
    if (line && ctx.measureText(next).width > maxWidth) { lines.push(line); line = character; }
    else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) lines = [...lines.slice(0, maxLines - 1), `${lines[maxLines - 1].slice(0, -1)}…`];
  lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
  return lines.length;
}

// Coordinates are measured against the 1080 × 1920 zodiac template. Keep
// overlays here so the supplied artwork remains the only source of shapes.
export const ZODIAC_CARD_LAYOUT = Object.freeze({
  badge: { x: 250, y: 127, width: 580, height: 100 },
  date: { x: 80, y: 278, width: 920, height: 150 },
  sign: { x: 350, y: 449, width: 380, height: 115 },
  score: { x: 82, y: 770, width: 330, height: 130 },
  summary: { x: 475, y: 645, width: 500, height: 185 },
  detail: { x: 475, y: 845, width: 500, height: 150 },
  keywords: [
    { x: 100, y: 1072, width: 300, height: 88 },
    { x: 390, y: 1072, width: 300, height: 88 },
    { x: 680, y: 1072, width: 300, height: 88 },
  ],
  portrait: { x: 282, y: 1218, width: 516, height: 516 },
  watermark: { x: 0, y: 1800, width: 1080, height: 60 },
});

function zodiacPosition({ x, y, width, height }) {
  return `--x:${x}px;--y:${y}px;--w:${width}px;--h:${height}px`;
}

const ZODIAC_CARD_CSS = `
@font-face{font-family:"Do Hyeon";src:url("/fonts/DoHyeon-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:JuaLocal;src:url("/fonts/Jua-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.unse-zodiac-card,.unse-zodiac-card *{box-sizing:border-box}
.unse-zodiac-card{position:relative;width:1080px;height:1920px;overflow:hidden;background:#FBF7EF url("/images/zodiac-today-bg.png") center/100% 100% no-repeat;color:#1E140E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-overlay{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);display:flex;align-items:center;justify-content:center;text-align:center}
.unse-zodiac-card .z-badge,.unse-zodiac-card .z-date,.unse-zodiac-card .z-sign,.unse-zodiac-card .z-score,.unse-zodiac-card .z-summary{text-shadow:none;-webkit-font-smoothing:auto}
.unse-zodiac-card .z-badge{color:#fff;font:400 52px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;white-space:nowrap}
.unse-zodiac-card .z-date{color:#1E140E;font:400 132px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:normal;white-space:nowrap}
.unse-zodiac-card .z-sign{color:#0F4C3A;font:400 96px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:normal;white-space:nowrap}
.unse-zodiac-card .z-score{color:#4A230D;font:900 128px/1 NotoSerifKRLocal,"Noto Serif KR",serif;letter-spacing:normal}
.unse-zodiac-card .z-summary,.unse-zodiac-card .z-detail{word-break:keep-all;overflow-wrap:normal;white-space:normal;text-align:left;align-items:center;justify-content:flex-start}
.unse-zodiac-card .z-summary{color:#1A120E;font:700 50px/1.34 NotoSansKRLocal,"Noto Sans KR",sans-serif;letter-spacing:normal}
.unse-zodiac-card .z-detail{color:#2B2118;font:500 38px/1.2 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-pill{color:#1E140E;font:700 36px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.unse-zodiac-card .z-portrait{overflow:hidden;border-radius:50%;z-index:1}
.unse-zodiac-card .z-portrait img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center}
.unse-zodiac-card .z-portrait-fallback{width:100%;height:100%;display:grid;place-items:center;color:#332e28;font:300px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-watermark{color:#1E140E;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
`;

async function createZodiacHtmlCard(data, labels) {
  await ensureZodiacFonts();
  const sourceImage = await loadZodiacImage(data);
  const score = Math.max(0, Math.min(100, Number(data.score) || 0));
  const root = document.createElement('div');
  root.className = 'unse-zodiac-capture';
  root.style.cssText = 'position:fixed;left:-99999px;top:0;width:1080px;height:1920px;z-index:-1;pointer-events:none';
  root.innerHTML = `<style>${ZODIAC_CARD_CSS}</style>
    <article class="unse-zodiac-card">
      <div class="z-overlay z-badge" data-card-badge></div>
      <div class="z-overlay z-date" data-card-date></div>
      <div class="z-overlay z-sign" data-card-sign></div>
      <div class="z-overlay z-score" data-card-score-area><span data-card-score></span></div>
      <div class="z-overlay z-summary" data-card-summary></div>
      <div class="z-overlay z-detail" data-card-detail></div>
      <div class="z-overlay z-pill" data-card-keyword="0"></div><div class="z-overlay z-pill" data-card-keyword="1"></div><div class="z-overlay z-pill" data-card-keyword="2"></div>
      <div class="z-overlay z-portrait" data-card-portrait></div>
      <div class="z-overlay z-watermark" data-card-watermark></div>
    </article>`;
  const card = root.querySelector('.unse-zodiac-card');
  const position = (selector, layout) => { card.querySelector(selector).style.cssText = zodiacPosition(layout); };
  position('[data-card-badge]', ZODIAC_CARD_LAYOUT.badge);
  position('[data-card-date]', ZODIAC_CARD_LAYOUT.date);
  position('[data-card-sign]', ZODIAC_CARD_LAYOUT.sign);
  position('[data-card-score-area]', ZODIAC_CARD_LAYOUT.score);
  position('[data-card-summary]', ZODIAC_CARD_LAYOUT.summary);
  position('[data-card-detail]', ZODIAC_CARD_LAYOUT.detail);
  position('[data-card-watermark]', ZODIAC_CARD_LAYOUT.watermark);
  ZODIAC_CARD_LAYOUT.keywords.forEach((layout, index) => position(`[data-card-keyword="${index}"]`, layout));
  position('[data-card-portrait]', ZODIAC_CARD_LAYOUT.portrait);
  const setText = (selector, value) => { card.querySelector(selector).textContent = String(value ?? ''); };
  setText('[data-card-badge]', labels.badge);
  setText('[data-card-date]', data.title);
  setText('[data-card-sign]', data.subtitle || '');
  setText('[data-card-score]', score);
  setText('[data-card-summary]', data.summary || '');
  setText('[data-card-detail]', data.detail || '');
  setText('[data-card-watermark]', labels.watermark);
  (data.keywords || []).slice(0, 3).forEach((keyword, index) => {
    const text = String(keyword).trim();
    setText(`[data-card-keyword="${index}"]`, text.startsWith('#') ? text : `#${text}`);
  });
  const portrait = card.querySelector('[data-card-portrait]');
  if (sourceImage) {
    const image = document.createElement('img');
    image.alt = '';
    image.src = sourceImage.src;
    portrait.append(image);
  } else {
    const fallback = document.createElement('div');
    fallback.className = 'z-portrait-fallback';
    fallback.textContent = data.emoji || '☯';
    portrait.append(fallback);
  }
  document.body.append(root);
  try {
    await document.fonts.ready;
    await Promise.all([...card.querySelectorAll('img')].map(image => image.decode ? image.decode() : new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; })));
    await document.fonts.load('400 40px "Do Hyeon"');
    await document.fonts.load('400 56px "JuaLocal"');
    await document.fonts.load('900 128px "NotoSerifKRLocal"');
    await document.fonts.load('700 50px "NotoSansKRLocal"');
    await document.fonts.ready;
    const dataUrl = await toPng(card, { width: CARD_SIZE.width, height: CARD_SIZE.height, pixelRatio: 1, cacheBust: false });
    return await (await fetch(dataUrl)).blob();
  } finally {
    root.remove();
  }
}

// Coordinates are expressed in the 1080 × 1920 capture canvas. The supplied
// background is 1086 × 1448 (3:4), so it is kept at its native aspect ratio
// and aligned to the top; the card's warm base color extends the lower area.
export const COMPATIBILITY_CARD_LAYOUT = Object.freeze({
  background: { x: 0, y: 0, width: 1080, height: 1440 },
  badge: { x: 330, y: 111, width: 420, height: 98 },
  names: { x: 145, y: 265, width: 790, height: 110 },
  score: { x: 300, y: 414, width: 480, height: 106 },
  summary: { x: 158, y: 546, width: 764, height: 140 },
  elements: {
    first: {
      목: { x: 214, y: 734, width: 120, height: 120 },
      수: { x: 72, y: 824, width: 120, height: 120 },
      화: { x: 357, y: 824, width: 120, height: 120 },
      금: { x: 120, y: 971, width: 120, height: 120 },
      토: { x: 303, y: 971, width: 120, height: 120 },
    },
    second: {
      목: { x: 748, y: 734, width: 120, height: 120 },
      수: { x: 604, y: 824, width: 120, height: 120 },
      화: { x: 889, y: 824, width: 120, height: 120 },
      금: { x: 662, y: 971, width: 120, height: 120 },
      토: { x: 845, y: 971, width: 120, height: 120 },
    },
  },
  watermark: { x: 0, y: 1340, width: 1080, height: 52 },
});

const COMPATIBILITY_ELEMENT_ORDER = ['목', '수', '화', '금', '토'];
const COMPATIBILITY_ELEMENT_LABELS_EN = Object.freeze({ 목: 'Wood', 수: 'Water', 화: 'Fire', 금: 'Metal', 토: 'Earth' });
let compatibilityFontEmbedCssPromise;
const COMPATIBILITY_CARD_CSS = `
@font-face{font-family:JuaLocal;src:url("/fonts/Jua-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.compatibility-capture,.compatibility-capture *{box-sizing:border-box}
.compatibility-capture .compatibility-card{position:relative;width:1080px;height:1440px;overflow:hidden;background:#FFF8F3;color:#35191E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-bg{position:absolute;object-fit:cover;object-position:center center;transform:scale(1.14,1.02);transform-origin:center center}
.compatibility-capture .compatibility-card .c-text{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center}
.compatibility-capture .compatibility-card .c-badge{display:flex;align-items:center;justify-content:center;padding:0;color:#FFF9F3;font:400 56px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;text-align:center;white-space:nowrap}
.compatibility-capture .compatibility-card .c-names{justify-content:space-between;color:#35191E;font:400 76px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture .compatibility-card .c-name{display:block;width:340px;overflow:hidden;text-overflow:clip}
.compatibility-capture .compatibility-card .c-name:first-child{transform:translateX(30px)}
.compatibility-capture .compatibility-card .c-name:last-child{transform:translateX(-30px)}
.compatibility-capture .compatibility-card .c-heart{flex:0 0 70px;color:#E53935;font:700 76px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-score{gap:16px;color:#FFF9F3;font:400 64px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture .compatibility-card .c-score-number{margin:0 4px;color:#F5D033;font:900 84px/1 NotoSerifKRLocal,"Noto Serif KR",serif}
.compatibility-capture .compatibility-card .c-summary{left:50%;display:flex;align-items:center;justify-content:center;padding:0 22px;color:#251713;font:700 40px/1.34 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-align:center;word-break:keep-all;overflow-wrap:normal;transform:translateX(-50%)}
.compatibility-capture .compatibility-card .c-element{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;text-align:center;color:#261B14;font:700 36px/1.08 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-shadow:0 1px 1px rgba(255,255,255,.85);transform:translateY(6px)}
.compatibility-capture .compatibility-card .c-element-count{font:700 40px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-watermark{color:#0F4C3A;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture--en .compatibility-card .c-badge{font-size:38px;letter-spacing:0}
.compatibility-capture--en .compatibility-card .c-score{gap:10px;font-size:36px}
.compatibility-capture--en .compatibility-card .c-score-number{margin:0 2px;font-size:60px}
.compatibility-capture--en .compatibility-card .c-summary{padding:0 30px;font-size:27px;line-height:1.2;word-break:normal;overflow-wrap:normal}
.compatibility-capture--en .compatibility-card .c-element-label{font-size:19px;line-height:1.05;white-space:nowrap}
.compatibility-capture--en .compatibility-card .c-element-count{font-size:32px}
`;

function layoutStyle(layout) {
  return `left:${layout.x}px;top:${layout.y}px;width:${layout.width}px;height:${layout.height}px`;
}

function compatibilityElementCount(elements, key) {
  const aliases = { 목: 'wood', 화: 'fire', 토: 'earth', 금: 'metal', 수: 'water' };
  return Number(elements?.[key] ?? elements?.[aliases[key]] ?? 0);
}

async function fontDataUrl(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load share-card font: ${path}`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error(`Could not embed share-card font: ${path}`));
    reader.readAsDataURL(blob);
  });
}

function getCompatibilityFontEmbedCSS() {
  if (!compatibilityFontEmbedCssPromise) compatibilityFontEmbedCssPromise = (async () => {
    const [jua, sansKorean, sansLatin, serifKorean, serifLatin] = await Promise.all([
      fontDataUrl('/fonts/Jua-Regular.ttf'),
      fontDataUrl('/fonts/NotoSansKR-Korean-Variable.woff2'),
      fontDataUrl('/fonts/NotoSansKR-Latin-Variable.woff2'),
      fontDataUrl('/fonts/NotoSerifKR-Korean-Variable.woff2'),
      fontDataUrl('/fonts/NotoSerifKR-Latin-Variable.woff2'),
    ]);
    return `
@font-face{font-family:JuaLocal;src:url("${jua}") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSansKRLocal;src:url("${sansKorean}") format("woff2");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("${sansLatin}") format("woff2");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSerifKRLocal;src:url("${serifKorean}") format("woff2");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("${serifLatin}") format("woff2");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
`;
  })();
  return compatibilityFontEmbedCssPromise;
}

function formatCompatibilityName(name) {
  const value = String(name ?? '');
  return /^[가-힣]{3}$/.test(value) ? `${value[0]} ${value.slice(1)}` : value;
}

async function createCompatibilityHtmlCard(data, labels) {
  await ensureZodiacFonts();
  const isEnglish = labels.points === 'pts';
  const root = document.createElement('div');
  root.className = isEnglish ? 'compatibility-capture compatibility-capture--en' : 'compatibility-capture';
  root.style.cssText = `position:fixed;left:-99999px;top:0;width:${COMPATIBILITY_CARD_SIZE.width}px;height:${COMPATIBILITY_CARD_SIZE.height}px;z-index:-1;pointer-events:none`;
  root.innerHTML = `<style>${COMPATIBILITY_CARD_CSS}</style><article class="compatibility-card">
    <img class="c-bg" alt="" src="/images/compatibility-card-bg.png">
    <div class="c-text c-badge" data-compat-badge></div>
    <div class="c-text c-names"><span class="c-name" data-compat-first></span><span class="c-heart" aria-hidden="true">♥</span><span class="c-name" data-compat-second></span></div>
    <div class="c-text c-score"><span data-compat-score-label></span><span class="c-score-number" data-compat-score></span><span data-compat-points></span></div>
    <div class="c-text c-summary" data-compat-summary></div>
    <div class="c-elements"></div>
    <div class="c-text c-watermark" data-compat-watermark></div>
  </article>`;

  const card = root.querySelector('.compatibility-card');
  const layout = COMPATIBILITY_CARD_LAYOUT;
  const place = (selector, box) => { card.querySelector(selector).style.cssText = layoutStyle(box); };
  place('.c-bg', layout.background);
  place('.c-badge', layout.badge);
  place('.c-names', layout.names);
  place('.c-score', layout.score);
  place('.c-summary', layout.summary);
  card.querySelector('.c-summary').style.left = '50%';
  place('.c-watermark', layout.watermark);
  const setText = (selector, value) => { card.querySelector(selector).textContent = String(value ?? ''); };
  setText('[data-compat-badge]', labels.badge || labels.compatibility);
  setText('[data-compat-first]', formatCompatibilityName(data.firstName));
  setText('[data-compat-second]', formatCompatibilityName(data.secondName));
  setText('[data-compat-score-label]', labels.score || '궁합');
  setText('[data-compat-score]', Math.max(0, Math.min(100, Number(data.score) || 0)));
  setText('[data-compat-points]', labels.points || '점');
  setText('[data-compat-summary]', data.summary || '');
  setText('[data-compat-watermark]', labels.watermark || '분초사주 | ifortuneguide.com');

  const elements = card.querySelector('.c-elements');
  for (const side of ['first', 'second']) {
    for (const key of COMPATIBILITY_ELEMENT_ORDER) {
      const position = layout.elements[side][key];
      const item = document.createElement('div');
      item.className = 'c-element';
      item.style.cssText = layoutStyle(position);
      item.innerHTML = `<span class="c-element-label"></span><span class="c-element-count"></span>`;
      item.children[0].textContent = isEnglish ? COMPATIBILITY_ELEMENT_LABELS_EN[key] : key;
      item.children[1].textContent = String(compatibilityElementCount(data[`${side}Elements`], key));
      elements.append(item);
    }
  }

  const firstName = card.querySelector('[data-compat-first]');
  const secondName = card.querySelector('[data-compat-second]');
  document.body.append(root);
  try {
    await Promise.all([
      document.fonts.load('400 76px "JuaLocal"'),
      document.fonts.load('900 84px "NotoSerifKRLocal"'),
      document.fonts.load('700 40px "NotoSansKRLocal"'),
    ]);
    await document.fonts.ready;
    for (const name of [firstName, secondName]) {
      let fontSize = 76;
      name.style.fontSize = `${fontSize}px`;
      while (name.scrollWidth > name.clientWidth && fontSize > 36) {
        fontSize -= 2;
        name.style.fontSize = `${fontSize}px`;
      }
    }
    const background = card.querySelector('.c-bg');
    if (background.decode) await background.decode();
    else await new Promise((resolve, reject) => { background.onload = resolve; background.onerror = reject; });
    await document.fonts.ready;
    const fontEmbedCSS = await getCompatibilityFontEmbedCSS();
    const dataUrl = await toPng(card, { width: COMPATIBILITY_CARD_SIZE.width, height: COMPATIBILITY_CARD_SIZE.height, pixelRatio: 1, cacheBust: false, fontEmbedCSS });
    return await (await fetch(dataUrl)).blob();
  } finally {
    root.remove();
  }
}

function drawFallback(ctx, type) {
  ctx.fillStyle = type === 'compatibility' ? '#FDF4F2' : '#FBF7EF';
  ctx.fillRect(0, 0, CARD_SIZE.width, CARD_SIZE.height);
  if (type === 'zodiac') return;
  ctx.strokeStyle = type === 'compatibility' ? '#d9a7a2' : '#aeb99c';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, CARD_SIZE.width - 76, CARD_SIZE.height - 76);
  ctx.lineWidth = 1;
  ctx.strokeRect(52, 52, CARD_SIZE.width - 104, CARD_SIZE.height - 104);
  ctx.fillStyle = type === 'compatibility' ? '#d9a7a2' : '#aeb99c';
  for (const [x, y] of [[85, 85], [995, 85], [85, 1835], [995, 1835]]) {
    ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
  }
}

async function drawBackground(ctx, type) {
  const path = type === 'compatibility' ? '/images/card-bg/gunghap-bg.png' : '/images/card-bg/saju-zodiac-bg.png';
  try {
    const image = new Image();
    const loaded = new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
    image.src = new URL(path, document.location.origin).href;
    if (image.decode) await image.decode(); else await loaded;
    ctx.save();
    try {
      ctx.filter = type === 'zodiac' ? 'contrast(1.15) saturate(1.18) brightness(0.97)' : 'none';
      ctx.drawImage(image, 0, 0, CARD_SIZE.width, CARD_SIZE.height);
    } finally { ctx.filter = 'none'; ctx.restore(); }
  } catch { drawFallback(ctx, type); }
}

function drawElements(ctx, elements = {}, centerX = 540, centerY = 1220, radius = 210) {
  const points = ['목', '화', '토', '금', '수'].map((key, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / 5;
    return { key, x: centerX + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
  });
  ctx.strokeStyle = '#927c68'; ctx.lineWidth = 8;
  for (let index = 0; index < points.length; index++) {
    const first = points[index], second = points[(index + 1) % points.length];
    ctx.beginPath(); ctx.moveTo(first.x, first.y); ctx.lineTo(second.x, second.y); ctx.stroke();
  }
  for (const point of points) {
    ctx.beginPath(); ctx.arc(point.x, point.y, 66, 0, Math.PI * 2);
    ctx.fillStyle = '#fffaf2'; ctx.fill(); ctx.strokeStyle = ELEMENT_COLORS[point.key]; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#423d36'; ctx.font = `700 42px ${FONT_STACK}`;
    ctx.textAlign = 'center'; ctx.fillText(point.key, point.x, point.y + 11);
    ctx.font = `600 30px ${FONT_STACK}`; ctx.fillText(String(elements[point.key] || 0), point.x, point.y + 46);
  }
}

async function drawCard(ctx, type, data, labels) {
  const accent = type === 'compatibility' ? '#a64d5a' : '#365b48';
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = accent; ctx.font = `700 48px ${FONT_STACK}`;
  roundedRect(ctx, 300, 145, 480, 96, 48); ctx.fillStyle = '#fffaf2'; ctx.fill();
  ctx.fillStyle = accent; ctx.fillText(labels.badge, 540, 207);


  if (type === 'compatibility') {
    ctx.fillStyle = '#332e28'; ctx.font = `700 88px ${FONT_STACK}`;
    ctx.textAlign = 'center'; ctx.fillText(data.firstName || '', 300, 405);
    ctx.fillStyle = '#E53935'; ctx.font = `700 78px ${FONT_STACK}`; ctx.fillText('♥', 540, 405);
    ctx.fillStyle = '#332e28'; ctx.font = `700 88px ${FONT_STACK}`; ctx.fillText(data.secondName || '', 780, 405);
    ctx.fillStyle = accent; ctx.font = `700 72px ${FONT_STACK}`;
    ctx.fillText(`${labels.score} ${data.score}${labels.points}`, 540, 555);
  } else if (type === 'today') {
    ctx.fillStyle = '#332e28'; ctx.font = `700 66px ${FONT_STACK}`;
    wrapText(ctx, data.title, 540, 360, 900, 80, 2);
    ctx.fillStyle = '#655d53'; ctx.font = `600 34px ${FONT_STACK}`;
    wrapText(ctx, data.subtitle, 540, 445, 900, 48, 2);
    roundedRect(ctx, 65, 555, 950, 600, 42); ctx.fillStyle = 'rgba(255,250,242,.92)'; ctx.fill();
    ctx.beginPath(); ctx.arc(280, 855, 158, 0, Math.PI * 2); ctx.strokeStyle = '#e4ddcf'; ctx.lineWidth = 26; ctx.stroke();
    ctx.beginPath(); ctx.arc(280, 855, 158, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (Number(data.score) / 100)); ctx.strokeStyle = accent; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#332e28'; ctx.font = `800 112px ${FONT_STACK}`; ctx.fillText(String(data.score), 280, 865);
    ctx.fillStyle = accent; ctx.font = `600 28px ${FONT_STACK}`; ctx.fillText(labels.todayEnergy, 280, 920);
    ctx.textAlign = 'left'; ctx.fillStyle = accent; ctx.font = `700 40px ${FONT_STACK}`;
    wrapText(ctx, data.headline, 500, 675, 465, 53, 3);
    ctx.fillStyle = '#554e45'; ctx.font = `500 30px ${FONT_STACK}`;
    wrapText(ctx, data.body, 500, 835, 465, 44, 6);
    ctx.textAlign = 'center';
    (data.categories || []).slice(0, 2).forEach((item, index) => {
      const x = index === 0 ? 80 : 555;
      roundedRect(ctx, x, 1230, 445, 350, 36); ctx.fillStyle = 'rgba(255,250,242,.94)'; ctx.fill();
      ctx.strokeStyle = '#d8c8ac'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = accent; ctx.font = `700 40px ${FONT_STACK}`;
      wrapText(ctx, item.title, x + 222, 1370, 390, 54, 2);
      ctx.fillStyle = '#332e28'; ctx.font = `700 68px ${FONT_STACK}`;
      ctx.fillText(`${item.score}${labels.points}`, x + 222, 1490);
    });
  }

  if (type === 'compatibility') {
    ctx.fillStyle = '#554e45'; ctx.font = `600 46px ${FONT_STACK}`;
    wrapText(ctx, data.summary, 540, 690, 900, 62, 2);
    ctx.strokeStyle = '#927c68'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(420, 1225); ctx.lineTo(660, 1225); ctx.stroke();
    ctx.fillStyle = '#E53935'; ctx.font = `700 58px ${FONT_STACK}`; ctx.fillText('♥', 540, 1244);
    drawElements(ctx, data.firstElements, 275, 1230, 150);
    drawElements(ctx, data.secondElements, 805, 1230, 150);
  }
  ctx.textAlign = 'center'; ctx.fillStyle = accent; ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillText(labels.watermark, 540, 1840);
}

export async function createShareCard(type, data, labels) {
  if (type === 'compatibility') return createCompatibilityHtmlCard(data, labels);
  if (type === 'zodiac') return createZodiacHtmlCard(data, labels);
  if (['newYear', 'tojeong', 'saju'].includes(type)) return createReadingHtmlCard(type, data, labels);
  const canvas = document.createElement('canvas');
  canvas.width = CARD_SIZE.width; canvas.height = CARD_SIZE.height;
  const ctx = canvas.getContext('2d');
  await drawBackground(ctx, type);
  await drawCard(ctx, type, data, labels);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG creation failed')), 'image/png'));
}

const READING_CARD_CSS = `
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.unse-reading-card,.unse-reading-card *{box-sizing:border-box}
.unse-reading-card{position:relative;display:flex;flex-direction:column;justify-content:center;gap:18px;width:1080px;height:1920px;overflow:hidden;padding:380px 118px 185px;background:linear-gradient(rgba(255,252,245,.08),rgba(255,252,245,.08)),url("/assets/share-card-hanji-bg.png") center/100% 100% no-repeat;color:#282c25;font-family:NotoSansKRLocal,"Noto Sans KR","Malgun Gothic",sans-serif}
.unse-reading-card:before{position:absolute;inset:52px;border:2px solid rgba(216,199,160,.85);border-radius:34px;content:"";pointer-events:none}
.unse-reading-card .r-brand{position:absolute;top:138px;left:50%;transform:translateX(-50%);align-self:center;padding:14px 34px;border:2px solid #d7c295;border-radius:999px;background:rgba(255,250,241,.94);color:#365b48;font-size:30px;font-weight:800;letter-spacing:.04em;white-space:nowrap}
.unse-reading-card .r-title{position:absolute;top:250px;right:118px;left:118px;margin:0;color:#26372d;font-size:60px;font-weight:800;line-height:1.2;text-align:center;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card .r-name{position:absolute;top:440px;right:250px;left:250px;margin:0;color:#79633c;font-size:70px;font-weight:800;line-height:1.2;text-align:center;white-space:nowrap}
.unse-reading-card [hidden]{display:none!important}
.unse-reading-card .r-score{display:flex;align-items:baseline;justify-content:center;gap:14px;margin:0;padding:22px 28px;border:2px solid #e2d4b8;border-radius:28px;background:rgba(255,252,245,.88);color:#365b48}
.unse-reading-card .r-score strong{font-family:NotoSerifKRLocal,NotoSansKRLocal,serif;font-size:164px;font-weight:900;line-height:1}
.unse-reading-card .r-score span{font-size:48px;font-weight:700}
.unse-reading-card .r-summary{margin:0;padding:26px 28px;border-left:8px solid #b88a42;border-radius:18px;background:rgba(255,252,245,.88);color:#34352f;font-size:42px;font-weight:600;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card[data-card-type="saju"] .r-summary{margin-top:48px}
.unse-reading-card .r-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.unse-reading-card .r-tags span{padding:14px 20px;border:2px solid #ded1b7;border-radius:999px;background:#fffaf2;color:#4c634f;font-size:32px;font-weight:700}
.unse-reading-card .r-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.unse-reading-card .r-field{min-width:0;min-height:112px;padding:18px 18px;border:2px solid #e1d5bf;border-radius:22px;background:rgba(255,252,245,.88)}
.unse-reading-card .r-field-wide{grid-column:1/-1}
.unse-reading-card .r-field small{display:block;margin-bottom:8px;color:#8a6d3d;font-size:29px;font-weight:700}
.unse-reading-card .r-field strong{display:block;color:#2e3f32;font-size:35px;font-weight:800;line-height:1.3;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card .r-elements{display:grid;gap:18px;padding:22px 24px;border:2px solid #e1d5bf;border-radius:24px;background:rgba(255,252,245,.88)}
.unse-reading-card .r-element{display:grid;grid-template-columns:100px 1fr 68px;align-items:center;gap:18px;color:#3b463b;font-size:32px;font-weight:700}
.unse-reading-card .r-track{height:21px;overflow:hidden;border-radius:999px;background:#e7e2d8}
.unse-reading-card .r-track i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8eaa83,#365b48)}
.unse-reading-card .r-element b{text-align:right}
.unse-reading-card .r-watermark{position:absolute;right:0;bottom:84px;left:0;display:block;width:100%;color:#365b48;font-size:28px;font-weight:700;text-align:center}
`;

function cleanReadingValue(value) {
  const text = String(value ?? '').trim();
  if (!text || /^(?:undefined|null|nan)$/i.test(text) || /^(?:modal|explore|shareCard|tojeongCopy|newYearCopy)\./i.test(text)) return '';
  return text;
}

function createReadingHtmlCard(type, data, labels) {
  const root = document.createElement('div');
  root.className = 'unse-reading-capture';
  root.style.cssText = 'position:fixed;left:-12000px;top:0;width:1080px;height:1920px;z-index:-1;pointer-events:none';
  root.innerHTML = `<style>${READING_CARD_CSS}</style><article class="unse-reading-card" data-card-type="${type}"><div class="r-brand"></div><h1 class="r-title"></h1><div class="r-name" hidden></div><div class="r-score" hidden><strong></strong><span></span></div><p class="r-summary" hidden></p><div class="r-tags" hidden></div><div class="r-fields" hidden></div><div class="r-elements" hidden></div><footer class="r-watermark"></footer></article>`;
  const card = root.querySelector('.unse-reading-card');
  const setText = (selector, value) => { card.querySelector(selector).textContent = cleanReadingValue(value); };
  setText('.r-brand', labels.badge);
  setText('.r-title', data.title);
  setText('.r-watermark', labels.watermark);
  const name = cleanReadingValue(data.name);
  if (name) { setText('.r-name', name); card.querySelector('.r-name').hidden = false; }
  if (Number.isFinite(Number(data.score))) {
    setText('.r-score strong', Number(data.score));
    setText('.r-score span', data.scoreSuffix ?? labels.points ?? '');
    card.querySelector('.r-score').hidden = false;
  }
  const summary = cleanReadingValue(data.headline);
  if (summary) { setText('.r-summary', summary); card.querySelector('.r-summary').hidden = false; }
  const tags = (data.keywords || []).map(cleanReadingValue).filter(Boolean).slice(0, 3);
  if (tags.length) {
    const list = card.querySelector('.r-tags');
    tags.forEach(value => { const chip = document.createElement('span'); chip.textContent = value.startsWith('#') ? value : `#${value}`; list.append(chip); });
    list.hidden = false;
  }
  const fields = (data.fields || []).filter(item => cleanReadingValue(item?.value));
  if (fields.length) {
    const list = card.querySelector('.r-fields');
    fields.forEach(item => {
      const field = document.createElement('div'); field.className = `r-field${/^(?:4대 분야|Four areas|괘|Hexagram|격국|Gyeokguk|월별 흐름|Monthly outlook)$/i.test(cleanReadingValue(item.label)) ? ' r-field-wide' : ''}`;
      const label = document.createElement('small'); label.textContent = cleanReadingValue(item.label);
      const value = document.createElement('strong'); value.textContent = cleanReadingValue(item.value);
      if (label.textContent) field.append(label);
      field.append(value); list.append(field);
    });
    list.hidden = false;
  }
  const elements = (data.elements || []).filter(item => cleanReadingValue(item?.label));
  if (elements.length) {
    const list = card.querySelector('.r-elements');
    elements.forEach(item => {
      const row = document.createElement('div'); row.className = 'r-element';
      const label = document.createElement('span'); label.textContent = cleanReadingValue(item.label);
      const track = document.createElement('div'); track.className = 'r-track';
      const fill = document.createElement('i'); fill.style.width = `${Math.max(0, Math.min(100, Number(item.percent) || 0))}%`; track.append(fill);
      const count = document.createElement('b'); count.textContent = String(Number(item.count) || 0);
      row.append(label, track, count); list.append(row);
    });
    list.hidden = false;
  }
  document.body.append(root);
  return (async () => {
    try {
      await document.fonts.ready;
      const dataUrl = await toPng(card, { width: CARD_SIZE.width, height: CARD_SIZE.height, pixelRatio: 1, cacheBust: false });
      return await (await fetch(dataUrl)).blob();
    } finally { root.remove(); }
  })();
}

export function mountShareCardActions(container, type, data, labels, onNotice) {
  const cardData = type === 'zodiac' ? {
    ...data,
    score: Number(container.querySelector('.today-score b')?.textContent || data.score || 0),
    detail: container.querySelector('.today-overview p')?.textContent || data.detail || '',
    keywords: Array.from(container.querySelectorAll('.dream-keywords .dream-keyword')).slice(0, 3).map(item => item.textContent.trim()),
  } : type === 'today' ? {
    ...data,
    title: /(?:^|[\s·])(?:undefined|null)(?:$|[\s·]|님)/i.test(String(data?.title || '')) ? labels.today : (String(data?.title || '').trim() || labels.today),
  } : data;
  const actions = document.createElement('div');
  actions.className = 'share-card-actions';
  actions.style.cssText = 'display:flex;gap:10px;margin:18px 0 4px';
  const buttonStyle = `flex:1;min-height:46px;border:1px solid #d9d1c2;border-radius:12px;background:#fffefa;color:#365b48;font:600 14px ${FONT_STACK};cursor:pointer`;
  const saveButton = document.createElement('button');
  const shareButton = document.createElement('button');
  saveButton.type = shareButton.type = 'button'; saveButton.textContent = labels.save; shareButton.textContent = labels.share;
  saveButton.style.cssText = shareButton.style.cssText = buttonStyle;
  const filename = `fortune-secret-${type}-${data.date || new Date().toISOString().slice(0, 10)}.png`;
  const languagePrefix = document.location.pathname === '/en' || document.location.pathname.startsWith('/en/') ? '/en' : '';
  const defaultRoute = { today: '/today', zodiac: '/ddi', newYear: '/sinnyeon', tojeong: '/tojeong', saju: '/saju' }[type] || '/';
  const readingUrl = type === 'compatibility' ? 'https://www.ifortuneguide.com' : new URL(data.shareUrl || `${languagePrefix}${defaultRoute}`, document.location.origin).href;
  const notify = message => onNotice ? onNotice(message) : window.alert(message);
  let isSaving = false;
  const download = blob => {
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = filename;
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  const makeFile = async () => new File([await createShareCard(type, cardData, labels)], filename, { type: 'image/png' });
  saveButton.addEventListener('click', async event => {
    event.preventDefault();
    if (isSaving) return;
    isSaving = true;
    const originalLabel = labels.save;
    const pageX = window.scrollX;
    const pageY = window.scrollY;
    const modal = container.closest('.modal');
    const modalX = modal?.scrollLeft ?? 0;
    const modalY = modal?.scrollTop ?? 0;
    let notice;
    saveButton.textContent = type === 'compatibility' ? '저장 중...' : (labels.saving || labels.save);
    try {
      download(await createShareCard(type, cardData, labels));
      notice = labels.saved;
    } catch {
      notice = labels.failed;
    } finally {
      saveButton.textContent = originalLabel;
      isSaving = false;
      if (modal && (modal.scrollLeft !== modalX || modal.scrollTop !== modalY)) {
        modal.scrollLeft = modalX;
        modal.scrollTop = modalY;
      }
      if (window.scrollX !== pageX || window.scrollY !== pageY) window.scrollTo(pageX, pageY);
    }
    notify(notice);
  });
  shareButton.addEventListener('click', async () => {
    if (type !== 'compatibility' && shareButton.disabled) return;
    const originalLabel = labels.share;
    if (type !== 'compatibility') {
      shareButton.disabled = true;
      shareButton.textContent = labels.sharing || originalLabel;
    }
    try {
      const file = await makeFile();
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: labels.badge, text: labels.shareText, url: readingUrl });
        return;
      }
      download(file);
      try { await navigator.clipboard.writeText(readingUrl); }
      catch {
        const area = document.createElement('textarea'); area.value = readingUrl;
        area.style.cssText = 'position:fixed;opacity:0'; document.body.append(area); area.select(); document.execCommand('copy'); area.remove();
      }
      notify(labels.fallback);
    } catch (error) {
      if (error?.name !== 'AbortError') notify(labels.failed);
    } finally {
      if (type !== 'compatibility') {
        shareButton.textContent = originalLabel;
        shareButton.disabled = false;
      }
    }
  });
  actions.append(saveButton, shareButton);
  const doneButton = type === 'compatibility' ? null : container.querySelector('#newYearDone,#tojeongDone,#readingDone,#zodiacDone');
  if (doneButton) doneButton.before(actions); else container.append(actions);
  return actions;
}
