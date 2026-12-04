// Before publishing: stops if the card still has the template's placeholders, and picks the next
// version, so an update needs no version bump in the repository.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';

const summary = (text) => process.env.GITHUB_STEP_SUMMARY && appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
const fail = (message) => {
  console.error(`::error::${message}`);
  summary(`❌ ${message}`);
  process.exit(1);
};

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const config = JSON.parse(readFileSync('card.config.json', 'utf8'));

if (pkg.name === 'my-termcard') fail('Set the package name in package.json (`name` and `bin`) first.');
if (config.name === 'Your Name' || config.email === 'you@example.com') {
  fail('card.config.json still has the template sample. Put your own details in it first.');
}

const parse = (v) => v.split('.').map(Number);
const newer = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

let published;
try {
  const res = await fetch(`https://registry.npmjs.org/${pkg.name.replace('/', '%2f')}`, { signal: AbortSignal.timeout(8000) });
  if (res.ok) published = Object.keys((await res.json()).versions ?? {});
} catch {
  fail('Could not reach the npm registry. Try again in a minute.');
}

if (published?.length) {
  const latest = published.reduce((a, b) => (newer(b, a) ? b : a));
  if (!newer(pkg.version, latest)) {
    const [major, minor, patch] = parse(latest);
    pkg.version = `${major}.${minor}.${patch + 1}`;
    writeFileSync('package.json', `${JSON.stringify(pkg, null, 2)}\n`);
  }
}

console.log(`Publishing ${pkg.name}@${pkg.version}`);
summary(`## Publishing \`${pkg.name}@${pkg.version}\`\n\nWhen this run is green: \`npx ${pkg.name}\``);
