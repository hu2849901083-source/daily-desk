// Copies an explicit public allowlist into a NEW repository folder. Never copies .git or user data.
const fs = require('node:fs');
const path = require('node:path');
const source = path.resolve(__dirname, '..');
const target = process.argv[2] && path.resolve(process.argv[2]);
if (!target || fs.existsSync(target)) throw new Error('Supply a new, non-existent destination folder. Existing folders are never overwritten.');
const files = [
  '.gitignore', '.gitattributes', 'LICENSE', 'README.md', 'CHANGELOG.md', 'RELEASE_NOTES.md',
  'COMMUNITY_SUBMISSION.md', 'CONTRIBUTING.md', 'PRIVACY.md', 'PUBLISHING.md',
  'SECURITY.md', 'THIRD_PARTY_NOTICES.md', 'manifest.json', 'versions.json',
  'main.js', 'styles.css', 'package.json', 'package-lock.json', 'esbuild.config.mjs',
];
const folders = ['.github', 'src', 'tests', 'scripts', 'assets/screenshots', 'assets/support'];
function copy(relative) {
  const from = path.join(source, relative);
  const to = path.join(target, relative);
  const stat = fs.lstatSync(from);
  if (stat.isSymbolicLink()) throw new Error(`Refusing symlink: ${relative}`);
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const child of fs.readdirSync(from)) copy(path.join(relative, child));
  } else {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (/\.(md|json|yml)$/.test(relative)) {
      const text = fs.readFileSync(from, 'utf8').split('hu2849901083-source/alex-desk').join('hu2849901083-source/daily-desk');
      fs.writeFileSync(to, text);
    } else fs.copyFileSync(from, to);
  }
}
for (const relative of [...files, ...folders]) copy(relative);
console.log(`Prepared public repository: ${target}`);
