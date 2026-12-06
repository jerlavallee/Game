import {cp, mkdir, readFile, rm, stat, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist');
const entry = await readFile(resolve(root, 'index.html'), 'utf8');

// All app assets use relative URLs, so the same artifact works at / or /<repo>/.
for (const asset of ['./src/styles.css', './src/main.js']) {
  if (!entry.includes(asset)) throw new Error(`index.html is missing required asset reference: ${asset}`);
}

await rm(out, {recursive: true, force: true});
await mkdir(out, {recursive: true});
await writeFile(resolve(out, 'index.html'), entry);
await cp(resolve(root, 'src'), resolve(out, 'src'), {recursive: true});
await writeFile(resolve(out, '.nojekyll'), '');

for (const path of ['index.html', 'src/main.js', 'src/game/combat.js', 'src/data/heroes.js', '.nojekyll']) {
  const info = await stat(resolve(out, path));
  if (!info.isFile()) throw new Error(`Build output missing file: ${path}`);
}
console.log(`Static site built in ${out} (relative assets support repository subpaths).`);
