import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import translations from '../src/i18n/en.js';

const root = path.resolve('outputs/en');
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

  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?\s*>/i)?.[1];
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  if (description) html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`);
  if (title) html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/i, `$1${title}$2`);

  // English routes keep Korean footer links available after an in-app language switch.
  // Their initial no-JS fallback is English, matching the rest of the static document.
  html = html.replace(/(<nav class="legal-links legal-links-ko"[^>]*>)([\s\S]*?)(<\/nav>)/, '$1<a href="/about">About</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a><a href="/terms">Terms</a>$3');
  await writeFile(file, html);
}
console.log(`Prerendered ${htmlFiles.length} English static pages.`);
