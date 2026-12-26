import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const contentRoot = path.resolve('content');
const outputRoot = path.resolve('outputs');
const origin = 'https://www.ifortuneguide.com';
const categories = ['ilju', 'glossary', 'tarot', 'dream'];
const languages = ['ko', 'en'];
const listPaths = {
  ilju: '/ilju', glossary: '/glossary', tarot: '/tarot/cards', dream: '/dream/dict',
};
const listTitles = {
  ko: { ilju: '일주별 성향 풀이', glossary: '사주 용어 사전', tarot: '타로 카드 사전', dream: '꿈 상징 사전' },
  en: { ilju: 'Day Pillar Guide', glossary: 'Saju Glossary', tarot: 'Tarot Card Guide', dream: 'Dream Symbol Dictionary' },
};
const listDescriptions = {
  ko: {
    ilju: '60갑자 일주별 성향과 관계, 일·재물 흐름을 살펴보는 안내입니다.',
    glossary: '사주에서 자주 쓰이는 용어와 의미를 쉽게 찾아보세요.',
    tarot: '78장 타로 카드의 상징과 정방향·역방향 의미를 찾아보세요.',
    dream: '꿈에 등장한 상징과 전통 해석을 상황별로 살펴보세요.',
  },
  en: {
    ilju: 'Browse the 60 day pillars and explore their traditional Saju interpretations.',
    glossary: 'Find clear explanations of common terms used in traditional Saju.',
    tarot: 'Explore the symbolism and upright and reversed meanings of all 78 tarot cards.',
    dream: 'Browse common dream symbols and their traditional interpretations.',
  },
};
const fallbackIntros = {
  ko: {
    ilju: '60갑자 일주별 성향과 삶의 여러 영역을 살펴볼 수 있습니다. 각 풀이를 참고해 자신의 경험과 함께 읽어 보세요.',
    glossary: '사주 풀이에 자주 등장하는 개념을 주제별로 모았습니다. 낯선 용어의 뜻과 쓰임을 차근차근 확인해 보세요.',
    tarot: '각 카드의 상징과 정방향·역방향 풀이를 모았습니다. 한 장의 의미를 다양한 생활 영역과 연결해 읽어 보세요.',
    dream: '꿈에 나온 사람, 동물, 장소와 상황을 찾아볼 수 있습니다. 전통 상징을 가벼운 참고로 살펴보세요.',
  },
  en: {
    ilju: 'Browse traditional readings for all 60 day pillars and consider how their themes relate to different parts of life.',
    glossary: 'Explore common concepts used in Saju readings, with clear explanations of their meaning and context.',
    tarot: 'Browse the symbolism and upright and reversed readings for each card, across several areas of life.',
    dream: 'Look up people, animals, places, and situations that may appear in dreams. Treat traditional symbolism as a gentle reference.',
  },
};
const categoryNavText = {
  ko: { ilju: '일주', glossary: '용어', tarot: '타로', dream: '꿈', home: '홈으로', switch: 'English', feature: '관련 운세 보기', related: '관련 글', explore: '사주·타로 사전' },
  en: { ilju: 'Day Pillars', glossary: 'Glossary', tarot: 'Tarot', dream: 'Dreams', home: 'Home', switch: '한국어', feature: 'Open related reading', related: 'Related articles', explore: 'Saju & Tarot Guide' },
};
const dreamGroupEnglish = {
  '사람·관계': 'People & relationships', '동물': 'Animals', '장소': 'Places', '사물': 'Objects',
  '행동·상황': 'Actions & situations', '몸': 'Body', '자연': 'Nature',
};
const tarotSuitLabels = {
  ko: { wands: '완드', cups: '컵', swords: '소드', pentacles: '펜타클' },
  en: { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' },
};

const escapeHtml = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const unquote = value => {
  const text = value.trim();
  if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) return text.slice(1, -1).replaceAll('\\"', '"').replaceAll("''", "'");
  if (text === 'null' || text === '~') return null;
  if (text === 'true') return true;
  if (text === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(text)) return Number(text);
  return text;
};
function splitInline(value) {
  const parts = []; let current = ''; let quote = ''; let depth = 0;
  for (const char of value) {
    if (quote) { current += char; if (char === quote) quote = ''; continue; }
    if (char === '"' || char === "'") { quote = char; current += char; continue; }
    if (char === '[' || char === '{') depth++;
    if (char === ']' || char === '}') depth--;
    if (char === ',' && depth === 0) { parts.push(current.trim()); current = ''; } else current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}
function parseValue(raw) {
  const value = raw.trim();
  if (value.startsWith('{') && value.endsWith('}')) {
    return Object.fromEntries(splitInline(value.slice(1, -1)).map(part => {
      const colon = part.indexOf(':'); return [part.slice(0, colon).trim(), unquote(part.slice(colon + 1))];
    }));
  }
  if (value.startsWith('[') && value.endsWith(']')) return splitInline(value.slice(1, -1)).map(unquote);
  return unquote(value);
}
function parseMarkdown(source, file) {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing YAML frontmatter: ${file}`);
  const lines = match[1].split('\n'); const data = {};
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const entry = line.match(/^([\w-]+):\s*(.*)$/);
    if (!entry) continue;
    const [, key, raw] = entry;
    if (raw.trim()) { data[key] = parseValue(raw); continue; }
    if (key === 'related') {
      const related = [];
      while (i + 1 < lines.length && /^\s+-\s*/.test(lines[i + 1])) related.push(parseValue(lines[++i].trim().replace(/^-\s*/, '')));
      data.related = related;
    } else data[key] = '';
  }
  return { data, body: match[2].trim() };
}
function inlineMarkdown(text) {
  const tokens = []; const hold = html => { const token = `%%TOKEN${tokens.length}%%`; tokens.push(html); return token; };
  let value = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label, href, title) => {
    const safeHref = href.startsWith('javascript:') ? '#' : href;
    return hold(`<a href="${escapeHtml(safeHref)}"${title ? ` title="${escapeHtml(title)}"` : ''}>${inlineMarkdown(label)}</a>`);
  });
  value = escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/_([^_]+)_/g, '<em>$1</em>');
  return value.replace(/%%TOKEN(\d+)%%/g, (_, index) => tokens[Number(index)]);
}
function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n'); const output = []; let paragraph = []; let listType = ''; let inCode = false;
  const flushParagraph = () => { if (paragraph.length) output.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`); paragraph = []; };
  const closeList = () => { if (listType) { output.push(`</${listType}>`); listType = ''; } };
  for (const line of lines) {
    if (/^```/.test(line)) { flushParagraph(); closeList(); output.push(inCode ? '</code></pre>' : '<pre><code>'); inCode = !inCode; continue; }
    if (inCode) { output.push(escapeHtml(line)); continue; }
    if (!line.trim()) { flushParagraph(); closeList(); continue; }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) { flushParagraph(); closeList(); const level = heading[1].length; output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`); continue; }
    const item = line.match(/^\s*([-*+] |\d+\. )(.+)$/);
    if (item) {
      flushParagraph(); const nextType = /^\d/.test(item[1]) ? 'ol' : 'ul';
      if (listType !== nextType) { closeList(); output.push(`<${nextType}>`); listType = nextType; }
      output.push(`<li>${inlineMarkdown(item[2])}</li>`); continue;
    }
    if (/^>\s?/.test(line)) { flushParagraph(); closeList(); output.push(`<blockquote><p>${inlineMarkdown(line.replace(/^>\s?/, ''))}</p></blockquote>`); continue; }
    if (/^---+$/.test(line.trim())) { flushParagraph(); closeList(); output.push('<hr>'); continue; }
    closeList(); paragraph.push(line.trim());
  }
  flushParagraph(); closeList();
  return output.join('\n');
}
function routeToFile(route) {
  const clean = route.replace(/^\/+|\/+$/g, '');
  return path.join(outputRoot, clean, 'index.html');
}
function languageRoutes(pathname, alternate, language) {
  const koPath = language === 'ko' ? pathname : alternate;
  const enPath = language === 'en' ? pathname : alternate;
  return { ko: koPath, en: enPath, default: koPath };
}
function getListRoute(category, language) {
  const pathKo = listPaths[category];
  return language === 'ko' ? pathKo : `/en${pathKo}`;
}
function pageBase({ lang, title, description, canonical, alternateKo, alternateEn, h1, body, related = [], featureLink = null, listCategory = null }) {
  const texts = categoryNavText[lang]; const brand = lang === 'ko' ? '분초사주' : 'Saju to the Minute';
  const alts = `<link rel="alternate" hreflang="ko" href="${origin}${escapeHtml(alternateKo)}"><link rel="alternate" hreflang="en" href="${origin}${escapeHtml(alternateEn)}"><link rel="alternate" hreflang="x-default" href="${origin}${escapeHtml(alternateKo)}">`;
  const links = categories.map(category => `<a href="${escapeHtml(getListRoute(category, lang))}"${category === listCategory ? ' aria-current="page"' : ''}>${escapeHtml(texts[category])}</a>`).join('');
  const relatedHtml = related.length ? `<section class="card related"><h2>${texts.related}</h2><ul>${related.map(item => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(item.label)}</a></li>`).join('')}</ul></section>` : '';
  const featureHtml = featureLink?.path ? `<p class="feature-wrap"><a class="feature-link" href="${escapeHtml(featureLink.path)}">${escapeHtml(featureLink.label)}</a></p>` : '';
  const listNav = `<nav class="guide-categories" aria-label="${escapeHtml(texts.explore)}">${links}</nav>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f7f5f0">
  <title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${origin}${escapeHtml(canonical)}">${alts}
  <meta property="og:title" content="${escapeHtml(title)}"><meta property="og:site_name" content="${brand}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${origin}${escapeHtml(canonical)}"><meta property="og:image" content="${origin}/icons/icon-512.png"><meta name="twitter:description" content="${escapeHtml(description)}">
  <style>
    :root{color-scheme:light;--ink:#292a26;--muted:#68685f;--line:#e5dfd1;--paper:#f7f5f0;--card:#fffefa;--green:#24583d;--gold:#b99b63}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.7}.wrap{width:min(860px,calc(100% - 32px));margin:0 auto;padding:24px 0 48px}.top{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:15px}.brand{font-weight:750;color:var(--green);text-decoration:none}.top-actions{display:flex;align-items:center;gap:16px}.home,.switch{font-size:14px;font-weight:650;text-decoration:none}.guide-categories{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}.guide-categories a{background:#ece9df;border-radius:999px;padding:6px 13px;color:var(--green);text-decoration:none;font-size:13px}.guide-categories a[aria-current=page]{background:var(--green);color:#fff}.panel{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:clamp(20px,5vw,40px);box-shadow:0 12px 30px #493d1610}.panel h1{font-family:Georgia,"Noto Serif KR",serif;font-size:clamp(26px,5vw,38px);line-height:1.25;margin:0 0 22px;color:var(--green)}.content h2{font-size:20px;margin:27px 0 10px}.content h3{font-size:17px;margin:22px 0 8px}.content p,.content li{color:#484941}.content p{margin:0 0 16px}.content ul,.content ol{padding-left:24px}.content a{color:var(--green);text-underline-offset:3px}.content blockquote{border-left:3px solid var(--gold);padding:4px 0 4px 16px;color:var(--muted);margin:18px 0}.content code{background:#f0eee7;border-radius:4px;padding:2px 5px}.content pre{overflow:auto;background:#f0eee7;padding:14px;border-radius:10px}.card{border-top:1px solid var(--line);padding:20px 0}.card:first-of-type{border-top:0;padding-top:0}.feature-wrap{margin:26px 0 0}.feature-link{display:inline-block;background:var(--green);color:#fff!important;border-radius:12px;padding:11px 18px;text-decoration:none;font-weight:700}.related ul{margin:0;padding-left:22px}.guide-groups{display:grid;gap:18px}.guide-group{border:1px solid var(--line);background:#fffefa;border-radius:15px;padding:17px}.guide-group h2{margin:0 0 11px;font-size:18px}.guide-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px;margin:0;padding:0;list-style:none}.guide-items a{display:block;padding:8px 10px;border-radius:8px;background:#f7f5f0;text-decoration:none}.page-foot{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:24px;color:#89877e;font-size:13px;text-align:center}.page-foot .legal-links{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:14px}.page-foot nav a{color:#66665e;text-decoration:none;font-size:12px}.foot-guide{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}.foot-guide a{color:var(--green)!important}.page-foot p{margin:0}.index-intro{margin-bottom:22px}.index-intro p:last-child{margin-bottom:0}@media(max-width:580px){.wrap{padding-top:17px}.top{align-items:flex-start}.top-actions{gap:10px}.guide-categories{gap:6px}.guide-categories a{font-size:12px;padding:5px 10px}.panel{border-radius:16px}.guide-items{grid-template-columns:1fr}.guide-group{padding:14px}.page-foot{font-size:12px}}
  </style>
</head><body><main class="wrap"><header class="top"><a class="brand" href="${lang === 'ko' ? '/' : '/en'}">${brand}</a><div class="top-actions"><a class="home" href="${lang === 'ko' ? '/' : '/en'}">← ${texts.home}</a><a class="switch" href="${escapeHtml(lang === 'ko' ? alternateEn : alternateKo)}" lang="${lang === 'ko' ? 'en' : 'ko'}">${texts.switch}</a></div></header>${listNav}<article class="panel"><h1>${escapeHtml(h1)}</h1><section class="content">${body}</section>${featureHtml}${relatedHtml}</article><footer class="page-foot"><p>${brand} · ${lang === 'ko' ? '가벼운 참고와 재미를 위한 콘텐츠' : 'For reference and entertainment'}</p><nav class="legal-links" aria-label="${lang === 'ko' ? '안내 페이지' : 'Site information'}"><a href="${lang === 'ko' ? '/about' : '/en/about'}">${lang === 'ko' ? '소개' : 'About'}</a><a href="${lang === 'ko' ? '/privacy' : '/en/privacy'}">${lang === 'ko' ? '개인정보처리방침' : 'Privacy'}</a><a href="${lang === 'ko' ? '/contact' : '/en/contact'}">${lang === 'ko' ? '문의하기' : 'Contact'}</a><a href="${lang === 'ko' ? '/terms' : '/en/terms'}">${lang === 'ko' ? '이용약관' : 'Terms'}</a></nav><nav class="foot-guide" aria-label="${escapeHtml(texts.explore)}"><a href="${escapeHtml(getListRoute('ilju', lang))}">${escapeHtml(texts.explore)}</a>${links}</nav></footer></main></body></html>`;
}
function expectedPath(category, slug, lang) {
  const base = listPaths[category];
  const fullBase = lang === 'en' ? `/en${base}` : base;
  return category === 'tarot' || category === 'dream' ? `${fullBase}/${slug}` : `${fullBase}/${slug}`;
}
function translatedGroup(category, value, lang, meta) {
  if (category === 'dream') return lang === 'en' ? dreamGroupEnglish[value] || value : value;
  if (category === 'tarot') {
    if (value === 'major') return lang === 'ko' ? '메이저 아르카나' : 'Major Arcana';
    if (value === 'minor') return lang === 'ko' ? '마이너 아르카나' : 'Minor Arcana';
    return tarotSuitLabels[lang][value] || value || (lang === 'ko' ? '기타' : 'Other');
  }
  if (category === 'glossary') return value || (lang === 'ko' ? '기타' : 'Other');
  return '';
}
async function readMarkdown(file) { return parseMarkdown(await readFile(file, 'utf8'), file); }
async function listMarkdown(dir) {
  try { return (await readdir(dir, { withFileTypes: true })).filter(entry => entry.isFile() && entry.name.endsWith('.md') && entry.name !== '_index.md').map(entry => path.join(dir, entry.name)); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
function listingGroups(category, docs, lang) {
  if (category === 'ilju') return [['', docs.sort((a, b) => Number(a.meta.order || 999) - Number(b.meta.order || 999))]];
  const grouped = new Map();
  for (const doc of docs) {
    const raw = category === 'dream' ? doc.meta.symbol_group : category === 'tarot' ? (doc.meta.arcana === 'minor' ? doc.meta.suit : 'major') : '';
    const label = category === 'dream' || category === 'tarot' ? translatedGroup(category, raw, lang, doc.meta) : '';
    const key = label || '';
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(doc);
  }
  return [...grouped.entries()].sort(([a], [b]) => a.localeCompare(b, lang === 'ko' ? 'ko' : 'en'));
}

const allDocs = new Map(); const generated = []; const knownRoutes = new Map();
for (const category of categories) for (const lang of languages) {
  const dir = path.join(contentRoot, category, lang);
  const files = await listMarkdown(dir);
  const docs = [];
  for (const file of files) {
    const doc = await readMarkdown(file); const meta = doc.data;
    if (meta.lang !== lang || meta.category !== category) throw new Error(`Frontmatter category/lang mismatch: ${file}`);
    const wanted = expectedPath(category, String(meta.slug || path.basename(file, '.md')), lang);
    if (meta.path !== wanted) throw new Error(`Unexpected path ${meta.path}; expected ${wanted} (${file})`);
    if (!meta.alternate || !meta.title || !meta.description || !meta.h1 || !meta.feature_link?.path || !meta.feature_link?.label || !Array.isArray(meta.related)) throw new Error(`Required frontmatter field missing: ${file}`);
    docs.push({ ...doc, file, meta });
  }
  docs.sort((a, b) => Number(a.meta.order || 999) - Number(b.meta.order || 999) || String(a.meta.slug).localeCompare(String(b.meta.slug)));
  allDocs.set(`${category}/${lang}`, docs);
}

for (const category of categories) for (const lang of languages) {
  const docs = allDocs.get(`${category}/${lang}`) || [];
  for (const doc of docs) {
    const meta = doc.meta; const routes = languageRoutes(meta.path, meta.alternate, lang);
    if (!allDocs.get(`${category}/${lang === 'ko' ? 'en' : 'ko'}`)?.some(other => other.meta.path === meta.alternate && other.meta.alternate === meta.path)) throw new Error(`Missing reciprocal alternate: ${meta.path} ↔ ${meta.alternate}`);
    const body = renderMarkdown(doc.body.replace(/^#\s+.+(?:\n+|$)/, ''));
    const html = pageBase({ lang, title: meta.title, description: meta.description, canonical: meta.path, alternateKo: routes.ko, alternateEn: routes.en, h1: meta.h1, body, related: Array.isArray(meta.related) ? meta.related : [], featureLink: meta.feature_link || null });
    const out = routeToFile(meta.path); await mkdir(path.dirname(out), { recursive: true }); await writeFile(out, html, 'utf8');
    generated.push({ route: meta.path, file: out, category, lang, kind: 'detail', meta }); knownRoutes.set(meta.path, out);
  }
}

for (const category of categories) for (const lang of languages) {
  const dir = path.join(contentRoot, category, lang); const indexFile = path.join(dir, '_index.md');
  let indexDoc = null;
  try { indexDoc = parseMarkdown(await readFile(indexFile, 'utf8'), indexFile); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  const canonical = indexDoc?.data.path || getListRoute(category, lang);
  const alternate = indexDoc?.data.alternate || getListRoute(category, lang === 'ko' ? 'en' : 'ko');
  if (canonical !== getListRoute(category, lang)) throw new Error(`Unexpected list route ${canonical} for ${category}/${lang}`);
  const routes = languageRoutes(canonical, alternate, lang);
  const docs = allDocs.get(`${category}/${lang}`) || [];
  if (indexDoc && indexDoc.data.lang !== lang) throw new Error(`Index lang mismatch: ${indexFile}`);
  const introMarkdown = indexDoc ? indexDoc.body.split(/^##\s+/m)[0].replace(/^#\s+.+(?:\n+|$)/, '').trim() : fallbackIntros[lang][category];
  const groups = listingGroups(category, docs, lang);
  const groupMarkup = groups.map(([label, items]) => `<section class="guide-group">${label ? `<h2>${escapeHtml(label)}</h2>` : ''}<ul class="guide-items">${items.map(item => `<li><a href="${escapeHtml(item.meta.path)}">${escapeHtml(item.meta.h1)}</a></li>`).join('')}</ul></section>`).join('\n');
  const body = `<div class="index-intro">${renderMarkdown(introMarkdown)}</div><div class="guide-groups">${groupMarkup}</div>`;
  const title = indexDoc?.data.title || `${listTitles[lang][category]} | ${lang === 'ko' ? '분초사주' : 'Saju to the Minute'}`;
  const description = indexDoc?.data.description || listDescriptions[lang][category];
  const h1 = indexDoc?.data.h1 || listTitles[lang][category];
  const html = pageBase({ lang, title, description, canonical, alternateKo: routes.ko, alternateEn: routes.en, h1, body, featureLink: indexDoc?.data.feature_link || null, listCategory: category });
  const out = routeToFile(canonical); await mkdir(path.dirname(out), { recursive: true }); await writeFile(out, html, 'utf8');
  generated.push({ route: canonical, file: out, category, lang, kind: 'list', meta: indexDoc?.data || { path: canonical, alternate } }); knownRoutes.set(canonical, out);
}

// Main app navigation/footer entry points expose the guide and each category listing.
async function collectHtml(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await collectHtml(file));
    else if (entry.isFile() && entry.name.endsWith('.html')) found.push(file);
  }
  return found;
}
for (const file of await collectHtml(outputRoot)) {
  let html = await readFile(file, 'utf8');
  if (!/id="sideNav"/i.test(html) || /class="guide-entry"/i.test(html)) continue;
  const lang = /<html\s+lang="en"/i.test(html) ? 'en' : 'ko'; const text = categoryNavText[lang];
  const links = categories.map(category => `<a href="${escapeHtml(getListRoute(category, lang))}">${escapeHtml(text[category])}</a>`).join('');
  const navEntry = `<a class="guide-entry" href="${escapeHtml(getListRoute('ilju', lang))}"><i>▤</i><span>${escapeHtml(text.explore)}</span></a>`;
  html = html.replace(/(<nav\b[^>]*id="sideNav"[^>]*>[\s\S]*?)(<\/nav>)/i, `$1${navEntry}$2`);
  const footerNav = `<nav class="foot-guide" aria-label="${escapeHtml(text.explore)}"><a href="${escapeHtml(getListRoute('ilju', lang))}">${escapeHtml(text.explore)}</a>${links}</nav>`;
  html = html.replace(/<\/footer>/i, `${footerNav}</footer>`);
  if (!html.includes('.foot-guide{')) html = html.replace(/<\/style>/i, '    .foot-guide{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:14px}.foot-guide a{color:#24583d;text-decoration:none}\n  </style>');
  await writeFile(file, html, 'utf8');
}

// Validate generated-page internal links, metadata, and reciprocal language alternates.
const routes = new Set(generated.map(page => page.route));
const outputRoutes = new Set(['/']);
for (const file of await collectHtml(outputRoot)) {
  const rel = path.relative(outputRoot, file).split(path.sep).join('/');
  outputRoutes.add(rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '')}`);
}
function existsRoute(route) {
  if (!route || !route.startsWith('/')) return false;
  return outputRoutes.has(route.replace(/\/$/, '') || '/') || outputRoutes.has(route);
}
const broken = [];
let validatedInternalLinks = 0;
for (const page of generated) {
  const html = await readFile(page.file, 'utf8');
  for (const required of [`<html lang="${page.lang}">`, '<title>', 'name="description"', 'property="og:title"', 'property="og:description"', 'rel="canonical"', 'hreflang="ko"', 'hreflang="en"', 'hreflang="x-default"']) if (!html.includes(required)) throw new Error(`${page.route} missing ${required}`);
  for (const href of [...html.matchAll(/\bhref="([^"#][^"]*)"/g)].map(match => match[1])) {
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('https://')) continue;
    const internal = href.split(/[?#]/, 1)[0];
    if (internal.startsWith('/')) { if (!existsRoute(internal)) broken.push(`${page.route} → ${internal}`); else validatedInternalLinks++; }
  }
  const alts = [...html.matchAll(/hreflang="(ko|en|x-default)" href="https:\/\/www\.ifortuneguide\.com([^\"]*)"/g)];
  const altMap = Object.fromEntries(alts.map(match => [match[1], match[2]]));
  const own = page.meta.path || page.route; const other = page.meta.alternate;
  if (page.lang === 'ko' && (altMap.ko !== own || altMap.en !== other || altMap['x-default'] !== own)) throw new Error(`Bad Korean alternate tags: ${page.route}`);
  if (page.lang === 'en' && (altMap.en !== own || altMap.ko !== other || altMap['x-default'] !== other)) throw new Error(`Bad English alternate tags: ${page.route}`);
}
if (broken.length) throw new Error(`Broken internal links:\n${broken.join('\n')}`);

const sitemapFile = path.join(outputRoot, 'sitemap.xml'); let sitemap = await readFile(sitemapFile, 'utf8');
const sitemapRoutes = [...new Set([...sitemap.matchAll(/<loc>https:\/\/www\.ifortuneguide\.com([^<]*)<\/loc>/g)].map(match => match[1] || '/').concat([...routes]))].sort();
sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(route => `  <url><loc>${origin}${route === '/' ? '/' : route}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(sitemapFile, sitemap, 'utf8');
const counts = categories.map(category => `${category}: KO ${generated.filter(page => page.category === category && page.lang === 'ko' && page.kind === 'list').length} list/${generated.filter(page => page.category === category && page.lang === 'ko' && page.kind === 'detail').length} detail, EN ${generated.filter(page => page.category === category && page.lang === 'en' && page.kind === 'list').length} list/${generated.filter(page => page.category === category && page.lang === 'en' && page.kind === 'detail').length} detail`).join('; ');
console.log(`Built ${generated.filter(page => page.kind === 'list').length} category pages and ${generated.filter(page => page.kind === 'detail').length} detail pages. ${counts}. Validated ${validatedInternalLinks} internal links; reciprocal alternate and feature/related link checks passed; sitemap has ${sitemapRoutes.length} URLs.`);
