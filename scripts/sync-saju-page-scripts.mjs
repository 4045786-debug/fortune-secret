import { readFile, writeFile } from 'node:fs/promises';

const sourcePath = 'outputs/index.html';
const targetPaths = [
  'outputs/saju/index.html', 'outputs/en/saju/index.html',
  'outputs/tojeong/index.html', 'outputs/en/tojeong/index.html',
  'outputs/sinnyeon/index.html', 'outputs/en/sinnyeon/index.html',
  'outputs/today/index.html', 'outputs/en/today/index.html',
  'outputs/gunghap/index.html', 'outputs/en/gunghap/index.html',
  'outputs/tarot/index.html', 'outputs/en/tarot/index.html',
  'outputs/dream/index.html', 'outputs/en/dream/index.html',
  'outputs/ddi/index.html', 'outputs/en/ddi/index.html',
  'outputs/report/strengths/index.html', 'outputs/en/report/strengths/index.html',
  'outputs/report/personality/index.html', 'outputs/en/report/personality/index.html',
];
const scriptPattern = /<script\b[^>]*>[\s\S]*?<\/script>/gi;

const sourceHtml = await readFile(sourcePath, 'utf8');
const inlineScripts = html => [...html.matchAll(scriptPattern)]
  .filter(match => !/\bsrc\s*=/.test(match[0].slice(0, match[0].indexOf('>'))));
const sourceScripts = inlineScripts(sourceHtml);
const appScript = sourceScripts.at(-1)?.[0];
if (!appScript) throw new Error(`No inline app script found in ${sourcePath}`);

for (const targetPath of targetPaths) {
  const html = await readFile(targetPath, 'utf8');
  const targetScripts = inlineScripts(html);
  const targetScript = targetScripts.at(-1);
  if (!targetScript) throw new Error(`No inline app script found in ${targetPath}`);
  const updated = html.slice(0, targetScript.index) + appScript + html.slice(targetScript.index + targetScript[0].length);
  await writeFile(targetPath, updated);
}

console.log(`Synced shared app render logic to ${targetPaths.length} static pages.`);
