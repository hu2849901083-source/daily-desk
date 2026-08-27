# Security / 安全策略

## English

Only the latest published release is maintained. Confirm the manifest and release-tag versions before reporting.

Use **Security → Report a vulnerability** on GitHub when private reporting is enabled. Otherwise open an issue asking for a private contact, without exploit details. Do not include private notes, full local paths or credentials in public issues.

Include the affected plugin/Obsidian/OS versions, minimal reproduction steps, impact, and whether the issue involves note access, file modification, audio capture or a subprocess.

Daily Desk runs with desktop Obsidian's vault access. Its optional Windows visualizer launches a local PowerShell process. It does not download or execute remote code, collect telemetry, upload notes, or bypass Obsidian's updater.

## 简体中文

仅维护最新已发布版本。反馈前请核对插件清单与 Release 标签版本。

已开启私密报告时，优先使用 GitHub 的 **Security → Report a vulnerability**。若未开启，可提交不含技术细节的 Issue 请求私下联系方式。不要在公开问题中包含私人笔记、完整本地路径、凭据或漏洞利用细节。

请提供插件、Obsidian 和系统版本，最小复现步骤、影响范围，以及是否涉及笔记读取、文件修改、音频采集或外部进程。

Daily Desk 在 Obsidian 桌面环境中拥有仓库访问权限。可选 Windows 频谱会启动本地 PowerShell 进程。不下载或执行远程代码，不收集遥测、不上传笔记，也不绕过 Obsidian 更新机制。
