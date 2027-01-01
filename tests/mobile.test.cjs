const test = require('node:test');
const assert = require('node:assert/strict');
const {createHarness}=require('./helpers/harness.cjs');
for(const lang of ['en','zh'])test(lang+' mobile renders with synced audio enabled and no capture',async()=>{
 const h=await createHarness(lang,{systemSpectrumEnabled:true},{},true);
 await h.view.render();
 assert.equal(h.view.contentEl.querySelector('.ad-system-spectrum'),null);
 assert.equal(await h.plugin.startSystemAudioCapture(true),false);
 assert.equal(await h.plugin.startNativeAudioMeter(),false);
 assert.ok(h.view.contentEl.querySelector('.ad-today-panel'));
 assert.ok(h.view.contentEl.querySelector('.ad-task-queue'));
 assert.equal(h.errors.length,0);
});

test('mobile note opens expose a return action that clears after returning',async()=>{
 const h=await createHarness('en',{}, {'Example.md':'Example'},true);
 const file=h.plugin.app.vault.getAbstractFileByPath('Example.md');
 let returned=false;
 h.plugin.activateView=async()=>{returned=true};
 await h.plugin.openFile(file);
 const button=h.document.querySelector('.ad-mobile-return');
 assert.ok(button);
 button.click();
 await new Promise(resolve=>setTimeout(resolve,0));
 assert.ok(returned);
 assert.equal(h.document.querySelector('.ad-mobile-return'),null);
});

for (const lang of ['zh', 'en']) {
  test(lang + ' mobile settings retain every control across rerenders', async () => {
    const h = await createHarness(lang, { insightMetrics: 'notes,activeDays' }, {}, true);
    const tab = h.plugin.settingTab;
    tab.display();
    tab.display();
    const root = tab.containerEl;
    assert.equal(root.querySelectorAll('.ad-settings-group .setting-item').length, 24);
    assert.equal(root.querySelectorAll('.ad-metric-help code').length, 6);
    assert.ok(root.querySelector('.ad-settings-group input[type="date"]'));
    assert.equal(root.querySelector('.ad-settings-heading').textContent, lang === 'zh' ? '个人资料' : 'Profile');
    assert.equal(h.plugin.settings.insightMetrics, 'notes,activeDays');
    assert.deepEqual(h.errors, []);
  });
}

test('mobile controls stay hidden until both the finger and momentum stop', async () => {
  const h = await createHarness('zh', {}, {}, true);
  const root = h.view.contentEl;
  const listeners = new Map();
  const cleanup = [];
  const timers = new Map();
  let id = 0;
  h.view.registerDomEvent = (target, type, listener) => {
    assert.equal(target, root);
    listeners.set(type, listener);
  };
  h.view.register = cb => cleanup.push(cb);
  h.view.registerEvent = () => {};
  h.plugin.app.workspace.on = (name, callback) => {
    assert.equal(name, 'active-leaf-change');
    listeners.set(name, callback);
  };
  h.window.setTimeout = (callback, ms) => {
    assert.equal(ms, 650);
    timers.set(++id, callback);
    return id;
  };
  h.window.clearTimeout = timer => timers.delete(timer);
  h.view.bindMobileBars();
  const hidden = () => root.classList.contains('ad-is-scrolling');
  const scroll = listeners.get('scroll');
  const chart = root.createDiv();
  scroll({ target: chart });
  assert.equal(hidden(), false);
  listeners.get('touchstart')();
  assert.equal(hidden(), false);
  scroll({ target: chart });
  assert.equal(hidden(), true);
  assert.equal(timers.size, 0);
  listeners.get('touchend')({ touches: [] });
  const pending = id;
  scroll({ target: root });
  assert.ok(!timers.has(pending));
  assert.equal(timers.size, 1);
  assert.equal(hidden(), true);
  timers.get(id)();
  assert.equal(hidden(), false);
  scroll({ target: root });
  listeners.get('active-leaf-change')();
  assert.equal(hidden(), false);
  assert.equal(timers.size, 0);
  listeners.get('touchstart')();
  scroll({ target: root });
  listeners.get('touchcancel')({ touches: [] });
  assert.equal(timers.size, 1);
  cleanup.forEach(fn => fn());
  assert.equal(hidden(), false);
  assert.equal(timers.size, 0);
});

for (const mobile of [false, true]) test((mobile ? 'mobile' : 'desktop') + ' cover and appearance controls stay platform-specific', async () => {
  const h = await createHarness('en', {colorMode:'night'}, {}, mobile);
  h.document.body.classList.remove('theme-dark');
  await h.view.render();
  const root = h.view.contentEl;
  assert.equal(!!root.querySelector('.ad-cover-life'), mobile);
  assert.equal(!!root.querySelector('.ad-desk-date'), !mobile);
  assert.equal(!!root.querySelector('.ad-greeting-tools .ad-tool-button'), !mobile);
  assert.equal(h.view.effectiveMode(), mobile ? 'day' : 'night');
  h.document.body.classList.add('theme-dark');
  assert.equal(h.view.effectiveMode(), 'night');
  const tab = h.plugin.settingTab;
  tab.display();
  assert.equal(Array.from(tab.containerEl.querySelectorAll('.setting-item strong')).some(el => el.textContent === 'Appearance'), !mobile);
  const cover = h.document.createElement('div');
  h.view.renderHero(cover, {heroImages:[{name:'test.png',path:'test.png',url:'test.png',date:'2027'}],lifeProgress:{journalSpanDays:2}});
  assert.equal(!!cover.querySelector('.ad-image-plate'), !mobile);
  if (!mobile) {
    await h.view.toggleMode();
    assert.equal(h.view.effectiveMode(), 'day');
  }
});
