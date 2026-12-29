# DESIGN-SYSTEM.md — Talks 文档视觉规范

> 本仓库实际在用的视觉规则。改字体、配色、布局、响应式、动效或打印前先读本文。
> 工程约定见 [AGENTS.md](AGENTS.md)；当前文档清单见 [README.md](README.md)。

## 1. 三条不可协商的原则

### 1.1 中文一律用系统字体

中文正文与标题使用系统 CJK 字体（`PingFang SC` / `Microsoft YaHei`），不下载中文网页字体。Google Fonts 的 Noto Sans SC 按 unicode-range 分成 404 个子集，少量文字便会产生 MB 级下载；系统字体的质量在正常阅读尺寸下足够。移除中文网页字体并非零变化，但这一代价可接受。

判定：全文不得出现 `family=Noto+Sans+SC` 或 `family=Noto+Serif+SC` 的网络请求。唯一例外见 §5.1。

### 1.2 拉丁字母与数字用等宽字体，中文用无衬线

```css
--mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
--sans: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Segoe UI", sans-serif;
```

**不要把中文放进 `--mono`。** JetBrains Mono 没有 CJK 字形，中文会由浏览器回退渲染，导致字重与正文不一致。含中文的微标签改用 `--label` / `--sans`；`Noto Sans SC` 只作为本地回退名，不发起网络请求。

### 1.3 用几何检测验证，不用逐像素对照

文本页叠加异步网页字体后，同一文件两次渲染也可能不同，逐像素对照不适合本仓库。修改视觉后按以下顺序检查：

1. **计算字体**：`getComputedStyle(el).fontFamily` 的首个字体是否符合预期。
2. **几何**：无横向滚动、无意外裁切；全屏幻灯在窄屏允许设计内的页内容器滚动。
3. **截图**：只在需要确认观感时使用。

## 2. 配色家族

| 族 | 文档 | 画布 | 主强调色 | 次强调色 |
|---|---|---|---|---|
| **Ⅰ 深空青（4 主题）** | [`index.html`](index.html)、[`AI-SE.html`](AI-SE.html)、[`AI-Architecture.html`](AI-Architecture.html) | `#020617` 深空 / `#f8fafc` 亮白 / `#fef7ed` 暖阳 / `#f0f4f8` 冷杉 | `#22d3ee` cyan（Dark） | `#f59e0b` amber |
| **Ⅱ 浅板岩青绿** | [`workflow-to-agent.html`](workflow-to-agent.html)、[`AI-Engineering.html`](AI-Engineering.html) | `#f4f2ef` 暖灰 | `#2d9d73` teal | `#4a85a8` slate blue |
| **Ⅲ 暖白墨绿金** | [`e-work-intro.html`](e-work-intro.html)、[`digital-labor.html`](digital-labor.html)、[`e-work-year-review.html`](e-work-year-review.html) | `#f7f5f0` 暖白 | `#1f4438` 深墨绿 | `#b8860b` 琥珀金 |
| **Ⅳ 冷灰蓝（固定主题）** | [`ai_understanding_tool.html`](ai_understanding_tool.html) | `#f5f7fb` 冷灰蓝 | `#3d4ed8` 靛蓝 | `#eef2ff` 淡紫 |

四族均已 token 化。新文档复用现有族，不新开色板；主强调色只用于数据、连接与关键路径，次强调色只用于阈值、警示与次级状态。

四主题仅用于 `index.html`、`AI-SE.html`、`AI-Architecture.html`。`dark` 由 `:root` 承担，没有 `[data-theme="dark"]`；族 Ⅰ 的完整 token 与切换逻辑以 `index.html` 的 `:root` / `[data-theme]` 块和脚本为准。主题写入 `localStorage['talks.theme']` 并在首屏前恢复；新文档默认固定主题。

## 3. 排版细节

- **微标签**：拉丁与数字用 `--mono`、11px、字距 `.08em`、大写，透明度 `.55–.75`；章节号可用 `.18em–.3em`。含中文时改用 `--label` / `--sans`，字号与字距规则保留。
- **数字**：指标、编号与进度值统一使用 `font-variant-numeric: tabular-nums`。
- **中文标题**：字距收紧至 `letter-spacing: -.02em` 左右。

## 4. 形状、间距、动效与响应式

- **卡片**：新文档使用 1px 发丝线、零卡片阴影。圆角沿用所在族：Ⅱ 12px、Ⅲ 14px、Ⅳ 16px（内层 12px）；单页 14–20px；索引使用 flush 列表。
- **间距**：沿用所在文档的节奏，不跨文档重排。
- **入场动效**：只做 `translateY(12–24px)` + `opacity`，不做扫描线、故障字等装饰效果。索引按整块列表入场；学习笔记只保留 0.2s 级交互过渡。
- **静态回退**：无 JS 时正文必须全部可见，入场与滚动动画不得把内容留在隐藏状态。
- **减动效**：所有动画支持 `prefers-reduced-motion: reduce`；需要覆盖的 pulse 规则写在样式表末尾。
- **响应式**：桌面优先，断点按文档自选、不统一。移动导航不得整体 `display:none`，给 section 配 `scroll-margin-top`。
- **打印**：有吸顶 / 固定界面或交互 UI 的页面在 `@media print` 中隐藏 UI；幻灯片恢复静态流、逐页分页，并强制 `.reveal` 可见。

## 5. 例外

### 5.1 AI-Audit-PPT 保留中文网页字体

[`AI-Audit-PPT.html`](AI-Audit-PPT.html) 请求 `Playfair Display + Source Serif 4 + IBM Plex Mono + Noto Serif SC + Noto Sans SC`，中文衬线（`Noto Serif SC`）是该文档的印刷级排版核心。这是刻意保留的，不要移除；它也是唯一使用衬线字体的文档。

### 5.2 AI-SE / AI-Architecture 无响应式断点

[`AI-SE.html`](AI-SE.html) 与 [`AI-Architecture.html`](AI-Architecture.html) 不设 `max-width` 断点：内联 SVG 通过 `max-width:100%` 缩放，容器保持 `min-width:1200px`，手机上可横向拖动。
