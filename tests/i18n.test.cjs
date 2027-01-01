const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createI18n, messages, defaultText } = require('../src/i18n');
const { createHarness } = require('./helpers/harness.cjs');

test('Obsidian language determines the UI, with explicit English fallback', () => {
  for (const code of ['zh', 'zh-CN', 'zh_Hans', 'zh-hans-CN']) {
    assert.equal(createI18n(() => code).t('今天'), '今天');
  }
  for (const code of ['en', 'en-GB', 'de', 'fr', 'ja', 'zh-TW', undefined]) {
    assert.equal(createI18n(() => code).t('今天'), 'Today');
  }
});

test('all English messages are translated and keep every placeholder', () => {
  for (const [key, value] of Object.entries(messages)) {
    assert.ok(value.length > 0, key);
    assert.doesNotMatch(value, /\p{Script=Han}/u, key);
    assert.deepEqual([...key.matchAll(/\{\d+\}/g)].map(m => m[0]).sort(), [...value.matchAll(/\{\d+\}/g)].map(m => m[0]).sort(), key);
  }
  const source = fs.readFileSync(path.join(__dirname, '../src/main.js'), 'utf8');
  for (const match of source.matchAll(/\bt\(("(?:\\.|[^"\\])*")/g)) {
    assert.ok(Object.hasOwn(messages, JSON.parse(match[1])), match[1]);
  }
});

test('interpolated text is not re-translated or interpreted as a replacement pattern', () => {
  const en = createI18n(() => 'en');
  assert.equal(en.t('打开 {0}', '今天 $& <note>'), 'Open 今天 $& <note>');
});

test('default text migrates once; custom text, paths and future explicit overrides survive', () => {
  let code = 'zh';
  const i18n = createI18n(() => code);
  const settings = { ...defaultText, displayName: 'Alex', todayTitle: '我的今天', dailyFolder: '每日随笔', taskFolders: '项目\nProjects' };
  assert.equal(i18n.migrateTextSettings(settings), true);
  assert.equal(settings.displayName, 'Alex');
  assert.equal(settings.todayTitle, '我的今天');
  assert.equal(settings.heroCaption, '');
  code = 'en';
  assert.equal(i18n.settingText(settings, 'heroCaption'), messages[defaultText.heroCaption]);
  assert.equal(i18n.settingText(settings, 'todayTitle'), '我的今天');
  assert.equal(settings.dailyFolder, '每日随笔');
  assert.equal(settings.taskFolders, '项目\nProjects');
  settings.todayTitle = '当下';
  assert.equal(i18n.migrateTextSettings(settings), false);
  assert.equal(i18n.settingText(settings, 'todayTitle'), '当下');
});

test('dates, weekdays and compact numbers follow the UI language without changing Moment', () => {
  const date = new Date(2026, 7, 27, 9);
  const en = createI18n(() => 'en');
  const zh = createI18n(() => 'zh');
  assert.match(en.formatDate(date), /August 27, 2026/);
  assert.match(zh.formatDate(date), /2026年8月27日/);
  assert.equal(en.formatNumber(140000, true), '140K');
  assert.equal(zh.formatNumber(140000, true), '14.0万');
  assert.deepEqual(en.weekdays(), ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
});

for (const code of ['en', 'zh']) {
  for (const populated of [false, true]) {
    test(`${code} full home, settings, calendar and task filters render (${populated ? 'populated' : 'empty'})`, async () => {
      const notes = populated ? {
        'Daily Notes/2026-08-27.md': '# My journal\nA good day.\n- [ ] Plan tomorrow\n- [x] Read a page',
        'Projects/Example.md': '- [ ] Finish a small task',
      } : {};
      const h = await createHarness(code, { dailyFolder: 'Daily Notes' }, notes);
      await h.view.render();
      h.plugin.settingTab.display();
      assert.deepEqual(h.errors, []);
      assert.equal(h.view.contentEl.querySelector('.ad-error'), null);
      assert.equal(h.view.getDisplayText(), 'Daily Desk');
      assert.match(h.view.contentEl.textContent, code === 'en' ? /Task pickup/ : /待办拾取/);
      assert.match(h.plugin.settingTab.containerEl.textContent, code === 'en' ? /Choose image/ : /选择图片/);
      h.view.contentEl.querySelector('.ad-life-today-button').click();
      assert.match(h.document.querySelector('.ad-life-calendar-weekdays').textContent, code === 'en' ? /MonTue/ : /一二/);
      h.view.contentEl.querySelectorAll('.ad-task-filters button')[1].click();
      if (code === 'en') {
        assert.doesNotMatch(h.document.body.textContent, /\p{Script=Han}/u);
        for (const node of h.document.querySelectorAll('[aria-label], [title], [data-label], [placeholder]')) {
          for (const attr of ['aria-label', 'title', 'data-label', 'placeholder']) assert.doesNotMatch(node.getAttribute(attr) || '', /\p{Script=Han}/u);
        }
      }
    });
  }
}

test('a restart in English preserves Chinese user text and Markdown task writeback', async () => {
  const initial = await createHarness('zh', { ...defaultText, displayName: 'Alex', todayTitle: '我的文字', dailyFolder: '每日随笔' });
  const h = await createHarness('en', initial.plugin.persisted, { '每日随笔/2026-08-27.md': '- [ ] 整理笔记\r\n- [x] 已完成\r\n' });
  await h.view.render();
  assert.deepEqual(h.errors, []);
  assert.match(h.view.contentEl.textContent, /我的文字/);
  assert.match(h.view.contentEl.textContent, /整理笔记/);
  assert.equal(h.view.contentEl.querySelector('.ad-hero-caption').textContent, messages[defaultText.heroCaption]);
  assert.doesNotMatch(h.view.contentEl.textContent, /Make a little time/);
  const data = await h.plugin.collectData();
  await h.plugin.toggleTask(data.taskQueue.pending[0]);
  assert.equal(h.sources['每日随笔/2026-08-27.md'], '- [x] 整理笔记\r\n- [x] 已完成\r\n');
  assert.equal(h.plugin.settings.dailyFolder, '每日随笔');
});

test('new journal files use stable ISO names after switching language', async () => {
  const h = await createHarness('zh');
  assert.equal(h.plugin.settings.dailyFolder, '今日随笔');
  const restarted = await createHarness('en', h.plugin.persisted);
  await restarted.plugin.openToday();
  assert.ok(Object.hasOwn(restarted.sources, '今日随笔/2026-08-27.md'));
  assert.match(restarted.sources['今日随笔/2026-08-27.md'], /# 2026-08-27/);
});

test('a first install creates localized example notes and two ready-to-use banners', async () => {
  for (const [code, noteNames, expectedTitle] of [
    ['en', ['Rainy City.md', 'Morning Blossom.md'], 'Vault overview'],
    ['zh', ['雨夜城市.md', '晨光花树.md'], '知识概览'],
  ]) {
    const h = await createHarness(code, null);
    assert.equal(h.plugin.settings.dailyFolder, code === 'zh' ? '今日随笔' : 'Daily Notes');
    assert.equal(h.plugin.settings.heroImages,
      'Daily Desk Examples/images/rainy-city.webp\nDaily Desk Examples/images/morning-blossom.webp');
    assert.equal(h.plugin.settings.exampleContentVersion, 1);
    assert.ok(h.sources['Daily Desk Examples/images/rainy-city.webp'] instanceof ArrayBuffer);
    assert.ok(h.sources['Daily Desk Examples/images/morning-blossom.webp'] instanceof ArrayBuffer);
    for (const name of noteNames) {
      const source = h.sources[`Daily Desk Examples/${name}`];
      assert.match(source, /Daily Desk Examples\/images\/(rainy-city|morning-blossom)\.webp/);
      assert.match(source, code === 'zh' ? /相对路径/ : /relative path/i);
      assert.match(source, code === 'zh' ? /选择封面图片/ : /choose cover images/i);
    }
    await h.view.render();
    assert.match(h.view.contentEl.textContent, new RegExp(expectedTitle));
    assert.equal(h.view.contentEl.querySelectorAll('.ad-hero-slide').length, 2);
  }
});

test('vault refresh preserves the page and daily preview scroll positions', async () => {
  const h = await createHarness('en', { dailyFolder: 'Daily Notes' }, {
    'Daily Notes/2026-08-27.md': '# Journal\nA long entry.\n- [ ] Keep the view still',
  });
  await h.view.render();
  h.view.contentEl.scrollTop = 640;
  h.view.contentEl.scrollLeft = 7;
  const preview = h.view.contentEl.querySelector('.ad-markdown-excerpt');
  preview.scrollTop = 86;
  await h.view.render();
  assert.equal(h.view.contentEl.scrollTop, 640);
  assert.equal(h.view.contentEl.scrollLeft, 7);
  assert.equal(h.view.contentEl.querySelector('.ad-markdown-excerpt').scrollTop, 86);
});

test('checking a task preserves the page and task-list scroll positions', async () => {
  const h = await createHarness('en', { dailyFolder: 'Daily Notes' }, {
    'Daily Notes/2026-08-27.md': '- [ ] Keep the view still\n- [ ] Another task',
  });
  await h.view.render();
  h.view.contentEl.scrollTop = 720;
  const taskList = h.view.contentEl.querySelector('.ad-task-queue-list');
  taskList.scrollTop = 44;
  let refreshed;
  const originalRender = h.view.render.bind(h.view);
  h.view.render = () => (refreshed = originalRender());
  const data = await h.plugin.collectData();
  await h.plugin.toggleTask(data.taskQueue.pending[0]);
  await refreshed;
  assert.equal(h.view.contentEl.scrollTop, 720);
  assert.equal(h.view.contentEl.querySelector('.ad-task-queue-list').scrollTop, 44);
});

test('the home keeps related links hidden, shows task counts and opens an in-card calendar', async () => {
  const h = await createHarness('en', { dailyFolder: 'Daily Notes' }, {
    'Daily Notes/2026-08-27.md': '# Journal\n[[Projects/Plan]]\n- [ ] Keep the layout compact',
    'Projects/Plan.md': '# Plan',
  });
  await h.view.render();

  assert.equal(h.view.contentEl.querySelector('.ad-related-section'), null);
  assert.ok(h.view.contentEl.querySelector('.ad-task-tail'));

  h.view.contentEl.querySelector('.ad-life-today-button').click();
  const lifeCard = h.view.contentEl.querySelector('.ad-life-progress');
  const calendarLayer = h.document.querySelector('.ad-life-calendar-layer');
  assert.ok(calendarLayer);
  assert.equal(calendarLayer.parentElement, h.document.body);
  assert.equal(lifeCard.contains(calendarLayer), false);
  assert.ok(calendarLayer.classList.contains('is-open'));

  const styles = fs.readFileSync(path.join(__dirname, '../styles.css'), 'utf8');
  assert.match(styles, /\.ad-task-overview\s*\{[^}]*min-height:\s*56px[^}]*align-content:\s*center[^}]*margin-bottom:\s*8px[^}]*border-radius:\s*999px/s);
  assert.match(styles, /\.ad-task-overview\s*>\s*span:hover\s*\{[^}]*transform:\s*none/s);
  assert.match(styles, /\.ad-task-filters\s*\{[^}]*margin:\s*0/s);
  assert.match(styles, /\.ad-task-queue-list\s*\{[^}]*padding:\s*8px 4px 14px 1px/s);
  assert.match(styles, /\.ad-life-calendar-layer\s*\{[^}]*position:\s*fixed[^}]*width:\s*300px[^}]*transform:\s*scale\(var\(--ad-calendar-scale,/s);
  assert.match(styles, /\.ad-life-calendar\.is-open:hover\s*\{[^}]*translateY\(-4px\)/s);
});

test('the calendar scales proportionally and stays inside a constrained view', async () => {
  const h = await createHarness('en', { dailyFolder: 'Daily Notes' }, {
    'Daily Notes/2026-08-27.md': '# Journal',
  });
  await h.view.render();
  h.view.contentEl.getBoundingClientRect = () => ({ left: 0, top: 0, right: 260, bottom: 220, width: 260, height: 220 });
  const calendar = h.document.querySelector('.ad-life-calendar');
  Object.defineProperty(calendar, 'offsetWidth', { configurable: true, value: 300 });
  Object.defineProperty(calendar, 'offsetHeight', { configurable: true, value: 320 });
  const trigger = h.view.contentEl.querySelector('.ad-life-today-button');
  trigger.getBoundingClientRect = () => ({ left: 190, top: 20, right: 250, bottom: 51, width: 60, height: 31 });
  trigger.click();

  const layer = h.document.querySelector('.ad-life-calendar-layer');
  const scale = Number(layer.style.getPropertyValue('--ad-calendar-scale'));
  assert.ok(scale > 0 && scale < 1);
  assert.ok(Number.parseFloat(layer.style.left) >= 12);
  assert.ok(Number.parseFloat(layer.style.top) >= 12);
  assert.ok(Number.parseFloat(layer.style.left) + 300 * scale <= 248.01);
  assert.ok(Number.parseFloat(layer.style.top) + 320 * scale <= 208.01);
});

test('the task footer preserves completed and total counts', async () => {
  const completed = Array.from({ length: 24 }, (_, index) => `- [x] Completed ${index + 1}`);
  const h = await createHarness('en', { dailyFolder: 'Daily Notes' }, {
    'Projects/Progress.md': [...completed, '- [ ] Final task'].join('\n'),
  });
  await h.view.render();

  assert.equal(h.view.contentEl.querySelector('.ad-task-tail').lastElementChild.textContent, '24 / 25 done');

});
