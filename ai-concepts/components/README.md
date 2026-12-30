# SVG 组件库

[`svg-components.js`](svg-components.js) 是 20 张知识图共享的组件层。它不依赖 DOM 或 npm 包，用纯字符串输出原生 SVG 元素，因此可以同时在 Node 构建脚本和浏览器中使用。

## 基本用法

```js
const S = require("./components/svg-components.js");

const body = S.diagramGroup(
  "diagram-example",
  "输入经过一个处理节点，输出结果",
  [
    S.flowNode({ x: 84, y: 270, w: 200, h: 74, title: "输入", sub: "原始文本", tone: "blue" }),
    S.arrow(284, 307, 372, 307, { color: "blue" }),
    S.flowNode({ x: 376, y: 270, w: 200, h: 74, title: "输出", sub: "Token 序列", tone: "green" })
  ].join("")
);

const svg = S.renderGraph(
  {
    no: "21",
    en: "Example",
    cn: "示例",
    definition: "一句话定义。",
    partInfo: S.PARTS[0],
    mechanism: [
      { stage: "输入", text: "原始数据" },
      { stage: "处理", text: "处理步骤" },
      { stage: "输出", text: "结果" }
    ],
    application: { text: "示例应用。", chips: ["场景 A", "场景 B"] },
    insights: [
      { lead: "要点一", text: "支持句。" },
      { lead: "要点二", text: "支持句。" },
      { lead: "要点三", text: "支持句。" }
    ],
    summary: "一句话总结。"
  },
  body
);
```

`renderGraph(meta, body)` 会补齐 Header、ConceptCard、工作机制、实际应用、关键认知与 Summary，并替换 `__UID__` 为概念编号，使 marker 与 pattern 的 id 在每张图中唯一。

## 命名组件

| 设计规范名称 | JS 函数 | 说明 |
|---|---|---|
| Header | `header(meta)` | 编号、主题、英文 / 中文标题、定义与底部分隔线 |
| ConceptCard | `conceptCard(body, uid)` | 左侧「核心原理」面板与外层卡片 |
| FlowNode | `flowNode(options)` | 圆角流程节点，含标题、可选副标题与 tone |
| Arrow | `arrow(x1, y1, x2, y2, options)` | 带方向箭头 marker 的连接线；也支持自定义 `d` 路径 |
| DiagramGroup | `diagramGroup(id, label, content)` | 图解分组的 `<g>`，带 `aria-label` |
| KeyPoint | `keyPoint({ index, cy, lead, text })` | 关键认知的编号、标题与说明 |
| Summary | `summary(meta)` | 底部深色一句话总结带 |

“标准外壳”内部还提供 `mechanismCard`、`applicationCard`、`insightsCard`，通常不需要单独调用。`Header`、`ConceptCard`、`FlowNode`、`Arrow`、`DiagramGroup`、`KeyPoint`、`Summary` 也以 PascalCase 别名导出，便于与设计规范一一对应。

## 常用 API

### 基础图元

```js
S.rect(x, y, width, height, { rx, fill, stroke, sw, dash });
S.circle(cx, cy, r, { fill, stroke, sw });
S.line(x1, y1, x2, y2, { stroke, width, dash });
S.txt(x, y, "文本", "tiny", { anchor: "middle", fill: "#475569", size: 10.5 });
S.multiline(x, y, "第一行\n第二行", "tiny", { lineHeight: 15 });
S.chip(x, y, "标签", { fill, stroke, color, width, height });
```

文本通过 `<text>` / `<tspan>` 输出；`fill`、`size`、`weight` 等参数会写入内联样式，因此可以覆盖共享 CSS 类。

### FlowNode

```js
S.flowNode({
  x: 84, y: 270, w: 220, h: 80,
  title: "向量检索",
  sub: "Embedding · Top-k",
  tone: "cyan",              // blue / primary / ink / cyan / green / amber / red / gray
  titleSize: 13,
  subSize: 10.5,
  rx: 12
});
```

### Arrow

```js
S.arrow(84, 310, 220, 310, { color: "blue", width: 1.8 });
S.arrow(704, 262, 329, 258, {
  d: "M 704 262 L 704 236 L 329 236 L 329 258",
  color: "amber",
  dash: "5 4"
});
```

颜色键包括 `blue`、`cyan`、`amber`、`green`、`red`、`muted`、`ink`。所有 marker 与点阵 pattern 的 id 使用 `__UID__` 占位符，在 `renderGraph` 中替换为概念编号。

### KeyPoint

```js
S.keyPoint({
  index: 1,
  cy: 631,
  lead: "Token ≠ 词",
  text: "一个 Token 可以是字、子词、词或符号。"
});
```

### 主题与色板

```js
S.PARTS[0]; // { id, roman, title, en, short, color, soft, border, ink, description }
S.T;       // 共享色板
S.CSS;     // 共享 SVG 内联样式
```

## 约定

- 每张图始终是 `viewBox="0 0 1600 900"`；不要改变画布比例。
- 节点坐标使用 1600 × 900 的用户单位；左侧核心面板内的安全区域约为 `x=64–1052, y=220–730`。
- 正文与标签保留为 `<text>`；不要为了“路径化”把所有文字转为路径。
- 箭头使用 marker；同一条连接线的颜色与语义保持一致。
- 图解分组应带唯一 `id` 与可读的 `aria-label`。
- 不引入位图、`foreignObject`、在线图标、外部 CSS 或脚本。
- 示例数据必须明确标注“示意”，不要把示意数值当成真实技术参数。

完整的外壳结构与版式说明见 [`../DESIGN-SPEC.md`](../DESIGN-SPEC.md)。
