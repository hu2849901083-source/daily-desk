// Built-in UI text only. Never pass note content or user settings through t().
const messages = {
  "朋友": "friend",
  "把喜欢的画面，留在每天开始的地方。": "Start each day with a view you love.",
  "知识概览": "Vault overview",
  "当下": "Today",
  "文字热力图": "Writing activity",
  "人生进度": "Life timeline",
  "人": "Me",
  "夜深了": "Still up",
  "早上好": "Good morning",
  "中午好": "Hello",
  "下午好": "Good afternoon",
  "晚上好": "Good evening",
  "正在整理今天的桌面…": "Getting your desk ready…",
  "桌面暂时没有准备好": "Your desk could not be loaded",
  "再试一次": "Try again",
  "所有内容均保存在本地": "Everything stays in your vault",
  "{0} 篇笔记": "{0} notes",
  "{0} 的头像": "Avatar for {0}",
  "阅读暖纸": "Warm paper",
  "黑白极简": "Monochrome",
  "柔和粉红": "Soft pink",
  "静谧海蓝": "Quiet ocean",
  "当前主题：{0}，点击切换": "Theme: {0}. Click to switch",
  "切换到白天模式": "Switch to light mode",
  "切换到黑夜模式": "Switch to dark mode",
  "打开图片所在笔记：{0}": "Open image source note: {0}",
  "上下拖动取景": "Drag up or down to frame",
  "仓库中暂未找到引用这张图片的笔记。": "No note referencing this image was found in your vault.",
  "上一张封面": "Previous cover",
  "第 {0} 张封面": "Cover {0}",
  "下一张封面": "Next cover",
  "{0} 项": "{0} items",
  "这个范围内还没有可显示的笔记。": "No notes to show in this range yet.",
  "今日 {0} 字": "Today · {0} chars",
  "今日字数": "Characters written today",
  "今天还是一张白纸": "A fresh page awaits",
  "写下第一句话，就已经是一次开始。": "Your first sentence is already a beginning.",
  "今日关联": "Related today",
  "已经走过": "Lived",
  "记录跨度": "Journal span",
  "天": "days",
  "日期": "Date",
  "查看并跳转日期": "Browse and jump to a date",
  "使用滚轮或拖动回看过去日期": "Scroll or drag to revisit past dates",
  "今天": "Today",
  "打开日期定位": "Open date picker",
  "选择人生进度日期": "Choose a timeline date",
  "回到今天": "Return to today",
  "，有日记": ", journal available",
  "上一月": "Previous month",
  "下一月": "Next month",
  "年份": "Year",
  "月份": "Month",
  "近 {0} 天": "Last {0} days",
  "近{0}周日记字数": "Journal chars · {0} weeks",
  "近{0}周写作日": "Writing days · {0} weeks",
  "活跃日均字数": "Chars per active day",
  "{0}，{1} 字": "{0}, {1} characters",
  "少": "Less",
  "多": "More",
  "单日日记最高 {0} 字": "Best day · {0} chars",
  "打开 {0}": "Open {0}",
  "待办拾取": "Task pickup",
  "散落在 {0} 篇笔记中": "Across {0} notes",
  "清单还是空的": "A clear space to begin",
  "今天的清单，漂亮收尾": "All done. Beautifully finished!",
  "只差一点，稳稳收尾": "Almost there. Keep it steady",
  "已经走过一半": "Already halfway there",
  "节奏正在形成": "Finding your rhythm",
  "已经开始，很好": "A good start",
  "先完成最小的一件": "Start with one small task",
  "漂亮收尾": "A beautiful finish",
  "待完成 {0}": "To do {0}",
  "最近完成 {0}": "Recent {0}",
  "恢复待办：{0}": "Mark incomplete: {0}",
  "完成待办：{0}": "Complete task: {0}",
  "待办状态更新失败，请打开原笔记检查。": "Could not update the task. Please check the source note.",
  "当前没有散落的未完成事项": "No unfinished tasks in this scope",
  "还没有最近完成的事项": "No recently completed tasks yet",
  "今天已经留下了一些文字。": "You have already written something today.",
  "主页只保留需要被看见的信息。全部数据均从本地仓库读取。": "A home for what matters. All data is read from your local vault.",
  "个人资料": "Profile",
  "封面与外观": "Cover and appearance",
  "主页与统计": "Home and statistics",
  "热力图与声音": "Heatmap and sound",
  "笔记与待办": "Notes and tasks",
  "通用设置": "General",
  "界面语言": "Interface language",
  "自动跟随 Obsidian 的语言设置，重启后生效。当前支持简体中文和英文，其他语言显示英文。": "Follows Obsidian's language after restart. Simplified Chinese and English are supported; other languages use English.",
  "留空使用随语言切换的默认文案；自定义文字保持原样。": "Leave blank for a language-aware default. Custom text is kept exactly as entered.",
  "称呼": "Display name",
  "显示在主页问候中。": "Shown in your home greeting.",
  "头像": "Avatar",
  "尚未选择头像；留空时显示名字首字。": "No avatar selected. Your initial is shown when empty.",
  "选择图片": "Choose image",
  "选择封面图片": "Choose cover images",
  "选择头像": "Choose avatar",
  "图片文件夹": "Image folder",
  "全部图片": "All images",
  "搜索图片名或路径": "Search by name or path",
  "取消": "Cancel",
  "确定": "Apply",
  "移除 {0}": "Remove {0}",
  "确定（{0}）": "Apply ({0})",
  "没有找到图片，请切换文件夹或更改搜索词。": "No images found. Try a different folder or search.",
  "显示更多图片": "Show more images",
  "图片设置保存失败，请重试。": "Could not save image settings. Try again.",
  "已选 {0} 张，按选择顺序轮播。": "Selected: {0}. Covers play in selection order.",
  "可从仓库中选择多张图片。": "Choose one or more images from your vault.",
  "封面文案": "Cover caption",
  "显示在横幅底部。": "Shown at the bottom of the banner.",
  "封面图片": "Cover images",
  "自动轮播": "Auto-rotate covers",
  "轮播间隔": "Rotation interval",
  "3–30 秒。": "3–30 seconds.",
  "封面自然游移": "Gentle cover movement",
  "图片仅做缓慢的上下取景，不再自动放大缩小。手动拖动后会记住该图片的位置。": "Gently shifts the framing vertically without zooming. A manual drag saves the position for that image.",
  "重置封面取景": "Reset cover framing",
  "清除所有图片的手动上下位置，恢复自然游移。": "Clear saved vertical positions and restore gentle movement.",
  "恢复默认": "Reset",
  "封面取景位置已重置。": "Cover framing has been reset.",
  "系统音频频谱": "System audio visualizer",
  "在横幅底部显示随系统声音跳动的音谱。Windows 直接读取本机扬声器峰值，不需要屏幕共享权限。": "Shows sound-reactive bars below the banner. Windows reads local speaker levels without screen-sharing permission.",
  "重新连接": "Reconnect",
  "系统声音已连接，播放音乐即可看到频谱跳动。": "System audio connected. Play music to see the visualizer.",
  "频谱颜色": "Visualizer color",
  "默认跟随当前配色主题；选择颜色后将固定使用自定义颜色。": "Follows the palette by default. Choose a color to use a fixed custom color.",
  "恢复跟随主题": "Use theme color",
  "频谱样式": "Visualizer style",
  "四种样式共用同一安全高度，不会与横幅文案重叠。": "All four styles share a height limit that keeps the caption clear.",
  "柔光音柱": "Soft bars",
  "镜像脉冲": "Mirrored pulse",
  "圆点声波": "Sound dots",
  "分段均衡器": "Segmented equalizer",
  "音频响应阈值": "Audio response threshold",
  "数值越低越灵敏、跳动越明显；数值越高越平缓。高度始终限制在频谱区域内。": "Lower values react more strongly; higher values feel calmer. The visualizer always stays within its height limit.",
  "昼夜模式": "Appearance",
  "自动模式跟随 Obsidian。": "Automatic mode follows Obsidian.",
  "跟随 Obsidian": "Follow Obsidian",
  "白天": "Light",
  "黑夜": "Dark",
  "数据模块标题": "Overview title",
  "例如：知识概览、写作数据、我的沉淀。": "For example: Vault overview, Writing stats, My collection.",
  "按显示顺序填写指标名，用英文逗号分隔。": "Enter keys in display order, separated by commas.",
  "查看可用指标": "Available metrics",
  "数据指标": "Overview metrics",
  "用英文逗号分隔：notes（笔记数）、characters（总字数）、monthUpdates（本月更新）、activeDays（沉淀天数）、todayCharacters（今日字数）、monthCharacters（本月字数）。": "Comma-separated keys: notes (note count), characters (total characters), monthUpdates (updated this month), activeDays (journal days this month), todayCharacters (today's characters), monthCharacters (this month's characters).",
  "当下模块标题": "Today section title",
  "例如：当下、今日记录、此刻。": "For example: Today, Daily notes, Right now.",
  "人生模块标题": "Timeline title",
  "显示在日期回看功能上方，例如：人生进度、时间漫游。": "Shown above date browsing. For example: Life timeline, A walk through time.",
  "人生模块圆形标记": "Timeline initials",
  "显示 1–2 个字，例如：人、忆、我。": "One or two characters, such as your initials or Me.",
  "圆形标记文字颜色": "Timeline initials color",
  "只改变圆形标记内的文字；点击右侧重置按钮可恢复跟随当前主题。": "Only changes the initials. Reset to follow the current theme.",
  "圆形标记字体": "Timeline initials font",
  "填写本机已安装字体的名称；默认使用苹方粗体，留空也会回到苹方。": "Enter an installed font name. The default is PingFang SC, with your system font as fallback.",
  "出生日期": "Birth date",
  "用于显示已经走过的天数；只保存在本地插件设置中。": "Used to count days lived. Stored only in local plugin settings.",
  "热力图标题": "Activity title",
  "例如：文字热力图、写作足迹、日记沉淀。": "For example: Writing activity, Writing trail, Journal history.",
  "热力图周数": "Activity weeks",
  "显示最近 12–52 周。": "Show the last 12–52 weeks.",
  "日期滚轮声音": "Timeline sounds",
  "回看过去日期时播放轻微的本地刻度声。": "Play a quiet local tick when browsing past dates.",
  "滚轮声音音量": "Timeline sound volume",
  "声音只在操作日期滚轮时播放。": "Sound plays only while you use the timeline.",
  "今日随笔文件夹": "Daily notes folder",
  "待办拾取文件夹": "Task source folders",
  "留空时扫描整个仓库；需要限制范围时，每行填写一个文件夹路径，也可以用英文逗号分隔。包含这些文件夹及其所有子文件夹。": "Leave blank to scan the whole vault. To limit scope, enter folder paths on separate lines or separated by commas. Subfolders are included.",
  "留空 = 整个仓库\n例如：每日随笔\n项目": "Blank = whole vault\nExample: Daily Notes\nProjects",
  "启动时打开主页": "Open home on startup",
  "头像裁剪预览": "Avatar crop preview",
  "调整头像范围": "Frame your avatar",
  "在预览中上下拖动图片，或使用滑杆微调。": "Drag the image up or down, or fine-tune it with the slider.",
  "恢复居中": "Center image",
  "打开每日专注主页": "Open Daily Desk",
  "打开主页": "Open home",
  "当前 Obsidian 没有提供可用的系统音频声道。请确认共享窗口中勾选了系统音频。": "No system audio channel is available. Enable system audio in the sharing dialog if offered.",
  "暂无记录": "No entries yet",
  "全库笔记": "Vault notes",
  "构成笔记总数的最近文件": "Recent files in your note count",
  "更新于 {0}": "Updated {0}",
  "全库字数": "Vault characters",
  "字数最多的笔记": "Notes with the most characters",
  "{0} 字": "{0} chars",
  "本月有改动笔记": "Updated this month",
  "本月更新过的笔记": "Notes updated this month",
  "本月日记天数": "Journal days this month",
  "本月写下文字的日记": "Journal entries written this month",
  "{0} · {1} 字": "{0} · {1} chars",
  "今日日记字数": "Journal characters today",
  "今天的文字": "Today's writing",
  "本月日记字数": "Journal chars this month",
  "本月每日文字": "Daily writing this month",
  "无法定位待办所在行。": "Task line could not be located.",
};

const defaultText = {
  displayName: "朋友",
  heroCaption: "把喜欢的画面，留在每天开始的地方。",
  insightsTitle: "知识概览",
  todayTitle: "当下",
  heatmapTitle: "文字热力图",
  lifeProgressTitle: "人生进度",
  lifeProgressMark: "人",
};

function createI18n(getLanguage) {
  function language() {
    // Read Obsidian, not the browser/OS locale. Unknown locales fall back to English.
    const code = String(getLanguage?.() || "en").toLowerCase().replace(/_/g, "-");
    return ["zh", "zh-cn", "zh-sg", "zh-hans"].includes(code) || code.startsWith("zh-hans-") ? "zh" : "en";
  }
  const locale = () => language() === "zh" ? "zh-CN" : "en-US";
  function t(key, ...values) {
    const text = language() === "zh" ? key : (messages[key] ?? key);
    return text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)] ?? ""));
  }
  function settingText(settings, key) {
    return String(settings[key] || t(defaultText[key]));
  }
  function migrateTextSettings(settings) {
    if (settings.textDefaultsVersion === 1) return false;
    for (const [key, oldDefault] of Object.entries(defaultText)) {
      if (settings[key] === oldDefault || settings[key] === messages[oldDefault]) settings[key] = "";
    }
    settings.textDefaultsVersion = 1;
    return true;
  }
  const dateOptions = {
    full: { year: "numeric", month: "long", day: "numeric" },
    short: { month: "short", day: "numeric" },
    month: { month: "short" },
    year: { year: "numeric" },
    weekday: { weekday: "long" },
    updated: { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false },
  };
  function formatDate(value, style = "full") {
    const date = typeof value.toDate === "function" ? value.toDate() : value;
    return new Intl.DateTimeFormat(locale(), dateOptions[style]).format(date);
  }
  function weekdays() {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(2024, 0, 1 + index, 12);
      return language() === "zh" ? "一二三四五六日"[index]
        : new Intl.DateTimeFormat(locale(), { weekday: "short" }).format(date);
    });
  }
  function formatNumber(value, compact = false) {
    if (compact && language() === "zh") {
      if (value >= 10000) return `${(value / 10000).toFixed(1)}万`;
      if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
    }
    return new Intl.NumberFormat(locale(), compact ? { notation: "compact", maximumFractionDigits: 1 } : {}).format(value);
  }
  return { t, language, locale, settingText, migrateTextSettings, formatDate, weekdays, formatNumber };
}

module.exports = { createI18n, messages, defaultText };
