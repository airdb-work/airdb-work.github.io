# airdb work

airdb work 是公开的前端工作台首页。访客无需登录即可浏览和体验三组内置示例。当前示例不处理真实用户数据，也不连接 AI 或后端。

## 本地运行

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm test
pnpm check:site
pnpm preview
```

- `/`：英文；`/zh-cn/`：简体中文。
- 新入口在 `work/src/`，静态资源在 `work/public/`，发布产物在 `dist/`。
- 旧网站留在原有的 `src/`、`public/` 和 `astro.config.mjs`，不打包到这个首页，也没有删除。需要构建旧站时用 `pnpm build:legacy`，产物单独放到 `dist-legacy/`。旧项目的许可证保留。
- 默认 canonical 为 `https://airdb-work.github.io`，自定义域名确认后可用环境变量 `AIRDB_WORK_SITE_URL` 覆盖。没有修改 DNS 或设置 CNAME。
- 目标 GitHub 仓库的 GitHub Pages 发布来源选 GitHub Actions，再手动运行发布工作流。工作流只允许在 `airdb-work/airdb-work.github.io` 发布，避免误推到旧站。

## Attribution

The inherited site was originally based on [ScrewFast](https://github.com/mearashadowfax/ScrewFast) by Emil Gulamov. See [LICENSE](LICENSE).
