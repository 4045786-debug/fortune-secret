const CARD_SIZE = { width: 1080, height: 1920 };
const FONT_STACK = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const ELEMENT_COLORS = { 목: '#4f8b66', 화: '#d66b55', 토: '#bd9851', 금: '#8c9ba6', 수: '#577da2' };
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

function drawFallback(ctx, type) {
  ctx.fillStyle = type === 'compatibility' ? '#FDF4F2' : '#FBF7EF';
  ctx.fillRect(0, 0, CARD_SIZE.width, CARD_SIZE.height);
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
    ctx.drawImage(image, 0, 0, CARD_SIZE.width, CARD_SIZE.height);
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
  } else if (type === 'zodiac') {
    ctx.fillStyle = '#332e28'; ctx.font = `700 84px ${FONT_STACK}`;
    wrapText(ctx, data.title, 540, 375, 900, 96, 2);
    ctx.fillStyle = accent; ctx.font = `700 70px ${FONT_STACK}`; ctx.fillText(data.subtitle || '', 540, 495);
    roundedRect(ctx, 110, 605, 860, 300, 42); ctx.fillStyle = 'rgba(255,250,242,.9)'; ctx.fill();
    ctx.fillStyle = '#554e45'; ctx.font = `600 48px ${FONT_STACK}`;
    wrapText(ctx, data.summary, 540, 725, 760, 66, 2);
    ctx.fillStyle = accent; ctx.font = `700 52px ${FONT_STACK}`;
    roundedRect(ctx, 105, 1000, 870, 140, 70); ctx.fillStyle = '#fffaf2'; ctx.fill();
    ctx.fillStyle = accent; ctx.fillText(`${labels.luckyColor} ${data.color}   ${labels.luckyNumber} ${data.number}`, 540, 1088);
    const image = await loadZodiacImage(data);
    if (image) {
      const centerX = 540, centerY = 1490, radius = 160;
      ctx.save();
      ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#fffaf2'; ctx.shadowColor = 'rgba(54,43,25,.24)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8; ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(image, centerX - radius, centerY - radius, radius * 2, radius * 2);
      ctx.restore();
      ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 6; ctx.stroke();
    } else {
      ctx.font = `700 300px ${FONT_STACK}`; ctx.fillText(data.emoji || '☯', 540, 1545);
    }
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
  ctx.fillStyle = accent; ctx.font = `600 26px ${FONT_STACK}`;
  ctx.fillText(labels.watermark, 540, 1840);
}

export async function createShareCard(type, data, labels) {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_SIZE.width; canvas.height = CARD_SIZE.height;
  const ctx = canvas.getContext('2d');
  await drawBackground(ctx, type);
  await drawCard(ctx, type, data, labels);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG creation failed')), 'image/png'));
}

export function mountShareCardActions(container, type, data, labels, onNotice) {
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
  const makeFile = async () => new File([await createShareCard(type, data, labels)], filename, { type: 'image/png' });
  saveButton.addEventListener('click', async () => {
    try { download(await createShareCard(type, data, labels)); notify(labels.saved); }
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
