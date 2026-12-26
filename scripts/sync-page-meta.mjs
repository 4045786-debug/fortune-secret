import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outputRoot = path.resolve('outputs');
const files = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function plainText(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function firstSentence(text) {
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g)?.map(part => part.trim()).filter(Boolean) || [];
  if (!sentences.length) return text;
  let result = sentences[0];
  for (const sentence of sentences.slice(1)) {
    if (result.length + sentence.length + 1 > 170) break;
    result += ` ${sentence}`;
  }
  if (result.length <= 200) return result;
  const cut = result.slice(0, 170).replace(/\s+\S*$/, '');
  return `${cut}…`;
}

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function setMeta(html, attribute, value, description) {
  const escaped = escapeAttribute(description);
  const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${value}")[^>]*>`, 'i');
  if (matcher.test(html)) return html.replace(matcher, tag => /\bcontent="[^"]*"/i.test(tag)
    ? tag.replace(/\bcontent="[^"]*"/i, `content="${escaped}"`)
    : tag.replace(/\s*\/?\s*>$/, ` content="${escaped}" />`));
  return html.replace(/<\/head>/i, `  <meta ${attribute}="${value}" content="${escaped}" />\n</head>`);
}

const koFooterLinks = '<nav class="legal-links legal-links-ko" aria-label="안내 페이지"><a href="/about">소개</a><a href="/privacy">개인정보처리방침</a><a href="/contact">문의하기</a><a href="/terms">이용약관</a></nav>';
const enFooterLinks = '<nav class="legal-links legal-links-en" aria-label="Site information"><a href="/en/about">About</a><a href="/en/privacy">Privacy</a><a href="/en/contact">Contact</a><a href="/en/terms">Terms</a></nav>';

function setFooterNav(html, className, navMarkup) {
  const navPattern = new RegExp(`<nav\\b(?=[^>]*\\bclass="[^"]*\\b${className}\\b[^"]*")[^>]*>[\\s\\S]*?<\\/nav>`, 'i');
  if (navPattern.test(html)) return html.replace(navPattern, navMarkup);
  return html.replace(/<\/footer>/i, `${navMarkup}</footer>`);
}

function pageDescription(html, relativePath) {
  if (relativePath === 'index.html') return '전통 사주와 오늘의 운세, 궁합·타로·꿈풀이를 한곳에서 확인하세요. 입력 정보는 기기에 저장됩니다.';
  if (relativePath === path.join('en', 'index.html')) return 'Explore daily fortune, traditional Saju, compatibility, tarot, and dream readings with Saju to the Minute.';
  const intro = html.match(/<section\s+class="seo-content"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/i)?.[1];
  if (intro) return firstSentence(plainText(intro));
  return html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '';
}

await collect(outputRoot);
for (const file of files) {
  const relativePath = path.relative(outputRoot, file);
  let html = await readFile(file, 'utf8');
  if (/<html\s+lang="ko"/i.test(html)) {
    html = html.replace(/<nav\b(?=[^>]*\bclass="[^"]*\blegal-links-en\b[^"]*")[^>]*>[\s\S]*?<\/nav>/i, '');
    html = setFooterNav(html, 'legal-links-ko', koFooterLinks);
  } else if (/<html\s+lang="en"/i.test(html)) {
    html = html.replace(/<nav\b(?=[^>]*\bclass="[^"]*\blegal-links-ko\b[^"]*")[^>]*>[\s\S]*?<\/nav>/i, '');
    html = setFooterNav(html, 'legal-links-en', enFooterLinks);
    if (/^en[\\/]((about|privacy|contact|terms))[\\/]index\.html$/i.test(relativePath)) {
      html = html.replace(/(<a\s+class="home"\s+href=")\/(">← Home<\/a>)/i, '$1/en$2');
    }
  }
  if (/^(?:en[\\/])?(?:about|privacy|contact|terms)[\\/]index\.html$/i.test(relativePath)) {
    if (!/\.page-foot\s*\{[^}]*display:\s*flex/i.test(html)) {
      html = html.replace(/<\/style>/i, '    .page-foot{display:flex;flex-direction:column;align-items:center;gap:8px}\n  </style>');
    }
    if (!/\.page-foot\s+\.legal-links\s*\{/i.test(html)) {
      html = html.replace(/<\/style>/i, '    .page-foot .legal-links{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:14px}\n  </style>');
    }
    html = html.replace(/\r?\n[ \t]*\r?\n(?=    \.page-foot \.legal-links)/, '\n');
  }
  const description = pageDescription(html, relativePath);
  if (!description) throw new Error(`No page description found for ${relativePath}`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'name', 'twitter:description', description);
  await writeFile(file, html);
}
console.log(`Synchronized unique descriptions across ${files.length} static HTML pages.`);
