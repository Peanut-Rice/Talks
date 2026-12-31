# SVG 组件约定（设计时复用）

> 决策记录：组件化采用**设计时复用**方案——不引入运行时 JS 注入（原 `components/svg-components.js` 方案取消）。
> 每张 SVG 自包含：公共样式写在各自 `<defs><style>`，通过设计时复制与统一规范保持一致，保证"原生 SVG、可编辑、零依赖、离线可开"。

## 1. 标准组件清单（绘制约定）

| 组件 | 约定 |
|---|---|
| Header | 顶部 10px 主题色条 + 编号徽章（72×72 rx14）+ 英文标题 33px + 中文/定义行 |
| Section | 白底圆角容器 `rx12` + `#dde4ec` 描边 + 20px 深蓝区域标题 |
| FlowNode | 圆角矩形 rx10，浅色填充 + 语义色 2px 描边，标题 16px + 副题 13px |
| Arrow | 统一 `<marker>` 箭头，灰 `#64748b`；反馈/异步用虚线 |
| Actor | 白底灰描边节点（用户、客户端等外部对象） |
| Database / ModelBlock / ToolBlock | 按语义色区分的 FlowNode 变体（青绿/蓝/橙） |
| DecisionNode | 菱形，深蓝描边，"是/否"分支标注 |
| StateNode | 时间线上的圆角节点 + Checkpoint 用青绿加粗 |
| KeyPoint | 米黄底提示框（`#fdf9ec`/`#d9c48a`），用于"边界说明/要点" |
| Summary | 底部主题色条 + 白色居中总结句 |

## 2. 复用方式

- **跨文件**：复制标准 `<defs><style>` 块（各类名与字号已统一；主题色由各图自行设定），保证视觉一致
- **文件内**：公共箭头用 `<defs><marker>`；重复节点当前以独立 `<rect>/<text>` 绘制，不依赖 `<symbol>/<use>`
- **id / class 规范**：语义化 ID（如 `id="header"`、`id="diagram"`、`id="mechanism"`）；
  多张 SVG 进入同一 HTML 时，由 `tools/build.py` 给每张图的**全部** id、class 和 marker 引用加文件前缀（如 `header` → `c01-header`、`ar` → `c01-ar`）

## 3. 可编辑性要求

- 每个功能区域独立 `<g>` 分组并命名
- 关键节点保留独立元素，文字保持 `<text>` 可编辑
- 每张 SVG 提供 `<title>`、`<desc>`、`role="img"` 与 `aria-labelledby`
- XML 结构规范（已通过 `xml.dom.minidom` 全量校验）
