# Daily Desk 1.10.26

## English

- Preserve the current home-page position when checking or restoring a task in Task pickup.
- Preserve both the page and daily-note preview positions after QuickAdd or other vault edits refresh the dashboard.
- Keep the existing page mounted until refreshed data is ready, eliminating the temporary height collapse that caused the jump.
- Added automated regression tests for both refresh paths; language support, audio features and personal settings are unchanged.
- Voluntary support remains in the README. All plugin features remain free.
- Requires **Obsidian 1.8.7 or newer**. Desktop only.

## 简体中文

- 在“待办拾取”中勾选或恢复待办时，保持主页当前浏览位置。
- QuickAdd 或其他笔记修改触发主页刷新后，保持页面及每日记录预览的滚动位置。
- 新数据准备好之前保留现有页面，避免临时高度塌缩造成跳回初始位置。
- 增加两类刷新路径的自动回归测试；语言适配、音谱功能和个人设置保持不变。
- README 保留自愿赞助区，全部插件功能仍然免费。
- 需要 **Obsidian 1.8.7 及以上**，仅支持桌面端。

## Install / 安装

Open the [Daily Desk community listing](https://community.obsidian.md/plugins/alex-desk) and select **Add to Obsidian**, or search for **Daily Desk** under **Settings → Community plugins → Browse** in the desktop app.

打开 [Daily Desk 社区商店页面](https://community.obsidian.md/plugins/alex-desk)，点击 **Add to Obsidian**；也可在桌面应用的 **设置 → 第三方插件 → 浏览** 中搜索 **Daily Desk**。

For manual installation, place this release's `main.js`, `manifest.json` and `styles.css` assets in `<vault>/.obsidian/plugins/alex-desk/`. Preserve `data.json` when upgrading. GitHub's Source code ZIP is not an installation package.

手动安装时，将本版本的三个独立附件放入上述插件目录；升级保留 `data.json`，不要使用 GitHub 自动生成的源码压缩包替代安装附件。

The audio visualizer is optional and off by default. A public listing does not imply that every warning is cleared or that a separate manual review has concluded.

音频频谱为默认关闭的可选功能。页面公开不代表全部警告已消除或另行申请的人工复审已结束。
