# Daily Desk 1.10.24

## English

- Fixed a build-verification mismatch caused by platform-specific line endings in the embedded audio-meter script.
- Added regression tests proving identical bundles for LF, CRLF and CR inputs. GitHub Actions builds and attests the exact three release assets.
- Removed an overridden duplicate CSS declaration; effective layout, language support, audio features and personal settings are unchanged.
- Voluntary support remains in the README. All plugin features remain free.
- Requires **Obsidian 1.8.7 or newer**. Desktop only.

## 简体中文

- 修复内嵌音谱脚本的跨平台换行差异导致发布附件与审核构建结果不一致的问题。
- 增加 LF、CRLF、CR 换行输入生成相同文件的测试；由 GitHub Actions 构建三个发布附件并生成对应来源证明。
- 删除一条已被覆盖的重复 CSS 声明，实际布局、语言适配、音谱功能和个人设置保持不变。
- README 保留自愿赞助区，全部插件功能仍然免费。
- 需要 **Obsidian 1.8.7 及以上**，仅支持桌面端。

## Install / 安装

Download the individual `main.js`, `manifest.json`, and `styles.css` assets into `<vault>/.obsidian/plugins/alex-desk/`. Preserve `data.json` when upgrading.

下载三个独立附件放入上述插件目录；升级时保留 `data.json`。GitHub 自动生成的 Source code 压缩包不是安装包。赞助图片仅用于仓库介绍，无需安装进插件目录。

The audio visualizer is optional and off by default. This release does not imply community-directory approval.

音频频谱为默认关闭的可选功能。本次发布不代表已经通过社区商店审核。
