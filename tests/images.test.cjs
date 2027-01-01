const test = require('node:test');
const assert = require('node:assert/strict');
const { createHarness } = require('./helpers/harness.cjs');

async function setup(settings = {}, folder = 'Media') {
  const h = await createHarness('zh', settings, {
    'Media/one.jpg': '', 'Media/album/a,b.PNG': '', 'Media/other.md': '',
    'Media2/one.jpg': '', 'Image/two.webp': '',
  }, true);
  h.plugin.app.vault.getConfig = (key) => key === 'attachmentFolderPath' ? folder : '';
  h.plugin.app.workspace.getActiveFile = () => ({ parent: { path: 'Media' } });
  h.plugin.settingTab.display();
  assert.doesNotMatch(h.plugin.settingTab.containerEl.textContent, /每日提醒/);
  const picker = (multi) => {
    const label = multi ? '选择封面图片' : '选择图片';
    const button = [...h.plugin.settingTab.containerEl.querySelectorAll('button')].find(b => b.textContent === label);
    button.click();
    return h.document.querySelector('.ad-media-picker');
  };
  return { ...h, picker };
}

const tick = () => new Promise(resolve => setImmediate(resolve));

test('avatar picker uses the attachment folder, cancels cleanly and references the original', async () => {
  const h = await setup({ avatarPath: 'Image/two.webp', avatarPositionY: 19 });
  let picker = h.picker(false);
  assert.equal(picker.querySelector('select').value, 'Media');
  assert.equal(picker.querySelectorAll('.ad-media-tile').length, 2);
  picker.querySelector('.ad-media-tile').click();
  picker.querySelector('.ad-media-actions button').click();
  assert.equal(h.plugin.settings.avatarPath, 'Image/two.webp');
  picker = h.picker(false);
  picker.querySelector('[aria-label="Media/one.jpg"]').click();
  picker.querySelector('.mod-cta').click();
  await tick();
  assert.equal(h.plugin.persisted.avatarPath, 'Media/one.jpg');
  assert.equal(h.plugin.persisted.avatarPositionY, 50);
  assert.equal(h.plugin.app.vault.getFiles().length, 5);
  assert.ok(h.plugin.settingTab.containerEl.querySelector('.ad-avatar-crop-stage'));
});

test('cover picker retains order, filenames with commas and selections across filters', async () => {
  const h = await setup({heroImages: 'Image/two.webp,Media/one.jpg'});
  const picker = h.picker(true);
  assert.equal(picker.querySelectorAll('.ad-media-remove').length, 2);
  picker.querySelector('.ad-media-remove').click();
  const search = picker.querySelector('input');
  search.value = 'A,B';
  search.dispatchEvent(new h.document.defaultView.Event('input'));
  assert.equal(picker.querySelectorAll('.ad-media-tile').length, 1);
  picker.querySelector('.ad-media-tile').click();
  picker.querySelector('.mod-cta').click();
  await tick();
  assert.equal(h.plugin.persisted.heroImages, 'Media/one.jpg\nMedia/album/a,b.PNG');
  assert.deepEqual(Array.from(h.plugin.resolveHeroImages([]), f => f.path), ['Media/one.jpg', 'Media/album/a,b.PNG']);
});

test('relative attachments, root Image fallback and empty folders are resolved on open', async () => {
  const h = await setup({}, './album');
  assert.equal(h.picker(false).querySelector('select').value, 'Media/album');
  h.document.querySelector('.ad-media-actions button').click();
  h.plugin.app.vault.getConfig = () => '/';
  assert.equal(h.picker(true).querySelector('select').value, 'Image');
  h.document.querySelector('.ad-media-actions button').click();
  h.plugin.app.vault.getConfig = () => 'Empty';
  assert.ok(h.picker(false).querySelector('.ad-media-grid p'));
});

test('removing every cover stays empty after reload, and the former reminder is absent', async () => {
  const h = await setup({ heroImagePath: 'Image/two.webp', motto: '旧的提醒' });
  const picker = h.picker(true);
  picker.querySelector('.ad-media-remove').click();
  picker.querySelector('.mod-cta').click();
  await tick();
  const reload = await createHarness('zh', h.plugin.persisted, {}, true);
  reload.plugin.settingTab.display();
  await reload.view.render();
  assert.equal(reload.plugin.settings.heroImages, '');
  assert.doesNotMatch(reload.plugin.settingTab.containerEl.textContent, /每日提醒/);
  assert.equal(reload.view.contentEl.querySelector('.ad-motto'), null);
  assert.ok(reload.view.contentEl.querySelector('.ad-hero-caption'));
});

test('desktop picker limits the initial load and searches files outside the first batch', async () => {
  const notes = Object.fromEntries(Array.from({ length: 55 }, (_, i) => ['Gallery/img-' + i + '.jpg', '']));
  const h = await createHarness('en', {}, notes);
  h.plugin.settingTab.display();
  const root = h.plugin.settingTab.containerEl;
  const coverButton = [...root.querySelectorAll('button')].find(b => b.textContent === 'Choose cover images');
  coverButton.click();
  const picker = h.document.querySelector('.ad-media-picker');
  assert.equal(picker.querySelectorAll('.ad-media-tile').length, 48);
  const last = h.plugin.app.vault.getFiles().find(f => !picker.querySelector('[aria-label="' + f.path + '"]'));
  const search = picker.querySelector('input');
  search.value = last.name;
  search.dispatchEvent(new h.document.defaultView.Event('input'));
  assert.equal(picker.querySelector('.ad-media-tile').title, last.path);
  search.value = '';
  search.dispatchEvent(new h.document.defaultView.Event('input'));
  picker.querySelector('.ad-media-more').click();
  assert.equal(picker.querySelectorAll('.ad-media-tile').length, 55);
  assert.equal(picker.querySelector('.ad-media-more'), null);
});
