import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const strict = process.argv.includes('--strict');
const manifest = JSON.parse(readFileSync(resolve('content/asset-manifest.json'), 'utf8'));
const expected = Object.values(manifest.expectedOutputs ?? {}).flat();
const missing = expected.filter((path) => !existsSync(resolve(path)));
console.log(`Checked ${expected.length} expected web assets.`);
console.log(`Available: ${expected.length - missing.length}`);
if (missing.length) {
  console.log('\nMissing assets:');
  for (const path of missing) console.log(`- ${path}`);
}
if (strict && missing.length) process.exitCode = 1;