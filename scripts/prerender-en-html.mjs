import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import translations from '../src/i18n/en.js';

const root = path.resolve('outputs/en');
const sourceHtml = await readFile(path.resolve('outputs/index.html'), 'utf8');
const scriptPattern = /<script\b[^>]*>[\s\S]*?<\/script>/gi;
const inlineScripts = html => [...html.matchAll(scriptPattern)]
  .filter(match => !/\bsrc\s*=/.test(match[0].slice(0, match[0].indexOf('>'))));
const appScript = inlineScripts(sourceHtml).at(-1)?.[0];
if (!appScript) throw new Error('No inline app script found in outputs/index.html');
const htmlFiles = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (entry.isFile() && entry.name === 'index.html') htmlFiles.push(full);
  }
}
const get = key => key.split('.').reduce((value, part) => value?.[part], translations);
const escapeAttribute = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;');

await collect(root);
for (const file of htmlFiles) {
  let html = await readFile(file, 'utf8');
  if (!/<html\s+lang="en"/i.test(html)) throw new Error(`${file} must declare lang="en"`);

  html = html.replace(/<([a-z][\w:-]*)\b([^>]*\bdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/gi, (whole, tag, attrs, key) => {
    const value = get(key);
    if (value === undefined || value === null || typeof value === 'object') throw new Error(`Missing English translation ${key} in ${file}`);
    return `<${tag}${attrs}>${String(value)}</${tag}>`;
  });
  html = html.replace(/\sdata-i18n-aria="([^"]+)"/g, (whole, key) => {
    const value = get(key);
    if (typeof value !== 'string') throw new Error(`Missing English aria translation ${key} in ${file}`);
    return ` aria-label="${escapeAttribute(value)}"`;
  });
  html = html.replace(/aria-label="[^"]*"(?=[^>]*\bdata-i18n-aria="([^"]+)")/g, (whole, key) => {
    const value = get(key);
    if (typeof value !== 'string') throw new Error(`Missing English aria translation ${key} in ${file}`);
    return `aria-label="${escapeAttribute(value)}"`;
  });
  html = html.replace(/aria-label="[^"]*"\s+aria-label="([^"]+)"/g, 'aria-label="$1"');
  html = html.replace('<span id="fortuneDay">하루의 기운</span>', '<span id="fortuneDay">Today’s energy</span>');
  html = html.replace('aria-label="안내 페이지"', 'aria-label="Site information"');
  html = html.replace('<h2 id="modalTitle">내 정보</h2><p id="modalDesc">정보를 입력하고 나만의 운세를 시작하세요.</p>', '<h2 id="modalTitle">My Profile</h2><p id="modalDesc">Add your details to get started.</p>');
  if (html.includes('function showModal(')) {
    const appScripts=inlineScripts(html),target=appScripts.at(-1);
    if (!target) throw new Error(`No inline app script found in ${file}`);
    html=html.slice(0,target.index)+appScript+html.slice(target.index+target[0].length);
  }

  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?\s*>/i)?.[1];
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  let effectiveTitle = title;
  if (path.relative(root, file) === 'index.html') {
    effectiveTitle = escapeAttribute(translations.seo.title);
    html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>'+effectiveTitle+'</title>');
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?\s*>)/i, '$1'+effectiveTitle+'$2');
  }
  html = html.replace(/<link\s+rel="manifest"\s+href="(?:\.\/)?manifest\.json"\s*\/?\s*>/i, '<link rel="manifest" href="/en/manifest.json" />');
  if (description) html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`);
  if (effectiveTitle) html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/i, `$1${effectiveTitle}$2`);

  await writeFile(file, html);
}
console.log(`Prerendered ${htmlFiles.length} English static pages.`);
