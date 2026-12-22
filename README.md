# 韩昌隆 · 个人博客

基于 Astro 5 构建的 Lex Fridman 风格极简纯文字博客（中英混排优化 + 低调暗色阅读切换），已配置 GitHub Pages 自动化构建部署。

- **线上地址**：`https://hancl777.github.io/blog/`
- **仓库地址**：`https://github.com/Hancl777/blog`

## 本地开发与预览

```powershell
cd E:\blog
pnpm install
pnpm dev
```

启动后访问 `http://localhost:4321/blog/` 即可本地预览。

## 发新文章

在 `src/content/posts/` 目录下新建 `.md` 文件（`category` 可选值：`security` / `systems` / `notes`）：

```markdown
---
title: "你的文章标题"
date: 2026-12-22
category: "security"
summary: "用一两句话概括核心观点，会显示在首页与归档页的深红摘要标签之后。"
---

## 第一节标题

文章正文使用标准 Markdown，二级与三级标题会自动生成顶部可折叠目录。
```

保存后提交并推送到 `main` 分支，GitHub Actions 会自动重新构建并发布到 `gh-pages` 分支：

```powershell
git add .
git commit -m "Add new post"
git push origin main
```

## 修改简介或后续添加照片

1. 编辑 `src/site.config.ts` 修改简介、研究重点、分类说明与联系方式。
2. 当前已关闭照片显示（`avatar: ''`）；后续想贴照片时，只需把照片放入 `public/avatar.jpg`，并将 `src/site.config.ts` 中的 `avatar` 改为 `'/avatar.jpg'` 即可自动显示。
