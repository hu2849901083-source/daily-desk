const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { parseHTML } = require('linkedom');
const moment = require('moment');

async function createHarness(code = 'en', saved = {}, notes = {}, mobile = false) {
  const { window, document } = parseHTML('<html><body></body></html>');
  const proto = window.HTMLElement.prototype;
  proto.createEl = function(tag, options = {}) {
    const node = document.createElement(tag);
    if (typeof options === 'string') options = { cls: options };
    if (options.cls) node.className = options.cls;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.type) node.setAttribute('type', options.type);
    for (const [key, value] of Object.entries(options.attr || {})) node.setAttribute(key, value);
    this.appendChild(node);
    return node;
  };
  proto.createDiv = function(options) { return this.createEl('div', options); };
  proto.createSpan = function(options) { return this.createEl('span', options); };
  proto.empty = function() { this.replaceChildren(); };
  proto.setText = function(text) { this.textContent = text; };
  proto.appendText = function(text) { this.appendChild(document.createTextNode(text)); };
  proto.addClass = function(...classes) { this.classList.add(...classes); };
  proto.removeClass = function(...classes) { this.classList.remove(...classes); };
  proto.toggleClass = function(name, value) { this.classList.toggle(name, value); };
  proto.hasClass = function(name) { return this.classList.contains(name); };
  proto.getBoundingClientRect = () => ({ left: 0, top: 0, right: 1000, bottom: 800, width: 1000, height: 800 });
  const errors = [];
  let language = code;
  const fakeWindow = {
    innerWidth: 1400, innerHeight: 1000,
    moment: (...args) => moment(...(args.length ? args : [new Date(2026, 7, 27, 9)])),
    clearInterval() {}, clearTimeout() {}, cancelAnimationFrame() {},
    setInterval: () => 1, setTimeout: () => 1, requestAnimationFrame: callback => { callback(); return 1; },
    matchMedia: () => ({ matches: true }),
    getComputedStyle: () => ({ getPropertyValue: () => '#789abc' }),
  };
  class TFile {
    constructor(filePath) {
      this.path = filePath;
      this.name = filePath.split('/').pop();
      this.basename = this.name.replace(/\.[^.]+$/, '');
      this.extension = this.name.split('.').pop();
      this.stat = { ctime: new Date(2026, 7, 27, 8).valueOf(), mtime: new Date(2026, 7, 27, 8).valueOf() };
    }
  }
  const files = Object.keys(notes).map(p => new TFile(p));
  const folders = new Set();
  const sources = { ...notes };
  const app = {
    vault: {
      getFiles: () => files,
      getMarkdownFiles: () => files.filter(f => f.extension === 'md'),
      cachedRead: async f => sources[f.path],
      getAbstractFileByPath: p => files.find(f => f.path === p),
      getResourcePath: f => `local:${f.path}`,
      process: async (f, change) => { sources[f.path] = change(sources[f.path]); },
      on: () => ({}),
      createFolder: async p => { folders.add(p); },
      createBinary: async (p, content) => { const f = new TFile(p); files.push(f); sources[p] = content; return f; },
      create: async (p, content) => { const f = new TFile(p); files.push(f); sources[p] = content; return f; },
    },
    metadataCache: { getFileCache: () => ({}), getFirstLinkpathDest: () => null },
    workspace: { onLayoutReady() {}, getLeaf: () => ({ openFile: async () => {} }), setActiveLeaf() {} },
  };
  class Plugin {
    constructor() { this.app = app; this.commands = []; }
    async loadData() { return JSON.parse(JSON.stringify(saved)); }
    async saveData(data) { this.persisted = JSON.parse(JSON.stringify(data)); }
    registerView(type, factory) { this.viewFactory = factory; }
    addRibbonIcon(icon, label) { this.ribbonLabel = label; }
    addCommand(command) { this.commands.push(command); }
    addSettingTab(tab) { this.settingTab = tab; }
    registerEvent() {}
  }
  class ItemView {
    constructor() { this.app = app; this.contentEl = document.body.createDiv(); }
  }
  class PluginSettingTab {
    constructor(app) { this.app = app; this.containerEl = document.body.createDiv(); }
  }
  class Control {
    constructor(parent, tag = 'input') { this.node = parent.createEl(tag); this.inputEl = this.node; }
    setValue(value) { this.node.setAttribute('value', value); return this; }
    setPlaceholder(value) { this.node.setAttribute('placeholder', value); return this; }
    setButtonText(value) { this.node.textContent = value; return this; }
    setTooltip(value) { this.node.setAttribute('title', value); return this; }
    setIcon(value) { this.node.setAttribute('data-icon', value); return this; }
    setLimits() { return this; }
    setDynamicTooltip() { return this; }
    addOption(value, label) { this.node.createEl('option', { text: label, attr: { value } }); return this; }
    onChange(callback) { this.callback = callback; return this; }
    onClick(callback) { this.node.addEventListener('click', callback); return this; }
  }
  class Setting {
    constructor(parent) { this.node = parent.createDiv({ cls: 'setting-item' }); }
    setName(value) { this.node.createEl('strong', { text: value }); return this; }
    setDesc(value) { this.node.createEl('p', { text: value }); return this; }
    addText(callback) { callback(new Control(this.node)); return this; }
    addTextArea(callback) { callback(new Control(this.node, 'textarea')); return this; }
    addButton(callback) { callback(new Control(this.node, 'button')); return this; }
    addExtraButton(callback) { return this.addButton(callback); }
    addToggle(callback) { return this.addText(callback); }
    addDropdown(callback) { callback(new Control(this.node, 'select')); return this; }
    addSlider(callback) { return this.addText(callback); }
    addColorPicker(callback) { return this.addText(callback); }
  }
  class Modal {
    constructor(app) {
      this.app = app;
      this.modalEl = document.body.createDiv();
      this.contentEl = this.modalEl.createDiv();
    }
    setTitle(title) { this.modalEl.setAttribute('aria-label', title); }
    open() { document.body.appendChild(this.modalEl); }
    close() { this.onClose?.(); this.modalEl.remove(); }
  }
  const obsidian = {
    Modal,
    Plugin, ItemView, PluginSettingTab, Setting, TFile,
    Platform: { isMobile: mobile },
    Notice: class { constructor(text) { app.lastNotice = text; } },
    getLanguage: () => language,
    normalizePath: p => p.replace(/\\/g, '/').replace(/\/+/g, '/'),
    setIcon: (node, icon) => { node.dataset.icon = icon; },
    MarkdownRenderer: { render: async (app, source, target) => { target.textContent = source; } },
  };
  const context = vm.createContext({
    module: { exports: {} }, document, window: fakeWindow,
    console: { error: (...args) => errors.push(args), warn: (...args) => errors.push(args) }, Buffer,
    CSS: { supports: () => true }, performance: { now: () => 0 }, Intl,
    getComputedStyle: fakeWindow.getComputedStyle,
    require: name => {
      if (name === 'obsidian') return obsidian;
      if (name === './i18n') return require('../../src/i18n');
      if (name === './elastic-mesh') return { createElasticMesh: async () => () => {} };
      if (name === './audio-meter.ps1') return '';
      if (name.endsWith('.webp')) return 'UklGRgAAAABXRUJQVlA4';
      if (name === 'child_process') return { spawn() { throw new Error('Audio must remain off in tests'); } };
      throw new Error(`Unexpected dependency: ${name}`);
    },
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../../src/main.js'), 'utf8'), context);
  const plugin = new context.module.exports();
  await plugin.onload();
  const view = plugin.viewFactory({});
  plugin.views.add(view);
  return { plugin, view, document, window: fakeWindow, errors, sources, setLanguage(value) { language = value; } };
}
module.exports = { createHarness };
