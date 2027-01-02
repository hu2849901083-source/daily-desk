const {
  Plugin,
  Platform,
  ItemView,
  PluginSettingTab,
  Modal,
  Setting,
  Notice,
  TFile,
  normalizePath,
  setIcon,
  MarkdownRenderer,
  getLanguage,
} = require("obsidian");
const { createI18n, defaultText } = require("./i18n");
const { t, language, locale, settingText, migrateTextSettings, formatDate, weekdays: weekdayNames, formatNumber } = createI18n(getLanguage);

const { createElasticMesh } = require("./elastic-mesh");
const audioMeterModule = require("./audio-meter.ps1");
const AUDIO_METER_SCRIPT = audioMeterModule.default || audioMeterModule;
const EXAMPLE_BANNERS = [
  {
    path: "Daily Desk Examples/images/rainy-city.webp",
    data: require("../assets/examples/rainy-city.webp"),
  },
  {
    path: "Daily Desk Examples/images/morning-blossom.webp",
    data: require("../assets/examples/morning-blossom.webp"),
  },
];

const VIEW_TYPE = "alex-desk-view";

const DEFAULT_SETTINGS = {
  autoOpen: true,
  displayName: "",
  avatarPath: "",
  avatarPositionY: 50,
  heroCaption: "",
  heroImages: "",
  carouselEnabled: true,
  carouselSeconds: 8,
  heroAutoPan: true,
  heroImagePositions: {},
  systemSpectrumEnabled: false,
  systemSpectrumColor: "",
  systemSpectrumStyle: "soft-bars",
  systemSpectrumThreshold: 12,
  colorMode: "auto",
  palette: "reading",
  insightsTitle: "",
  insightMetrics: "notes,characters,monthUpdates,activeDays",
  todayTitle: "",
  heatmapTitle: "",
  heatmapWeeks: 26,
  rediscoverySoundEnabled: true,
  rediscoverySoundVolume: 0.22,
  birthDate: "",
  lifeProgressTitle: "",
  lifeProgressMark: "",
  lifeProgressMarkColor: "",
  lifeProgressMarkFont: "PingFang SC",
  dailyFolder: "Daily Notes",
  clippingsFolder: "Clippings",
  taskFolders: "",
  recentLimit: 4,
};

const METRIC_LABELS = {
  notes: "全库笔记",
  characters: "全库字数",
  monthUpdates: "本月有改动笔记",
  activeDays: "本月日记天数",
  todayCharacters: "今日日记字数",
  monthCharacters: "本月日记字数",
};

const PALETTES = new Set(["reading", "monochrome", "pink", "ocean"]);

function el(parent, tag, cls = "", text = "") {
  return parent.createEl(tag, { cls, text });
}

function base64ArrayBuffer(source) {
  const bytes = Buffer.from(source, "base64");
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function exampleNotes() {
  const imageInstruction = language() === "zh"
    ? "打开 Daily Desk 设置 → 封面图片 → 选择封面图片，在文件夹中点选图片，按选择顺序轮播。下方是这张示例图在仓库里的相对路径。"
    : "In Daily Desk settings, open Cover images → Choose cover images. Pick images in carousel order. The example below shows this image’s vault-relative path.";
  if (language() === "zh") {
    return [
      {
        path: "Daily Desk Examples/雨夜城市.md",
        content: `# 雨夜城市\n\n这是 Daily Desk 自带的第一张示例横幅。\n\n![[Daily Desk Examples/images/rainy-city.webp]]\n\n> [!tip] 如何把图片放进横幅\n> ${imageInstruction}\n>\n> \`Daily Desk Examples/images/rainy-city.webp\`\n\n点击主页横幅右上角的笔记按钮，可以从图片返回这篇来源笔记。\n`,
      },
      {
        path: "Daily Desk Examples/晨光花树.md",
        content: `# 晨光花树\n\n这是 Daily Desk 自带的第二张示例横幅。你可以从仓库中选择自己的图片加入轮播。\n\n![[Daily Desk Examples/images/morning-blossom.webp]]\n\n> [!tip] 选择封面图片\n> ${imageInstruction}\n>\n> \`Daily Desk Examples/images/morning-blossom.webp\`\n\n在选图器中点击已选图片旁的 × 即可移出轮播。图片和示例笔记仍保存在仓库中。\n`,
      },
    ];
  }
  return [
    {
      path: "Daily Desk Examples/Rainy City.md",
      content: `# Rainy City\n\nThis is the first example banner included with Daily Desk.\n\n![[Daily Desk Examples/images/rainy-city.webp]]\n\n> [!tip] Add an image to the banner\n> ${imageInstruction}\n>\n> \`Daily Desk Examples/images/rainy-city.webp\`\n\nUse the note button in the banner's top-right corner to return to this source note.\n`,
    },
    {
      path: "Daily Desk Examples/Morning Blossom.md",
      content: `# Morning Blossom\n\nThis is the second example banner included with Daily Desk. Choose images from your vault to add to the carousel.\n\n![[Daily Desk Examples/images/morning-blossom.webp]]\n\n> [!tip] Choose cover images\n> ${imageInstruction}\n>\n> \`Daily Desk Examples/images/morning-blossom.webp\`\n\nTap × beside a selected image to remove it from the carousel. The example note and image will stay in your vault.\n`,
    },
  ];
}

function gummyArrow(parent) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M8.3 6.7C9.95 8.3 11.8 10.05 13.55 11.55C13.9 11.85 13.9 12.35 13.55 12.65C11.8 14.15 9.95 15.9 8.3 17.5");
  svg.appendChild(path);
  parent.appendChild(svg);
}

function plainText(source) {
  return String(source || "")
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[\[[^\]]+\]\]/g, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => alias || target)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[#>*_`~=-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function withoutMarkdownImages(source) {
  return String(source || "")
    .replace(/!\[\[[^\]]+\]\]/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/<img\b[^>]*>/gi, "")
    .trim();
}

function clampRenderedText(container, limit = 32) {
  const nodes = [];
  const walker = document.createTreeWalker(container, 4);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const fullText = Array.from(String(container.textContent || "").replace(/\s+/g, " ").trim());
  if (fullText.length <= limit) return;
  let remaining = limit;
  let lastKept = null;
  let previousWasSpace = false;
  nodes.forEach((node) => {
    if (remaining <= 0) {
      node.nodeValue = "";
      return;
    }
    let nextValue = "";
    for (const character of Array.from(node.nodeValue || "")) {
      const isSpace = /\s/.test(character);
      if (isSpace && (previousWasSpace || !nextValue && !lastKept)) continue;
      const normalized = isSpace ? " " : character;
      if (remaining <= 0) break;
      nextValue += normalized;
      remaining -= 1;
      previousWasSpace = isSpace;
    }
    node.nodeValue = nextValue;
    if (nextValue.trim()) lastKept = node;
  });
  if (lastKept) lastKept.nodeValue = `${lastKept.nodeValue.replace(/[.…\s]+$/u, "")}…`;
}

function excerpt(source, limit = 180) {
  const text = plainText(source);
  return text.length > limit ? `${text.slice(0, limit).trim()}…` : text;
}

function countCharacters(source) {
  return plainText(source).replace(/\s/g, "").length;
}

function compactNumber(value) {
  return formatNumber(value, true);
}

function greeting(hour) {
  if (hour < 6) return t("夜深了");
  if (hour < 11) return t("早上好");
  if (hour < 14) return t("中午好");
  if (hour < 18) return t("下午好");
  return t("晚上好");
}

function heatLevel(count) {
  if (!count) return 0;
  if (count < 200) return 1;
  if (count < 600) return 2;
  if (count < 1200) return 3;
  return 4;
}

class AlexDeskView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.renderId = 0;
    this.heroIndex = 0;
    this.carouselTimer = 0;
    this.insightDetailKey = "";
    this.rediscoveryIndex = 0;
    this.optionWheelFrame = 0;
    this.optionWheelTimer = 0;
    this.wheelLastTick = 0;
    this.wheelAudioContext = null;
    this.lifeWheelFrame = 0;
    this.lifeWheelTimer = 0;
    this.calendarLayer = null;
    this.calendarOutsideHandler = null;
    this.calendarViewportHandler = null;
    this.calendarResizeObserver = null;
    this.spectrumFrame = 0;
    this.spectrumLastSoundAt = 0;
    this.heroMeshCleanup = null;
    this.heroMeshToken = 0;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "Daily Desk";
  }
  getIcon() {
    return "sparkles";
  }
  async onOpen() {
    this.deskClosed = false;
    this.plugin.views.add(this);
    this.contentEl.addClass("alex-desk-root");
    if (Platform?.isMobile) {
      this.bindMobileBars();
      this.bindMobileHeader();
    }
    const observer = new MutationObserver(() => {
      this.applyAppearance();
      const button = this.contentEl.querySelector(".ad-greeting-tools .ad-tool-button");
      if (button) this.syncModeButton(button);
      if (this.calendarLayer) {
        this.calendarLayer.toggleClass("is-night", this.effectiveMode() === "night");
        this.calendarLayer.toggleClass("is-day", this.effectiveMode() === "day");
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    this.register(() => observer.disconnect());
    await this.render();
  }
  bindMobileHeader() {
    const root = this.contentEl;
    const header = root.closest(".workspace-leaf-content")?.querySelector(".view-header");
    if (!header) return;
    const align = () => {
      const bounds = header.getBoundingClientRect();
      const host = root.closest(".workspace-leaf-content").getBoundingClientRect();
      if (bounds.height) root.style.setProperty("--ad-tools-top", Math.max(0, bounds.bottom - host.top) + 10 + "px");
    };
    const observer = new ResizeObserver(align);
    observer.observe(header);
    this.registerDomEvent(window, "resize", align);
    this.register(() => observer.disconnect());
    align();
  }
  bindMobileBars() {
    const root = this.contentEl;
    const moving = "ad-is-scrolling";
    let touching = false;
    let timer;
    const show = () => {
      window.clearTimeout(timer);
      root.removeClass(moving);
    };
    const scheduleShow = () => {
      window.clearTimeout(timer);
      if (!touching) timer = window.setTimeout(show, 650);
    };
    const onScroll = (event) => {
      // Ignore programmatic positioning of the heatmap and other nested lists on load.
      const hidden = root.hasClass(moving);
      if (event.target !== root && !touching && !hidden) return;
      if (!hidden) root.addClass(moving);
      scheduleShow();
    };
    const touchStart = () => {
      touching = true;
      window.clearTimeout(timer);
    };
    const touchEnd = (event) => {
      touching = event.touches.length > 0;
      if (!touching && root.hasClass(moving)) scheduleShow();
    };
    const reset = () => {
      touching = false;
      show();
    };
    const options = { passive: true, capture: true };
    this.registerDomEvent(root, "scroll", onScroll, options);
    this.registerDomEvent(root, "touchstart", touchStart, options);
    this.registerDomEvent(root, "touchend", touchEnd, options);
    this.registerDomEvent(root, "touchcancel", touchEnd, options);
    this.registerEvent(this.app.workspace.on("active-leaf-change", reset));
    this.register(reset);
  }
  async onClose() {
    this.deskClosed = true;
    this.plugin.views.delete(this);
    this.dismissHeatTip?.();
    window.clearInterval(this.carouselTimer);
    window.cancelAnimationFrame(this.optionWheelFrame);
    window.clearTimeout(this.optionWheelTimer);
    window.cancelAnimationFrame(this.lifeWheelFrame);
    window.cancelAnimationFrame(this.spectrumFrame);
    window.clearTimeout(this.lifeWheelTimer);
    if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
    this.calendarOutsideHandler = null;
    if (this.calendarViewportHandler) {
      window.removeEventListener?.("resize", this.calendarViewportHandler);
      this.contentEl.removeEventListener("scroll", this.calendarViewportHandler);
    }
    this.calendarViewportHandler = null;
    this.calendarResizeObserver?.disconnect();
    this.calendarResizeObserver = null;
    this.calendarLayer?.remove();
    this.calendarLayer = null;
    this.heroMeshToken += 1;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    this.wheelAudioContext?.close?.().catch(() => {
    });
    this.wheelAudioContext = null;
  }
  effectiveMode() {
    const mode = this.plugin.settings.colorMode;
    if (!Platform?.isMobile && (mode === "day" || mode === "night")) return mode;
    return document.body.classList.contains("theme-dark") ? "night" : "day";
  }
  applyAppearance() {
    this.contentEl.classList.remove("is-day", "is-night", "palette-reading", "palette-monochrome", "palette-pink", "palette-ocean");
    this.contentEl.classList.add(`is-${this.effectiveMode()}`);
    const palette = PALETTES.has(this.plugin.settings.palette) ? this.plugin.settings.palette : "reading";
    this.contentEl.classList.add(`palette-${palette}`);
    this.contentEl.setAttribute("lang", locale());
    this.contentEl.dataset.language = language();
    this.contentEl.classList.add("ad-bookcloth");
  }
  captureScrollState() {
    const root = this.contentEl;
    const chart = root.querySelector(".ad-heatmap-plot .ad-heatmap-chart");
    const nested = [".ad-markdown-excerpt", ".ad-task-queue-list"].flatMap(
      (selector) => Array.from(root.querySelectorAll(selector), (node, index) => ({
        selector,
        index,
        top: Number(node.scrollTop) || 0,
        left: Number(node.scrollLeft) || 0
      }))
    );
    return {
      top: Number(root.scrollTop) || 0,
      left: Number(root.scrollLeft) || 0,
      // Measure from the newest week so a first render starts on today.
      heatmapRight: chart ? chart.scrollWidth - chart.clientWidth - chart.scrollLeft : 0,
      nested
    };
  }
  restoreScrollState(state) {
    if (!state) return;
    const restore = () => {
      this.contentEl.scrollTop = state.top;
      this.contentEl.scrollLeft = state.left;
      const chart = this.contentEl.querySelector(".ad-heatmap-plot .ad-heatmap-chart");
      if (chart) chart.scrollLeft = chart.scrollWidth - chart.clientWidth - state.heatmapRight;
      state.nested.forEach(({ selector, index, top, left }) => {
        const node = this.contentEl.querySelectorAll(selector)[index];
        if (!node) return;
        node.scrollTop = top;
        node.scrollLeft = left;
      });
    };
    restore();
    window.requestAnimationFrame(() => window.requestAnimationFrame(restore));
  }
  async render() {
    const id = ++this.renderId;
    const scrollState = this.captureScrollState();
    window.clearInterval(this.carouselTimer);
    window.cancelAnimationFrame(this.optionWheelFrame);
    window.clearTimeout(this.optionWheelTimer);
    window.cancelAnimationFrame(this.lifeWheelFrame);
    window.cancelAnimationFrame(this.spectrumFrame);
    window.clearTimeout(this.lifeWheelTimer);
    if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
    this.calendarOutsideHandler = null;
    if (this.calendarViewportHandler) {
      window.removeEventListener?.("resize", this.calendarViewportHandler);
      this.contentEl.removeEventListener("scroll", this.calendarViewportHandler);
    }
    this.calendarViewportHandler = null;
    this.calendarResizeObserver?.disconnect();
    this.calendarResizeObserver = null;
    this.calendarLayer?.remove();
    this.calendarLayer = null;
    this.heroMeshToken += 1;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    this.optionWheelFrame = 0;
    this.lifeWheelFrame = 0;
    this.spectrumFrame = 0;
    this.spectrumLastSoundAt = performance.now();
    this.applyAppearance();
    const root = this.contentEl;
    const hasRenderedPage = Boolean(root.querySelector(".ad-page"));
    if (!hasRenderedPage) {
      root.empty();
      el(root, "div", "ad-loading", t("\u6B63\u5728\u6574\u7406\u4ECA\u5929\u7684\u684C\u9762\u2026"));
    }
    try {
      const data = await this.plugin.collectData();
      if (id !== this.renderId) return;
      this.dismissHeatTip?.();
      root.empty();
      this.renderPage(root, data);
      this.restoreScrollState(scrollState);
    } catch (error) {
      console.error("[Daily Desk]", error);
      if (hasRenderedPage) {
        this.restoreScrollState(scrollState);
        new Notice(t("\u684C\u9762\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D"));
        return;
      }
      root.empty();
      const card = el(root, "div", "ad-error");
      el(card, "strong", "", t("\u684C\u9762\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D"));
      el(card, "p", "", error.message || String(error));
      const retry = el(card, "button", "ad-solid-button", t("\u518D\u8BD5\u4E00\u6B21"));
      retry.addEventListener("click", () => this.render());
    }
  }
  renderPage(root, data) {
    const page = el(root, "div", "ad-page");
    if (!this.deskOpened) {
      this.deskOpened = true;
      page.addClass("is-arriving");
    }
    const cover = el(page, "div", "ad-cover");
    this.renderGreeting(cover, data);
    this.renderHero(cover, data);
    const spread = el(page, "div", "ad-spread");
    this.renderToday(spread, data);
    this.renderTaskQueue(spread, data.taskQueue);
    el(page, "h2", "ad-review-heading", language() === "zh" ? "翻看过去" : "Looking back");
    const dashboard = el(page, "div", "ad-dashboard");
    this.renderHeatmap(dashboard, data);
    if (!Platform?.isMobile) this.renderLifeProgress(dashboard, data.lifeProgress);
    el(page, "h2", "ad-review-heading", settingText(this.plugin.settings, "insightsTitle"));
    this.renderInsights(page, data);

  }
  renderGreeting(parent, data) {
    const section = el(parent, "header", "ad-greeting");
    const identity4 = el(section, "div", "ad-identity");
    const avatar = el(section, "div", "ad-avatar");
    if (data.avatarUrl) {
      const image = el(avatar, "img");
      image.src = data.avatarUrl;
      image.alt = t("{0} \u7684\u5934\u50CF", settingText(this.plugin.settings, "displayName"));
      const avatarPosition = Number(this.plugin.settings.avatarPositionY);
      image.style.objectPosition = `50% ${Number.isFinite(avatarPosition) ? Math.min(100, Math.max(0, avatarPosition)) : 50}%`;
    } else {
      avatar.appendText(settingText(this.plugin.settings, "displayName").slice(0, 1).toUpperCase());
    }
    const copy6 = el(identity4, "div", "ad-greeting-copy");
    const title = el(copy6, "h1");
    title.appendText(`${data.greeting}${language() === "zh" ? "\uFF0C" : ", "}`);
    el(title, "em", "", settingText(this.plugin.settings, "displayName"));

    if (Platform?.isMobile) return;
    const tools = el(section, "div", "ad-greeting-tools");
    el(tools, "span", "ad-desk-date", [data.dateLabel, data.weekday].filter(Boolean).join(" · "));
    const mode = el(tools, "button", "ad-tool-button");
    this.syncModeButton(mode);
    mode.addEventListener("click", () => this.toggleMode());
  }
  syncModeButton(button) {
    const night = this.effectiveMode() === "night";
    setIcon(button, night ? "sun" : "moon");
    const label = language() === "zh" ? (night ? "切换到白天模式" : "切换到黑夜模式") : (night ? "Switch to day mode" : "Switch to night mode");
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  async toggleMode() {
    const previous = this.plugin.settings.colorMode;
    const refresh = () => {
      this.applyAppearance();
      const mode = this.contentEl.querySelector(".ad-greeting-tools .ad-tool-button");
      if (mode) this.syncModeButton(mode);
      if (this.calendarLayer) {
        const night = this.effectiveMode() === "night";
        this.calendarLayer.classList.toggle("is-night", night);
        this.calendarLayer.classList.toggle("is-day", !night);
      }
    };
    this.plugin.settings.colorMode = this.effectiveMode() === "night" ? "day" : "night";
    refresh();
    try {
      await this.plugin.saveSettings();
    } catch (error) {
      this.plugin.settings.colorMode = previous;
      refresh();
      console.error("[Daily Desk] Failed to save color mode", error);
      new Notice(language() === "zh" ? "日夜设置未能保存，已恢复原模式。" : "Could not save the display mode. Previous mode restored.");
    }
  }
  renderHero(parent, data) {
    const hero = el(parent, "section", "ad-hero");
    hero.toggleClass("is-auto-pan", this.plugin.settings.heroAutoPan !== false);
    this.heroImages = data.heroImages;
    this.heroSlides = [];
    if (data.heroImages.length) {
      this.heroIndex = (this.heroIndex % data.heroImages.length + data.heroImages.length) % data.heroImages.length;
      this.heroTrack = el(hero, "div", "ad-hero-track");
      data.heroImages.forEach((item, index) => {
        const slide = el(this.heroTrack, "button", "ad-hero-slide");
        slide.setAttribute("aria-label", item.noteFile ? t("\u6253\u5F00\u56FE\u7247\u6240\u5728\u7B14\u8BB0\uFF1A{0}", item.noteFile.basename) : item.name);
        const image = el(slide, "img", "ad-hero-image");
        image.src = item.url;
        image.alt = item.name;
        image.draggable = false;
        this.heroSlides.push({ slide, imageUrl: item.url, imageElement: image });
        const savedPosition = Number(this.plugin.settings.heroImagePositions?.[item.path]);
        if (Number.isFinite(savedPosition)) {
          image.style.setProperty("--ad-hero-pan", `${savedPosition}%`);
          slide.addClass("is-user-positioned");
        }
        this.bindHeroPan(slide, image, item);
        const panHint = el(slide, "span", "ad-pan-hint");
        const panIcon = el(panHint, "i");
        setIcon(panIcon, "grip-horizontal");
        el(panHint, "span", "", t("\u4E0A\u4E0B\u62D6\u52A8\u53D6\u666F"));
        if (!Platform?.isMobile) {
          const plate = el(slide, "span", "ad-image-plate");
          el(plate, "time", "", item.date);
          const source = el(plate, "span");
          setIcon(source, item.noteFile ? "file-text" : "image");
          const sourceName = el(source, "strong", "", item.noteFile?.basename || item.name);
          sourceName.setAttribute("title", item.noteFile?.basename || item.name);
        }
        slide.addEventListener("click", (event) => {
          if (slide.dataset.wasDragged === "true") {
            event.preventDefault();
            return;
          }
          if (item.noteFile) this.plugin.openFile(item.noteFile);
          else new Notice(t("\u4ED3\u5E93\u4E2D\u6682\u672A\u627E\u5230\u5F15\u7528\u8FD9\u5F20\u56FE\u7247\u7684\u7B14\u8BB0\u3002"));
        });
      });
      this.updateHeroTrack(false);
    } else {
      el(hero, "div", "ad-hero-fallback");
    }
    el(hero, "div", "ad-hero-shade");
    el(hero, "div", "ad-hero-blur");
    if (Platform?.isMobile) {
      const progress = data.lifeProgress;
      const days = progress.hasBirthDate ? progress.livedDays : progress.journalSpanDays;
      el(parent, "div", "ad-cover-life", (language() === "zh" ? "人生进度 · " : "Life timeline · ") + formatNumber(days) + (language() === "zh" ? " 天" : " days"));
    }
    const greetingCopy = parent.querySelector(".ad-greeting-copy");
    const heroCaption = settingText(this.plugin.settings, "heroCaption");
    if (heroCaption) {
      el(greetingCopy || hero, "strong", "ad-hero-caption", heroCaption);
    }
    this.renderSystemSpectrum(hero);
    this.heroDots = [];
    const controls = el(hero, "div", "ad-carousel");
    if (data.heroImages.length > 1) {
      const previous = el(controls, "button", "ad-carousel-arrow");
      previous.addClass("is-previous");
      gummyArrow(previous);
      previous.setAttribute("aria-label", t("\u4E0A\u4E00\u5F20\u5C01\u9762"));
      previous.addEventListener("click", () => this.changeHero(-1));
      const dots = el(controls, "span", "ad-dots");
      data.heroImages.forEach((_, index) => {
        const dot4 = el(dots, "button");
        dot4.setAttribute("aria-label", t("\u7B2C {0} \u5F20\u5C01\u9762", index + 1));
        dot4.addEventListener("click", () => {
          if (this.heroIndex !== index) this.playDeskSound("paper");
          this.heroIndex = index;
          this.updateHeroTrack(true);
        });
        this.heroDots.push(dot4);
      });
      const next = el(controls, "button", "ad-carousel-arrow");
      next.addClass("is-next");
      gummyArrow(next);
      next.setAttribute("aria-label", t("\u4E0B\u4E00\u5F20\u5C01\u9762"));
      next.addEventListener("click", () => this.changeHero(1));
    } else {
      el(controls, "span", "ad-single-dot");
    }
    this.updateHeroDots();
    if (this.plugin.settings.carouselEnabled && data.heroImages.length > 1) {
      const seconds = Math.max(3, Math.min(60, Number(this.plugin.settings.carouselSeconds) || 8));
      this.carouselTimer = window.setInterval(() => this.changeHero(1, false), seconds * 1e3);
    }
  }
  renderSystemSpectrum(hero) {
    if (Platform?.isMobile || this.plugin.settings.systemSpectrumEnabled !== true) return;
    const spectrum = el(hero, "div", "ad-system-spectrum");
    spectrum.setAttribute("aria-hidden", "true");
    const availableStyles = /* @__PURE__ */ new Set(["soft-bars", "mirror", "dots", "blocks"]);
    const selectedStyle = availableStyles.has(this.plugin.settings.systemSpectrumStyle) ? this.plugin.settings.systemSpectrumStyle : "soft-bars";
    spectrum.addClass(`style-${selectedStyle}`);
    const customColor = String(this.plugin.settings.systemSpectrumColor || "").trim();
    if (customColor) spectrum.style.setProperty("--ad-spectrum-color", customColor);
    const bars = Array.from({ length: 54 }, () => el(spectrum, "i"));
    const draw = () => {
      if (!spectrum.isConnected || this.plugin.settings.systemSpectrumEnabled !== true) return;
      const levels = this.plugin.readSystemSpectrum(bars.length);
      const now = performance.now();
      if (this.plugin.isSystemAudioAudible(levels)) this.spectrumLastSoundAt = now;
      const shouldHide = now - this.spectrumLastSoundAt >= 1e4;
      spectrum.toggleClass("is-silent-hidden", shouldHide);
      if (!levels) {
        spectrum.removeClass("is-listening");
        spectrum.removeClass("is-active");
        if (!this.plugin.systemAudioUnavailable || !shouldHide) this.spectrumFrame = window.requestAnimationFrame(draw);
        return;
      }
      let active = false;
      bars.forEach((bar, index) => {
        const level = levels?.[index] || 0;
        if (level > 0.035) active = true;
        bar.style.setProperty("--ad-spectrum-level", String(Math.max(0.16, Math.min(1, level))));
        bar.style.setProperty("--ad-spectrum-dot-offset", `${((0.5 - level) * 15).toFixed(2)}px`);
        bar.style.setProperty("--ad-spectrum-dot-scale", String((0.72 + level * 0.38).toFixed(3)));
      });
      spectrum.addClass("is-listening");
      spectrum.toggleClass("is-active", active);
      this.spectrumFrame = window.requestAnimationFrame(draw);
    };
    this.plugin.startSystemAudioCapture(false).finally(() => {
      if (!this.spectrumFrame && spectrum.isConnected) draw();
    });
    draw();
  }
  bindHeroPan(slide, image, item) {
    let drag = null;
    const clamp = (value) => Math.max(-6, Math.min(6, value));
    const currentPosition = () => {
      const inline = parseFloat(image.style.getPropertyValue("--ad-hero-pan"));
      return Number.isFinite(inline) ? inline : 0;
    };
    const applyPosition = (value) => {
      const next = clamp(value);
      image.style.setProperty("--ad-hero-pan", `${next}%`);
      return next;
    };
    const finish = async (event) => {
      if (!drag) return;
      const completed = drag;
      drag = null;
      slide.removeClass("is-panning");
      if (slide.hasPointerCapture?.(event.pointerId)) slide.releasePointerCapture(event.pointerId);
      if (!completed.moved) return;
      slide.dataset.wasDragged = "true";
      window.setTimeout(() => {
        slide.dataset.wasDragged = "false";
      }, 0);
      slide.addClass("is-user-positioned");
      const positions = { ...this.plugin.settings.heroImagePositions || {} };
      positions[item.path] = Number(currentPosition().toFixed(2));
      this.plugin.settings.heroImagePositions = positions;
      await this.plugin.saveSettings();
    };
    slide.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      drag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startPosition: currentPosition(),
        moved: false
      };
      slide.addClass("is-panning");
    });
    slide.addEventListener("pointermove", (event) => {
      if (!drag || drag.pointerId !== event.pointerId) return;
      const delta = event.clientY - drag.startY;
      if (!drag.moved && Math.abs(delta) > 4) {
        drag.moved = true;
        slide.setPointerCapture?.(event.pointerId);
      }
      if (!drag.moved) return;
      event.preventDefault();
      applyPosition(drag.startPosition + delta / Math.max(slide.clientHeight, 1) * 18);
    });
    slide.addEventListener("pointerup", finish);
    slide.addEventListener("pointercancel", finish);
  }
  changeHero(direction, manual = true) {
    if (!this.heroImages || this.heroImages.length < 2) return;
    if (manual) this.playDeskSound("paper");
    this.heroIndex = (this.heroIndex + direction + this.heroImages.length) % this.heroImages.length;
    this.updateHeroTrack(true);
  }
  updateHeroTrack(animate = true) {
    if (!this.heroTrack || !this.heroImages?.length) return;
    this.heroTrack.toggleClass("is-animated", animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (animate) this.deskMotion(this.heroSlides[this.heroIndex]?.slide, [
      { opacity: .62, filter: "sepia(.36)" }, { opacity: 1, filter: "none" }
    ], 520);
    this.heroTrack.style.transform = `translate3d(-${this.heroIndex * 100}%, 0, 0)`;
    this.updateHeroDots();
    this.activateHeroMesh();
  }
  updateHeroDots() {
    this.heroDots?.forEach((dot4, index) => dot4.toggleClass("is-active", index === this.heroIndex));
    if (Platform?.isMobile) {
      const active = this.heroDots?.[this.heroIndex];
      const strip = active?.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth) {
        strip.scrollLeft += active.getBoundingClientRect().left - strip.getBoundingClientRect().left + (active.offsetWidth - strip.clientWidth) / 2;
      }
    }
  }
  activateHeroMesh() {
    const token = ++this.heroMeshToken;
    this.heroMeshCleanup?.();
    this.heroMeshCleanup = null;
    const current = this.heroSlides?.[this.heroIndex];
    const meshFactory = this.plugin.createElasticMesh;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!current?.slide?.isConnected || !current.imageUrl || typeof meshFactory !== "function") return;
    meshFactory(current.slide, current.imageUrl, {
      interaction: "hover",
      tilt: 0,
      shading: 0.78,
      resolution: 25,
      stiffness: 0.05,
      damping: 0.2,
      grabRadius: 0.6,
      pull: 0.4,
      wobble: 5,
      borderRadius: 30,
      sourceElement: current.imageElement
    }).then((cleanup) => {
      if (token !== this.heroMeshToken || !current.slide.isConnected) {
        cleanup?.();
        return;
      }
      this.heroMeshCleanup = cleanup;
    }).catch((error) => console.warn("[Daily Desk] Elastic banner unavailable", error));
  }
  renderInsights(parent, data) {
    const section = el(parent, "section", "ad-insights");
    const head = el(section, "header", "ad-section-title");
    el(head, "span", "ad-decor-line").createEl("i");
    el(head, "h2", "", settingText(this.plugin.settings, "insightsTitle"));
    const grid = el(section, "div", "ad-insight-grid");
    const selected = String(this.plugin.settings.insightMetrics || "").split(",").map((item) => item.trim()).filter((item) => data.insightMetrics[item]);
    const metricKeys = selected.length ? selected : ["notes", "characters", "monthUpdates", "activeDays"];
    metricKeys.forEach((key) => {
      const metric = data.insightMetrics[key];
      const card = el(grid, "button", `ad-insight-card ${this.insightDetailKey === key ? "is-active" : ""}`);
      const iconWrap = el(card, "span", "ad-insight-icon");
      setIcon(iconWrap, metric.icon);
      const copy6 = el(card, "span", "ad-insight-copy");
      el(copy6, "strong", "", compactNumber(metric.value));
      el(copy6, "small", "", metric.label);
      const disclosure = el(card, "i", "ad-insight-disclosure");
      setIcon(disclosure, this.insightDetailKey === key ? "chevron-up" : "chevron-down");
      card.addEventListener("click", () => {
        this.insightDetailKey = this.insightDetailKey === key ? "" : key;
        this.render();
      });
    });
    if (this.insightDetailKey && data.insightMetrics[this.insightDetailKey]) {
      const metric = data.insightMetrics[this.insightDetailKey];
      const detail = el(section, "div", "ad-insight-detail");
      const detailHead = el(detail, "header");
      el(detailHead, "strong", "", metric.detailTitle);
      el(detailHead, "span", "", t("{0} \u9879", formatNumber(metric.items.length)));
      const list = el(detail, "div", "ad-source-list");
      metric.items.forEach((item) => {
        const row = el(list, "button", "ad-source-row");
        const text = el(row, "span");
        el(text, "strong", "", item.label);
        el(text, "small", "", item.meta);
        const arrow = el(row, "i");
        setIcon(arrow, "arrow-up-right");
        row.addEventListener("click", () => this.plugin.openFile(item.file));
      });
      if (!metric.items.length) el(list, "p", "ad-source-empty", t("\u8FD9\u4E2A\u8303\u56F4\u5185\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u7B14\u8BB0\u3002"));
    }
  }
  panel(parent, title, className) {
    const panel = el(parent, "section", `ad-panel ${className}`);
    const head = el(panel, "header", "ad-panel-head");
    const titleWrap = el(head, "div", "ad-section-title");
    el(titleWrap, "span", "ad-decor-line").createEl("i");
    el(titleWrap, "h2", "", title);
    return { panel, head, body: el(panel, "div", "ad-panel-body") };
  }
  renderToday(parent, data) {
    const { panel, head, body } = this.panel(parent, settingText(this.plugin.settings, "todayTitle"), "ad-today-panel");
    let birdTimer;
    const sing = () => {
      panel.addClass("is-singing");
      window.clearTimeout(birdTimer);
      birdTimer = window.setTimeout(() => panel.removeClass("is-singing"), 850);
    };
    panel.addEventListener("click", sing);
    panel.addEventListener("touchmove", sing, { passive: true });
    panel.addEventListener("scroll", sing, true);
    const badge = el(head, "span", "ad-day-badge", t("\u4ECA\u65E5 {0} \u5B57", formatNumber(data.todayCharacters)));
    badge.setAttribute("aria-label", t("\u4ECA\u65E5\u5B57\u6570"));
    el(head, "span", "ad-robin").setAttribute("aria-hidden", "true");
    body.addClass("is-today-layout");
    if (!data.todayFile) {
      const empty = el(body, "div", "ad-today-empty");
      el(empty, "strong", "", t("\u4ECA\u5929\u8FD8\u662F\u4E00\u5F20\u767D\u7EB8"));
      el(empty, "span", "", t("\u5199\u4E0B\u7B2C\u4E00\u53E5\u8BDD\uFF0C\u5C31\u5DF2\u7ECF\u662F\u4E00\u6B21\u5F00\u59CB\u3002"));
      const emptyActions = el(body, "div", "ad-letter-actions");
      const emptyWrite = el(emptyActions, "button", "ad-write", language() === "zh" ? "写一笔" : "Write");
      emptyWrite.addEventListener("click", () => {
        this.playDeskSound("pen");
        this.plugin.openToday();
      });

      return;
    }
    body.addClass("is-populated");
    const mainArea = el(body, "div", "ad-today-main");
    const now = el(mainArea, "div", "ad-now-card");

    const nowCopy = el(now, "span");
    el(nowCopy, "strong", "", data.todayFile.basename);
    const excerptFrame = el(nowCopy, "div", "ad-markdown-frame");
    const excerptEl = el(excerptFrame, "div", "ad-markdown-excerpt");
    this.renderMarkdownExcerpt(excerptEl, data.todayMarkdown, data.todayFile.path);
    const actions = el(body, "div", "ad-letter-actions");
    const write = el(actions, "button", "ad-write");
    setIcon(el(write, "i"), "pen-line");
    el(write, "span", "", language() === "zh" ? "接着写" : "Continue");
    write.addEventListener("click", () => {
      this.playDeskSound("pen");
      this.plugin.openFile(data.todayFile);
    });
    now.addEventListener("click", event => {
      if (event.target.closest("a")) event.preventDefault();
    });

  }
  renderLifeProgress(parent, data) {
    const section = el(parent, "section", `ad-life-progress glass-surface ${data.hasBirthDate ? "" : "is-unset"}`);
    const head = el(section, "header", "ad-life-head");
    const identity4 = el(head, "div", "ad-life-identity");
    const lifeMark = settingText(this.plugin.settings, "lifeProgressMark").slice(0, 2);
    const lifeOrb = el(identity4, "span", "ad-life-orb", lifeMark);
    lifeOrb.addClass(lifeMark.length === 1 ? "is-single" : "is-pair");
    if (/^[a-z\d]{2}$/i.test(lifeMark)) lifeOrb.addClass("is-latin-pair");
    const lifeMarkColor = String(this.plugin.settings.lifeProgressMarkColor || "").trim();
    if (lifeMarkColor && CSS.supports("color", lifeMarkColor)) {
      lifeOrb.style.setProperty("--ad-life-mark-color", lifeMarkColor);
      lifeOrb.style.setProperty("color", lifeMarkColor, "important");
    }
    const lifeMarkFont = String(this.plugin.settings.lifeProgressMarkFont || "PingFang SC").trim();
    if (lifeMarkFont && CSS.supports("font-family", lifeMarkFont)) {
      lifeOrb.style.setProperty("--ad-life-mark-font", lifeMarkFont);
    }
    const copy6 = el(identity4, "div");
    el(copy6, "strong", "", settingText(this.plugin.settings, "lifeProgressTitle"));
    const daysLine = el(copy6, "span", "ad-life-days-line");
    el(daysLine, "em", "", data.hasBirthDate ? t("\u5DF2\u7ECF\u8D70\u8FC7") : t("\u8BB0\u5F55\u8DE8\u5EA6"));
    const daysSlot = el(daysLine, "b", "ad-life-days-slot");
    let displayedLifeDays = data.hasBirthDate ? data.livedDays : data.journalSpanDays;
    el(daysLine, "em", "", t("\u5929"));
    const digitModulo = (value) => (value % 10 + 10) % 10;
    const buildLifeDigits = (value) => {
      daysSlot.empty();
      formatNumber(value).split("").forEach((character) => {
        if (!/\d/.test(character)) {
          el(daysSlot, "i", "ad-life-digit-separator", character);
          return;
        }
        const digit = Number(character);
        const cell = el(daysSlot, "i", "ad-life-digit-cell");
        cell.dataset.digit = String(digit);
        cell._position = 20 + digit;
        const reel = el(cell, "span", "ad-life-digit-reel");
        for (let index = 0; index <= 40; index += 1) el(reel, "b", "", String(index % 10));
        reel.style.transition = "none";
        reel.style.transform = `translateY(${-cell._position * 1.28}em)`;
        window.requestAnimationFrame(() => {
          reel.style.transition = "";
        });
      });
    };
    buildLifeDigits(displayedLifeDays);
    const calendarJumpButton = el(head, "button", "ad-life-today-button is-visible");
    const calendarJumpIcon = el(calendarJumpButton, "i");
    setIcon(calendarJumpIcon, "calendar-days");
    el(calendarJumpButton, "span", "", t("\u65E5\u671F"));
    calendarJumpButton.setAttribute("aria-label", t("\u67E5\u770B\u5E76\u8DF3\u8F6C\u65E5\u671F"));
    calendarJumpButton.setAttribute("aria-haspopup", "dialog");
    calendarJumpButton.setAttribute("aria-expanded", "false");
    const wheel = el(section, "div", "ad-life-wheel");
    wheel.setAttribute("role", "listbox");
    wheel.setAttribute("tabindex", "0");
    wheel.setAttribute("aria-description", t("\u4F7F\u7528\u6EDA\u8F6E\u6216\u62D6\u52A8\u56DE\u770B\u8FC7\u53BB\u65E5\u671F"));
    el(wheel, "span", "ad-life-wheel-glow");
    const dateTrigger = el(wheel, "button", "ad-life-selected-label", t("\u4ECA\u5929"));
    const selectedLabel = dateTrigger;
    dateTrigger.setAttribute("aria-description", t("\u6253\u5F00\u65E5\u671F\u5B9A\u4F4D"));
    dateTrigger.setAttribute("aria-haspopup", "dialog");
    dateTrigger.setAttribute("aria-expanded", "false");
    const calendarLayer = document.body.createDiv({ cls: "ad-life-calendar-layer ad-book-calendar" });
    calendarLayer.addClass(`is-${this.effectiveMode()}`);
    this.calendarLayer = calendarLayer;
    const appearance = getComputedStyle(this.contentEl);
    ["--ad-bg", "--ad-card", "--ad-line", "--ad-accent", "--ad-text", "--ad-sub", "--ad-muted", "--ad-soft", "--ad-on-heat", "--ad-glass-strong"].forEach((property) => calendarLayer.style.setProperty(property, appearance.getPropertyValue(property)));
    const calendar = el(calendarLayer, "div", "ad-life-calendar");
    calendar.setAttribute("role", "dialog");
    calendar.setAttribute("aria-label", t("\u9009\u62E9\u4EBA\u751F\u8FDB\u5EA6\u65E5\u671F"));
    calendar.setAttribute("aria-hidden", "true");
    const returnButton = el(wheel, "button", "ad-life-calendar-trigger", t("回到今天"));
    returnButton.disabled = true;
    const slotCount = 11;
    const centerSlot = Math.floor(slotCount / 2);
    const slots = Array.from({ length: slotCount }, (_, index) => {
      const button = el(wheel, "button", "ad-life-day");
      button.setAttribute("role", "option");
      el(button, "strong");
      el(button, "span");
      el(button, "i");
      el(button, "b", "ad-life-dial-tick");
      button.dataset.relative = String(index - centerSlot);
      return button;
    });
    let position = 0;
    let target = 0;
    let selectedOffset = 0;
    let lastFrame = performance.now();
    let drag = null;
    let dragMoved = false;
    const dayWidth = 58;
    const clamp = (value) => Math.max(0, Math.min(data.maxOffset, value));
    const entryForOffset = (offset) => {
      const key = window.moment().startOf("day").subtract(offset, "days").format("YYYY-MM-DD");
      return { key, entry: data.noteDays.get(key), moment: window.moment(key, "YYYY-MM-DD") };
    };
    const updateLifeDays = (offset) => {
      const nextValue = Math.max(0, (data.hasBirthDate ? data.livedDays : data.journalSpanDays) - offset);
      if (nextValue === displayedLifeDays) return;
      const previousText = formatNumber(displayedLifeDays);
      const nextText = formatNumber(nextValue);
      if (previousText.length !== nextText.length) {
        displayedLifeDays = nextValue;
        buildLifeDigits(nextValue);
        return;
      }
      const direction = nextValue < displayedLifeDays ? -1 : 1;
      const children = Array.from(daysSlot.children);
      nextText.split("").forEach((character, index) => {
        const cell = children[index];
        if (!cell || !/\d/.test(character) || cell.dataset.digit === character) return;
        const targetDigit = Number(character);
        let nextPosition = Number(cell._position);
        do
          nextPosition += direction;
        while (digitModulo(nextPosition) !== targetDigit);
        cell._position = nextPosition;
        cell.dataset.digit = character;
        const reel = cell.querySelector(".ad-life-digit-reel");
        const inertiaDelay = Math.max(0, nextText.length - 1 - index) * 18;
        reel.style.transitionDelay = `${inertiaDelay}ms`;
        reel.style.transform = `translateY(${-nextPosition * 1.28}em)`;
        window.clearTimeout(cell._rebaseTimer);
        cell._rebaseTimer = window.setTimeout(() => {
          if (cell._position >= 10 && cell._position <= 30) return;
          const rebased = 20 + Number(cell.dataset.digit);
          reel.style.transition = "none";
          cell._position = rebased;
          reel.style.transform = `translateY(${-rebased * 1.28}em)`;
          window.requestAnimationFrame(() => {
            reel.style.transition = "";
          });
        }, 520 + inertiaDelay);
      });
      displayedLifeDays = nextValue;
    };
    const updateSelected = (offset, withSound = true) => {
      const next = Math.round(clamp(offset));
      if (next === selectedOffset && selectedLabel.textContent) return;
      selectedOffset = next;
      const { moment } = entryForOffset(next);
      selectedLabel.setText(next === 0 ? t("\u4ECA\u5929") : formatDate(moment, "short"));
      updateLifeDays(next);
      returnButton.disabled = next === 0;
      returnButton.toggleClass("is-available", next > 0);
      if (withSound && this.contentEl.isConnected) this.playWheelTick();
    };
    const layoutDays = (value) => {
      const base = Math.floor(value);
      const fraction = value - base;
      slots.forEach((button, index) => {
        const relative = index - centerSlot;
        const offset = base + relative;
        const distance2 = relative - fraction;
        if (offset < -centerSlot || offset > data.maxOffset) {
          button.hidden = true;
          return;
        }
        button.hidden = false;
        const { entry, moment } = entryForOffset(offset);
        if (button.dataset.offset !== String(offset)) {
          button.dataset.offset = String(offset);
          button.querySelector("strong").setText(String(moment.date()));
          button.querySelector("span").setText(formatDate(moment, "month"));
          button.setAttribute("aria-label", `${formatDate(moment)}${entry ? t("\uFF0C\u6709\u65E5\u8BB0") : ""}`);
        }
        button.toggleClass("has-note", Boolean(entry));
        button.toggleClass("is-future", offset < 0);
        button.toggleClass("is-selected", offset === Math.round(value));
        button.setAttribute("aria-selected", String(offset === Math.round(value)));
        const x = distance2 * dayWidth;
        const y = Math.pow(Math.abs(distance2), 1.5) * 2.05;
        const rotation = distance2 * 5.1;
        const opacity = Math.max(0.12, 1 - Math.abs(distance2) * 0.13);
        const blur = Math.min(Math.abs(distance2) * 0.46, 2.8);
        const focus = Math.exp(-Math.pow(distance2 * 0.88, 2));
        const tick = button.querySelector(".ad-life-dial-tick");
        tick.style.height = `${(7 + focus * 25).toFixed(2)}px`;
        tick.style.opacity = String(0.22 + focus * 0.78);
        tick.style.filter = `blur(${Math.min(Math.abs(distance2) * 0.7, 2.8).toFixed(2)}px)`;
        tick.style.transform = `translateX(-50%) rotate(${(distance2 * 3.2).toFixed(2)}deg)`;
        button.style.transform = `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px)) rotate(${rotation.toFixed(2)}deg)`;
        button.style.opacity = String(opacity);
        button.style.filter = `blur(${blur.toFixed(2)}px)`;
      });
    };
    const runFrame = (now) => {
      const delta = Math.min((now - lastFrame) / 1e3, 0.05);
      lastFrame = now;
      const smoothing = 1 - Math.exp(-delta / 0.16);
      position += (target - position) * smoothing;
      const settled = Math.abs(target - position) < 1e-3;
      if (settled) position = target;
      layoutDays(position);
      updateSelected(position);
      this.lifeWheelFrame = settled ? 0 : window.requestAnimationFrame(runFrame);
    };
    const startLoop = () => {
      window.cancelAnimationFrame(this.lifeWheelFrame);
      lastFrame = performance.now();
      this.lifeWheelFrame = window.requestAnimationFrame(runFrame);
    };
    const applyTarget = (value, snap = false) => {
      wheel.removeClass("is-returning");
      returnButton.removeClass("is-returning");
      if (!snap && value < 0) target = Math.max(-0.42, value * 0.18);
      else target = clamp(snap ? Math.round(value) : value);
      startLoop();
    };
    const returnToToday = () => {
      const startPosition = Math.max(0, position);
      if (startPosition < 1e-3) return;
      window.cancelAnimationFrame(this.lifeWheelFrame);
      window.clearTimeout(this.lifeWheelTimer);
      target = 0;
      const startedAt = performance.now();
      const duration = Math.min(1650, 760 + Math.log1p(startPosition) * 115);
      wheel.addClass("is-returning");
      returnButton.addClass("is-returning");
      const returnFrame = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        position = startPosition * (1 - eased);
        layoutDays(position);
        updateSelected(position);
        if (progress < 1) {
          this.lifeWheelFrame = window.requestAnimationFrame(returnFrame);
          return;
        }
        position = 0;
        target = 0;
        layoutDays(0);
        updateSelected(0, false);
        wheel.removeClass("is-returning");
        returnButton.removeClass("is-returning");
        this.lifeWheelFrame = 0;
      };
      this.lifeWheelFrame = window.requestAnimationFrame(returnFrame);
    };
    returnButton.addEventListener("click", returnToToday);
    const todayMoment = window.moment().startOf("day");
    const minimumMoment = todayMoment.clone().subtract(data.maxOffset, "days");
    let pickerMoment = todayMoment.clone();
    const positionCalendar = () => {
      if (!calendarLayer.hasClass("is-open")) return;
      const viewRect = this.contentEl.getBoundingClientRect();
      const viewportWidth = Number(window.innerWidth) || document.documentElement.clientWidth || viewRect.right;
      const viewportHeight = Number(window.innerHeight) || document.documentElement.clientHeight || viewRect.bottom;
      const margin = 12;
      const gap = 8;
      const safeLeft = Math.max(margin, viewRect.left + margin);
      const safeTop = Math.max(margin, viewRect.top + margin);
      const safeRight = Math.min(viewportWidth - margin, viewRect.right - margin);
      const safeBottom = Math.min(viewportHeight - margin, viewRect.bottom - margin);
      const availableWidth = Math.max(1, safeRight - safeLeft);
      const availableHeight = Math.max(1, safeBottom - safeTop);
      const calendarWidth = calendar.offsetWidth || 300;
      const calendarHeight = calendar.offsetHeight || calendar.scrollHeight || 320;
      const scale5 = Math.min(1, availableWidth / calendarWidth, availableHeight / calendarHeight);
      const scaledWidth = calendarWidth * scale5;
      const scaledHeight = calendarHeight * scale5;
      const triggerRect = calendarJumpButton.getBoundingClientRect();
      let left = triggerRect.right - scaledWidth;
      let top = triggerRect.bottom + gap;
      if (top + scaledHeight > safeBottom) {
        const above = triggerRect.top - gap - scaledHeight;
        top = above >= safeTop ? above : safeTop + Math.max(0, (availableHeight - scaledHeight) / 2);
      }
      left = Math.max(safeLeft, Math.min(left, safeRight - scaledWidth));
      top = Math.max(safeTop, Math.min(top, safeBottom - scaledHeight));
      calendarLayer.style.left = `${Math.round(left)}px`;
      calendarLayer.style.top = `${Math.round(top)}px`;
      calendarLayer.style.setProperty("--ad-calendar-scale", String(scale5));
    };
    this.calendarViewportHandler = positionCalendar;
    window.addEventListener?.("resize", positionCalendar, { passive: true });
    this.contentEl.addEventListener("scroll", positionCalendar, { passive: true });
    if (typeof ResizeObserver === "function") {
      this.calendarResizeObserver = new ResizeObserver(positionCalendar);
      this.calendarResizeObserver.observe(this.contentEl);
    }
    const closeCalendar = () => {
      calendarLayer.removeClass("is-open");
      calendar.removeClass("is-open");
      calendar.setAttribute("aria-hidden", "true");
      dateTrigger.setAttribute("aria-expanded", "false");
      calendarJumpButton.setAttribute("aria-expanded", "false");
      if (this.calendarOutsideHandler) document.removeEventListener("pointerdown", this.calendarOutsideHandler, true);
      this.calendarOutsideHandler = null;
    };
    const selectCalendarDate = (moment) => {
      pickerMoment = moment.clone().startOf("day");
      const offset = todayMoment.diff(pickerMoment, "days");
      applyTarget(offset, true);
      closeCalendar();
    };
    const renderCalendar = () => {
      calendar.empty();
      const calendarHead = el(calendar, "header", "ad-life-calendar-head");
      const previous = el(calendarHead, "button", "ad-life-calendar-nav");
      setIcon(previous, "chevron-left");
      previous.setAttribute("aria-label", t("\u4E0A\u4E00\u6708"));
      const selects = el(calendarHead, "div", "ad-life-calendar-selects");
      const yearSelect = el(selects, "select");
      yearSelect.setAttribute("aria-label", t("\u5E74\u4EFD"));
      for (let year = todayMoment.year(); year >= minimumMoment.year(); year -= 1) {
        const option = yearSelect.createEl("option", { text: formatDate(new Date(year, 0, 1), "year") });
        option.value = String(year);
        option.selected = year === pickerMoment.year();
      }
      const monthSelect = el(selects, "select");
      monthSelect.setAttribute("aria-label", t("\u6708\u4EFD"));
      for (let month = 0; month < 12; month += 1) {
        const option = monthSelect.createEl("option", { text: formatDate(new Date(2024, month, 1), "month") });
        option.value = String(month);
        option.selected = month === pickerMoment.month();
      }
      const next = el(calendarHead, "button", "ad-life-calendar-nav");
      setIcon(next, "chevron-right");
      next.setAttribute("aria-label", t("\u4E0B\u4E00\u6708"));
      const weekdays = el(calendar, "div", "ad-life-calendar-weekdays");
      weekdayNames().forEach((day) => el(weekdays, "span", "", day));
      const days = el(calendar, "div", "ad-life-calendar-days");
      const start = pickerMoment.clone().startOf("month").startOf("isoWeek");
      for (let index = 0; index < 42; index += 1) {
        const dayMoment = start.clone().add(index, "days");
        const disabled = dayMoment.isAfter(todayMoment, "day") || dayMoment.isBefore(minimumMoment, "day");
        const button = el(days, "button", "ad-life-calendar-day", String(dayMoment.date()));
        button.setAttribute("aria-label", formatDate(dayMoment));
        button.toggleClass("is-outside", dayMoment.month() !== pickerMoment.month());
        button.toggleClass("is-selected", dayMoment.isSame(pickerMoment, "day"));
        button.toggleClass("has-note", Boolean(data.noteDays.get(dayMoment.format("YYYY-MM-DD"))));
        button.disabled = disabled;
        if (!disabled) button.addEventListener("click", () => selectCalendarDate(dayMoment));
      }
      const changeMonth = (delta) => {
        const candidate = pickerMoment.clone().add(delta, "month").startOf("month");
        if (candidate.isAfter(todayMoment, "month") || candidate.isBefore(minimumMoment, "month")) return;
        pickerMoment = candidate;
        renderCalendar();
      };
      previous.addEventListener("click", () => changeMonth(-1));
      next.addEventListener("click", () => changeMonth(1));
      yearSelect.addEventListener("change", () => {
        pickerMoment.date(1).year(Number(yearSelect.value));
        if (pickerMoment.isAfter(todayMoment, "day")) pickerMoment = todayMoment.clone();
        if (pickerMoment.isBefore(minimumMoment, "day")) pickerMoment = minimumMoment.clone();
        renderCalendar();
      });
      monthSelect.addEventListener("change", () => {
        pickerMoment.date(1).month(Number(monthSelect.value));
        if (pickerMoment.isAfter(todayMoment, "day")) pickerMoment = todayMoment.clone();
        if (pickerMoment.isBefore(minimumMoment, "day")) pickerMoment = minimumMoment.clone();
        renderCalendar();
      });
      window.requestAnimationFrame(positionCalendar);
    };
    dateTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (calendar.hasClass("is-open")) {
        closeCalendar();
        return;
      }
      pickerMoment = entryForOffset(selectedOffset).moment.clone();
      renderCalendar();
      calendarLayer.addClass("is-open");
      calendar.addClass("is-open");
      calendar.setAttribute("aria-hidden", "false");
      dateTrigger.setAttribute("aria-expanded", "true");
      calendarJumpButton.setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(positionCalendar);
      this.calendarOutsideHandler = (outsideEvent) => {
        if (calendar.contains(outsideEvent.target) || dateTrigger.contains(outsideEvent.target) || calendarJumpButton.contains(outsideEvent.target)) return;
        closeCalendar();
      };
      window.setTimeout(() => {
        if (this.calendarOutsideHandler) document.addEventListener("pointerdown", this.calendarOutsideHandler, true);
      }, 0);
    });
    dateTrigger.addEventListener("pointerdown", (event) => event.stopPropagation());
    returnButton.addEventListener("pointerdown", (event) => event.stopPropagation());
    calendarJumpButton.addEventListener("pointerdown", (event) => event.stopPropagation());
    calendarJumpButton.addEventListener("click", (event) => {
      event.stopPropagation();
      dateTrigger.click();
    });
    slots.forEach((button) => {
      button.addEventListener("click", () => {
        if (dragMoved) return;
        const offset = Number(button.dataset.offset);
        if (!Number.isFinite(offset)) return;
        if (offset < 0) {
          applyTarget(-0.36, false);
          window.clearTimeout(this.lifeWheelTimer);
          this.lifeWheelTimer = window.setTimeout(() => applyTarget(0, true), 150);
          return;
        }
        const { entry } = entryForOffset(offset);
        if (offset === selectedOffset && entry) this.plugin.openFile(entry.file);
        else applyTarget(offset, true);
      });
    });
    wheel.addEventListener("wheel", (event) => {
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 24 : event.deltaY;
      const step = Math.max(-1, Math.min(1, delta / dayWidth));
      applyTarget(target + step, false);
      window.clearTimeout(this.lifeWheelTimer);
      this.lifeWheelTimer = window.setTimeout(() => applyTarget(target, true), 140);
    }, { passive: false });
    wheel.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, start: target };
      dragMoved = false;
      wheel.addClass("is-dragging");
    });
    wheel.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const delta = event.clientX - drag.x;
      if (!dragMoved && Math.abs(delta) > 4) {
        dragMoved = true;
        wheel.setPointerCapture?.(event.pointerId);
      }
      if (dragMoved) applyTarget(drag.start - delta / dayWidth, false);
    });
    const finishDrag = (event) => {
      if (!drag) return;
      drag = null;
      wheel.removeClass("is-dragging");
      if (wheel.hasPointerCapture?.(event.pointerId)) wheel.releasePointerCapture(event.pointerId);
      if (dragMoved) applyTarget(target, true);
      window.setTimeout(() => {
        dragMoved = false;
      }, 0);
    };
    wheel.addEventListener("pointerup", finishDrag);
    wheel.addEventListener("pointercancel", finishDrag);
    wheel.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Enter" || event.key === " ") {
        const { entry } = entryForOffset(selectedOffset);
        if (entry) this.plugin.openFile(entry.file);
        return;
      }
      applyTarget(Math.round(target) + (event.key === "ArrowLeft" ? 1 : -1), true);
    });
    updateSelected(0, false);
    layoutDays(0);
  }
  renderHeatmap(parent, data) {
    const { panel, head, body } = this.panel(parent, settingText(this.plugin.settings, "heatmapTitle"), "ad-heatmap-panel");
    panel.id = "alex-desk-heatmap";
    const mobile = Platform?.isMobile;
    if (!mobile) {
      el(head, "span", "ad-heatmap-range", t("\u8FD1 {0} \u5929", data.heatmap.days.length));
      const stats = el(body, "div", "ad-heatmap-stats");
      [
        [compactNumber(data.heatmap.totalCharacters), t("\u8FD1{0}\u5468\u65E5\u8BB0\u5B57\u6570", data.heatmap.weeks)],
        [String(data.heatmap.activeDays), t("\u8FD1{0}\u5468\u5199\u4F5C\u65E5", data.heatmap.weeks)],
        [compactNumber(data.heatmap.averageCharacters), t("\u6D3B\u8DC3\u65E5\u5747\u5B57\u6570")]
      ].forEach(([value, label]) => {
        const item = el(stats, "div");
        el(item, "strong", "", value);
        el(item, "span", "", label);
      });
    }
    const plot = mobile ? el(body, "div", "ad-heatmap-plot") : body;
    const chart = el(plot, "div", "ad-heatmap-chart");
    const monthRow = el(chart, "div", "ad-heatmap-months");
    monthRow.style.setProperty("--weeks", String(data.heatmap.weeks));
    data.heatmap.monthLabels.forEach((item) => {
      const label = el(monthRow, "span", "", item.label);
      label.style.gridColumn = String(item.column + 1);
    });
    const weekdayLabels = el(mobile ? plot : chart, "div", "ad-heatmap-weekdays");
    const names = weekdayNames();
    const rows = mobile ? [0, 1, 2, 3, 4, 5, 6] : [0, 2, 4];
    rows.forEach((index) => {
      const label = el(weekdayLabels, "span", "", names[index]);
      label.style.gridRow = String(index + 1);
    });
    const grid = el(chart, "div", "ad-heatmap-grid");
    grid.style.setProperty("--weeks", String(data.heatmap.weeks));
    // The chart scrolls horizontally. Use the top layer so its edges cannot clip the date.
    const tip = el(panel, "div", "ad-heat-tip");
    tip.setAttribute("popover", "manual");
    tip.setAttribute("aria-hidden", "true");
    let activeCell = null;
    let lastTap = null;
    const dismissOutside = (event) => {
      if (event.target !== activeCell) hideTip();
    };
    const hideTip = () => {
      this.contentEl.removeEventListener("scroll", hideTip, true);
      panel.ownerDocument.removeEventListener("pointerdown", dismissOutside, true);
      activeCell?.removeClass("is-inspected");
      activeCell = null;
      lastTap = null;
      tip.hidePopover?.();
      tip.hidden = true;
      this.dismissHeatTip = null;
    };
    tip.hidden = true;
    data.heatmap.days.forEach((day) => {
      const cell = el(grid, "button", `ad-heat-cell heat-${heatLevel(day.characters)}`);
      if (day.isToday) cell.addClass("is-today");
      const label = t("{0}，{1} 字", day.label, formatNumber(day.characters));
      cell.setAttribute("aria-label", label);
      const showTip = () => {
        if (activeCell && activeCell !== cell) hideTip();
        activeCell = cell;
        if (mobile) {
          cell.addClass("is-inspected");
          panel.ownerDocument.addEventListener("pointerdown", dismissOutside, true);
        }
        this.dismissHeatTip = hideTip;
        tip.textContent = label;
        tip.hidden = false;
        tip.showPopover?.();
        this.contentEl.addEventListener("scroll", hideTip, true);
        const rect = cell.getBoundingClientRect();
        const width = cell.ownerDocument.documentElement.clientWidth;
        const centered = rect.left + (rect.width - tip.offsetWidth) / 2;
        const left = Math.max(6, Math.min(centered, width - tip.offsetWidth - 6));
        const above = rect.top - tip.offsetHeight - 7;
        tip.style.left = left + "px";
        const header = mobile ? panel.closest(".workspace-leaf-content")?.querySelector(".view-header") : null;
        const safeTop = header ? header.getBoundingClientRect().bottom + 4 : 4;
        tip.style.top = (above < safeTop ? rect.bottom + 7 : above) + "px";
      };
      const openDay = () => {
        hideTip();
        if (day.dailyFile) this.plugin.openFile(day.dailyFile);
        else if (day.isToday) this.plugin.openToday();
      };
      if (mobile) {
        // Native clicks are cancelled by a pan. Count only taps on the same visible day.
        cell.addEventListener("click", (event) => {
          if (activeCell === cell && lastTap !== null && event.timeStamp - lastTap <= 350) {
            openDay();
            return;
          }
          showTip();
          lastTap = event.timeStamp;
        });
      } else {
        cell.addEventListener("mouseenter", showTip);
        cell.addEventListener("mouseleave", hideTip);
        cell.addEventListener("focus", showTip);
        cell.addEventListener("click", openDay);
      }
      cell.addEventListener("blur", hideTip);
      cell.addEventListener("keydown", (event) => {
        if (event.key === "Escape") hideTip();
      });
    });
    if (mobile) el(body, "small", "ad-heat-hint", language() === "zh" ? "轻点查看字数，双击打开日记" : "Tap for details · Double-tap to open");
    const legend = el(body, "div", "ad-heat-legend");
    el(legend, "span", "", t("\u5C11"));
    for (let level = 1; level <= 4; level += 1) el(legend, "i", `heat-${level}`);
    el(legend, "span", "", t("\u591A"));
    const best = el(legend, "button", "ad-best-day");
    el(best, "span", "", t("\u5355\u65E5\u65E5\u8BB0\u6700\u9AD8 {0} \u5B57", compactNumber(data.heatmap.bestDay.characters)));
    if (data.heatmap.bestDay.dailyFile) {
      best.setAttribute("aria-label", t("\u6253\u5F00 {0}", data.heatmap.bestDay.dailyFile.basename));
      const preview = el(best, "span", "ad-best-preview");
      el(preview, "strong", "", data.heatmap.bestDay.label);
      best.addEventListener("click", () => this.plugin.openFile(data.heatmap.bestDay.dailyFile));
    } else {
      best.disabled = true;
    }

  }
  renderTaskQueue(parent, taskData) {
    const pending = taskData?.pending || [];
    const completed = taskData?.completed || [];
    const section = el(parent, "section", "ad-task-queue");
    const head = el(section, "header", "ad-subsection-title");
    const heading = el(head, "span", "ad-task-heading");
    el(heading, "strong", "", t("\u5F85\u529E\u62FE\u53D6"));
    el(head, "i");
    el(head, "small", "ad-task-queue-count", t("\u6563\u843D\u5728 {0} \u7BC7\u7B14\u8BB0\u4E2D", taskData?.sourceCount || 0));
    const done = taskData?.completedTotal || 0;
    const total = pending.length + done;

    const filters = el(section, "div", "ad-task-filters");
    const pendingFilter = el(filters, "button", "is-active", t("\u5F85\u5B8C\u6210 {0}", pending.length));
    const completedFilter = el(filters, "button", "", t("\u6700\u8FD1\u5B8C\u6210 {0}", completed.length));
    const list = el(section, "div", "ad-task-queue-list");
    const renderTask = (task) => {
      const row = el(list, "div", `ad-task-queue-item ${task.completed ? "is-completed" : ""}`);
      const checkbox = el(row, "input", "ad-task-checkbox");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", task.completed ? t("\u6062\u590D\u5F85\u529E\uFF1A{0}", plainText(task.text)) : t("\u5B8C\u6210\u5F85\u529E\uFF1A{0}", plainText(task.text)));
      checkbox.addEventListener("change", async (event) => {
        event.stopPropagation();
        checkbox.disabled = true;
        try {
          const shouldCelebrate = !task.completed && checkbox.checked;
          const checkboxBounds = checkbox.getBoundingClientRect();
          await this.plugin.toggleTask(task);
          if (shouldCelebrate) this.finishCheck(checkboxBounds);
          else this.playDeskSound("tab");
        } catch (error) {
          console.error("[Daily Desk] Task update failed", error);
          checkbox.checked = task.completed;
          checkbox.disabled = false;
          new Notice(t("\u5F85\u529E\u72B6\u6001\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u6253\u5F00\u539F\u7B14\u8BB0\u68C0\u67E5\u3002"));
        }
      });
      const copy6 = el(row, "div", "ad-task-copy");
      copy6.tabIndex = 0;
      copy6.setAttribute("role", "button");
      copy6.setAttribute("aria-label", t("\u6253\u5F00 {0}", task.file.basename));
      const markdown = el(copy6, "div", "ad-task-markdown");
      MarkdownRenderer.render(this.app, withoutMarkdownImages(task.text), markdown, task.file.path, this).then(() => clampRenderedText(markdown, 32)).catch((error) => {
        console.error("[Daily Desk] Task Markdown rendering failed", error);
        markdown.setText(excerpt(task.text, 32));
      });
      el(copy6, "small", "", task.file.basename);
      const arrow = el(row, "b");
      setIcon(arrow, "arrow-up-right");
      const openTask = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.plugin.openFile(task.file);
      };
      copy6.addEventListener("click", openTask);
      copy6.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") openTask(event);
      });
    };
    const renderList = (mode) => {
      list.empty();
      pendingFilter.toggleClass("is-active", mode === "pending");
      completedFilter.toggleClass("is-active", mode === "completed");
      pendingFilter.setAttribute("aria-pressed", String(mode === "pending"));
      completedFilter.setAttribute("aria-pressed", String(mode === "completed"));
      const tasks = mode === "pending" ? pending : completed;
      if (!tasks.length) {
        const empty = el(list, "div", "ad-task-queue-empty");
        const mark = el(empty, "i");
        setIcon(mark, mode === "pending" ? "check-check" : "history");
        el(empty, "span", "", mode === "pending" ? t("\u5F53\u524D\u6CA1\u6709\u6563\u843D\u7684\u672A\u5B8C\u6210\u4E8B\u9879") : t("\u8FD8\u6CA1\u6709\u6700\u8FD1\u5B8C\u6210\u7684\u4E8B\u9879"));
        return;
      }
      tasks.forEach(renderTask);
    };
    const selectFilter = (mode) => {
      const target = mode === "pending" ? pendingFilter : completedFilter;
      if (target.classList.contains("is-active")) return;
      renderList(mode);
      this.playDeskSound("tab");
      this.deskMotion(list, [{ opacity: .55, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }]);
    };
    pendingFilter.addEventListener("click", () => selectFilter("pending"));
    completedFilter.addEventListener("click", () => selectFilter("completed"));

    renderList(pending.length ? "pending" : "completed");
    const tail = el(section, "div", "ad-task-tail");
    el(tail, "span", "", "❧");
    el(tail, "span", "", language() === "zh" ? "已完成 " + done + " / " + total : done + " / " + total + " done");
  }
  // Short, offline foley. One shared context per view, closed by onClose.
  playDeskSound(kind) {
    if (this.deskClosed) return;
    const settings = this.plugin.settings;
    const level = Number(settings.rediscoverySoundVolume ?? 0.22);
    if (settings.rediscoverySoundEnabled === false || !Number.isFinite(level) || level <= 0) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    const time = performance.now();
    if (time - (this.lastDeskSound ?? -Infinity) < 65) return;
    this.lastDeskSound = time;
    try {
      if (!this.wheelAudioContext || this.wheelAudioContext.state === "closed") {
        this.wheelAudioContext = new Audio();
      }
      const context = this.wheelAudioContext;
      if (context.state === "suspended") context.resume().catch(() => {});
      const volume = Math.min(0.6, level);
      // Delay, duration, starting and ending filter frequencies, peak gain.
      const sounds = {
        paper: [[0, .15, 730, 3150, .19], [.082, .14, 2100, 480, .14]],
        pen: [[0, .061, 3600, 2300, .17], [.074, .092, 1950, 3200, .14]],
        stamp: [[0, .085, 480, 165, .68], [.018, .054, 2700, 850, .19]],
        tick: [[0, .026, 1740, 660, .32]],
        tab: [[0, .049, 1200, 480, .29], [.034, .035, 2090, 1100, .10]]
      };
      for (const [delay, duration, from, to, peak] of sounds[kind]) {
        const start = context.currentTime + delay;
        const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        const noise = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(from, start);
        filter.frequency.exponentialRampToValueAtTime(to, start + duration);
        filter.Q.value = kind === "tick" ? 2 : 0.65;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(peak * volume, start + (kind === "paper" ? .038 : .004));
        gain.gain.exponentialRampToValueAtTime(.00001, start + duration);
        noise.buffer = buffer;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        noise.start(start);
      }
    } catch {
      // An unavailable audio device must not interrupt a note or task action.
    }
  }
  playWheelTick() {
    this.playDeskSound("tick");
  }
  deskMotion(node, frames, duration = 245) {
    if (!node?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.animate(frames, { duration, easing: "cubic-bezier(.2,.7,.25,1)" });
  }
  finishCheck(bounds) {
    if (!this.contentEl.isConnected) return;
    this.playDeskSound("stamp");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stamp = el(document.body, "div", "ad-ink-check", "✓");
    stamp.setAttribute("aria-hidden", "true");
    stamp.style.left = bounds.left + bounds.width / 2 + "px";
    stamp.style.top = bounds.top + bounds.height / 2 + "px";
    stamp.addEventListener("animationend", () => stamp.remove(), { once: true });
    window.setTimeout(() => stamp.remove(), 700);
  }

  async renderMarkdownExcerpt(container, markdown, sourcePath) {
    const cleaned = String(markdown || "").replace(/^---[\s\S]*?---\s*/m, "").replace(/^#\s+\d{4}年\d{1,2}月\d{1,2}日\s*$/m, "").replace(/^#\s+\d{4}-\d{2}-\d{2}\s*$/m, "").trim();
    if (!cleaned) {
      el(container, "p", "", t("\u4ECA\u5929\u5DF2\u7ECF\u7559\u4E0B\u4E86\u4E00\u4E9B\u6587\u5B57\u3002"));
      return;
    }
    try {
      await MarkdownRenderer.render(this.app, cleaned, container, sourcePath, this);
    } catch (error) {
      console.error("[Daily Desk] Markdown rendering failed", error);
      container.setText(plainText(markdown));
    }
  }
}

// Keep comma-separated lists from older releases readable, including real filenames with commas.
function coverPaths(vault, value) {
  return String(value || "").split(/\r?\n/)
    .flatMap((line) => line.includes(",") && !vault.getAbstractFileByPath(normalizePath(line.trim()))
      ? line.split(",") : [line])
    .map((path) => path.trim())
    .filter(Boolean)
    .map((path) => normalizePath(path));
}

function imageFolder(app, files) {
  const configured = app.vault.getConfig?.("attachmentFolderPath") || "/";
  if (configured === "/") {
    // A vault-root setting often coexists with an existing Image folder.
    const hasRootImage = files.some((file) => !file.path.includes("/"));
    return !hasRootImage && files.some((file) => file.path.startsWith("Image/")) ? "Image" : "";
  }
  if (configured === "." || configured.startsWith("./")) {
    const parent = app.workspace.getActiveFile()?.parent?.path;
    if (!parent) return "";
    return [parent === "/" ? "" : parent, configured.slice(2)].filter(Boolean).join("/");
  }
  return normalizePath(configured).replace(/^\/|\/$/g, "");
}

function openImagePicker(app, multiple, initial, save) {
  const vault = app.vault;
  const files = vault.getFiles()
    .filter((file) => /^(png|jpe?g|gif|webp|bmp|avif|svg)$/i.test(file.extension))
    .sort((a, b) => b.stat.mtime - a.stat.mtime || a.path.localeCompare(b.path));
  const byPath = new Map(files.map((file) => [file.path, file]));
  const selected = new Set(initial);
  const preferred = imageFolder(app, files);
  const modal = new Modal(app);
  modal.modalEl.addClass("ad-media-modal");
  modal.setTitle(multiple ? t("选择封面图片") : t("选择头像"));
  const root = modal.contentEl;
  root.addClass("ad-media-picker");
  const folder = el(root, "select", "dropdown");
  folder.setAttribute("aria-label", t("图片文件夹"));
  const folders = new Set();
  for (const file of files) {
    let path = file.path;
    while (path.includes("/")) {
      path = path.slice(0, path.lastIndexOf("/"));
      if (folders.has(path)) break;
      folders.add(path);
    }
  }
  const option = (value, name) => {
    const item = el(folder, "option", "", name);
    item.value = value;
    if (value === preferred) item.selected = true;
  };
  if (preferred) folders.add(preferred);
  option("", t("全部图片"));
  for (const path of [...folders].sort((a, b) => a.localeCompare(b))) option(path, path);

  const search = el(root, "input");
  search.type = "search";
  search.placeholder = t("搜索图片名或路径");
  search.setAttribute("aria-label", search.placeholder);
  const chosen = el(root, "div", "ad-media-chosen");
  const grid = el(root, "div", "ad-media-grid");
  const actions = el(root, "div", "ad-media-actions");
  const cancel = el(actions, "button", "", t("取消"));
  const apply = el(actions, "button", "mod-cta", t("确定"));
  const cards = new Map();
  const thumbnail = (parent, file) => {
    const img = el(parent, "img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = "";
    img.src = vault.getResourcePath(file);
  };
  const updateSelection = () => {
    chosen.empty();
    chosen.hidden = !selected.size;
    for (const path of selected) {
      const file = byPath.get(path);
      const remove = el(chosen, "button", "ad-media-remove");
      remove.setAttribute("aria-label", t("移除 {0}", path));
      remove.title = path;
      if (file) thumbnail(remove, file);
      el(remove, "span", "", path.split("/").pop());
      setIcon(el(remove, "i"), "x");
      remove.addEventListener("click", () => {
        selected.delete(path);
        updateSelection();
      });
    }
    chosen.scrollLeft = chosen.scrollWidth;
    for (const [path, button] of cards) {
      button.setAttribute("aria-pressed", String(selected.has(path)));
    }
    apply.setText(multiple ? t("确定（{0}）", selected.size) : t("确定"));
  };
  const renderFiles = () => {
    grid.empty();
    grid.scrollTop = 0;
    cards.clear();
    const prefix = folder.value ? folder.value + "/" : "";
    const query = search.value.trim().toLowerCase();
    const matches = files.filter((file) => file.path.startsWith(prefix) && file.path.toLowerCase().includes(query));
    if (!matches.length) {
      el(grid, "p", "", t("没有找到图片，请切换文件夹或更改搜索词。"));
      return;
    }
    let next = 0;
    const appendBatch = () => {
      const batch = matches.slice(next, next + 48);
      next += batch.length;
      for (const file of batch) {
        const button = el(grid, "button", "ad-media-tile");
        button.title = file.path;
        button.setAttribute("aria-label", file.path);
        button.setAttribute("aria-pressed", String(selected.has(file.path)));
        thumbnail(button, file);
        el(button, "span", "", file.name);
        button.addEventListener("click", () => {
          if (selected.has(file.path)) selected.delete(file.path);
          else {
            if (!multiple) selected.clear();
            selected.add(file.path);
          }
          updateSelection();
        });
        cards.set(file.path, button);
      }
      if (next < matches.length) {
        const more = el(grid, "button", "ad-media-more", t("显示更多图片"));
        more.addEventListener("click", () => {
          more.remove();
          appendBatch();
        });
      }
    };
    appendBatch();
  };
  folder.addEventListener("change", renderFiles);
  search.addEventListener("input", renderFiles);
  cancel.addEventListener("click", () => modal.close());
  apply.addEventListener("click", async () => {
    apply.disabled = true;
    try {
      await save([...selected]);
      modal.close();
    } catch (error) {
      apply.disabled = false;
      new Notice(t("图片设置保存失败，请重试。"));
      console.error("[Daily Desk] Failed to save image selection", error);
    }
  });
  modal.onClose = () => root.empty();
  modal.open();
  updateSelection();
  renderFiles();
}

class AlexDeskSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass("alex-desk-settings");
    containerEl.setAttribute("lang", locale());
    const mobile = Platform?.isMobile;
    const group = (title) => {
      if (!mobile) return containerEl;
      el(containerEl, "h3", "ad-settings-heading", title);
      return containerEl.createDiv({ cls: "ad-settings-group" });
    };
    const languageInfo = (parent) => new Setting(parent)
      .setName(t("界面语言"))
      .setDesc(t("自动跟随 Obsidian 的语言设置，重启后生效。当前支持简体中文和英文，其他语言显示英文。"));
    if (mobile) {
      el(containerEl, "p", "ad-settings-hint", t("留空使用随语言切换的默认文案；自定义文字保持原样。"));
    } else {
      languageInfo(containerEl);
      containerEl.createEl("p", { text: t("主页只保留需要被看见的信息。全部数据均从本地仓库读取。") });
    }

    let section = group(t("个人资料"));
    this.text(section, t("称呼"), t("显示在主页问候中。"), "displayName");
    new Setting(section)
      .setName(t("头像"))
      .setDesc(this.plugin.settings.avatarPath?.split("/").pop() || t("尚未选择头像；留空时显示名字首字。"))
      .addButton((button) => button
        .setButtonText(t("选择图片"))
        .onClick(() => this.chooseImages(false)));
    this.renderAvatarCrop(section);

    section = group(t("封面与外观"));
    this.text(section, t("封面文案"), t("显示在横幅底部。"), "heroCaption");

    const covers = coverPaths(this.app.vault, this.plugin.settings.heroImages);
    new Setting(section)
      .setName(t("封面图片"))
      .setDesc(covers.length ? t("已选 {0} 张，按选择顺序轮播。", covers.length) : t("可从仓库中选择多张图片。"))
      .addButton((button) => button
        .setButtonText(t("选择封面图片"))
        .onClick(() => this.chooseImages(true)));

    new Setting(section)
      .setName(t("自动轮播"))
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.carouselEnabled)
        .onChange(async (value) => {
          this.plugin.settings.carouselEnabled = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(t("轮播间隔"))
      .setDesc(t("3–30 秒。"))
      .addSlider((slider) => slider
        .setLimits(3, 30, 1)
        .setDynamicTooltip()
        .setValue(Number(this.plugin.settings.carouselSeconds) || 8)
        .onChange(async (value) => {
          this.plugin.settings.carouselSeconds = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(t("封面自然游移"))
      .setDesc(t("图片仅做缓慢的上下取景，不再自动放大缩小。手动拖动后会记住该图片的位置。"))
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.heroAutoPan !== false)
        .onChange(async (value) => {
          this.plugin.settings.heroAutoPan = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(t("重置封面取景"))
      .setDesc(t("清除所有图片的手动上下位置，恢复自然游移。"))
      .addButton((button) => button
        .setButtonText(t("恢复默认"))
        .onClick(async () => {
          this.plugin.settings.heroImagePositions = {};
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
          new Notice(t("封面取景位置已重置。"));
        }));

    if (!Platform?.isMobile) {
    new Setting(section)
      .setName(t("系统音频频谱"))
      .setDesc(t("在横幅底部显示随系统声音跳动的音谱。Windows 直接读取本机扬声器峰值，不需要屏幕共享权限。"))
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.systemSpectrumEnabled === true)
        .onChange(async (value) => {
          this.plugin.settings.systemSpectrumEnabled = value;
          const connection = value ? this.plugin.startSystemAudioCapture(true) : Promise.resolve(false);
          if (!value) this.plugin.stopSystemAudioCapture();
          await this.plugin.saveSettings();
          if (value) await connection;
          this.plugin.refreshViews();
        }))
      .addButton((button) => button
        .setButtonText(t("重新连接"))
        .onClick(async () => {
          this.plugin.stopSystemAudioCapture();
          const connected = await this.plugin.startSystemAudioCapture(true);
          if (connected) new Notice(t("系统声音已连接，播放音乐即可看到频谱跳动。"));
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(t("频谱颜色"))
      .setDesc(t("默认跟随当前配色主题；选择颜色后将固定使用自定义颜色。"))
      .addColorPicker((picker) => picker
        .setValue(this.plugin.settings.systemSpectrumColor || "#a85c45")
        .onChange(async (value) => {
          this.plugin.settings.systemSpectrumColor = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }))
      .addExtraButton((button) => button
        .setIcon("rotate-ccw")
        .setTooltip(t("恢复跟随主题"))
        .onClick(async () => {
          this.plugin.settings.systemSpectrumColor = "";
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
          this.display();
        }));

    new Setting(section)
      .setName(t("频谱样式"))
      .setDesc(t("四种样式共用同一安全高度，不会与横幅文案重叠。"))
      .addDropdown((dropdown) => dropdown
        .addOption("soft-bars", t("柔光音柱"))
        .addOption("mirror", t("镜像脉冲"))
        .addOption("dots", t("圆点声波"))
        .addOption("blocks", t("分段均衡器"))
        .setValue(this.plugin.settings.systemSpectrumStyle || "soft-bars")
        .onChange(async (value) => {
          this.plugin.settings.systemSpectrumStyle = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(t("音频响应阈值"))
      .setDesc(t("数值越低越灵敏、跳动越明显；数值越高越平缓。高度始终限制在频谱区域内。"))
      .addSlider((slider) => slider
        .setLimits(0, 40, 1)
        .setDynamicTooltip()
        .setValue(Number.isFinite(Number(this.plugin.settings.systemSpectrumThreshold))
          ? Number(this.plugin.settings.systemSpectrumThreshold)
          : 12)
        .onChange(async (value) => {
          this.plugin.settings.systemSpectrumThreshold = value;
          await this.plugin.saveSettings();
        }));

    }

    if (!mobile) {
      new Setting(section)
        .setName(t("昼夜模式"))
        .setDesc(t("自动模式跟随 Obsidian。"))
        .addDropdown((dropdown) => dropdown
          .addOption("auto", t("跟随 Obsidian"))
          .addOption("day", t("白天"))
          .addOption("night", t("黑夜"))
          .setValue(this.plugin.settings.colorMode)
          .onChange(async (value) => {
            this.plugin.settings.colorMode = value;
            await this.plugin.saveSettings();
            this.plugin.refreshViews();
          }));
    }

    section = group(t("主页与统计"));
    this.text(section, t("数据模块标题"), t("例如：知识概览、写作数据、我的沉淀。"), "insightsTitle");
    const metrics = new Setting(section)
      .setName(t("数据指标"))
      .setDesc(mobile
        ? t("按显示顺序填写指标名，用英文逗号分隔。")
        : t("用英文逗号分隔：notes（笔记数）、characters（总字数）、monthUpdates（本月更新）、activeDays（沉淀天数）、todayCharacters（今日字数）、monthCharacters（本月字数）。"));
    const keys = String(this.plugin.settings.insightMetrics || "");
    const editMetrics = (input) => input
      .setValue(mobile ? keys.replace(/,(?=\S)/g, ", ") : keys)
      .onChange(async (value) => {
        this.plugin.settings.insightMetrics = value.trim();
        await this.plugin.saveSettings();
        this.plugin.refreshViews();
      });
    if (mobile) {
      metrics.addTextArea(editMetrics);
      const help = el(section, "details", "ad-metric-help");
      el(help, "summary", "", t("查看可用指标"));
      for (const [key, label] of Object.entries(METRIC_LABELS)) {
        const row = el(help, "div");
        el(row, "code", "", key);
        el(row, "span", "", t(label));
      }
    } else {
      metrics.addText(editMetrics);
    }
    this.text(section, t("当下模块标题"), t("例如：当下、今日记录、此刻。"), "todayTitle");

    section = group(t("人生进度"));
    this.text(section, t("人生模块标题"), t("显示在日期回看功能上方，例如：人生进度、时间漫游。"), "lifeProgressTitle");
    this.text(section, t("人生模块圆形标记"), t("显示 1–2 个字，例如：人、忆、我。"), "lifeProgressMark");
    new Setting(section)
      .setName(t("圆形标记文字颜色"))
      .setDesc(t("只改变圆形标记内的文字；点击右侧重置按钮可恢复跟随当前主题。"))
      .addColorPicker((picker) => picker
        .setValue(this.plugin.settings.lifeProgressMarkColor || "#2f7187")
        .onChange(async (value) => {
          this.plugin.settings.lifeProgressMarkColor = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }))
      .addExtraButton((button) => button
        .setIcon("rotate-ccw")
        .setTooltip(t("恢复跟随主题"))
        .onClick(async () => {
          this.plugin.settings.lifeProgressMarkColor = "";
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
          this.display();
        }));
    this.text(section, t("圆形标记字体"), t("填写本机已安装字体的名称；默认使用苹方粗体，留空也会回到苹方。"), "lifeProgressMarkFont");
    new Setting(section)
      .setName(t("出生日期"))
      .setDesc(t("用于显示已经走过的天数；只保存在本地插件设置中。"))
      .addText((input) => {
        input.inputEl.type = "date";
        input
          .setValue(this.plugin.settings.birthDate || "")
          .onChange(async (value) => {
            this.plugin.settings.birthDate = value;
            await this.plugin.saveSettings();
            this.plugin.refreshViews();
          });
      });

    section = group(t("热力图与声音"));
    this.text(section, t("热力图标题"), t("例如：文字热力图、写作足迹、日记沉淀。"), "heatmapTitle");
    new Setting(section)
      .setName(t("热力图周数"))
      .setDesc(t("显示最近 12–52 周。"))
      .addSlider((slider) => slider
        .setLimits(12, 52, 1)
        .setDynamicTooltip()
        .setValue(Number(this.plugin.settings.heatmapWeeks) || 26)
        .onChange(async (value) => {
          this.plugin.settings.heatmapWeeks = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    new Setting(section)
      .setName(language() === "zh" ? "桌面交互声音" : "Desk interaction sounds")
      .setDesc(t("回看过去日期时播放轻微的本地刻度声。"))
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.rediscoverySoundEnabled !== false)
        .onChange(async (value) => {
          this.plugin.settings.rediscoverySoundEnabled = value;
          await this.plugin.saveSettings();
        }));
    new Setting(section)
      .setName(t("滚轮声音音量"))
      .setDesc(t("声音只在操作日期滚轮时播放。"))
      .addSlider((slider) => slider
        .setLimits(0, 0.6, 0.02)
        .setDynamicTooltip()
        .setValue(Number.isFinite(Number(this.plugin.settings.rediscoverySoundVolume))
          ? Number(this.plugin.settings.rediscoverySoundVolume)
          : .22)
        .onChange(async (value) => {
          this.plugin.settings.rediscoverySoundVolume = value;
          await this.plugin.saveSettings();
        }));

    section = group(t("笔记与待办"));
    this.text(section, t("今日随笔文件夹"), "", "dailyFolder");
    new Setting(section)
      .setName(t("待办拾取文件夹"))
      .setDesc(t("留空时扫描整个仓库；需要限制范围时，每行填写一个文件夹路径，也可以用英文逗号分隔。包含这些文件夹及其所有子文件夹。"))
      .addTextArea((input) => input
        .setPlaceholder(t("留空 = 整个仓库\n例如：每日随笔\n项目"))
        .setValue(this.plugin.settings.taskFolders || "")
        .onChange(async (value) => {
          this.plugin.settings.taskFolders = value;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));

    section = group(t("通用设置"));
    new Setting(section)
      .setName(t("启动时打开主页"))
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.autoOpen)
        .onChange(async (value) => {
          this.plugin.settings.autoOpen = value;
          await this.plugin.saveSettings();
        }));
    if (mobile) {
      languageInfo(section);
      el(containerEl, "p", "ad-settings-hint", t("主页只保留需要被看见的信息。全部数据均从本地仓库读取。"));
    }
  }

  text(parent, name, desc, key) {
    const localized = Object.hasOwn(defaultText, key);
    const showHint = localized && !Platform?.isMobile;
    new Setting(parent)
      .setName(name)
      .setDesc(showHint ? `${desc} ${t("留空使用随语言切换的默认文案；自定义文字保持原样。")}` : desc)
      .addText((input) => input
        .setPlaceholder(localized ? t(defaultText[key]) : "")
        .setValue(String(this.plugin.settings[key] || ""))
        .onChange(async (value) => {
          this.plugin.settings[key] = value.trim();
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        }));
  }

  chooseImages(multiple) {
    const settings = this.plugin.settings;
    const current = multiple ? coverPaths(this.app.vault, settings.heroImages) : [settings.avatarPath].filter(Boolean);
    openImagePicker(this.app, multiple, current, async (paths) => {
      const changes = multiple ? { heroImages: paths.join("\n") } : { avatarPath: paths[0] || "" };
      if (!multiple && changes.avatarPath !== settings.avatarPath) changes.avatarPositionY = 50;
      // Clearing the carousel must also retire the pre-carousel fallback on the next launch.
      if (multiple && settings.heroImagePath) changes.heroImagePath = "";
      await this.plugin.saveData({ ...settings, ...changes });
      Object.assign(settings, changes);
      const scroll = this.containerEl.scrollTop;
      this.display();
      this.containerEl.scrollTop = scroll;
      this.plugin.refreshViews();
    });
  }

  renderAvatarCrop(containerEl) {
    const avatarUrl = this.plugin.resolveImage(this.plugin.settings.avatarPath);
    if (!avatarUrl) return;
    const crop = containerEl.createDiv({ cls: "ad-avatar-crop-setting" });
    const stage = crop.createDiv({ cls: "ad-avatar-crop-stage" });
    const image = stage.createEl("img", { attr: { src: avatarUrl, alt: t("头像裁剪预览"), draggable: "false" } });
    stage.createDiv({ cls: "ad-avatar-crop-guide" });
    const controls = crop.createDiv({ cls: "ad-avatar-crop-controls" });
    controls.createEl("strong", { text: t("调整头像范围") });
    controls.createEl("span", { text: t("在预览中上下拖动图片，或使用滑杆微调。") });
    const slider = controls.createEl("input", { attr: { type: "range", min: "0", max: "100", step: "1" } });
    const centerButton = controls.createEl("button", { text: t("恢复居中"), cls: "mod-cta" });
    const savedPosition = Number(this.plugin.settings.avatarPositionY);
    let position = Number.isFinite(savedPosition) ? Math.min(100, Math.max(0, savedPosition)) : 50;
    let startY = 0;
    let startPosition = position;
    const paint = (value) => {
      position = Math.min(100, Math.max(0, Number(value) || 0));
      slider.value = String(Math.round(position));
      image.style.objectPosition = `50% ${position}%`;
    };
    const persist = async () => {
      this.plugin.settings.avatarPositionY = Math.round(position);
      await this.plugin.saveSettings();
      this.plugin.refreshViews();
    };
    paint(position);
    slider.addEventListener("input", () => paint(slider.value));
    slider.addEventListener("change", persist);
    stage.addEventListener("pointerdown", (event) => {
      startY = event.clientY;
      startPosition = position;
      stage.setPointerCapture(event.pointerId);
      stage.addClass("is-dragging");
    });
    stage.addEventListener("pointermove", (event) => {
      if (!stage.hasPointerCapture(event.pointerId)) return;
      paint(startPosition - ((event.clientY - startY) / Math.max(1, stage.clientHeight)) * 100);
    });
    const finishDrag = async (event) => {
      if (!stage.hasPointerCapture(event.pointerId)) return;
      stage.releasePointerCapture(event.pointerId);
      stage.removeClass("is-dragging");
      await persist();
    };
    stage.addEventListener("pointerup", finishDrag);
    stage.addEventListener("pointercancel", finishDrag);
    centerButton.addEventListener("click", async () => {
      paint(50);
      await persist();
    });
  }
}

class AlexDeskPlugin extends Plugin {
  async onload() {
    this.views = new Set();
    this.createElasticMesh = createElasticMesh;
    this.systemAudioStream = null;
    this.systemAudioContext = null;
    this.systemAudioAnalyser = null;
    this.systemAudioData = null;
    this.systemAudioCapturePromise = null;
    this.systemAudioUnavailable = false;
    this.systemAudioNativeProcess = null;
    this.systemAudioNativeLevel = 0;
    this.systemAudioNativeSmoothed = 0;
    this.systemAudioNativeUpdatedAt = 0;
    const saved = await this.loadData();
    const isFirstInstall = saved == null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    // A folder is a persisted path, not UI copy: choose it once, never translate it on restart.
    if (!saved || !Object.hasOwn(saved, "dailyFolder")) this.settings.dailyFolder = language() === "zh" ? "今日随笔" : "Daily Notes";
    if (!this.settings.heroImages && saved?.heroImagePath) this.settings.heroImages = saved.heroImagePath;
    let settingsChanged = migrateTextSettings(this.settings);
    if (isFirstInstall) {
      try {
        await this.installExampleContent();
        settingsChanged = true;
      } catch (error) {
        console.warn("[Daily Desk] Example content could not be created", error);
      }
    }
    if (settingsChanged) await this.saveSettings();
    this.registerView(VIEW_TYPE, (leaf) => new AlexDeskView(leaf, this));
    this.addRibbonIcon("sparkles", t("打开每日专注主页"), () => this.activateView());
    this.addCommand({ id: "open-alex-desk", name: t("打开主页"), callback: () => this.activateView() });
    this.addSettingTab(new AlexDeskSettingTab(this.app, this));
    this.registerEvent(this.app.vault.on("modify", () => this.scheduleRefresh()));
    this.registerEvent(this.app.vault.on("create", () => this.scheduleRefresh()));
    this.app.workspace.onLayoutReady(() => {
      if (this.settings.autoOpen && !this.app.workspace.getLeavesOfType(VIEW_TYPE).length) this.activateView();
    });
  }

  onunload() {
    window.clearTimeout(this.refreshTimer);
    this.stopSystemAudioCapture();
    this.mobileReturnCleanup?.();
  }

  async saveSettings() { await this.saveData(this.settings); }

  async installExampleContent() {
    await this.ensureFolder("Daily Desk Examples/images");
    for (const image of EXAMPLE_BANNERS) {
      if (!this.app.vault.getAbstractFileByPath(image.path)) {
        await this.app.vault.createBinary(image.path, base64ArrayBuffer(image.data));
      }
    }
    for (const note of exampleNotes()) {
      if (!this.app.vault.getAbstractFileByPath(note.path)) await this.app.vault.create(note.path, note.content);
    }
    this.settings.heroImages = EXAMPLE_BANNERS.map(({ path }) => path).join("\n");
    this.settings.carouselEnabled = true;
    this.settings.exampleContentVersion = 1;
  }
  refreshViews() { this.views.forEach((view) => view.render()); }
  scheduleRefresh() {
    window.clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => this.refreshViews(), 750);
  }

  async startSystemAudioCapture(allowPrompt = false) {
    if (Platform?.isMobile || this.settings.systemSpectrumEnabled !== true) return false;
    if (this.systemAudioAnalyser && this.systemAudioStream?.active) {
      await this.systemAudioContext?.resume?.().catch(() => {});
      return true;
    }
    if (this.systemAudioCapturePromise) return this.systemAudioCapturePromise;
    if (this.systemAudioUnavailable && !allowPrompt) return false;
    if (allowPrompt) this.systemAudioUnavailable = false;
    this.systemAudioCapturePromise = (async () => {
      if (await this.startNativeAudioMeter()) return true;
      let stream = null;
      let firstError = null;
      if (allowPrompt && navigator.mediaDevices?.getDisplayMedia) {
        try {
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true,
            systemAudio: "include",
            selfBrowserSurface: "exclude",
            surfaceSwitching: "exclude",
          });
        } catch (error) {
          firstError = error;
        }
      }
      if (stream && !stream.getAudioTracks?.().length) {
        stream.getTracks?.().forEach((track) => track.stop());
        stream = null;
      }
      try {
        if (!stream) {
          const electron = typeof require === "function" ? require("electron") : null;
          const sources = await electron?.desktopCapturer?.getSources?.({ types: ["screen"] });
          const source = sources?.[0];
          if (source && navigator.mediaDevices?.getUserMedia) {
            stream = await navigator.mediaDevices.getUserMedia({
              audio: { mandatory: { chromeMediaSource: "desktop" } },
              video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: source.id, maxFrameRate: 1 } },
            });
          }
        }
      } catch (error) {
        firstError ||= error;
      }
      if (!stream?.getAudioTracks?.().length) {
        stream?.getTracks?.().forEach((track) => track.stop());
        throw firstError || new Error("No system audio track was provided");
      }
      stream.getVideoTracks().forEach((track) => { track.enabled = false; });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContextClass();
      const analyser = context.createAnalyser();
      analyser.fftSize = 128;
      analyser.minDecibels = -82;
      analyser.maxDecibels = -18;
      analyser.smoothingTimeConstant = .78;
      context.createMediaStreamSource(stream).connect(analyser);
      this.systemAudioStream = stream;
      this.systemAudioContext = context;
      this.systemAudioAnalyser = analyser;
      this.systemAudioData = new Uint8Array(analyser.frequencyBinCount);
      stream.getTracks().forEach((track) => track.addEventListener("ended", () => this.stopSystemAudioCapture(), { once: true }));
      await context.resume().catch(() => {});
      this.systemAudioUnavailable = false;
      return true;
    })().catch((error) => {
      console.warn("[Daily Desk] System audio visualizer unavailable", error);
      this.systemAudioUnavailable = true;
      this.stopSystemAudioCapture();
      if (allowPrompt) new Notice(t("当前 Obsidian 没有提供可用的系统音频声道。请确认共享窗口中勾选了系统音频。"), 6500);
      return false;
    }).finally(() => {
      this.systemAudioCapturePromise = null;
    });
    return this.systemAudioCapturePromise;
  }

  readSystemSpectrum(count = 42) {
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) {
      const thresholdSetting = Math.max(0, Math.min(40, Number(this.settings.systemSpectrumThreshold) || 0));
      const threshold = thresholdSetting / 1000;
      const peak = Math.max(0, this.systemAudioNativeLevel - threshold);
      this.systemAudioNativeSmoothed = this.systemAudioNativeSmoothed * .62 + peak * .38;
      const responseGain = 4.4 - thresholdSetting * .045;
      const energy = Math.min(1, Math.pow(this.systemAudioNativeSmoothed * responseGain, .66));
      const phase = performance.now() / 118;
      return Array.from({ length: count }, (_, index) => {
        const position = count > 1 ? index / (count - 1) : .5;
        const centerWeight = .74 + (1 - Math.abs(position * 2 - 1)) * .26;
        const wave = .34 + Math.abs(Math.sin(phase * (.72 + (index % 6) * .018) + index * .67)) * .66;
        const ripple = .78 + Math.abs(Math.cos(phase * .43 - index * .31)) * .22;
        return energy * centerWeight * wave * ripple;
      });
    }
    const analyser = this.systemAudioAnalyser;
    const data = this.systemAudioData;
    if (!analyser || !data || !this.systemAudioStream?.active) return null;
    analyser.getByteFrequencyData(data);
    const half = Math.ceil(count / 2);
    const usableBins = Math.max(half, Math.floor(data.length * .72));
    const halfLevels = Array.from({ length: half }, (_, index) => {
      const start = Math.floor((index / half) * usableBins);
      const end = Math.max(start + 1, Math.floor(((index + 1) / half) * usableBins));
      let peak = 0;
      for (let bin = start; bin < end; bin += 1) peak = Math.max(peak, data[bin] || 0);
      const normalized = Math.max(0, peak / 255 - .025);
      return Math.min(1, Math.pow(normalized * 1.55, .82));
    });
    return Array.from({ length: count }, (_, index) => {
      const mirroredIndex = index < count / 2 ? half - 1 - index : index - Math.floor(count / 2);
      return halfLevels[Math.min(half - 1, mirroredIndex)] || 0;
    });
  }

  isSystemAudioAudible(levels) {
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) {
      return this.systemAudioNativeLevel > .004;
    }
    return Array.isArray(levels) && levels.some((level) => level > .02);
  }

  stopSystemAudioCapture() {
    const nativeProcess = this.systemAudioNativeProcess;
    this.systemAudioNativeProcess = null;
    this.systemAudioNativeLevel = 0;
    this.systemAudioNativeSmoothed = 0;
    this.systemAudioNativeUpdatedAt = 0;
    nativeProcess?.kill?.();
    const stream = this.systemAudioStream;
    this.systemAudioStream = null;
    this.systemAudioAnalyser = null;
    this.systemAudioData = null;
    stream?.getTracks?.().forEach((track) => track.stop());
    const context = this.systemAudioContext;
    this.systemAudioContext = null;
    context?.close?.().catch(() => {});
  }

  async startNativeAudioMeter() {
    if (Platform?.isMobile || typeof process === "undefined" || process.platform !== "win32") return false;
    const { spawn } = require("child_process");
    if (this.systemAudioNativeProcess && Date.now() - this.systemAudioNativeUpdatedAt < 800) return true;
    this.systemAudioNativeProcess?.kill?.();
    this.systemAudioNativeProcess = null;
    const encodedScript = Buffer.from(AUDIO_METER_SCRIPT, "utf16le").toString("base64");
    return new Promise((resolve) => {
      let settled = false;
      let buffer = "";
      let child;
      const finish = (connected) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        if (!connected) child?.kill?.();
        resolve(connected);
      };
      const timeout = window.setTimeout(() => finish(false), 3500);
      try {
        child = spawn("powershell.exe", [
          "-NoLogo", "-NoProfile", "-NonInteractive", "-EncodedCommand", encodedScript,
        ], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
        this.systemAudioNativeProcess = child;
        child.stderr.on("data", () => {});
        child.stdout.setEncoding("utf8");
        child.stdout.on("data", (chunk) => {
          buffer += chunk;
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() || "";
          lines.forEach((line) => {
            const value = Number(line.trim());
            if (!Number.isFinite(value)) return;
            this.systemAudioNativeLevel = Math.max(0, Math.min(1, value));
            this.systemAudioNativeUpdatedAt = Date.now();
            finish(true);
          });
        });
        child.on("error", () => finish(false));
        child.on("exit", () => {
          if (this.systemAudioNativeProcess === child) this.systemAudioNativeProcess = null;
          finish(false);
        });
      } catch (_) {
        finish(false);
      }
    });
  }

  async activateView() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
  }

  filesIn(folder) {
    const prefix = normalizePath(folder || "").replace(/\/$/, "");
    if (!prefix) return [];
    return this.app.vault.getMarkdownFiles().filter((file) => file.path.startsWith(`${prefix}/`));
  }

  taskFiles() {
    const allFiles = this.app.vault.getMarkdownFiles();
    const folders = String(this.settings.taskFolders || "")
      .split(/\r?\n|,/)
      .map((folder) => normalizePath(folder.trim()).replace(/^\.\/?/, "").replace(/\/$/, ""))
      .filter(Boolean);
    if (!folders.length) return allFiles;
    return allFiles.filter((file) => folders.some((folder) =>
      file.path === folder || file.path.startsWith(`${folder}/`)));
  }

  async read(file) {
    try { return await this.app.vault.cachedRead(file); }
    catch (_) { return ""; }
  }

  resolveImage(path) {
    if (!path) return "";
    const file = this.app.vault.getAbstractFileByPath(normalizePath(path.trim()));
    return file instanceof TFile ? this.app.vault.getResourcePath(file) : "";
  }

  resolveHeroImages(noteEntries) {
    return coverPaths(this.app.vault, this.settings.heroImages)
      .map((path) => this.app.vault.getAbstractFileByPath(path))
      .filter((file) => file instanceof TFile)
      .map((file) => {
        const noteEntry = noteEntries.find((entry) =>
          entry.source.includes(file.path)
          || entry.source.includes(file.name)
          || entry.source.includes(file.basename));
        const frontmatter = noteEntry ? this.app.metadataCache.getFileCache(noteEntry.file)?.frontmatter : null;
        const rawDate = frontmatter?.date || frontmatter?.created || frontmatter?.createdAt;
        let dateMoment = rawDate ? window.moment(rawDate) : null;
        if (!dateMoment?.isValid()) {
          const basenameDate = noteEntry?.file.basename.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          dateMoment = basenameDate ? window.moment(basenameDate, "YYYY-MM-DD") : window.moment(file.stat.ctime);
        }
        return {
          path: file.path,
          name: file.basename,
          url: this.app.vault.getResourcePath(file),
          noteFile: noteEntry?.file || null,
          date: formatDate(dateMoment),
        };
      });
  }

  async collectData() {
    const now = window.moment();
    const todayName = now.format("YYYY-MM-DD");
    const dailyFiles = this.filesIn(this.settings.dailyFolder);
    const todayFile = dailyFiles.find((file) => file.basename === todayName)
      || dailyFiles.find((file) => file.basename.includes(now.format("YYYY年MM月DD日")));
    const todaySource = todayFile ? await this.read(todayFile) : "";

    const allFiles = this.app.vault.getMarkdownFiles();
    const allSources = await Promise.all(allFiles.map((file) => this.read(file)));
    const allEntries = allFiles.map((file, index) => ({
      file,
      source: allSources[index],
      characters: countCharacters(allSources[index]),
    }));
    const totalCharacters = allEntries.reduce((sum, entry) => sum + entry.characters, 0);
    const currentMonthKey = now.format("YYYY-MM");
    const monthEntries = allEntries.filter((entry) => window.moment(entry.file.stat.mtime).format("YYYY-MM") === currentMonthKey);
    const monthUpdates = monthEntries.length;

    const dailyEntries = await Promise.all(dailyFiles.map(async (file) => {
      const source = await this.read(file);
      return {
        file,
        key: file.basename.match(/^\d{4}-\d{2}-\d{2}$/) ? file.basename : "",
        characters: countCharacters(source),
        preview: excerpt(source, 96),
      };
    }));
    const dailyMap = new Map(dailyEntries.filter((entry) => entry.key).map((entry) => [entry.key, entry]));
    const datedDailyEntries = dailyEntries.filter((entry) => entry.key).sort((a, b) => a.key.localeCompare(b.key));
    const earliestDailyMoment = datedDailyEntries.length
      ? window.moment(datedDailyEntries[0].key, "YYYY-MM-DD", true)
      : now.clone().startOf("day");
    const configuredBirth = window.moment(String(this.settings.birthDate || ""), "YYYY-MM-DD", true);
    const hasBirthDate = configuredBirth.isValid() && !configuredBirth.isAfter(now, "day");
    const lifeStart = hasBirthDate ? configuredBirth.clone().startOf("day") : earliestDailyMoment.clone().startOf("day");
    const livedDays = Math.max(0, now.clone().startOf("day").diff(lifeStart, "days"));
    const journalSpanDays = Math.max(1, now.clone().startOf("day").diff(earliestDailyMoment, "days") + 1);
    const lifeProgress = {
      hasBirthDate,
      livedDays,
      journalSpanDays,
      maxOffset: hasBirthDate ? Math.max(1, livedDays) : Math.max(365, journalSpanDays - 1),
      noteDays: dailyMap,
    };
    const currentMonthDaily = dailyEntries.filter((entry) => entry.key.startsWith(currentMonthKey) && entry.characters);
    const heatmapWeeks = Math.max(12, Math.min(52, Number(this.settings.heatmapWeeks) || 26));
    const heatmapStart = now.clone().startOf("isoWeek").subtract(heatmapWeeks - 1, "weeks");
    const heatmapDays = Array.from({ length: heatmapWeeks * 7 }, (_, index) => {
      const moment = heatmapStart.clone().add(index, "days");
      const key = moment.format("YYYY-MM-DD");
      const entry = dailyMap.get(key);
      return {
        label: formatDate(moment),
        characters: entry?.characters || 0,
        preview: entry?.preview || "",
        isToday: key === now.format("YYYY-MM-DD"),
        dailyFile: entry?.file,
      };
    });
    const monthLabels = [];
    let lastMonth = "";
    for (let column = 0; column < heatmapWeeks; column += 1) {
      const weekMoment = heatmapStart.clone().add(column, "weeks");
      const monthKey = weekMoment.format("YYYY-MM");
      if (monthKey !== lastMonth) {
        monthLabels.push({ column, label: formatDate(weekMoment, "month") });
        lastMonth = monthKey;
      }
    }
    const heatmapActive = heatmapDays.filter((day) => day.characters);
    const bestHeatmapDay = heatmapActive.reduce(
      (best, day) => day.characters > best.characters ? day : best,
      { characters: 0, label: t("暂无记录"), preview: "", dailyFile: null },
    );
    const sourceItem = (entry, meta) => ({
      file: entry.file,
      label: entry.file.basename,
      meta,
    });
    const byModified = [...allEntries].sort((a, b) => b.file.stat.mtime - a.file.stat.mtime);
    const byCharacters = [...allEntries].sort((a, b) => b.characters - a.characters);
    const taskFilePaths = new Set(this.taskFiles().map((file) => file.path));
    const taskEntries = allEntries
      .filter((entry) => taskFilePaths.has(entry.file.path))
      .flatMap((entry) => String(entry.source || "")
        .split(/\r?\n/)
        .map((line, lineIndex) => {
          const match = line.match(/^\s*[-*+]\s+\[([ xX])\]\s+(.+)$/);
          return match ? {
            file: entry.file,
            text: match[2].trim(),
            rawLine: line,
            lineIndex,
            completed: match[1].toLowerCase() === "x",
            modified: entry.file.stat.mtime,
          } : null;
        })
        .filter(Boolean))
      .sort((a, b) => b.modified - a.modified);
    const taskQueue = {
      pending: taskEntries.filter((task) => !task.completed),
      completed: taskEntries.filter((task) => task.completed),
      completedTotal: taskEntries.filter((task) => task.completed).length,
      sourceCount: new Set(taskEntries.map((task) => task.file.path)).size,
    };
    const monthCharacters = currentMonthDaily.reduce((sum, entry) => sum + entry.characters, 0);
    const todayCharacters = countCharacters(todaySource);
    const insightMetrics = {
      notes: {
        icon: "file-text",
        label: t(METRIC_LABELS.notes),
        value: allFiles.length,
        detailTitle: t("构成笔记总数的最近文件"),
        items: byModified.map((entry) => sourceItem(entry, t("更新于 {0}", formatDate(window.moment(entry.file.stat.mtime), "updated")))),
      },
      characters: {
        icon: "text",
        label: t(METRIC_LABELS.characters),
        value: totalCharacters,
        detailTitle: t("字数最多的笔记"),
        items: byCharacters.map((entry) => sourceItem(entry, t("{0} 字", compactNumber(entry.characters)))),
      },
      monthUpdates: {
        icon: "calendar-days",
        label: t(METRIC_LABELS.monthUpdates),
        value: monthUpdates,
        detailTitle: t("本月更新过的笔记"),
        items: monthEntries
          .sort((a, b) => b.file.stat.mtime - a.file.stat.mtime)
          .map((entry) => sourceItem(entry, formatDate(window.moment(entry.file.stat.mtime), "updated"))),
      },
      activeDays: {
        icon: "flame",
        label: t(METRIC_LABELS.activeDays),
        value: currentMonthDaily.length,
        detailTitle: t("本月写下文字的日记"),
        items: currentMonthDaily
          .sort((a, b) => b.key.localeCompare(a.key))
          .map((entry) => sourceItem(entry, t("{0} · {1} 字", entry.key, compactNumber(entry.characters)))),
      },
      todayCharacters: {
        icon: "pen-line",
        label: t(METRIC_LABELS.todayCharacters),
        value: todayCharacters,
        detailTitle: t("今天的文字"),
        items: todayFile ? [sourceItem({ file: todayFile }, t("{0} 字", compactNumber(todayCharacters)))] : [],
      },
      monthCharacters: {
        icon: "chart-no-axes-column",
        label: t(METRIC_LABELS.monthCharacters),
        value: monthCharacters,
        detailTitle: t("本月每日文字"),
        items: currentMonthDaily
          .sort((a, b) => b.key.localeCompare(a.key))
          .map((entry) => sourceItem(entry, t("{0} · {1} 字", entry.key, compactNumber(entry.characters)))),
      },
    };

    return {
      greeting: greeting(now.hour()),
      dateLabel: formatDate(now),
      weekday: formatDate(now, "weekday"),
      avatarUrl: this.resolveImage(this.settings.avatarPath),
      heroImages: this.resolveHeroImages(allEntries),
      todayFile,
      todayMarkdown: todaySource,
      todayCharacters,
      lifeProgress,
      totalNotes: allFiles.length,
      totalCharacters,
      monthUpdates,
      insightMetrics,
      taskQueue,
      heatmap: {
        weeks: heatmapWeeks,
        days: heatmapDays,
        monthLabels,
        activeDays: heatmapActive.length,
        totalCharacters: heatmapActive.reduce((sum, day) => sum + day.characters, 0),
        averageCharacters: heatmapActive.length
          ? Math.round(heatmapActive.reduce((sum, day) => sum + day.characters, 0) / heatmapActive.length)
          : 0,
        bestDay: bestHeatmapDay,
      },
    };
  }

  async ensureFolder(folder) {
    const normalized = normalizePath(folder);
    let current = "";
    for (const segment of normalized.split("/").filter(Boolean)) {
      current = current ? `${current}/${segment}` : segment;
      if (!this.app.vault.getAbstractFileByPath(current)) await this.app.vault.createFolder(current);
    }
    return normalized;
  }

  async toggleTask(task) {
    await this.app.vault.process(task.file, (source) => {
      const eol = source.includes("\r\n") ? "\r\n" : "\n";
      const lines = source.split(/\r?\n/);
      let index = task.lineIndex;
      if (lines[index] !== task.rawLine) index = lines.findIndex((line) => line === task.rawLine);
      if (index < 0 || !/^\s*[-*+]\s+\[[ xX]\]\s+/.test(lines[index])) {
        throw new Error(t("无法定位待办所在行。"));
      }
      lines[index] = task.completed
        ? lines[index].replace(/\[[xX]\]/, "[ ]")
        : lines[index].replace(/\[ \]/, "[x]");
      return lines.join(eol);
    });
    this.refreshViews();
  }

  async openToday() {
    const now = window.moment();
    const folder = await this.ensureFolder(this.settings.dailyFolder || "Daily Notes");
    const path = normalizePath(`${folder}/${now.format("YYYY-MM-DD")}.md`);
    let file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) {
      const tag = language() === "zh" ? "每日随笔" : "daily-note";
      file = await this.app.vault.create(path, `---\ndate: ${now.format("YYYY-MM-DD")}\ntags:\n  - ${tag}\n---\n\n# ${now.format("YYYY-MM-DD")}\n\n`);
    }
    await this.openFile(file);
  }

  async openFile(file) {
    if (!(file instanceof TFile)) return;
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    if (Platform?.isMobile) {
      this.mobileReturnCleanup?.();
      const label = language() === "zh" ? "返回 Daily Desk" : "Back to Daily Desk";
      const button = leaf.view?.addAction
        ? leaf.view.addAction("house", label, () => {})
        : el(document.body, "button", "view-action clickable-icon");
      button.addClass("ad-mobile-return");
      button.setAttribute("aria-label", label);
      button.title = label;
      setIcon(button, "house");
      this.mobileReturnCleanup = () => button.remove();
      this.mobileReturnButton = button;
      button.addEventListener("click", async () => {
        button.disabled = true;
        try {
          await this.activateView();
          this.mobileReturnCleanup?.();
        } finally {
          button.disabled = false;
        }
      });
    }
  }
}

module.exports = AlexDeskPlugin;
