# Contributing / 贡献指南

## English

For bug reports, include Obsidian/plugin/OS versions, interface language, reproduction steps, expected and actual results, and privacy-safe examples. Follow [SECURITY.md](SECURITY.md) for security issues.

1. Fork the repository and create a branch.
2. Run `npm ci`.
3. Edit `src/` and `styles.css`, then run `npm run build` and `npm run check`.
4. Test English and Simplified Chinese after restart, both appearances and narrow windows.
5. Add UI translations in `src/i18n.js`; route only built-in text through `t()`. Never translate user content or paths. Preserve placeholders in every language.
6. Do not commit personal configuration, vault notes, private images, dependencies or generated ZIPs.
7. Explain visible changes and tests in the PR. Bump all version files for each release.

Tests in `tests/` use a mocked Obsidian DOM and vault. They are regression checks, not a substitute for testing in real Obsidian. Add another complete locale before advertising support for it.

Prioritize readable writing, traceable statistics, local processing, accessible controls and reduced-motion support.

## 简体中文

问题反馈请包含 Obsidian、插件和系统版本、界面语言、复现步骤、预期与实际结果，以及不含隐私的示例。安全问题请遵循[安全策略](SECURITY.md)。

1. Fork 后创建分支，执行 `npm ci`。
2. 修改 `src/` 与 `styles.css`，运行 `npm run build` 和 `npm run check`。
3. 测试重启后的简体中文与英文、明暗模式和窄窗口。
4. 在 `src/i18n.js` 添加翻译，仅将预设文案交给 `t()`，不翻译用户内容或路径，并保留所有占位符。
5. 不提交个人配置、笔记、私人图片、依赖目录或生成的压缩包。
6. PR 说明用户可见变化与验证结果，每次发布同步提升版本文件。

`tests/` 使用模拟的 Obsidian 页面与仓库进行回归测试，不能代替真实 Obsidian 测试。新增语言必须补齐翻译后再宣称支持。

设计优先保证文字可读、统计可追溯、本地处理、无障碍操作和减少动态效果。
