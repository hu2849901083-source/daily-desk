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
