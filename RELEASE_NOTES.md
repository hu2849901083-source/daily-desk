# Daily Desk 1.10.22

## English

- Renamed the public plugin to **Daily Desk**, retaining the `alex-desk` ID and existing user settings.
- Added automatic language selection using Obsidian's public `getLanguage()` API. Restart after changing Obsidian's language.
- Fully translated the home screen, settings, tooltips, calendar, task messages, default captions, date labels and numbers into English and Simplified Chinese. Other languages fall back to English.
- Custom text, note content, task content and paths are preserved. Clear a customizable text field to restore the language-aware default.
- Added bilingual documentation and regression tests for language switching, settings migration and task writeback.
- Minimum Obsidian version is now **1.8.7**. Desktop only.

## 简体中文

- 对外名称更新为 **Daily Desk**，保留 `alex-desk` ID 和已有用户设置。
- 使用 Obsidian 官方 `getLanguage()` 接口跟随应用语言；切换 Obsidian 语言后重启生效。
- 主页、设置、提示、日历、待办鼓励语、默认文案、日期和数字完整支持简体中文与英文，其他语言回退英文。
- 自定义文字、笔记正文、待办原文和路径保持原样；清空自定义文字字段可恢复随语言切换的默认值。
- 新增中英双语说明，以及语言切换、旧设置迁移和待办回写回归测试。
- 最低 Obsidian 版本提升至 **1.8.7**，仅支持桌面端。

## Install / 安装

Download the individual `main.js`, `manifest.json`, and `styles.css` assets into `<vault>/.obsidian/plugins/alex-desk/`. Preserve `data.json` when upgrading.

下载三个独立附件放入上述插件目录；升级时保留 `data.json`。如附带 `alex-desk-1.10.22.zip`，也可解压安装。GitHub 自动生成的 Source code 压缩包不是安装包。

The audio visualizer is optional and off by default. This release does not imply community-directory approval.

音频频谱为默认关闭的可选功能。本次发布不代表已经通过社区商店审核。
