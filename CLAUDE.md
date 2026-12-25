# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Identity

**Talks** — 金控集团 AI 架构讨论文档集。所有文件为纯静态 HTML，内联 CSS/JS，无构建步骤，直接用浏览器打开即可阅读。

**视觉规范见 [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md)** — 字体归属、配色家族、微标签、验证方法都在那里。改视觉前先读它。
[`DESIGN.md`](DESIGN.md) 是**外部风格参考（Pirsch Analytics）**，其 token 在本仓库零使用，不要当成规范。

## Document Types and Their Conventions

This repo contains four kinds of HTML documents:

### 1. Scrolling Documents — `AI-Engineering.html`, `ai_understanding_tool.html`, `ai-2027-plan.html`
Standard top-to-bottom reading flow. Sections with grid cards, tables, or flow diagrams. Scroll-triggered animations via IntersectionObserver (must have a no-JS fallback: if `IntersectionObserver` is absent, reveal all elements).

### 2. Architecture Diagrams — `AI-SE.html`, `AI-Architecture.html`
Centerpiece is a large hand-crafted inline SVG diagram (1200–1300px wide). Below the SVG: info cards in a 2–4 column grid. SVG uses `data-*` attributes for theme-aware color switching; glow via `feGaussianBlur` (`stdDeviation` 2–3, key paths only). **These two documents have no responsive breakpoints** — the diagram scales via `max-width:100%` on the SVG, and `.diagram-container svg` keeps `min-width:1200px`.

### 3. Slide Decks — `AI-Audit-PPT.html`, `workflow-to-agent.html`, `digital-labor.html`, `e-work-year-review.html`
- **`AI-Audit-PPT.html`**: 13 full-screen slides, keyboard/scroll/touch navigation, dual WebGL canvas backgrounds, Motion library, slide dots. Press `B` for low-power mode. Uses a serif stack on purpose — see DESIGN-SYSTEM.md §6.
- **`workflow-to-agent.html`**: Single-page responsive slide, two-column on desktop. Fixed light theme.
- **`digital-labor.html`**: 20 full-screen scroll-snap slides, fixed family Ⅲ, keyboard/wheel/touch navigation; cover carries the title only; public-forum version with no Q&A and no speaker script; print/no-JS/short-screen fallbacks included.
- **`e-work-year-review.html`**: 16 fixed-position slides, fixed family Ⅲ, keyboard/wheel/touch/dots/prev-next navigation; six-layer memory table collapses into labelled cards ≤640px; print, reduced-motion, no-JS and in-slide scrolling fallbacks included.

### 4. Index & Fixed-Theme Single Pages — `e-work-intro.html`, `digital-employee.html`, `index.html`
The two family-Ⅲ pages have fixed palettes and share one sticky-nav/footer shell (`e-work-intro.html` = manual, `digital-employee.html` = long-form note). `ai-2027-plan.html` is type A but **reuses the same 族 Ⅲ shell** — when changing that shell, change all three. `digital-labor.html` reuses the 族 Ⅲ palette but has its own slide shell. `index.html` is the document index and, exceptionally, uses the 4-theme family Ⅰ.

## Theme System

**Only 3 of 12 documents** use the 4-theme system: `index.html`, `AI-SE.html`, `AI-Architecture.html`. Toggled via `<html data-theme="dark|light|warm|cool">`; the circular color buttons top-right are the standard UI.

| Theme | `--bg` |
|-------|--------|
| dark | `#020617` deep navy |
| light | `#f8fafc` off-white |
| warm | `#fef7ed` cream |
| cool | `#f0f4f8` light gray-blue |

**`dark` is implemented in `:root` — there is no `[data-theme="dark"]` selector.** Copy the `:root` / `[data-theme]` blocks and switcher JS from `index.html`.

**Do not add the 4-theme system to new documents by default.** The newer documents are deliberately fixed-theme; prefer reusing an existing palette family over opening a new one (DESIGN-SYSTEM.md §3).

## Adding a New Document

1. Create `topic-name.html` with all CSS/JS inline. **Only permitted external dependency is Google Fonts, and only for Latin/numeric fonts** — never request a CJK web font (`Noto Sans SC` / `Noto Serif SC`), see DESIGN-SYSTEM.md §1.1.
2. Reuse an existing palette family: Ⅰ deep-space cyan, Ⅱ warm gray / teal, Ⅲ warm white / ink green / gold, Ⅳ cool gray-blue. Don't invent a new palette.
3. Reference images with relative paths: `Images/filename.png` — **capital `I`**. GitHub Pages is case-sensitive; lowercase `images/` silently works on Windows and 404s in production.
4. Add an entry to **both** `index.html` (file-card in the list) and `README.md` (文档索引 + 更新日志).
5. Images go in `Images/` — prefer WebP for diagrams and keep files under ~500KB (`Workflow vs Agent.png` was 1.2MB; it is now `workflow-vs-agent.webp` at 117KB, same 1197×1089). Always set `width`/`height` so the figure cannot shift layout.

## Fonts

Chinese is **never** fetched as a web font — multi-MB cost with no benefit over system CJK fonts. Latin and digits use a small monospace font.

| Role | Font | Documents |
|------|------|-----------|
| 中文正文/标题 | system CJK (`PingFang SC` / `Microsoft YaHei`) | all |
| 拉丁 + 数字 + 代码标签 | `JetBrains Mono` | index, AI-SE, AI-Architecture, AI-Engineering, ai_understanding_tool, e-work-intro, digital-employee, ai-2027-plan, digital-labor, e-work-year-review |
| 拉丁标题 | `DM Sans` | AI-Engineering, workflow-to-agent |
| 印刷级衬线（例外） | `Playfair Display` + `Source Serif 4` + `IBM Plex Mono` + `Noto Serif SC` + `Noto Sans SC` | AI-Audit-PPT only |

**Never put Chinese text in a `--mono` stack** — the monospace family has no CJK glyphs, so Chinese silently falls back and ends up with a mismatched weight. This has broken twice in this repo's history.

## Verification

After any visual change, verify with **computed-font assertions + geometry checks** (overflow / clipping / horizontal scroll) — **not** pixel-diff comparison. Text pages with async web fonts render non-deterministically; a same-file double render can differ. See DESIGN-SYSTEM.md §1.3 for the recorded misdiagnosis.

## Responsive Design

Desktop-first, with per-document breakpoints between 380 and 900 px (see DESIGN-SYSTEM.md §7 for the per-document table). The two architecture-diagram documents have no breakpoints at all. Documents with animation must honor `prefers-reduced-motion: reduce`. Documents with a sticky/fixed bar or interactive UI should provide `@media print` to hide it. Mobile navigation must not be hidden entirely — use a two-row scrollable strip or a drawer, and give sections `scroll-margin-top`.

## Static Site — No Build Step

There is no `package.json`, no bundler, no build scripts. Open any `.html` file directly in a browser. When modifying, edit the single file — all styles and scripts are inline.
