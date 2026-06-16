# 我的桌面 · my-desk

仿 macOS 桌面的个人网站（React + Vite + TypeScript + Tailwind）。P0：登录 → 桌面外壳 → 窗口系统 → 读书笔记 / AI 日报 / PDF。

## 开发

```bash
npm install
npm run dev      # 本地预览
npm run build    # 产物在 dist/
npm run preview  # 预览构建产物
```

## 怎么改内容（无需懂代码）

| 想改什么 | 改哪 |
|---|---|
| 名字 / 壁纸 / 头像 | `src/config/site.ts`（路径指向 `public/`） |
| 桌面图标 & 文件夹内容 | `src/config/desktopItems.ts` |
| Dock 图标 | `src/config/dockApps.ts` |
| AI 日报数据源 | `src/config/feed.ts` |

### 读书笔记
把 `.md` 放进 `public/notes/`，再在 `src/config/desktopItems.ts` 的 `notes` 文件夹里加一条 `{ kind:'note', label, file }`。

### AI 报告 PDF
把 `.pdf` 放进 `public/pdfs/`，在 `reports` 文件夹里加一条 `{ kind:'pdf', label, pdf }`。
（`public/pdfs/sample.pdf` 是占位，可删。）

### AI 日报
全自动：前端直接 `fetch` `src/config/feed.ts` 里的远程 `feed.json`，显示当日。无需手动维护。

## 待替换的占位素材

- 壁纸：现用 CSS 渐变兜底。把图放进 `public/wallpaper/`，在 `site.ts` 填 `wallpaper`。
- 头像：现用 SVG 占位。把图放进 `public/`，在 `site.ts` 填 `avatar`。
- Dock / 图标：自制 SVG（见 `src/lib/icons.tsx`），不含苹果 IP。

## 部署

- **Vercel / Netlify**：导入仓库，框架选 Vite，`base` 保持 `/`。
- **GitHub Pages**：把 `vite.config.ts` 的 `base` 改成 `'/<仓库名>/'` 再 build。

## 范围

P0 已做：登录、桌面外壳（菜单栏/Dock/组件）、窗口（开关/拖动/多窗/置顶）、读书笔记、AI 日报、PDF。
P1（未做）：快捷方式外链、相册、待办/每日动态、AI 日报历史归档。
P2：Dock 放大、深色模式等打磨。
