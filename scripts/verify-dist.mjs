import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const indexPath = join('dist', 'index.html');
if (!existsSync(indexPath)) throw new Error('Build output is missing dist/index.html.');
const html = readFileSync(indexPath, 'utf8');
for (const value of ['TACO: TActile World Model', 'taco-wm.github.io']) {
  if (html.includes(value)) throw new Error(`Build output contains stale page content: ${value}`);
}
console.log('Build output verified: no stale TACO page content detected.');