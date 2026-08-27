# Privacy / 隐私说明

Updated / 更新日期：2026-08-27

## English

Daily Desk processes vault content locally. It has no user accounts, analytics SDK, telemetry, online translation, or note uploads.

### Data read and changed

- Reads Markdown notes for daily-note display, tasks, character statistics, links and writing activity.
- Reads user-selected vault images and local plugin preferences.
- On user action, updates a task checkbox, creates today's note, or imports an avatar into the vault's `Image` folder.
- Saves its own settings. The one-time language migration clears values that exactly match legacy preset text; custom values, paths and note content are preserved.

### Optional system audio visualizer

Disabled by default. When enabled, Windows runs a hidden local PowerShell process that reads speaker output peaks. The desktop fallback may request a screen/system-audio stream through the host APIs. Video tracks are disabled; the visualizer uses transient audio measurements only. Support and permission prompts depend on the platform.

No audio or video is written to disk, transcribed, recognized or uploaded. Capture resources and the native process are released when the feature or plugin is disabled. Silence hides the animation after ten seconds; it does not stop capture, so sound can make it reappear.

### Network and contact

Runtime features do not require an external service. GitHub downloads, community-directory installation and README images are handled by the browser or Obsidian, not by a plugin data-upload service. Report privacy concerns through [Issues](https://github.com/hu2849901083-source/daily-desk/issues); follow [SECURITY.md](SECURITY.md) for sensitive reports.

## 简体中文

Daily Desk 在本地处理仓库内容，不建立账户，不包含分析 SDK、遥测、在线翻译或笔记上传。

### 读取与修改

- 读取 Markdown，生成每日笔记预览、待办、字符统计、链接与写作活动。
- 读取用户指定的仓库图片和本地插件设置。
- 仅在用户操作时更新任务勾选状态、创建当日笔记，或将头像导入仓库的 `Image` 文件夹。
- 保存自身设置。首次语言迁移会清空与历史预设文案完全一致的旧值，以使用随语言切换的默认值；自定义文字、路径和笔记正文保持不变。

### 可选系统音频频谱

默认关闭。开启后，Windows 通过隐藏的本地 PowerShell 进程读取系统输出峰值；桌面回退方案可能通过宿主接口申请屏幕/系统音频流。视频轨道会禁用，频谱仅使用临时音频测量值。支持情况和权限提示取决于系统环境。

不将音频或视频写入磁盘，不转写、不识别内容、不上传。关闭功能或插件后会释放采集资源和本地进程。静音十秒后仅隐藏动画，不停止采集，以便声音恢复时重新出现。

### 网络与联系

运行时不需要外部服务。GitHub 下载、商店安装和 README 图片访问由浏览器或 Obsidian 处理，并非插件的数据上传服务。隐私问题可通过 [Issues](https://github.com/hu2849901083-source/daily-desk/issues) 联系，敏感报告请遵循[安全策略](SECURITY.md)。
