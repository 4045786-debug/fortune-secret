import { readFile, writeFile } from 'node:fs/promises';

const sourcePath = 'outputs/index.html';
const targetPaths = ['outputs/saju/index.html', 'outputs/en/saju/index.html'];
const scriptPattern = /<script\b[^>]*>[\s\S]*?<\/script>/gi;

const sourceHtml = await readFile(sourcePath, 'utf8');
const sourceScripts = [...sourceHtml.matchAll(scriptPattern)];
const appScript = sourceScripts.at(-1)?.[0];
if (!appScript) throw new Error(`No inline app script found in ${sourcePath}`);

for (const targetPath of targetPaths) {
  const html = await readFile(targetPath, 'utf8');
  const targetScripts = [...html.matchAll(scriptPattern)];
  const targetScript = targetScripts.at(-1);
  if (!targetScript) throw new Error(`No inline app script found in ${targetPath}`);
  const updated = html.slice(0, targetScript.index) + appScript + html.slice(targetScript.index + targetScript[0].length);
  await writeFile(targetPath, updated);
}

console.log(`Synced Saju render logic to ${targetPaths.length} static pages.`);
