import { toPng } from 'html-to-image';

const CARD_SIZE = { width: 1080, height: 1920 };
const COMPATIBILITY_CARD_SIZE = { width: 1080, height: 1440 };
const FONT_SANS = '"NotoSansKRLocal", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const FONT_STACK = FONT_SANS;
const ELEMENT_COLORS = { 목: '#4f8b66', 화: '#d66b55', 토: '#bd9851', 금: '#8c9ba6', 수: '#577da2' };
let zodiacFontsPromise;
const LOCAL_FONT_FACES = [
  { family: 'DoHyeonLocal', url: '/fonts/DoHyeon-Regular.ttf', weight: '400' },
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
      document.fonts.load('400 48px "DoHyeonLocal"'),
      document.fonts.load('900 118px "NotoSerifKRLocal"'),
      document.fonts.load('500 30px "NotoSansKRLocal"'),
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

const ZODIAC_CARD_CSS = `
@font-face{font-family:DoHyeonLocal;src:url("/fonts/DoHyeon-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.unse-zodiac-card,.unse-zodiac-card *{box-sizing:border-box}
.unse-zodiac-card{position:relative;width:1080px;height:1920px;overflow:hidden;background:#FBF7EF url("/images/card-bg/saju-zodiac-bg.png") center/100% 100% no-repeat;color:#1E140E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-badge{position:absolute;left:280px;top:155px;width:520px;height:96px;background:#D4AF37;clip-path:polygon(6% 0,94% 0,100% 50%,94% 100%,6% 100%,0 50%);filter:drop-shadow(0 5px 8px rgba(54,43,25,.2));display:grid;place-items:center}
.unse-zodiac-card .z-badge-inner{position:absolute;inset:6px;background:#0F4C3A;clip-path:polygon(6% 0,94% 0,100% 50%,94% 100%,6% 100%,0 50%);display:grid;place-items:center;color:#fff;font:400 52px/1 DoHyeonLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;white-space:nowrap}
.unse-zodiac-card .z-diamond{position:absolute;top:43px;width:12px;height:12px;background:#F2B830;transform:rotate(45deg)}
.unse-zodiac-card .z-diamond.left{left:25px}.unse-zodiac-card .z-diamond.right{right:25px}
.unse-zodiac-card .z-date{position:absolute;left:0;top:260px;width:1080px;height:160px;display:flex;align-items:center;justify-content:center;color:#1E140E;font:400 132px/1 DoHyeonLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.unse-zodiac-card .z-sign{position:absolute;left:0;top:450px;width:1080px;height:120px;display:flex;align-items:center;justify-content:center;color:#0F4C3A;font:400 96px/1 DoHyeonLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.unse-zodiac-card .z-cloud{position:absolute;top:470px;width:150px;height:80px;fill:none;stroke:#D4A644;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.unse-zodiac-card .z-cloud.left{left:150px}.unse-zodiac-card .z-cloud.right{right:150px;transform:scaleX(-1)}
.unse-zodiac-card .z-panel{position:absolute;left:68px;top:585px;width:944px;height:430px;border:3px solid #D4AF37;border-radius:40px;background:rgba(255,250,240,.92);box-shadow:0 5px 16px rgba(54,43,25,.14)}
.unse-zodiac-card .z-gauge{position:absolute;left:97px;top:635px;width:330px;height:330px}
.unse-zodiac-card .z-score{position:absolute;left:97px;top:727px;width:330px;height:146px;display:flex;align-items:center;justify-content:center;gap:2px;color:#4A230D;font-family:NotoSerifKRLocal,"Noto Serif KR",serif;font-size:118px;font-weight:900;line-height:1}
.unse-zodiac-card .z-score-unit{align-self:center;margin-top:35px;font:400 52px/1 DoHyeonLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-leaves{position:absolute;left:184px;top:866px;width:156px;height:42px;fill:#E4B746;stroke:#C89B32;stroke-width:3;stroke-linecap:round}
.unse-zodiac-card .z-divider{position:absolute;left:445px;top:645px;height:310px;border-left:2px solid #E0C47E}
.unse-zodiac-card .z-summary{position:absolute;left:485px;top:660px;width:490px;color:#1A120E;font:400 42px/1.32 DoHyeonLocal,"Noto Sans KR",sans-serif;word-break:keep-all;overflow-wrap:normal;white-space:normal}
.unse-zodiac-card .z-detail{position:absolute;left:485px;top:812px;width:490px;color:#2B2118;font:500 30px/1.42 NotoSansKRLocal,"Noto Sans KR",sans-serif;word-break:keep-all;overflow-wrap:normal;white-space:normal}
.unse-zodiac-card .z-pill{position:absolute;top:1065px;width:296px;height:84px;display:grid;place-items:center;border:2px solid #C89B2B;border-radius:42px;background:linear-gradient(135deg,#FDE7B2,#F5CB70);box-shadow:0 4px 10px rgba(88,57,20,.16);color:#1E140E;font:700 36px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.unse-zodiac-card .z-pill.p1{left:68px}.unse-zodiac-card .z-pill.p2{left:392px}.unse-zodiac-card .z-pill.p3{left:716px}
.unse-zodiac-card .z-portrait-halo{position:absolute;left:270px;top:1195px;width:540px;height:540px;border-radius:50%;background:radial-gradient(circle,rgba(255,218,112,.58) 0,rgba(255,218,112,.36) 72%,rgba(255,218,112,0) 100%)}
.unse-zodiac-card .z-portrait{position:absolute;left:302px;top:1227px;width:476px;height:476px;border:6px solid #D4AF37;border-radius:50%;overflow:hidden;background:#5268B8;box-shadow:0 10px 24px rgba(54,43,25,.25)}
.unse-zodiac-card .z-portrait img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center}
.unse-zodiac-card .z-portrait-fallback{width:100%;height:100%;display:grid;place-items:center;color:#332e28;font:300px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-watermark{position:absolute;left:0;top:1798px;width:1080px;height:54px;display:flex;align-items:center;justify-content:center;color:#1E140E;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
`;

async function createZodiacHtmlCard(data, labels) {
  await ensureZodiacFonts();
  const sourceImage = await loadZodiacImage(data);
  const score = Math.max(0, Math.min(100, Number(data.score) || 0));
  const root = document.createElement('div');
  root.className = 'unse-zodiac-capture';
  root.style.cssText = 'position:fixed;left:-12000px;top:0;width:1080px;height:1920px;z-index:-1;pointer-events:none';
  root.innerHTML = `<style>${ZODIAC_CARD_CSS}</style>
    <article class="unse-zodiac-card">
      <div class="z-badge"><div class="z-badge-inner"><span data-card-badge></span><i class="z-diamond left"></i><i class="z-diamond right"></i></div></div>
      <div class="z-date" data-card-date></div>
      <svg class="z-cloud left" viewBox="0 0 150 80" aria-hidden="true"><path d="M4 39C42 13 64 17 82 39C95 57 122 54 146 33C128 60 101 71 78 55C55 40 31 40 4 39ZM35 22C47-3 73-5 86 16C96 30 84 42 71 35C63 30 66 19 76 16"/></svg>
      <svg class="z-cloud right" viewBox="0 0 150 80" aria-hidden="true"><path d="M4 39C42 13 64 17 82 39C95 57 122 54 146 33C128 60 101 71 78 55C55 40 31 40 4 39ZM35 22C47-3 73-5 86 16C96 30 84 42 71 35C63 30 66 19 76 16"/></svg>
      <div class="z-sign" data-card-sign></div>
      <div class="z-panel"></div>
      <svg class="z-gauge" viewBox="0 0 330 330" aria-hidden="true"><circle cx="165" cy="165" r="142" fill="none" stroke="#F2B830" stroke-width="28"/><circle cx="165" cy="165" r="142" fill="none" stroke="#0F4C3A" stroke-width="28" stroke-linecap="round" transform="rotate(-90 165 165)" data-card-score-ring/></svg>
      <div class="z-score"><span data-card-score></span><span class="z-score-unit" data-card-points></span></div>
      <svg class="z-leaves" viewBox="0 0 156 42" aria-hidden="true"><path d="M78 36C58 22 38 19 6 22M78 36c20-14 40-17 72-14" fill="none"/><ellipse cx="22" cy="22" rx="10" ry="5" transform="rotate(24 22 22)"/><ellipse cx="40" cy="24" rx="10" ry="5" transform="rotate(18 40 24)"/><ellipse cx="58" cy="29" rx="10" ry="5" transform="rotate(14 58 29)"/><ellipse cx="134" cy="22" rx="10" ry="5" transform="rotate(-24 134 22)"/><ellipse cx="116" cy="24" rx="10" ry="5" transform="rotate(-18 116 24)"/><ellipse cx="98" cy="29" rx="10" ry="5" transform="rotate(-14 98 29)"/></svg>
      <div class="z-divider"></div>
      <div class="z-summary" data-card-summary></div>
      <div class="z-detail" data-card-detail></div>
      <div class="z-pill p1" data-card-keyword="0"></div><div class="z-pill p2" data-card-keyword="1"></div><div class="z-pill p3" data-card-keyword="2"></div>
      <div class="z-portrait-halo"></div>
      <div class="z-portrait" data-card-portrait></div>
      <div class="z-watermark" data-card-watermark></div>
    </article>`;
  const card = root.querySelector('.unse-zodiac-card');
  const setText = (selector, value) => { card.querySelector(selector).textContent = String(value ?? ''); };
  setText('[data-card-badge]', labels.badge);
  setText('[data-card-date]', data.title);
  setText('[data-card-sign]', data.subtitle || '');
  setText('[data-card-score]', score);
  setText('[data-card-points]', labels.points || '점');
  setText('[data-card-summary]', data.summary || '');
  setText('[data-card-detail]', data.detail || '');
  setText('[data-card-watermark]', labels.watermark);
  const circumference = 2 * Math.PI * 142;
  const ring = card.querySelector('[data-card-score-ring]');
  ring.setAttribute('stroke-dasharray', `${circumference * score / 100} ${circumference}`);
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
  badge: { x: 330, y: 118, width: 420, height: 98 },
  names: { x: 145, y: 265, width: 790, height: 110 },
  score: { x: 300, y: 414, width: 480, height: 106 },
  summary: { x: 158, y: 546, width: 764, height: 140 },
  elements: {
    first: {
      목: { x: 247, y: 738, width: 120, height: 120 },
      수: { x: 122, y: 827, width: 120, height: 120 },
      화: { x: 372, y: 827, width: 120, height: 120 },
      금: { x: 164, y: 971, width: 120, height: 120 },
      토: { x: 325, y: 971, width: 120, height: 120 },
    },
    second: {
      목: { x: 715, y: 738, width: 120, height: 120 },
      수: { x: 589, y: 827, width: 120, height: 120 },
      화: { x: 839, y: 827, width: 120, height: 120 },
      금: { x: 640, y: 971, width: 120, height: 120 },
      토: { x: 800, y: 971, width: 120, height: 120 },
    },
  },
  watermark: { x: 0, y: 1340, width: 1080, height: 52 },
});

const COMPATIBILITY_ELEMENT_ORDER = ['목', '수', '화', '금', '토'];
let compatibilityFontEmbedCssPromise;
const COMPATIBILITY_CARD_CSS = `
@font-face{font-family:JuaLocal;src:url("/fonts/Jua-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.compatibility-capture,.compatibility-capture *{box-sizing:border-box}
.compatibility-card{position:relative;width:1080px;height:1440px;overflow:hidden;background:#FFF8F3;color:#35191E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-card .c-bg{position:absolute;object-fit:contain;object-position:top left;transform:scale(1.02);transform-origin:center center}
.compatibility-card .c-text{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center}
.compatibility-card .c-badge{display:flex;align-items:center;justify-content:center;padding:0;color:#FFF9F3;font:400 56px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;text-align:center;white-space:nowrap}
.compatibility-card .c-names{justify-content:space-between;color:#35191E;font:400 76px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-card .c-name{display:block;width:340px;overflow:hidden;text-overflow:clip}
.compatibility-card .c-name:first-child{transform:translateX(30px)}
.compatibility-card .c-name:last-child{transform:translateX(-30px)}
.compatibility-card .c-heart{flex:0 0 70px;color:#E53935;font:700 76px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-card .c-score{gap:16px;color:#FFF9F3;font:400 64px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-card .c-score-number{margin:0 4px;color:#F5D033;font:900 84px/1 NotoSerifKRLocal,"Noto Serif KR",serif}
.compatibility-card .c-summary{left:50%;display:flex;align-items:center;justify-content:center;padding:0 22px;color:#251713;font:700 40px/1.34 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-align:center;word-break:keep-all;overflow-wrap:normal;transform:translateX(-50%)}
.compatibility-card .c-element{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;text-align:center;color:#261B14;font:700 36px/1.08 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-shadow:0 1px 1px rgba(255,255,255,.85);transform:translateY(6px)}
.compatibility-card .c-element-count{font:700 40px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-card .c-watermark{color:#0F4C3A;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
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
  const root = document.createElement('div');
  root.className = 'compatibility-capture';
  root.style.cssText = `position:fixed;left:-12000px;top:0;width:${COMPATIBILITY_CARD_SIZE.width}px;height:${COMPATIBILITY_CARD_SIZE.height}px;z-index:-1;pointer-events:none`;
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
  setText('[data-compat-watermark]', labels.watermark || '운세비결 | ifortuneguide.com');

  const elements = card.querySelector('.c-elements');
  for (const side of ['first', 'second']) {
    for (const key of COMPATIBILITY_ELEMENT_ORDER) {
      const position = layout.elements[side][key];
      const item = document.createElement('div');
      item.className = 'c-element';
      item.style.cssText = layoutStyle(position);
      item.innerHTML = `<span></span><span class="c-element-count"></span>`;
      item.children[0].textContent = key;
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
  const canvas = document.createElement('canvas');
  canvas.width = CARD_SIZE.width; canvas.height = CARD_SIZE.height;
  const ctx = canvas.getContext('2d');
  await drawBackground(ctx, type);
  await drawCard(ctx, type, data, labels);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG creation failed')), 'image/png'));
}

export function mountShareCardActions(container, type, data, labels, onNotice) {
  const cardData = type === 'zodiac' ? {
    ...data,
    score: Number(container.querySelector('.today-score b')?.textContent || data.score || 0),
    detail: container.querySelector('.today-overview p')?.textContent || data.detail || '',
    keywords: Array.from(container.querySelectorAll('.dream-keywords .dream-keyword')).slice(0, 3).map(item => item.textContent.trim()),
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
  const notify = message => onNotice ? onNotice(message) : window.alert(message);
  const download = blob => {
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = filename;
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  const makeFile = async () => new File([await createShareCard(type, cardData, labels)], filename, { type: 'image/png' });
  saveButton.addEventListener('click', async () => {
    try { download(await createShareCard(type, cardData, labels)); notify(labels.saved); }
    catch { notify(labels.failed); }
  });
  shareButton.addEventListener('click', async () => {
    try {
      const file = await makeFile();
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: labels.badge, text: labels.shareText, url: 'https://www.ifortuneguide.com' });
        return;
      }
      download(file);
      try { await navigator.clipboard.writeText('https://www.ifortuneguide.com'); }
      catch {
        const area = document.createElement('textarea'); area.value = 'https://www.ifortuneguide.com';
        area.style.cssText = 'position:fixed;opacity:0'; document.body.append(area); area.select(); document.execCommand('copy'); area.remove();
      }
      notify(labels.fallback);
    } catch (error) {
      if (error?.name !== 'AbortError') notify(labels.failed);
    }
  });
  actions.append(saveButton, shareButton);
  container.append(actions);
  return actions;
}
