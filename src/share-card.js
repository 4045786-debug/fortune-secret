const CARD_SIZE = { width: 1080, height: 1920 };
const FONT_DO_HYEON = '"DoHyeonLocal"';
const FONT_SERIF = '"NotoSerifKRLocal", "Noto Serif KR", "Apple SD Gothic Neo", "Malgun Gothic", serif';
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

function wrapWords(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').trim().split(/\s+/u).filter(Boolean);
  const lines = []; let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
  return lines.length;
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

function drawZodiacRibbon(ctx, text) {
  const points = [[280, 203], [310, 155], [770, 155], [800, 203], [770, 251], [310, 251]];
  ctx.save();
  ctx.shadowColor = 'rgba(54,43,25,.2)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
  ctx.beginPath(); points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  ctx.fillStyle = '#0F4C3A'; ctx.fill(); ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 6; ctx.stroke();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.beginPath(); ctx.moveTo(300, 203); ctx.lineTo(324, 167); ctx.lineTo(756, 167); ctx.lineTo(780, 203); ctx.lineTo(756, 239); ctx.lineTo(324, 239); ctx.closePath();
  ctx.strokeStyle = 'rgba(255,231,170,.72)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.font = `400 52px ${FONT_DO_HYEON}`; ctx.textAlign = 'center';
  ctx.letterSpacing = '1px'; ctx.fillText(text, 540, 220); ctx.letterSpacing = '0px';
  for (const x of [304, 776]) {
    ctx.save(); ctx.translate(x, 203); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#F2B830'; ctx.fillRect(-6, -6, 12, 12); ctx.restore();
  }
  ctx.restore();
}

function drawCloudFlourish(ctx, x, y, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
  ctx.strokeStyle = '#D4A644'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, 5); ctx.bezierCurveTo(38, -20, 60, -16, 78, 4); ctx.bezierCurveTo(91, 21, 119, 18, 140, -1); ctx.bezierCurveTo(124, 25, 99, 36, 76, 21); ctx.bezierCurveTo(54, 7, 30, 7, 0, 5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(31, -12); ctx.bezierCurveTo(43, -38, 69, -40, 82, -19); ctx.bezierCurveTo(92, -5, 80, 5, 67, -2); ctx.bezierCurveTo(59, -7, 62, -18, 72, -19); ctx.stroke();
  ctx.restore();
}

function drawScoreLeaves(ctx, centerX, y) {
  ctx.save(); ctx.strokeStyle = '#C89B32'; ctx.fillStyle = '#E4B746'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(centerX, y + 16); ctx.quadraticCurveTo(centerX + side * 36, y - 2, centerX + side * 78, y + 2); ctx.stroke();
    for (let index = 0; index < 4; index++) {
      const leafX = centerX + side * (22 + index * 14), leafY = y + 11 - index * 3;
      ctx.beginPath(); ctx.ellipse(leafX, leafY, 11, 5, side * -.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function drawZodiacPortrait(ctx, image, emoji) {
  const centerX = 540, centerY = 1465, radius = 238;
  const halo = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, 270);
  halo.addColorStop(0, 'rgba(255,218,112,.58)'); halo.addColorStop(.72, 'rgba(255,218,112,.36)'); halo.addColorStop(1, 'rgba(255,218,112,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(centerX, centerY, 270, 0, Math.PI * 2); ctx.fill();
  if (!image) {
    ctx.fillStyle = '#332e28'; ctx.font = `700 300px ${FONT_STACK}`; ctx.textAlign = 'center'; ctx.fillText(emoji || '☯', centerX, centerY + 100); return;
  }
  ctx.save(); ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#5268B8'; ctx.shadowColor = 'rgba(54,43,25,.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; ctx.fill(); ctx.restore();
  const width = image.naturalWidth || image.width, height = image.naturalHeight || image.height;
  let visibleBottom = height;
  try {
    const probe = document.createElement('canvas'); probe.width = width; probe.height = height;
    const probeCtx = probe.getContext('2d', { willReadFrequently: true }); probeCtx.drawImage(image, 0, 0);
    const pixels = probeCtx.getImageData(0, 0, width, height).data;
    visibleBottom = 0;
    for (let y = height - 1; y >= 0 && !visibleBottom; y--) {
      const row = y * width * 4;
      for (let x = 0; x < width; x++) if (pixels[row + x * 4 + 3] > 16) { visibleBottom = y + 1; break; }
    }
  } catch { visibleBottom = height; }
  const sourceHeight = Math.max(1, Math.min(height, visibleBottom || height));
  const destinationHeight = radius * 2 * sourceHeight / width;
  ctx.save(); ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2); ctx.clip();
  ctx.drawImage(image, 0, 0, width, sourceHeight, centerX - radius, centerY - destinationHeight / 2, radius * 2, destinationHeight);
  ctx.restore();
  ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2); ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 6; ctx.stroke();
}

async function drawCard(ctx, type, data, labels) {
  const accent = type === 'compatibility' ? '#a64d5a' : '#365b48';
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  if (type === 'zodiac') drawZodiacRibbon(ctx, labels.badge);
  else {
    ctx.fillStyle = accent; ctx.font = `700 48px ${FONT_STACK}`;
    roundedRect(ctx, 300, 145, 480, 96, 48); ctx.fillStyle = '#fffaf2'; ctx.fill();
    ctx.fillStyle = accent; ctx.fillText(labels.badge, 540, 207);
  }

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
  } else if (type === 'zodiac') {
    ctx.fillStyle = '#1E140E'; ctx.font = `400 132px ${FONT_DO_HYEON}`;
    ctx.textAlign = 'center'; ctx.fillText(data.title, 540, 390);
    ctx.fillStyle = '#0F4C3A'; ctx.font = `400 96px ${FONT_DO_HYEON}`;
    drawCloudFlourish(ctx, 150, 485, 1); drawCloudFlourish(ctx, 930, 485, -1);
    ctx.fillText(data.subtitle || '', 540, 485);

    roundedRect(ctx, 68, 585, 944, 430, 40);
    ctx.save(); ctx.shadowColor = 'rgba(54,43,25,.14)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
    ctx.fillStyle = 'rgba(255,250,240,.92)'; ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 3; ctx.stroke();
    const centerX = 262, centerY = 800, radius = 142, score = Math.max(0, Math.min(100, Number(data.score) || 0));
    ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2); ctx.strokeStyle = '#F2B830'; ctx.lineWidth = 28; ctx.stroke();
    ctx.beginPath(); ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 100); ctx.strokeStyle = '#0F4C3A'; ctx.lineWidth = 28; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
    const scoreText = String(score), unitText = labels.points || '점';
    ctx.font = `900 118px ${FONT_SERIF}`; const numberWidth = ctx.measureText(scoreText).width;
    ctx.font = `400 52px ${FONT_DO_HYEON}`; const unitWidth = ctx.measureText(unitText).width;
    const scoreLeft = centerX - (numberWidth + unitWidth - 4) / 2;
    ctx.textAlign = 'left'; ctx.fillStyle = '#4A230D'; ctx.font = `900 118px ${FONT_SERIF}`; ctx.fillText(scoreText, scoreLeft, centerY + 40);
    ctx.font = `400 52px ${FONT_DO_HYEON}`; ctx.fillText(unitText, scoreLeft + numberWidth - 2, centerY + 38);
    drawScoreLeaves(ctx, centerX, 875);

    ctx.beginPath(); ctx.moveTo(445, 645); ctx.lineTo(445, 955); ctx.strokeStyle = '#E0C47E'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#1A120E'; ctx.font = `400 42px ${FONT_DO_HYEON}`;
    wrapWords(ctx, data.summary, 485, 690, 490, 55.44);
    ctx.fillStyle = '#2B2118'; ctx.font = `500 30px ${FONT_SANS}`;
    wrapWords(ctx, data.detail || '', 485, 840, 490, 42.6);

    const keywords = (data.keywords || []).slice(0, 3);
    const pillWidth = (944 - 56) / 3, pillHeight = 84, pillGap = 28, pillStartX = 68;
    keywords.forEach((keyword, index) => {
      const x = pillStartX + index * (pillWidth + pillGap), y = 1065;
      roundedRect(ctx, x, y, pillWidth, pillHeight, 38);
      const gradient = ctx.createLinearGradient(x, y, x + pillWidth, y + pillHeight); gradient.addColorStop(0, '#FDE7B2'); gradient.addColorStop(1, '#F5CB70');
      ctx.save(); ctx.shadowColor = 'rgba(88,57,20,.16)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; ctx.fillStyle = gradient; ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 2; ctx.stroke();
      const text = String(keyword).startsWith('#') ? String(keyword) : `#${keyword}`;
      ctx.fillStyle = '#1E140E'; ctx.font = `700 36px ${FONT_SANS}`; ctx.textAlign = 'center';
      ctx.fillText(text, x + pillWidth / 2, y + 55);
    });
    const image = await loadZodiacImage(data);
    drawZodiacPortrait(ctx, image, data.emoji);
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
  ctx.textAlign = 'center'; ctx.fillStyle = type === 'zodiac' ? '#1E140E' : accent; ctx.font = type === 'zodiac' ? `700 30px ${FONT_SANS}` : `700 34px ${FONT_SANS}`;
  ctx.fillText(labels.watermark, 540, type === 'zodiac' ? 1825 : 1840);
}

export async function createShareCard(type, data, labels) {
  if (type === 'zodiac') await ensureZodiacFonts();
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
