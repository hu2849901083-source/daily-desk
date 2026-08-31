# Community submission / 社区商店提交资料

## Identity / 基本信息

| Field / 字段 | Value / 内容 |
| --- | --- |
| Name / 名称 | Daily Desk |
| ID | `alex-desk` |
| Author / 作者 | Alex |
| Version / 版本 | `1.10.29` |
| Minimum Obsidian / 最低版本 | `1.8.7` |
| Platform / 平台 | Desktop only / 仅桌面端 |
| Current repository / 当前仓库 | `hu2849901083-source/daily-desk` |

The dedicated store repository is `hu2849901083-source/daily-desk`. Verify its latest release before submission. Do not submit both the old and new repositories as duplicate plugins.

专用商店仓库为 `hu2849901083-source/daily-desk`，核对最新 Release 后再提交，不要把新旧两个仓库作为重复插件分别上架。

## Description / 简介

English (the manifest's description):

> Bring daily notes, Markdown tasks, writing statistics, and an activity heatmap into a local home dashboard.

中文介绍：

> 将每日笔记、Markdown 待办、写作统计和活动热力图汇总到一个本地主页。

## Reviewer overview / 审核功能说明

Daily Desk is a desktop dashboard with English and Simplified Chinese UI selected through Obsidian's language setting. It reads vault Markdown for daily notes, task pickup, character statistics and writing activity. Users can check tasks in place and open their source notes. The optional audio visualizer defaults to off. Other languages fall back to English; custom user text is not translated.

Daily Desk 是一个跟随 Obsidian 语言设置的桌面主页，完整支持英文与简体中文。它读取仓库 Markdown，提供每日笔记、待办拾取、字符统计和写作活动。用户可以直接完成任务并回到原文。可选音频频谱默认关闭。其他语言回退英文，用户自定义文字不翻译。

## Data and permissions / 数据与权限

- Reads vault Markdown, configured local images and plugin settings. / 读取仓库 Markdown、指定的本地图片及插件设置。
- Changes task checkboxes only on user action; creates today's note when requested; imports an avatar when chosen. / 用户操作后修改待办状态、创建当日笔记或导入头像。
- No telemetry, remote code or note uploads. / 无遥测、远程代码或笔记上传。
- On Windows, the opt-in visualizer uses a hidden PowerShell process to read output levels; other supported desktop environments may use a screen/audio stream. Audio is processed transiently and never saved or uploaded. / Windows 可选频谱通过隐藏 PowerShell 读取输出峰值；其他支持的桌面环境可能使用屏幕/音频流，音频只做临时分析，不保存或上传。
- Runtime dependencies and translation dictionaries are bundled into `main.js`. / 运行依赖和语言字典已打包进 `main.js`。
- Review licensing in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). / 请核对第三方许可证声明。

## Voluntary support / 自愿赞助

The README includes optional Alipay and PayPal QR images supplied by the author. All features are free; contributions do not unlock features or affect use. The plugin does not initiate or process payments.

README 提供作者的支付宝及 PayPal 自愿赞助二维码。所有功能免费，赞助不解锁功能，也不影响使用；插件不发起或处理付款。

## Checklist / 检查清单

- [ ] Public repository and correct default branch / 公开仓库及正确默认分支
- [ ] Root manifest version `1.10.29`, matching release tag `1.10.29` (no v) / 根目录版本与标签完全相同，不加 v
- [ ] Published release with `main.js`, `manifest.json`, `styles.css` / 已发布且包含三个独立附件
- [ ] README, LICENSE, bilingual privacy and third-party notices / 说明、许可证、双语隐私及第三方声明齐全
- [ ] GitHub Issues enabled / 已开启问题反馈
- [ ] Clean-vault install and real Obsidian language/restart checks completed / 完成干净仓库安装及真实 Obsidian 语言切换重启测试
- [ ] Automatic tests and build pass / 自动化测试及构建通过
- [ ] Developer policies reviewed / 已阅读开发者政策

Submit through [Obsidian Community](https://community.obsidian.md) using the verified dedicated repository. / 使用核对后的专用仓库，通过 Obsidian Community 提交。
