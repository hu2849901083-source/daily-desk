# Publishing / 发布流程

## English

1. Keep the repository public, with `main` as the default branch and Issues enabled. Keep `README.md`, `LICENSE`, `manifest.json`, and `versions.json` at its root.
2. Keep the ID `alex-desk` stable. The public name is **Daily Desk**. Do not publish language-specific duplicates.
3. Every release must increment the version in `manifest.json`, `package.json`, `package-lock.json`, and `versions.json`. Update release notes and the changelog.
4. Run `npm ci`, `npm run build`, and `npm run check`. Test installation with only the three runtime files in a clean vault. Check English/Chinese after restart, custom-text preservation, light/dark layouts, task writeback and audio cleanup.
5. Commit the source, built files, documentation and approved screenshots. Never commit personal `data.json`, notes, private image originals, `node_modules`, or `dist`.
6. Push a tag that exactly matches the manifest version, **without a v prefix**:

~~~bash
git tag 1.10.24
git push origin 1.10.24
~~~

The included workflow installs locked dependencies, builds, runs tests, produces build attestations and creates a draft release from `dist/release/`. Verify its three individual assets, then publish the draft. Never replace them with files from an older local build. The workflow does not submit the plugin to the store.

If Git push is unavailable, upload the changed source files through GitHub first. On the default branch, open **Actions → 发布社区插件 → Run workflow**. This reads the manifest version, validates or creates its tag at the selected commit, and creates the same attested draft. Existing tags pointing elsewhere and existing releases are refused, not overwritten. A downloadable three-file artifact is also saved by the workflow.

7. For first submission, use [community.obsidian.md](https://community.obsidian.md), connect your GitHub account and add the verified repository. Follow the current form and [official submission guide](https://docs.obsidian.md/plugins/releasing/submit-plugin). Use [COMMUNITY_SUBMISSION.md](COMMUNITY_SUBMISSION.md) as the supporting material.
8. Address reviewer feedback with a new patch version rather than replacing a published release. Subsequent updates use the same plugin ID and repository.

For the separate store repository, copy the clean source into `daily-desk`, update repository links and publish there before submitting. Keep the old repository as historical distribution; do not register a second language copy.

## 简体中文

1. 仓库保持公开，默认分支使用 `main`，开启 Issues。根目录保留 `README.md`、`LICENSE`、`manifest.json` 和 `versions.json`。
2. ID 固定为 `alex-desk`，对外名称为 **Daily Desk**，不按语言重复上架。
3. 每次修改都提升版本，同步更新上述清单、包信息、版本映射、更新记录和发布说明。
4. 执行 `npm ci`、`npm run build`、`npm run check`。使用干净仓库仅安装三个运行文件，测试中英切换重启、自定义文案保留、明暗主题、待办回写和音频清理。
5. 提交源码、构建文件、文档和确认公开的截图。不提交个人 `data.json`、笔记、私人图片原图、依赖目录或打包目录。
6. 推送与清单版本完全一致的标签，例如上面的 `1.10.24`，**不加 v**。自动流程从 `dist/release/` 生成构建证明和发布草稿；确认三个独立附件齐全后再发布，不要用旧的本地附件替换。这个流程不会自动提交商店审核。
7. 首次上架时登录 [community.obsidian.md](https://community.obsidian.md)，绑定 GitHub 账户，按当时的表单添加核对后的仓库。参照[官方提交说明](https://docs.obsidian.md/plugins/releasing/submit-plugin)与本项目的[上架资料](COMMUNITY_SUBMISSION.md)。
8. 收到审核反馈后发布新的补丁版本，不覆盖已发布版本。后续更新保持同一个 ID 和仓库。

专用商店仓库使用 `daily-desk`，复制干净源码并更新仓库链接，发布 Release 后再提交。旧仓库保留为历史分发渠道，不另建语言重复条目。

Git 推送不可用时，先通过网页上传修改的源码，再在默认分支的 **Actions → 发布社区插件 → Run workflow** 启动。流程读取清单版本，核对或创建指向所选提交的标签，再生成带来源证明的发布草稿，同时保存可下载的三个构建附件。若已有标签指向其他提交或已有同版本 Release，流程会停止，不会覆盖。
