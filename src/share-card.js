const CARD_SIZE = { width: 1080, height: 1920 };
const FONT_STACK = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const ELEMENT_COLORS = { 목: '#4f8b66', 화: '#d66b55', 토: '#bd9851', 금: '#8c9ba6', 수: '#577da2' };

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
  ctx.strokeStyle = '#927c68'; ctx.lineWidth = 5;
  for (let index = 0; index < points.length; index++) {
    const first = points[index], second = points[(index + 1) % points.length];
    ctx.beginPath(); ctx.moveTo(first.x, first.y); ctx.lineTo(second.x, second.y); ctx.stroke();
  }
  for (const point of points) {
    ctx.beginPath(); ctx.arc(point.x, point.y, 58, 0, Math.PI * 2);
    ctx.fillStyle = '#fffaf2'; ctx.fill(); ctx.strokeStyle = ELEMENT_COLORS[point.key]; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#423d36'; ctx.font = `700 32px ${FONT_STACK}`;
    ctx.textAlign = 'center'; ctx.fillText(point.key, point.x, point.y + 11);
    ctx.font = `500 21px ${FONT_STACK}`; ctx.fillText(String(elements[point.key] || 0), point.x, point.y + 39);
  }
}

function drawCard(ctx, type, data, labels) {
  const accent = type === 'compatibility' ? '#a64d5a' : '#365b48';
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = accent; ctx.font = `700 34px ${FONT_STACK}`;
  roundedRect(ctx, 350, 150, 380, 74, 37); ctx.fillStyle = '#fffaf2'; ctx.fill();
  ctx.fillStyle = accent; ctx.fillText(labels.badge, 540, 199);
  ctx.fillStyle = '#332e28'; ctx.font = `700 66px ${FONT_STACK}`;
  const titleLines = wrapText(ctx, data.title, 540, 385, 850, 88, 2);
  ctx.fillStyle = accent; ctx.font = `700 50px ${FONT_STACK}`;
  if (type === 'compatibility') ctx.fillText(`${labels.score} ${data.score}${labels.points}`, 540, 540);
  else if (type === 'saju') {
    ctx.fillText(data.subtitle || '', 540, titleLines > 1 ? 540 : 485);
    ctx.fillStyle = '#6e655a'; ctx.font = `500 28px ${FONT_STACK}`;
    const pills = (data.keywords || []).slice(0, 3);
    let x = 540 - pills.length * 125;
    pills.forEach((word) => {
      roundedRect(ctx, x, 575, 235, 66, 33); ctx.fillStyle = '#fffaf2'; ctx.fill();
      ctx.strokeStyle = '#d8c8ac'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = accent; ctx.fillText(word, x + 117, 618); x += 250;
    });
  } else ctx.fillText(data.subtitle || '', 540, 485);

  if (type === 'compatibility') {
    ctx.fillStyle = '#554e45'; ctx.font = `500 34px ${FONT_STACK}`;
    wrapText(ctx, data.summary, 540, 650, 830, 52, 3);
    ctx.strokeStyle = '#927c68'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(430, 1190); ctx.lineTo(650, 1190); ctx.stroke();
    ctx.fillStyle = '#a64d5a'; ctx.font = `700 48px ${FONT_STACK}`; ctx.fillText('♥', 540, 1206);
    drawElements(ctx, data.firstElements, 290, 1190, 140);
    drawElements(ctx, data.secondElements, 790, 1190, 140);
  } else if (type === 'zodiac') {
    ctx.fillStyle = '#554e45'; ctx.font = `500 36px ${FONT_STACK}`;
    wrapText(ctx, data.summary, 540, 650, 820, 58, 2);
    ctx.fillStyle = accent; ctx.font = `700 42px ${FONT_STACK}`;
    roundedRect(ctx, 145, 880, 790, 116, 58); ctx.fillStyle = '#fffaf2'; ctx.fill();
    ctx.fillStyle = accent; ctx.fillText(`${labels.luckyColor} ${data.color}   ${labels.luckyNumber} ${data.number}`, 540, 952);
    ctx.font = `700 148px ${FONT_STACK}`; ctx.fillText(data.emoji || '☯', 540, 1330);
  } else {
    const element = data.element || '토';
    ctx.beginPath(); ctx.arc(540, 1120, 205, 0, Math.PI * 2); ctx.fillStyle = '#fffaf2'; ctx.fill();
    ctx.lineWidth = 14; ctx.strokeStyle = ELEMENT_COLORS[element] || accent; ctx.stroke();
    ctx.fillStyle = ELEMENT_COLORS[element] || accent; ctx.font = `700 155px ${FONT_STACK}`;
    ctx.fillText(element, 540, 1175);
  }
  ctx.fillStyle = accent; ctx.font = `600 26px ${FONT_STACK}`;
  ctx.fillText(labels.watermark, 540, 1840);
}

export async function createShareCard(type, data, labels) {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_SIZE.width; canvas.height = CARD_SIZE.height;
  const ctx = canvas.getContext('2d');
  await drawBackground(ctx, type);
  drawCard(ctx, type, data, labels);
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
