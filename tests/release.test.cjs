const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');

test('release versions and the public English identity are consistent', () => {
  const manifest = require('../manifest.json');
  const pkg = require('../package.json');
  const lock = require('../package-lock.json');
  assert.equal(manifest.name, 'Daily Desk');
  assert.equal(manifest.id, 'alex-desk');
  assert.equal(manifest.minAppVersion, '1.8.7');
  assert.equal(manifest.isDesktopOnly, true);
  assert.equal(pkg.version, manifest.version);
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.packages[''].version, manifest.version);
  assert.equal(require('../versions.json')[manifest.version], manifest.minAppVersion);
});

test('three-file installation loads without sidecar runtime dependencies', () => {
  const requests = [];
  const context = vm.createContext({ module: { exports: {} }, require(name) {
    requests.push(name);
    if (name === 'obsidian') return { Plugin: class {}, ItemView: class {}, PluginSettingTab: class {}, getLanguage: () => 'en' };
    if (name === 'child_process') return { spawn() {} };
    throw new Error(`Unbundled dependency: ${name}`);
  } });
  vm.runInContext(fs.readFileSync(path.join(root, 'main.js'), 'utf8'), context);
  assert.equal(typeof context.module.exports, 'function');
  assert.deepEqual([...new Set(requests)].sort(), ['child_process', 'obsidian']);
});

test('example banners are valid WebP files embedded in the three-file installation', () => {
  const bundle = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
  for (const name of ['rainy-city.webp', 'morning-blossom.webp']) {
    const image = fs.readFileSync(path.join(root, 'assets', 'examples', name));
    assert.equal(image.subarray(0, 4).toString(), 'RIFF');
    assert.equal(image.subarray(8, 12).toString(), 'WEBP');
    assert.ok(image.length > 1000);
    assert.ok(bundle.includes(image.toString('base64')), `${name} is not embedded in main.js`);
  }
});

test('README local document and screenshot links resolve', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const match of readme.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:|^#/.test(match[1])) continue;
    assert.ok(fs.existsSync(path.join(root, match[1])), match[1]);
  }
  assert.match(readme, /## English/);
  assert.match(readme, /## 简体中文/);
});

test('support images resolve and are documentation-only assets', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const name of ['alipay', 'paypal']) {
    const relative = `assets/support/${name}.jpg`;
    assert.ok(readme.includes(`src="${relative}"`));
    assert.ok(readme.includes(`](${relative})`));
    const image = fs.readFileSync(path.join(root, relative));
    assert.equal(image[0], 0xff);
    assert.equal(image[1], 0xd8);
    assert.ok(image.length > 1000);
    assert.ok(!fs.readFileSync(path.join(root, 'main.js'), 'utf8').includes(relative));
  }
  assert.match(readme, /All plugin features remain free/);
  assert.match(readme, /赞助完全自愿/);
});
