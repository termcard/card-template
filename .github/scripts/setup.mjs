// Runs once in a repository made from the template: names the npm package after the repository,
// so `npx <repository-name>` opens the card. Does nothing once the package has a name.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';

const PLACEHOLDER = 'my-termcard';
const summary = (text) => process.env.GITHUB_STEP_SUMMARY && appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
if (pkg.name !== PLACEHOLDER) {
  console.log(`The package is already named ${pkg.name}.`);
  process.exit(0);
}

const repo = (process.env.GITHUB_REPOSITORY ?? '').split('/')[1] ?? '';
const name = repo.toLowerCase().replace(/[^a-z0-9._~-]+/g, '-').replace(/^[._-]+|-+$/g, '').slice(0, 214);
if (!name) {
  summary(`Could not make an npm name from "${repo}". Set \`name\` and \`bin\` in package.json yourself.`);
  process.exit(0);
}

for (const file of ['package.json', 'README.md']) {
  writeFileSync(file, readFileSync(file, 'utf8').replaceAll(PLACEHOLDER, name));
}

let status = 'unknown';
try {
  const res = await fetch(`https://registry.npmjs.org/${name}`, { signal: AbortSignal.timeout(8000) });
  status = res.status === 404 ? 'free' : res.ok ? 'taken' : 'unknown';
} catch {}

summary(`## Your card is named \`${name}\`\n`);
summary(
  status === 'taken'
    ? `⚠️ **\`${name}\` is already taken on npm.** Unless it is yours, change \`name\` and \`bin\` in \`package.json\` before you publish (for example \`${name}-card\`).`
    : status === 'free'
      ? `✓ \`${name}\` is free on npm. After you publish, anyone can run \`npx ${name}\`.`
      : `Check that \`${name}\` is free: https://www.npmjs.com/package/${name}`,
);
summary('\nNext: edit `card.config.json`, then follow the steps in the README.');
console.log(`Named the package ${name} (npm: ${status}).`);
