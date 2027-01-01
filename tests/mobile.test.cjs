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
    assert.equal(root.querySelectorAll('.ad-settings-group .setting-item').length, 25);
    assert.equal(root.querySelectorAll('.ad-metric-help code').length, 6);
    assert.ok(root.querySelector('.ad-settings-group input[type="date"]'));
    assert.equal(root.querySelector('.ad-settings-heading').textContent, lang === 'zh' ? '个人资料' : 'Profile');
    assert.equal(h.plugin.settings.insightMetrics, 'notes,activeDays');
    assert.deepEqual(h.errors, []);
  });
}
