import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const indexPath = join('dist', 'index.html');
if (!existsSync(indexPath)) throw new Error('Build output is missing dist/index.html.');
const html = readFileSync(indexPath, 'utf8');
for (const value of ['TACO: TActile World Model', 'taco-wm.github.io']) {
  if (html.includes(value)) throw new Error(`Build output contains stale page content: ${value}`);
}
for (const path of readdirSync('dist', { recursive: true })) {
  if (/(^|[\/\\])private-replay([\/\\]|$)|figure1-overview\.png|(?:full|nc_new)\.mp4/.test(path)) throw new Error(`Private replay asset in build: ${path}`);
  if (/\.(html|js)$/.test(path) && readFileSync(join('dist', path), 'utf8').includes('private-replay/')) throw new Error(`Private replay URL in build: ${path}`);
}
console.log('Build output verified: no stale TACO branding or private replay assets.');