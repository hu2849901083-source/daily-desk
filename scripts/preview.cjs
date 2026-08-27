// Static layout preview from the actual view renderer and a mocked Obsidian vault.
const { createHarness } = require('../tests/helpers/harness.cjs');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

(async () => {
  const pages = new Map();
  const css = fs.readFileSync(path.join(__dirname, '../styles.css'), 'utf8');
  const base = 'body{margin:0;font-family:Arial,sans-serif;background:#f7f5ef}*{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:default}.setting-item{padding:14px;border-bottom:1px solid #ddd}.setting-item p{color:#555;line-height:1.6}.setting-item input,.setting-item select{padding:8px;max-width:100%}';
  for (const code of ['en', 'zh']) {
    const h = await createHarness(code, { displayName: 'Alex', dailyFolder: 'Daily Notes', birthDate: '2001-12-23', textDefaultsVersion: 1 }, {
      'Daily Notes/2026-08-27.md': '# 2026-08-27\nA little writing, every day.\n- [ ] Prepare the next release\n- [x] Read one page',
      'Projects/Weekend.md': '- [ ] Plan a quiet weekend\n- [x] Walk outside\n- [x] Make tea',
    });
    await h.view.render();
    h.view.contentEl.addClass('alex-desk-root');
    if (h.errors.length) throw new Error(JSON.stringify(h.errors));
    for (const mode of ['day', 'night']) {
      h.view.contentEl.classList.remove('is-day', 'is-night');
      h.view.contentEl.classList.add(`is-${mode}`);
      pages.set(`/${code}-${mode}.html`, `<!doctype html><html lang="${code}"><head><meta charset="utf-8"><title>Daily Desk ${code} ${mode}</title><style>${base}\n${css}</style></head><body>${h.view.contentEl.outerHTML}</body></html>`);
    }
    h.plugin.settingTab.display();
    pages.set(`/settings-${code}.html`, `<!doctype html><html lang="${code}"><head><meta charset="utf-8"><title>Daily Desk settings ${code}</title><style>${base}\n${css}</style></head><body>${h.plugin.settingTab.containerEl.outerHTML}</body></html>`);
  }
  pages.set('/', '<!doctype html><html><head><meta charset="utf-8"><title>Daily Desk layout checks</title></head><body style="margin:0;background:#ddd"><iframe title="Narrow English" src="/en-day.html" width="390" height="2200" style="border:0"></iframe><iframe title="Narrow Chinese" src="/zh-night.html" width="390" height="2200" style="border:0"></iframe></body></html>');
  const out = path.join(__dirname, '../dist/preview');
  fs.mkdirSync(out, { recursive: true });
  for (const [url, html] of pages) fs.writeFileSync(path.join(out, url === '/' ? 'index.html' : url.slice(1)), html);
  if (process.argv.includes('--serve')) {
    http.createServer((req, res) => {
      const html = pages.get(new URL(req.url, 'http://127.0.0.1').pathname);
      res.writeHead(html ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html || 'Not found');
    }).listen(4179, '127.0.0.1', () => console.log('Preview: http://127.0.0.1:4179'));
  }
})();
