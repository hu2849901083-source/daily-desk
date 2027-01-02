# Changelog

## 1.13.9

- Compact mobile cover indicators keep their touch height and follow the current slide.
- 手机和平板封面轮播改为小圆点，保留触控高度，自动跟随当前图片。电脑端不变。


## 1.13.8

- Desktop cover credits now use a small, unboxed caption that brightens on hover or keyboard focus.
- 电脑端封面来源改为轻量题注，移除深色底块，悬停或键盘聚焦时提亮。手机和平板布局保持不变。


## 1.13.7

- Restore the cover source, date, weekday and appearance controls on desktop. Phones and tablets keep the life counter and follow Obsidian.
- 电脑端恢复封面来源、日期星期、昼夜按钮及模式设置。手机和平板保留封面人生进度，自动跟随 Obsidian 明暗模式。


## 1.13.6 — 2027-01-01

- Hide both native header action groups and the dock together, with a slower fade. Restore controls 650 ms after scrolling ends.

- 壁纸人生进度改为细分隔线与轻量文字，去掉明显的深色底块。
- 右上角主题操作按钮与左侧按钮、Dock 同步收起，使用柔和淡入淡出，停止滚动 650 毫秒后恢复。

## 1.13.5 — 2027-01-01

- Move life progress to the lower-left cover position and remove the source-note badge. Follow Obsidian appearance automatically and remove manual mode controls.

- 人生进度移至壁纸左下角，移除来源笔记标记。配色自动跟随 Obsidian，移除主页和设置中的手动昼夜切换。

## 1.13.4 — 2027-01-01

- Place the mobile life counter below the native header. Register Back to Daily Desk as a native view action so themes lay it out beside their menu.

- 手机人生进度与昼夜按钮避让原生工具栏。返回主页按钮加入笔记页原生操作区，由主题统一排列。

## 1.13.3 — 2027-01-01

- Fix dark heatmap cells losing their spacing and showing inset frames. Use softer olive and terracotta intensity colors.

- 修复夜间热力格间距失效与多余内框，调整为柔和的橄榄绿和陶土红层级。

## 1.13.2 — 2027-01-01

- Keep the robin moving throughout repeated essay taps and scrolling, then settle after interaction stops. Respect reduced-motion preferences.

- 随笔框连续点击和滑动时，知更鸟持续跳动，停止交互后收尾。遵循系统减少动态效果偏好。

## 1.13.1 — 2027-01-01

- Essay previews respond to taps and scrolling with robin animation. Continue writing moves to the right.
- Completed tasks include every item in a scrollable list.
- Mobile heatmap is more compact and explains double-tap navigation. Life progress moves into the top date position.
- Vault statistics have their own section and card. The local-storage footer is removed.

- 随笔框点击和滑动触发知更鸟动效，右侧接着写进入原文。
- 最近完成展示全部待办并支持滚动查看。
- 手机热力图收紧并提示双击，人生进度移至顶部日期位置。
- 笔记数据使用独立标题和卡片，移除底部本地保存小字。

## 1.13.0 — 2027-01-01

- On mobile, the writing heatmap opens at the latest week. Swipe sideways to browse earlier weeks with fixed weekday labels. Tap a day for its date and character count, then double-tap that day to open the note.
- The mobile dashboard fills the space under the floating header and hides the right scroll track. The top-left control and bottom dock hide during scrolling and return after motion stops.

- 手机热力图移除顶部统计说明，放大日期方格。默认显示最近几周，左右滑动回看。轻点查看日期与字数，双击同一天打开对应日记。
- 手机主页封面延伸到顶部，隐藏右侧滚动条。左上角按钮和底部 Dock 在滑动时收起，停止后恢复。

## 1.12.8 — 2027-01-01

- On Android, the birth date field now leaves space between the calendar icon and both the placeholder and the selected date.

- 修复安卓端出生日期框的日历图标与日期文字重叠的问题，留空和已填日期时都能清晰显示。

## 1.12.7 — 2027-01-01

- Browse the vault’s attachment folder for an avatar or multiple covers. Switch folders, preview thumbnails and search filenames. Images are linked directly in selection order.
- Removed the Daily reminder field and its line below the greeting. The cover caption can still be edited.

- 头像和封面可直接从 Obsidian 附件目录选取，支持切换文件夹、缩略图预览和搜索。头像单选，封面按选择顺序轮播，直接使用仓库原图。
- 移除“每日提醒”设置和主页对应的句子，封面文案仍可独立设置。

## 1.12.6 — 2027-01-01

- Mobile settings are organized into seven sections, with switches beside their labels and full-width fields below their descriptions.
- The avatar path and image picker use separate rows. Long paths, folder lists and text fields fit narrow screens.
- Overview metrics wrap across lines, with an expandable reference for the six available keys.

- 手机设置分为个人资料、封面与外观、主页与统计、人生进度、热力图与声音、笔记与待办、通用设置七组。
- 头像路径和选图按钮分行显示，长路径、文件夹列表和输入框适配窄屏。
- 数据指标支持多行编辑，可展开查看六个指标名和对应含义。

## 1.12.5 — 2027-01-01

- Leave room above the floating menu and navigation bar so both the local storage message and note count are visible at the end of the mobile dashboard.

- 增加手机端页面底部的滚动余量，让“所有内容均保存在本地”和笔记总数都能滚到悬浮菜单和导航栏上方。

## 1.12.4 — 2027-01-01

- On phones, scroll past the last statistics row to bring the figures, expanded details and footer above the floating navigation bar. The bottom spacing includes the device safe area.

- 手机端为底部悬浮导航栏和系统安全区预留滚动空间，滑到底部即可完整查看统计数据、展开的明细和页脚。

## 1.12.3 — 2026-12-29


- Mobile task cards now grow with the full task list; completion totals follow the final row in normal flow.
- Task labels wrap within a flexible text column, including long unbroken words.
- Checkbox marks use centered SVG artwork instead of a font-positioned pseudo-element.
- Existing task persistence and failed-write rollback remain supported.
- Checked five completed tasks including a long final task at 320, 390 and 768px in both themes. USB phone was disconnected during this fix, so this version has not been rechecked on hardware.

- 移动待办卡片按完整列表撑高，完成统计在最后一条任务后正常排版。
- 文字列在可用宽度内换行，兼容长英文单词。
- 使用居中SVG勾选标记，避免字体伪元素偏移。
- 保留任务回写与失败回滚。
- 五条已完成任务、末条长文本场景在320、390、768px日夜模式通过。本次USB手机已断开，尚未复测真机。


## 1.12.2 — 2026-12-29


- Match the mobile return button to the native left toolbar button with a home icon.
- Align both controls horizontally and mirror their size, background, border and shadow.
- Re-align on viewport resize and clean up observers when returning or unloading.

- 手机返回入口改为与左侧工具按钮一致的圆形主页图标。
- 左右大小、背景、边框和阴影统一，保持水平对齐。
- 窗口尺寸变化时重新对齐，返回或卸载时清理监听。
- USB安卓真机验证左右44px且顶边一致，返回功能通过。


## 1.12.1 — 2026-12-29


## English
- Fixes mobile scroll handoff at the edges of note and task content.
- Separates task checkboxes, text and source labels for touch layouts.
- Adds a return-to-Daily-Desk button after opening a note on mobile.
- Retains the robin stamp on phone-sized screens.
- Verified on a USB-connected Xiaomi phone with six consecutive vertical gestures, task spacing and note return navigation.

## 简体中文
- 修复移动端随笔和待办区域边缘的滚动传递。
- 调整待办复选框、文字和来源标签，避免触控布局拥挤。
- 手机打开笔记后提供返回Daily Desk按钮。
- 手机保留知更鸟邮票设计。
- USB小米真机验证连续6次滑动、待办间距与笔记返回流程。


## 1.12.0 — 2026-12-29


## English
- Based on 1.11.1 with its heatmap dates, paper-edge and return-button fixes.
- Enables Android/iOS/iPadOS installation with the existing vintage design and core features.
- Removes Node.js dependencies from startup and gates Windows audio capture to desktop.
- Mobile devices omit system audio capture and its settings, including when desktop settings are synced.
- Adds touch-sized controls, safe-area spacing and responsive phone/tablet layout.
- Android USB-device loading, touch day/night toggle and calendar verified. Apple hardware has not been tested.

## 简体中文
- 基于1.11.1，继承热力图日期、纸张边缘及返回按钮更新。
- 开放安卓、iOS、iPadOS安装，沿用现有复古设计和核心功能。
- 启动过程不加载Node.js依赖，Windows音频模块仅在桌面按需加载。
- 手机和平板不提供音频捕捉及设置，同步桌面设置也不会触发捕捉。
- 加大触控范围，适配安全区域和手机、平板布局。
- 已在USB小米手机验证加载、日夜触控和日期面板，尚未使用苹果真机验证。


## 1.11.1 — 2026-12-29

## English

- Hover over a writing heatmap square or focus it with the keyboard to see its date and character count, including days with no writing.
- Removed the stacked edges below today's writing and the history spread.
- Replaced the timeline arrow with a burgundy Return to today button in the vintage stationery style.

## 简体中文

- 悬停或用键盘聚焦热力图方格，即可查看当天日期和字数，未写作的日期也能查看。
- 去掉今日随笔和「翻看过去」底部的多层边框，保留柔和纸张投影。
- 日期轮下方的箭头改为酒红色「回到今天」按钮，与复古信纸风格呼应。

## 1.11.0 — 2026-12-29

## English

- A British vintage homepage with woven fabric, softly textured paper, robin stationery and an enamel day/night dial.
- Today's writing and Markdown tasks sit together below the full-width cover. Writing history and the life calendar follow below.
- Distinct day/night materials, a portrait aligned with the greeting, responsive full-width layouts and roomier translated labels.
- Gentle robin hover feedback, optional local interaction sounds and reduced-motion support.
- Clearer audio spectrum peaks with a softly fading lower edge.
- Fixes adjacent task text movement, English label sizing and heatmap statistic alignment.
- Retains local notes, task editing, writing statistics, timeline, carousel and system audio visualization.
- Requires Obsidian 1.8.7 or newer. Desktop only.

## 简体中文

- 全新英伦复古主页，融入细织布、柔和信纸、知更鸟邮票和珐琅日月开关。
- 满幅封面下并排展示今日随笔与待办，下方承接写作热力图和人生日期回顾。
- 日夜材质区分、头像与问候语对齐、全屏自适应布局和更宽松的中英文标签。
- 知更鸟悬停反馈、可选本地交互音效，并遵从系统减少动态效果偏好。
- 音谱跳动更清晰，底部柔和渐隐。
- 修复待办文字悬停抖动、英文标签宽度和热力图统计数字基线。
- 继承本地笔记、任务回写、写作统计、日期回顾、轮播和系统音频可视化功能。
- 要求 Obsidian 1.8.7 或更高版本，仅桌面端。

## 1.10.33 — 2026-10-23

### English

- Prevented the calendar popover from being clipped by the daily-note card or custom-height panes.
- The calendar now measures the visible Daily Desk view, stays within a 12px safe area, flips around the date button when possible, and scales proportionally when the available width or height is smaller than its natural size.
- Repositions on view scrolling, window resizing and pane resizing without adding a full-screen overlay or background blur.
- Added a restrained floating hover lift and a constrained 260×220 view regression test.

### 简体中文

- 修复日历浮层被每日记录卡或自定义高度窗格切掉下边缘的问题。
- 日历现在会测量 Daily Desk 可见区域，始终保留 12px 安全边距；空间允许时会在日期按钮上下自动换位，可用宽度或高度不足时保持比例整体缩小。
- 页面滚动、窗口尺寸变化或分栏宽高变化时会重新定位，同时不增加全屏遮罩或背景模糊。
- 增加克制的悬浮抬升反馈，以及 260×220 受限视图的回归测试。

## 1.10.32 — 2026-10-23

### English

- Fixed the task feedback highlight staying on the penultimate icon throughout the 75%–99% range.
- The active icon now selects the nearest of the five visible percentage milestones, so its horizontal position follows overall completion more closely; for example, 96% selects the rightmost icon.
- Added a 24-of-25 tasks regression test for the 96% state.

### 简体中文

- 修复任务完成率在 75%–99% 之间时，高亮提示始终停留在倒数第二个图标的问题。
- 高亮图标现在按五个可见百分比节点中距离最近的位置计算，使左右位置更贴合整体完成率；例如 96% 会高亮最右侧图标。
- 增加 25 项任务完成 24 项、完成率为 96% 的回归测试。

## 1.10.31 — 2026-10-23

### English

- Vertically centered the percentage circle and the progress/feedback tracks inside the compact task capsule.
- Reduced the percentage hover response to a subtle lighting change without upward movement or scaling.
- Balanced the spacing above and below the pending/recently completed filter buttons.
- Extended the task-layout regression test to cover alignment, hover behavior and filter spacing.

### 简体中文

- 让百分比圆圈、进度条与反馈轨道在紧凑胶囊内保持上下居中。
- 百分比悬停改为轻微明暗反馈，不再上移或放大，避免视觉中心漂移。
- 统一“待完成／最近完成”筛选按钮的上下间距。
- 扩展待办布局回归测试，覆盖居中、悬停与筛选区间距。

## 1.10.30 — 2026-10-23

### English

- Removed the “Related today” block from the daily-note area and stopped collecting its unused link data.
- Reduced the task progress console to a compact capsule, leaving more vertical room for pending tasks while preserving progress and encouragement feedback.
- Replaced the full-screen blurred calendar overlay with a compact calendar popover anchored inside the life-progress card.
- Added regression coverage for the removed related block, compact task progress styling, and in-card calendar placement.

### 简体中文

- 移除每日记录区域下方的“今日关联”功能块，并停止收集已不再使用的关联链接数据。
- 将待办进度控制台压缩为更轻巧的胶囊样式，为下方待办列表释放更多纵向空间，同时保留进度与鼓励反馈。
- 将全屏模糊日历遮罩改为人生进度卡内部的局部日历浮层，不再遮挡整页。
- 增加“今日关联”移除、进度胶囊尺寸与卡内日历定位的回归测试。

## 1.10.29 — 2026-08-31

### English

- Updated the plugin manifest description to match the improved community-directory summary: capture daily inspiration, manage Markdown tasks, and review writing progress from a customizable local dashboard.
- Documentation and metadata only; plugin behavior, local data and user settings are unchanged.

### 简体中文

- 更新插件清单简介，使 Obsidian 客户端展示的文案与社区商店新版摘要一致：记录每日灵感、管理 Markdown 待办，并通过可自定义的本地主页面回顾写作进度。
- 本次仅更新文档与元数据；插件行为、本地数据及用户设置均不改变。

## 1.10.28 — 2026-08-31

### English

- Added new English light and dark dashboard screenshots at the start of the README preview gallery.
- Retained all four existing Chinese interface screenshots after the new pair.
- Documentation and version metadata only; plugin behavior and user settings are unchanged.

### 简体中文

- 在 README 预览区最前面新增英文浅色与深色主页截图。
- 原有四张中文界面截图全部保留，并排列在新截图之后。
- 本次仅更新展示文档和版本信息，不改变插件行为与用户设置。

## 1.10.27 — 2026-08-31

### English

- A first community-directory installation now creates two ready-to-use example banners and two localized source notes directly in the vault.
- English installations receive English example copy; Simplified Chinese installations receive Chinese example copy. All customizable built-in titles and captions continue to follow Obsidian's language while left at their defaults.
- Example notes explain the exact vault-relative image paths to use and warn against copying absolute filesystem paths.
- Existing installations and customized banner paths are left untouched.

### 简体中文

- 首次从社区商店安装时，会在仓库内离线创建两张可直接轮播的示例横幅，以及两篇对应的本地化来源笔记。
- 英文环境生成英文示例文案，简体中文环境生成中文示例文案；未自定义的内置标题和横幅文案继续跟随 Obsidian 语言。
- 示例笔记会给出可直接复制的仓库相对路径，并明确提醒不要使用绝对路径。
- 已安装用户和已有自定义横幅路径不会被改动。

## 1.10.26 — 2026-08-31

### English

- Preserve the home-page, daily-note preview and task-list scroll positions when notes refresh.
- Keep the existing dashboard mounted while QuickAdd or task changes are collected, preventing the scroll range from collapsing and jumping to the initial position.
- Added regression tests for both QuickAdd-style vault refreshes and inline task completion.

### 简体中文

- 笔记刷新时保持主页、每日记录预览和待办列表的滚动位置。
- QuickAdd 输入完成或待办勾选后，在新数据准备期间保留现有主页，避免滚动范围瞬间收缩而跳回初始位置。
- 增加笔记库刷新与主页直接勾选待办的滚动回归测试。

## 1.10.25 — 2026-08-28

### English

- Replaced outdated pre-submission wording with the public community listing and desktop installation instructions; retained manual installation as a fallback.
- Clarified that listing availability and automated scorecards are distinct from a separate manual review. Documentation and version metadata only; plugin behavior and settings are unchanged.

### 简体中文

- 将“正在准备上架”的旧说明替换为公开商店链接及桌面端安装步骤，保留手动安装作为备用方式。
- 区分公开展示、自动检查结果与人工复审；仅更新文档和版本信息，不改变插件功能及个人设置。

## 1.10.24 — 2026-08-28

### English

- Fixed non-reproducible bundles caused by Windows/Linux line endings in the embedded audio-meter script.
- Produce canonical three-file release assets in `dist/release`, with regression tests for LF, CRLF and CR input.
- Added a manual GitHub Actions release entry point, downloadable build assets and attestations for the exact released files; existing tags/releases are never overwritten.
- Removed one overridden duplicate CSS `right` declaration without changing the effective layout. Audio and vault features are unchanged.

### 简体中文

- 修复内嵌音谱脚本在 Windows/Linux 换行格式不同导致构建文件不一致的问题。
- 在 `dist/release` 生成统一格式的三个发布附件，并增加 LF、CRLF、CR 换行构建一致性测试。
- 发布流程支持网页手动启动，提供可下载构建附件及对应来源证明，不覆盖已有标签或正式版本。
- 删除一条已被覆盖的重复 `right` 样式声明，不改变实际布局；音谱和笔记库功能保持不变。

## 1.10.23 — 2026-08-27

### English

- Added a bilingual, voluntary support section at the bottom of the README with Alipay and PayPal QR images supplied by the author.
- Preserved both original images without cropping or re-encoding; each preview links to its full-size image.
- Documentation-only update: all plugin features remain free, with no payment integration or changes to runtime behavior.

### 简体中文

- 在 README 底部增加双语自愿赞助区，展示作者提供的支付宝与 PayPal 二维码。
- 两张原图未经裁剪或重新编码，点击预览可查看原图。
- 本次为文档更新，插件功能保持免费，不接入支付功能，不改变插件运行行为。

## 1.10.22 — 2026-08-27

### English

- Renamed the public plugin to **Daily Desk**; retained the `alex-desk` ID.
- Follow Obsidian's language after restart, with complete English/Simplified Chinese UI and English fallback for other languages.
- Localized built-in settings, home text, task messages, dates, weekdays, numbers and accessibility labels.
- Added one-time legacy-default migration while preserving custom text, note content and stored paths.
- Added bilingual release/submission/privacy documentation and automated language regression tests.
- Raised the minimum Obsidian version to **1.8.7** for the official `getLanguage()` API.

### 简体中文

- 插件对外名称更新为 **Daily Desk**，保留 `alex-desk` ID。
- 重启后自动跟随 Obsidian 语言，完整支持简体中文与英文，其他语言回退英文。
- 主页、设置、任务提示、日期、星期、数字和无障碍标签统一接入翻译。
- 旧默认文案一次性迁移，自定义文字、笔记正文和已保存的路径保持不变。
- 增加双语发布、上架、隐私资料与语言回归测试。
- 使用官方 `getLanguage()` 接口，最低 Obsidian 版本提升至 **1.8.7**。

## 1.10.21 — 2026-08-27

### 社区市场候选版

- 对外名称更新为 **每日专注主页**，保留 `alex-desk` 插件 ID 以兼容已有安装与本地设置
- 中文搜索描述覆盖主页、每日笔记、Markdown 待办、写作字数、热力图与日期回看等核心用途
- 弹性横幅、OGL 和 Windows 音频采样脚本合并进单一 `main.js`，符合社区市场三文件安装机制
- 插件标记为桌面端专用，准确反映系统音频频谱所使用的 Windows 与 Node.js 能力
- 停用插件时不再主动关闭已有主页标签页，遵循社区插件资源管理建议
- 新增中英文说明、隐私与安全文档、自动发布流程及上架检查材料

## 1.10.20 — 2026-08-26

### 弹性横幅衔接优化

- 弹性画布现在读取底图实时显示位置、实际尺寸和封面取景，悬停前后保持逐像素对齐
- 悬停期间暂停自动取景动画，消除弹性层出现时图片向下轻微位移的问题
- 弹性效果退出后延迟恢复自动取景，使画布淡出与原图运动自然衔接
- 横幅四周新增窄范围透明渐变模糊，柔化网格受拉时可能露出的边缘缝隙

## 1.10.19 — 2026-08-26

### 横幅原图比例修复

- 修复 ElasticMesh 将横幅纹理强制铺满容器、导致图片被横向或纵向压缩的问题
- 弹性层改为与原图一致的等比例 cover 取景，任何宽高比都不再拉伸变形
- 静止状态只显示原始图片；鼠标进入时才渐显弹性画布，离开后精确恢复原图
- 移除静止网格的透视倾斜与额外缩放，避免互动前画面尺寸发生跳变

## 1.10.18 — 2026-08-26

### 启动修复

- 修复 Obsidian 插件入口无法解析 ElasticMesh 相对模块、导致主页视图注册失效的问题
- 弹性模块改为通过仓库内插件绝对路径加载，兼容 Obsidian 的插件执行环境
- 新增安全降级：弹性模块或 WebGL 不可用时仍正常注册并打开 Alex Desk，仅跳过横幅形变效果

## 1.10.17 — 2026-08-26

### 横幅弹性画布

- 基于 React Bits ElasticMesh 官方注册表源码，将 OGL 弹簧网格适配到原生 Obsidian 插件结构
- 鼠标悬停横幅图片时，局部网格会被柔和牵引并以阻尼物理回弹
- 只为当前显示的图片创建 WebGL 网格，切换图片时销毁上一实例，避免多张横幅同时占用 GPU
- 弹性画布扩大后裁切在横幅内部，不遮挡日期、文案、频谱与轮播导航
- 按住图片上下拖动时暂时淡出弹性层，保留原有封面取景操作
- 安装并锁定官方依赖 `ogl@1.0.11`；系统启用“减少动态效果”时自动停用网格

## 1.10.16 — 2026-08-26

### 音频频谱

- 开启状态下连续 10 秒未检测到系统声音时，频谱自动柔和渐隐
- 音乐恢复后立即唤醒频谱，并以更快的淡入速度重新出现
- 隐藏期间继续保持本地音频监听，短暂停顿不会造成频谱反复闪烁

## 1.10.15 — 2026-08-26

### 横幅导航

- 轮播导航改为“软糖星轨”设计：圆头弯钩、柔光点阵与果冻按压使用统一的视觉语言
- 移除容易与音频频谱混淆的播放三角，导航方向仍清晰但不再带有播放器含义
- 增加无边界环境光，将左右控制与中间圆点柔和地连接为一个整体

## 1.10.14 — 2026-08-07

### 待办拾取

- 默认扫描整个仓库的未完成待办，不再排除今天的每日随笔
- 新增“待办拾取文件夹”设置，支持每行或用英文逗号填写多个文件夹
- 指定文件夹时会同时扫描其所有子文件夹；设置留空即恢复全库扫描
- 待办文本改用 Obsidian Markdown 渲染，支持高亮、加粗、链接等基础格式
- 复选框可在主页直接完成或恢复任务，只有点击文字区域才打开原笔记
- 新增最近完成 5 条记录，完成项使用删除线显示；任务列表保持内部滚动
- 待办预览过滤图片与图片嵌入，避免媒体内容溢出任务卡片
- 固定复选框与箭头的顶部基线，使不同文本高度下的待办仍保持行列对齐
- 移除“记录当下”中重复的“仍需完成”区域，待办统一由“待办拾取”管理
- 移除顶部重复的手动刷新按钮；主页继续根据仓库变化自动刷新
- 修复圆形标记文字颜色可能被主题 CSS 覆盖的问题，设置颜色现在以元素级样式生效
- 每日记录增加横向留白，修复 Markdown 待办复选框贴近卡片左边缘的问题
- 上下边缘由叠加模糊层改为连续透明衰减，滚动文字不再出现生硬切线
- 移除“连接体检”，将右侧剩余空间完整交给待办拾取
- 待办拾取新增“待完成／最近完成”切换、全库完成率与来源笔记数
- 统一待办卡片高度、字号和两行预览，长短内容保持相同排版密度
- 配色主题入口移至主页右上角、位于昼夜切换左侧，点击依次切换四套主题
- 设置页移除重复的配色主题下拉项
- 待办标题右侧改为显示来源笔记数，移除重复的待办数量提示
- 移除主题切换按钮右下角装饰圆点，让顶部工具区更简洁
- 任务进度加入分阶段鼓励语，并在 100% 时切换为主题色完成状态
- 完成最后一项待办时新增居中礼花、扩散光环与液态玻璃提示动画
- 庆祝反馈加入短促三音上行音效，并沿用主页现有音效开关及音量设置
- 庆祝层改为实时跟随 Alex Desk 主页视图边界，缩放窗口或拖动侧栏时始终在主页区域居中
- 鼓励反馈保留六阶段逻辑，只呈现当前阶段的居中提示组件，避免横向拥挤
- 待办滚动区域加入较短的上下透明衰减，避免任务文字在边缘被生硬裁切
- 移除功能重复的“写下此刻”快捷入口，保持主页操作路径单一
- 三个周期写作数据胶囊加入旋转灯带式悬停边缘，同时保留轻微上浮与主题适配
- 昼夜切换保持原有独立图标按钮，顶部工具区继续轻量直观
- 横幅笔记信息框新增液态玻璃收缩、柔光扩散与流动高光效果
- 待办进度条加粗并加入流动高光，当前阶段鼓励改为下方居中的单一提示组件
- 今日字数、热力图范围与日期入口统一为同款主题色实底胶囊及悬停反馈
- 数据全览四张指标卡同步采用旋转灯带、主题柔光与轻微上浮悬停反馈
- 待办进度区压缩为两行控制台：百分比固定左侧，动态粗进度条横跨右上，鼓励语与分段筛选在右下同线排列
- 进度控制台加入低透明度星点漂移与主题环境光，仅作为克制的背景层次
- 百分比视觉锚点恢复为紧凑圆角矩形并移除“当前进度”说明，只保留数值焦点；进度条、鼓励胶囊及分段筛选继续保留柔光悬停反馈
- 修正鼓励胶囊自动动画覆盖悬停位移的问题，图标悬停时会暂停摆动并产生更明确的回应
- 减少进度控制台、百分比、鼓励语和筛选器的描边，改用底色与阴影区分层级
- 热力图区间胶囊统一为今日字数胶囊的高度、内边距、字号与字重
- 每日记录卡、单日最高按钮及其预览、数据全览卡和顶部工具按钮统一弱化静态描边与投影
- 上述组件改以轻底色区分层级，悬停时仅恢复克制的主题柔光和较浅阴影
- 待完成／最近完成恢复为两个独立胶囊，取消共用玻璃背板并加大按钮间距
- 筛选胶囊移出进度控制台，与下方任务列表处在同一背景层，消除展开区域切边
- 固定待办进度卡高度，待完成与最近完成列表保持相同起始位置，不再反向挤压进度区
- 鼓励组件调整到进度区视觉中心，并按完成阶段使用更直观的表情反馈
- 进度条与反馈轨道按 3:1 厚度区分，反馈轨道横向铺开且鼓励语仅在悬停图标时出现
- 待办卡片统一预览 32 个字符，超出内容以省略号收束，同时保留基础 Markdown 样式
- 每日记录空白态与内容态继承数据全览卡片的柔和边缘、主题微光和悬停抬升，同时关闭扫光效果
- 移除每日记录卡右上角跳转图标，收紧上下模糊留白并释放窄窗口下的右侧内容空间
- 修复头像文件选择器，并新增可拖动与滑杆微调的头像垂直裁剪预览
- 每项待办勾选完成后，在复选框周围播放独立的小型粒子庆祝与轻提示音，不再触发全屏礼花
- 横幅底部新增真实系统音频频谱，可在设置中启用；静音时自动收拢，播放声音时随频段能量跳动
- 频谱颜色默认跟随当前主题，也支持自定义颜色并可一键恢复主题色
- Windows 频谱改用本机 Core Audio 扬声器峰值监听，绕过新版 Electron 对页面进程系统音频授权的限制
- 提高静止音条的高度、亮度和玻璃底板对比度，并新增“重新连接”入口
- 移除频谱玻璃区域内隐约可见的水平基线
- 新增柔光音柱、镜像脉冲、圆点声波与分段均衡器四种频谱样式
- 新增音频响应阈值滑块，支持在灵敏跳动和平缓响应之间调整，并锁定最大显示高度
- 频谱容器改为完全透明，移除玻璃底色、阴影与背景模糊，只保留音条本身
- 横幅左右切换键缩小并弱化玻璃边缘，新增悬停显现与按压下沉反馈
- 横幅切换键取消圆形底衬，改为实心柔光小箭头；圆点导航同步缩小并加入当前项光晕
- 横幅导航整体重新放大，切换箭头改为播放器风格的自绘圆角胖三角，圆点与当前项光标同步增大

## 1.10.13 — 2026-08-06

### 排版调整

- 人生进度天数卷轴与“已经走过／天”按底边水平对齐，并适当放大天数数字
- 连接体检说明删除“点击查看”，只保留两个指标之间的统计关系

## 1.10.12 — 2026-08-06

### 信息调整

- 移除连接体检中的“孤岛笔记”指标与相关数据计算
- “连接最多”改为“总关联最多”，“向外延伸”改为“主动引用最多”
- 标题旁明确说明“总关联＝被引用＋主动引用”，减少两个指标之间的理解成本

## 1.10.11 — 2026-08-06

### 交互调整

- 右上角按钮改为日期查看与跳转入口，点击打开液态玻璃月历
- 底部 MagicRings 动态按钮改为回到今天，复用轮盘和天数卷轴的惯性回归动画
- 已处于今天时弱化并停用底部返回入口；离开今天后恢复交互反馈

## 1.10.10 — 2026-08-06

### 视觉调整

- 弱化动态日期入口：缩小六层光环范围、降低默认透明度与光晕，并放慢循环节奏
- 按钮仅在悬停或日历打开时适度显现，静止浏览时退回环境装饰层级

## 1.10.9 — 2026-08-06

### 设计修正

- 日期跳转入口恢复为参考 MagicRings 的六层动态断续光环，中间不再显示日历图标
- 光环使用错峰旋转、周期扩散衰减、悬停放大和点击加速反馈，并跟随当前主题色
- 动效以原生 CSS 实现，避免为单个按钮引入常驻 WebGL 与 Three.js 渲染负担

## 1.10.8 — 2026-08-06

### 恢复与改进

- 恢复人生日期轮盘底部的日期跳转按钮，点击可打开液态玻璃月历并定位指定日期
- 保留点击轮盘中央日期文字打开月历的交互，两个入口共享相同的开关与无障碍状态
- 日期按钮改为低干扰的正圆玻璃样式，并加入克制的双层呼吸环悬停反馈

## 1.10.7 — 2026-08-06

### 改进

- 圆形标记文字比例改为接近 iPhone 设置页默认头像的留白关系，不再紧贴圆形边缘
- 标记默认使用苹方粗体；设置页新增本地字体名称选项，可自由切换电脑中已安装的字体

## 1.10.6 — 2026-08-06

### 改进

- 圆形标记文字改为按内容自适应：单字、双字和双拉丁字符分别使用接近圆形内缘的字号与字宽

## 1.10.5 — 2026-08-06

### 改进

- 放大人生进度左侧的圆形标记，增强圆形轮廓、玻璃高光与文字辨识度
- 设置页新增圆形标记文字颜色选择器，可随时恢复为自动跟随当前主题

## 1.10.4 — 2026-08-06

### 新增与改进

- 人生进度离开今天后，右上角会按需浮现低干扰的“今天”按钮，停留在今天时自动隐藏
- 点击“今天”后，日期轮盘以先快后慢的惯性轨迹回归，人生天数卷轴同步滚动，不再瞬间跳回
- 回归期间加入旋转状态反馈，并允许滚轮或拖拽随时接管动画

## 1.10.3 — 2026-08-06

### 改进

- 移除人生仪表盘底部的日历图标与环形按钮；点击中央日期文字即可打开日期定位窗
- 人生天数改为逐位数字卷轴，未变化的数字保持静止，只滚动发生变化的位数
- 数字卷轴支持连续目标重定向、机械进位延迟和惯性缓动，快速滑动时不再闪回
- 数字窗口上下增加渐进高斯模糊，避免滚入滚出时被边缘硬切

## 1.10.2 — 2026-08-06

### 修正与改进

- 仪表盘日期节点改为固定宽高的正圆，强制覆盖系统按钮的椭圆阴影和背景
- 放大人生模块标题与天数信息；天数随中央选中日期同步变化，并以老虎机式上下数字滚动过渡
- 修正主页昼夜与刷新按钮在亮色模式下仍显示深黑的问题
- 提升日历浮层在亮暗模式下的文字、星期、禁用日期、选择框和日期按钮对比度

## 1.10.1 — 2026-08-06

### 修正与改进

- 日期日历改为窗口顶层浮层，打开时独立降低并模糊主页背景，解决与仪表盘内容重叠的问题
- 提高日历玻璃层的不透明度、模糊强度和阴影层级，确保亮暗主题下内容清晰
- 移除仪表盘上方装饰弧线和滚轮提示文字
- 日期入口由显眼的日期矩形改为低对比环形图标按钮，加入 Magic Rings 风格的呼吸扩散与点击脉冲

## 1.10.0 — 2026-08-06

### 新增与改进

- 删除人生模块底部的日记预览条，日期笔记仍可通过选中日期直接打开
- 日期轴升级为半圆科幻仪表盘：日期与刻度共同沿弧线转动，中央刻度缓动增长，两侧逐步缩短并高斯模糊
- 新增液态玻璃日期定位窗，支持年月切换、完整月历选日、日记日期提示和弹性开合动画
- 日期定位范围自动限制在今天与出生日期（未设置时为可回看范围）之间

## 1.9.4 — 2026-08-06

### 改进

- 左右面板的底部功能框改为弹性填充并对齐底边，窗口缩放时保持一致的底部留白
- 日期读数指示器移到数字下方，改为中央长刻度与两侧弧形渐模糊刻度，不再遮挡日期
- 默认始终由今天对准中央刻度；左侧显示未来日期，但交互边界锁定在今天并带阻尼回弹

## 1.9.3 — 2026-08-06

### 改进

- 人生日期轴改为固定称重秤式指针：日期带在指针下滑动，进入中央刻度的日期高亮
- 热力图面板新增“待办拾取”，汇总今日笔记之外散落在全库中的未完成任务并可直达来源
- 待办区域根据左右面板高度差自动伸展，减少宽窗口下无意义的留白

## 1.9.2 — 2026-08-06

### 修正与改进

- 修正亮色模式中日期节点、日记预览、最高记录和数据来源行被系统按钮样式覆盖成深灰的问题
- 数据指标展开后显示完整结果，并在固定高度区域内滚动浏览；各指标继续保持自己的排序规则
- 人生日期轴的中央圆环改为液态玻璃指针时钟，指针会随选中日期平滑变化

## 1.9.1 — 2026-08-06

### 改进

- 暗色模式的卡片与空热力格改用对应主题的低饱和色，不再出现突兀的通用深灰
- “重逢一篇”替换为“连接体检”，展示连接最多、向外延伸和孤岛笔记，并可直达对应笔记
- 扩大当日笔记固定阅读区，压缩人生日期回看区的视觉占比
- 人生模块标题与圆形标记支持在设置页中自定义
- 移除寿命预期、百分比和主页生日按钮，只保留真实的已走过天数与日期回看

## 1.9.0 — 2026-08-06

### 改进

- 取消封面自动缩放，改为缓慢纵向取景与可记忆的上下拖拽位置
- 缩小封面笔记详情，加入更克制的玻璃边缘与交互提示
- 当日笔记改为完整 Markdown 滚动阅读，不再按字数显示省略号
- 当日阅读窗口上下两侧均加入渐进模糊过渡
- 当日正文与关联笔记区域调整为 5:1
- 用“重逢一篇”替换重复的最近写作列表，支持滚轮、拖拽、键盘选择与轻柔刻度声
- 修正空日记状态的面板留白及旧笔记预览文字被切割的问题
- 将当日笔记改为固定高度的内嵌阅读器，长短正文不再改变主页结构
- 新增“人生进度”日期齿轮：可回拨过去日期、有笔记日期高亮、悬停预览并直达原文
- 移除旧笔记滚轮中央的矩形框与明暗底色，让选项自然融入昼夜背景
- 为动态效果补充无障碍降级，并保持零新增依赖

## 1.8.0 — 2026-07-29

首个公开版本。

### 新增

- 自适应主页布局与昼夜模式
- 多图横向轮播、关联笔记跳转与封面日期玻璃卡片
- 自然渐变、渐进模糊、悬停与轻拟物动效
- 可展开并追溯来源的全库数据指标
- 支持 Markdown 渲染的当日笔记预览
- 26 周写作热力图、日期预览与笔记直达
- 多套可读性优先的配色主题
- 头像、标题、数据口径、显示行数与轮播时长等设置
- 本地数据读取，无额外插件依赖
