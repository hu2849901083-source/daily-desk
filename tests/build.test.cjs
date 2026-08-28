const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { build } = require('esbuild');
const root = path.join(__dirname, '..');

test('Windows and Linux embedded script line endings produce the same bundle', async () => {
  const { createBuildOptions, normalizeText } = await import('../scripts/build-options.mjs');
  const outputs = [];
  for (const eol of ['\n', '\r\n', '\r']) {
    const options = createBuildOptions(async (file) => normalizeText(await fs.readFile(file, 'utf8')).replace(/\n/g, eol));
    const result = await build({ ...options, write: false });
    outputs.push(result.outputFiles[0].text);
  }
  assert.equal(outputs[0], outputs[1]);
  assert.equal(outputs[0], outputs[2]);
  assert.equal(outputs[0], await fs.readFile(path.join(root, 'main.js'), 'utf8'));
});

test('release directory contains exactly three current, canonical build assets', async () => {
  const { normalizeText } = await import('../scripts/build-options.mjs');
  const names = ['main.js', 'manifest.json', 'styles.css'];
  const releaseDir = path.join(root, 'dist', 'release');
  assert.deepEqual((await fs.readdir(releaseDir)).sort(), names.sort());
  for (const name of names) {
    const output = await fs.readFile(path.join(releaseDir, name), 'utf8');
    assert.equal(output, normalizeText(await fs.readFile(path.join(root, name), 'utf8')));
    assert.ok(!output.includes('\r'), name);
  }
  const manifest = JSON.parse(await fs.readFile(path.join(releaseDir, 'manifest.json'), 'utf8'));
  assert.equal(manifest.version, require('../package.json').version);
});
