import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import en from '../src/i18n/en.js';

const outputRoot = path.resolve('outputs');
const sourcePath = path.join(outputRoot, 'index.html');
const sourceHtml = await readFile(sourcePath, 'utf8');

function extractSection(html, className) {
  const marker = `<section class="${className}">`;
  const start = html.indexOf(marker);
  if (start < 0) throw new Error(`Missing ${marker}`);
  const end = html.indexOf('</section>', start);
  if (end < 0) throw new Error(`Unclosed ${marker}`);
  return html.slice(start, end + '</section>'.length);
}

function replaceSection(html, className, section) {
  const marker = `<section class="${className}">`;
  const start = html.indexOf(marker);
  if (start < 0) return html;
  const end = html.indexOf('</section>', start);
  if (end < 0) throw new Error(`Unclosed ${marker}`);
  if (html.indexOf(marker, end + '</section>'.length) >= 0) throw new Error(`Multiple ${marker} sections`);
  return html.slice(0, start) + section + html.slice(end + '</section>'.length);
}

const quickSection = extractSection(sourceHtml, 'quick-grid');
const menuSection = extractSection(sourceHtml, 'menu-grid');
const pastelRulesMatch = sourceHtml.match(/^[ \t]*\.menu-card:nth-child\(1\)[^\r\n]*\r?\n[ \t]*\.menu-card:nth-child\(2\)[^\r\n]*\r?\n[ \t]*\.menu-card:nth-child\(3\)[^\r\n]*\r?\n[ \t]*\.menu-card:nth-child\(4\)[^\r\n]*/m);
if (!pastelRulesMatch) throw new Error(`Missing Explore Readings pastel rules in ${sourcePath}`);
const pastelRules = pastelRulesMatch[0];
const getTranslation = key => key.split('.').reduce((value, part) => value?.[part], en);
function localizeSection(section, file) {
  const localized = section.replace(/<([a-z][\w:-]*)\b([^>]*\bdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/gi, (whole, tag, attrs, key) => {
    const value = getTranslation(key);
    if (typeof value !== 'string') throw new Error(`Missing English translation ${key} in ${file}`);
    return `<${tag}${attrs}>${value}</${tag}>`;
  });
  return localized.replace(/(<a class="(?:quick|menu-card)" href=")\/(?!en\/)([^"]+)/g, '$1/en/$2');
}

async function collectHtml(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtml(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.html') && fullPath !== sourcePath) files.push(fullPath);
  }
  return files;
}

let synced = 0;
for (const file of await collectHtml(outputRoot)) {
  let html = await readFile(file, 'utf8');
  if (!html.includes('<section class="quick-grid">') || !html.includes('<section class="menu-grid">')) continue;

  const isEnglish = path.relative(outputRoot, file).startsWith(`en${path.sep}`);
  html = replaceSection(html, 'quick-grid', isEnglish ? localizeSection(quickSection, file) : quickSection);
  html = replaceSection(html, 'menu-grid', isEnglish ? localizeSection(menuSection, file) : menuSection);
  const existingPastelRules = /^[ \t]*\.menu-card:nth-child\(1\)[\s\S]*?^[ \t]*\.menu-card:nth-child\(4\)[^\r\n]*/m;
  if (existingPastelRules.test(html)) html = html.replace(existingPastelRules, pastelRules);
  else {
    const fourthQuickRule = /^[ \t]*\.quick:nth-child\(4\)[^\r\n]*/m;
    if (!fourthQuickRule.test(html)) throw new Error(`Missing CSS insertion point in ${file}`);
    html = html.replace(fourthQuickRule, match => `${match}\n${pastelRules}`);
  }

  const quickHrefs = [...html.matchAll(/<a class="quick" href="([^"]+)"/g)].map(match => match[1]);
  const menuHrefs = [...html.matchAll(/<a class="menu-card" href="([^"]+)"/g)].map(match => match[1]);
  const localePrefix = isEnglish ? '/en' : '';
  if (quickHrefs[1] !== `${localePrefix}/tojeong` || quickHrefs[2] !== `${localePrefix}/sinnyeon`) {
    throw new Error(`Top home cards are out of order in ${file}`);
  }
  if (menuHrefs[2] !== `${localePrefix}/report/strengths` || menuHrefs[3] !== `${localePrefix}/report/personality`) {
    throw new Error(`Explore Readings cards are out of order in ${file}`);
  }
  for (let index = 1; index <= 4; index += 1) {
    if (!html.includes(`.menu-card:nth-child(${index}){background:linear-gradient`)) {
      throw new Error(`Missing pastel card ${index} in ${file}`);
    }
  }

  await writeFile(file, html, 'utf8');
  synced += 1;
}

console.log(`Synced home card order and pastel styles to ${synced} static app pages.`);
