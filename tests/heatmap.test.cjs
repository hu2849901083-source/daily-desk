const test = require('node:test');
const assert = require('node:assert/strict');
const { createHarness } = require('./helpers/harness.cjs');

async function heatmap(mobile) {
  const h = await createHarness('zh', { heatmapWeeks: 46 }, {
    '今日随笔/2026-08-25.md': '笔记',
    '今日随笔/2026-08-26.md': '随笔',
  }, mobile);
  const opened = [];
  h.plugin.openFile = file => opened.push(file.name);
  h.plugin.openToday = () => opened.push('today');
  await h.view.render();
  const root = h.view.contentEl;
  const tip = root.querySelector('.ad-heat-tip');
  const cells = root.querySelectorAll('.ad-heat-cell');
  const today = cells.indexOf(root.querySelector('.is-today.ad-heat-cell'));
  const tap = (index, time) => {
    const event = new h.document.defaultView.Event('click');
    Object.defineProperty(event, 'timeStamp', { value: time });
    cells[today + index].dispatchEvent(event);
  };
  return { ...h, root, opened, tip, cells, tap };
}

test('mobile heatmap keeps all weeks and previews the tapped date before opening', async () => {
  const h = await heatmap(true);
  assert.equal(h.cells.length, 46 * 7);
  assert.equal(h.root.querySelector('.ad-heatmap-stats'), null);
  assert.equal(h.root.querySelector('.ad-heatmap-range'), null);
  assert.equal(h.root.querySelectorAll('.ad-heatmap-weekdays span').length, 7);
  h.tap(-2, 0);
  assert.equal(h.tip.hidden, false);
  assert.match(h.tip.textContent, /8月25日.*2 字/);
  assert.deepEqual(h.opened, []);
  h.tap(-1, 110);
  assert.match(h.tip.textContent, /8月26日/);
  h.tap(-1, 590);
  assert.deepEqual(h.opened, []);
  h.tap(-1, 825);
  assert.deepEqual(h.opened, ['2026-08-26.md']);
  assert.equal(h.tip.hidden, true);
  h.tap(-3, 900);
  h.tap(-3, 1070);
  assert.equal(h.opened.length, 1);
  h.tap(0, 1300);
  assert.equal(h.opened.length, 1);
  h.tap(0, 1499);
  assert.equal(h.opened.at(-1), 'today');
});

test('scrolling, tapping outside and rerendering dismiss the heatmap selection', async () => {
  const h = await heatmap(true);
  const Event = h.document.defaultView.Event;
  h.tap(-1, 1);
  h.root.dispatchEvent(new Event('scroll'));
  assert.equal(h.tip.hidden, true);
  h.tap(-1, 135);
  h.document.dispatchEvent(new Event('pointerdown'));
  assert.equal(h.tip.hidden, true);
  h.tap(-1, 240);
  assert.deepEqual(h.opened, []);
  await h.view.render();
  assert.equal(h.tip.hidden, true);
  assert.equal(h.view.dismissHeatTip, null);
});

test('desktop heatmap keeps statistics, hover and single-click navigation', async () => {
  const h = await heatmap(false);
  assert.equal(h.root.querySelectorAll('.ad-heatmap-stats > div').length, 3);
  assert.ok(h.root.querySelector('.ad-heatmap-range'));
  h.cells[0].dispatchEvent(new h.document.defaultView.Event('mouseenter'));
  assert.equal(h.tip.textContent, h.cells[0].getAttribute('aria-label'));
  h.cells[0].dispatchEvent(new h.document.defaultView.Event('mouseleave'));
  assert.equal(h.tip.hidden, true);
  h.tap(-1, 100);
  assert.deepEqual(h.opened, ['2026-08-26.md']);
});
