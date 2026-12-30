# AI 时代的 20 个基本概念：一图读懂

20 张 1600 × 900 的原生 SVG 知识图，加一个完全离线的静态展示页面。目标不是做一本技术教材，而是建立一套**图形化、可编辑、可核对**的 AI 技术认知体系：每张图先讲清原理，再讲处理流程与实际用途，最后收束到关键认知。

## 立即打开

直接双击 [`index.html`](index.html) 即可，无需服务器、构建步骤或网络。

- 首页：按四个主题展示 20 个概念，每张卡片带完整 SVG 预览。
- 阅读页：点击卡片进入单图；支持上一张 / 下一张、键盘 `←` `→`、下载 SVG、打开原图、全屏放大。
- 放大查看：全屏遮罩内支持缩放、拖动平移、滚轮缩放和「适应」；`Esc` 返回。
- 提交前校验：`node tools/validate.mjs`。

建议使用当前版本的 Chrome、Edge、Firefox 或 Safari（需要原生 `<dialog>`、`aspect-ratio` 等现代浏览器能力）。项目不请求任何 CDN、在线字体或远程图片。

## 内容结构

按四个主题、由浅入深组织，编号固定为 01–20：

| 编号 | 英文概念 | 中文名称 | 主题 |
|---|---|---|---|
| 01 | Tokenization | 分词与 Token 化 | 模型基础与运行机制 |
| 02 | Transformers | Transformer 架构 | 模型基础与运行机制 |
| 03 | Self-attention | 自注意力机制 | 模型基础与运行机制 |
| 04 | Embeddings | 向量嵌入 | 模型基础与运行机制 |
| 05 | Pretraining | 预训练 | 模型基础与运行机制 |
| 06 | Fine-tuning | 微调 | 模型基础与运行机制 |
| 07 | Inference | 模型推理 | 模型基础与运行机制 |
| 08 | Quantization | 模型量化 | 模型基础与运行机制 |
| 09 | Context Engineering | 上下文工程 | 知识与上下文工程 |
| 10 | Structured Outputs | 结构化输出 | 知识与上下文工程 |
| 11 | RAG | 检索增强生成 | 知识与上下文工程 |
| 12 | Hybrid Search and Reranking | 混合检索与重排序 | 知识与上下文工程 |
| 13 | Tool Calling | 工具调用 | 工具与 Agent 体系 |
| 14 | MCP | 模型上下文协议 | 工具与 Agent 体系 |
| 15 | Agent Orchestration | Agent 编排 | 工具与 Agent 体系 |
| 16 | Agent Memory | Agent 记忆 | 工具与 Agent 体系 |
| 17 | Model Routing | 模型路由 | 工具与 Agent 体系 |
| 18 | AI Evaluations | AI 评估 | 工程与安全治理 |
| 19 | AI Observability | AI 可观测性 | 工程与安全治理 |
| 20 | AI Security | AI 安全 | 工程与安全治理 |

> Agent Skills 不单列为第 21 个概念：主归属为 **15 Agent Orchestration**；**09 Context Engineering** 解释其渐进加载，**16 Agent Memory** 只在“程序记忆”中保留分类；**14 MCP** 的 Skills over MCP 仅作为可选分发扩展。

## 单张图怎么读

每张图采用一致的信息架构，但核心原理的图形会根据概念调整：

1. **概念标题**：编号、英文术语、中文名称、一句话定义。
2. **核心原理**：左侧大图解，负责解释“它到底是什么”。
3. **工作机制**：输入 → 处理 → 输出。
4. **实际应用**：企业办公、知识管理、智能分析或 Agent 执行中的用途。
5. **关键认知**：三条最值得记住的边界与判断。
6. **一句话总结**：底部深色结论带。

图解形式包括架构图、流水线、热力图、语义空间、训练循环、分支对比、时序图、泳道图、Trace 瀑布图与防御流水线，避免 20 张图使用同一种版式。具体布局与色彩规则见 [`DESIGN-SPEC.md`](DESIGN-SPEC.md)，逐图技术校对说明见 [`CONTENT.md`](CONTENT.md)。

## 目录

```text
ai-concepts/
├── index.html                        离线展示页面
├── README.md                         本说明
├── DESIGN-SPEC.md                    设计规范与 SVG 组件契约
├── CONTENT.md                        技术内容说明、边界表与来源
├── ACCEPTANCE.md                     验收清单与实测记录
├── assets/
│   ├── css/viewer.css                展示页样式
│   └── js/
│       ├── concepts-data.js          构建产物：20 条元数据
│       └── viewer.js                 目录 / 路由 / 放大查看
├── components/
│   ├── svg-components.js             可复用 SVG 组件库（UMD，无依赖）
│   └── README.md                     组件 API 与示例
├── svg/
│   ├── 01-tokenization.svg
│   ├── 02-transformers.svg
│   ├── ...
│   ├── 20-ai-security.svg
│   └── manifest.json                 20 条文件与主题清单
└── tools/
    ├── build.mjs                     生成 SVG 与展示页元数据
    ├── validate.mjs                  交付物静态校验
    └── concepts/
        ├── part1.mjs                 01–08
        ├── part2.mjs                 09–12
        ├── part3.mjs                 13–17
        └── part4.mjs                 18–20
```

## 重新生成与校验

需要 Node.js 18+，不需要安装任何 npm 包：

```bash
cd ai-concepts
node tools/build.mjs
node tools/validate.mjs
```

`node tools/build.mjs` 会：

1. 加载 `tools/concepts/part*.mjs` 中的 20 个概念；
2. 通过 `components/svg-components.js` 渲染统一外壳；
3. 写出 20 个自包含 SVG、`svg/manifest.json` 和 `assets/js/concepts-data.js`；
4. 检查 1600 × 900 画布、六个区域与外部引用。

SVG 本身可以直接编辑（文字保留为 `<text>`，节点、箭头保留为独立图元）；但下一次执行构建会从 `tools/concepts` 重新生成。长期维护建议修改概念模块，而不是只改产物。新增概念可参考现有模块结构，但本项目的内容范围固定为 20 个。

## 离线与技术实现

- **图形**：20 个 SVG 均为自包含文件；背景、卡片、箭头 marker、点阵 pattern 和全部文字都在文件内。没有位图、`<image>`、`<foreignObject>` 或在线图标。
- **字体**：系统 CJK 字体；拉丁字母与数字使用系统等宽字体栈。没有在线字体请求。
- **展示页**：原生 HTML / CSS / JS；路由基于 hash，刷新、浏览器前进后退和直接深链（例如 `index.html#/14`）都可用。
- **图片加载**：目录与阅读页都以本地 SVG 文件作为 `<img>` 来源，避免 `file://` 下 `fetch` 的跨域限制；放大层仍读取同一份独立 SVG 原图。
- **无后端**：不需要数据库、API、登录或本地服务器。
- **响应式**：桌面三列卡片，窄屏自动降为两列 / 一列；阅读页与放大层均可自适应。
- **无障碍**：SVG 带 `<title>`、`<desc>`、`role="img"` 与 `aria-labelledby`；阅读图有替代文本；导航、焦点状态、键盘操作和 `prefers-reduced-motion` 均有处理。

## 文档索引

- [`DESIGN-SPEC.md`](DESIGN-SPEC.md)：画布栅格、配色与字号、组件契约、SVG 技术约定、展示页设计。
- [`CONTENT.md`](CONTENT.md)：20 个概念的技术主线、概念边界、示意数据说明与参考来源。
- [`ACCEPTANCE.md`](ACCEPTANCE.md)：逐项验收结果、浏览器自动化记录与复核命令。
- [`components/README.md`](components/README.md)：SVG 组件 API 与使用示例。

> 图内的 Token 切分、ID、注意力权重、向量、Token 数、延迟、成本与评测指标均为教学示意，不代表任何特定模型或系统的真实参数；具体实现取决于模型、tokenizer、推理框架与业务数据。
