# AGENTS.md

Repository instructions for coding agents. **Talks** is 金控集团 AI 架构讨论文档集. Every page is a single static HTML file with inline CSS and JS; there is no package manager, bundler, or build step. Open any `.html` directly in a browser.

## Read first

- Visual rules: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). Read it before changing typography, color, layout, theme, responsive behavior, motion, or print styles.
- Current document list: [README.md](README.md). README holds one current summary per document; Git commits are the changelog.

## Document types

### 1. Scrolling documents — `AI-Engineering.html`, `ai_understanding_tool.html`

Top-to-bottom reading flow with cards, tables, and flow diagrams. Scroll-triggered entrance animation uses IntersectionObserver.

### 2. Architecture diagrams — `AI-SE.html`, `AI-Architecture.html`

A large hand-crafted inline SVG diagram (1200–1300px wide), followed by 2–4 columns of info cards. SVG colors switch by theme through `data-*` attributes; glow uses `feGaussianBlur` sparingly.

### 3. Slide decks — `AI-Audit-PPT.html`, `workflow-to-agent.html`, `digital-labor.html`, `e-work-year-review.html`

- **`AI-Audit-PPT.html`**: full-screen slides with keyboard/scroll/touch navigation and slide dots; `B` toggles low-power mode. Its serif CJK font stack is intentional.
- **`workflow-to-agent.html`**: single-page responsive slide, fixed light theme.
- **`digital-labor.html`**: full-screen scroll-snap slides, fixed family Ⅲ palette, keyboard/wheel/touch navigation.
- **`e-work-year-review.html`**: fixed-position slides, fixed family Ⅲ palette, keyboard/wheel/touch/dots/prev-next navigation; in-slide scrolling on narrow screens.

### 4. Index and fixed-theme single pages — `e-work-intro.html`, `index.html`

`e-work-intro.html` uses the family Ⅲ sticky-nav/footer shell. `index.html` is the document index and uses the four-theme family Ⅰ.

## Adding or changing a document

1. Keep all CSS and JS inline in the `.html` file. The only permitted external dependency is Google Fonts for Latin/numeric fonts; never request a CJK web font.
2. Reuse an existing palette family from [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md); do not invent a palette. New pages default to a fixed theme; only `index.html`, `AI-SE.html`, and `AI-Architecture.html` use the four-theme system.
3. Put images in `Images/` with a capital `I`. Always set `width` and `height`, prefer WebP, and keep diagrams under ~500KB.
4. Add the document to both `index.html` and `README.md` with the same one-line current summary. README has no dated changelog.
5. For visual changes, run the computed-font and geometry checks described in [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md); do not use pixel-diff comparison.

## History

Git commits are the changelog. Keep longer rationale in commit messages rather than README.
