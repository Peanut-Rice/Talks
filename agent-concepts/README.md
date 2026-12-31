# Agent 时代的 20 个基本概念：一图读懂

通过 20 张专业 SVG 知识图，将 Agent 工程涉及的核心技术概念转化为直观的视觉表达。帮助技术人员建立 Agent 系统性认知的基础知识图谱。

- **产品形式**：20 张原生 SVG 知识图 + 单文件离线 HTML 展示系统
- **规模**：4 个主题 × 5 个概念 = 20 张独立 SVG（1600×900，16:9）
- **内容时效基准**：2027 年（协议类概念以当前正式规范为准）

## 使用方式

**双击打开 [`index.html`](index.html) 即可**（纯离线，无需服务器、无外部依赖；CSS、JS 与 20 张 SVG 全部内联在一个文件里）：

- 首页按四个认知阶段与主题分组展示 20 个概念，可直接键盘聚焦、回车进入
- 支持 `index.html#/14` 这样的深链，刷新与浏览器前进/后退保持当前概念
- 概念详情页点击「返回目录」回到概念目录；在概念首页点击「返回目录」回到上一级主目录
- 快捷键：`←` / `→` 切换上一张/下一张，`F` 放大，`Esc` 退出放大或返回目录
- 放大后可用右上角「退出放大」按钮退出
- 支持下载单张 SVG（Blob 序列化，离线可用）
- 显示当前阅读进度

## 目录结构

```text
agent-concepts/
├── index.html              # 单文件展示系统（CSS/JS/SVG 全内联，双击即开）
├── README.md               # 本文件
├── requirements.md         # 原始产品需求文档
├── docs/
│   ├── svg-design-spec.md            # SVG 视觉设计规范
│   ├── svg-component-conventions.md  # SVG 组件约定（设计时复用）
│   ├── concept-notes.md              # 20 个概念技术说明
│   └── acceptance-report.md          # 验收与复核记录
├── svg/                    # 20 张独立 SVG 源文件（可单独使用/编辑）
│   ├── 01-tokenization.svg
│   ├── ...
│   └── 20-ai-observability.svg
└── tools/
    ├── build.py            # 校验、隔离 id/class、内联生成 index.html
    ├── template.html       # 页面结构模板
    ├── style.css           # 展示系统样式源
    └── app.js              # 展示系统逻辑源
```

## 四个认知阶段与主题

| 阶段 | 主题 | 核心问题 | 概念 |
|---|---|---|---|
| 第一阶段 · 理解模型 | 01 模型基础与运行机制 | Agent 如何思考？ | 01–05 Tokenization / Embeddings / Transformer 与自注意力 / 预训练与微调 / 模型推理与部署 |
| 第二阶段 · 组织知识 | 02 知识与上下文工程 | Agent 如何获得信息？ | 06–10 上下文工程 / 结构化输出 / RAG / 混合检索与重排序 / Agent 记忆 |
| 第三阶段 · 赋予行动能力 | 03 Agent 能力与执行 | Agent 如何采取行动？ | 11–15 工具调用 / MCP / Agent 技能 / Agent 编排 / 持久化执行与状态管理 |
| 第四阶段 · 保障可靠运行 | 04 Agent 治理与运营 | Agent 如何可靠运行？ | 16–20 身份权限与沙箱 / AI 安全 / 人在回路与人工审批 / Agent 评估 / AI 可观测性 |

认知路径：**理解模型 → 组织知识 → 赋予能力 → 执行任务 → 保障可靠运行**（第三阶段「赋予行动能力」同时覆盖能力赋予与任务执行）。

整体逻辑：**模型提供智能基础，知识与上下文提供信息基础，能力与执行形成行动能力，治理与运营保障持续运行。**

## 技术说明

- 全部图形为原生 SVG（rect/circle/path/text/g/defs/marker 等），文字可编辑，无位图、无外部资源
- 每张 SVG 带 `title`、`desc`、`role="img"` 与 `aria-labelledby`
- 组件采用**设计时复用**：每张 SVG 自包含样式与分组，规范见 `docs/svg-component-conventions.md`
- `index.html` 由 `tools/build.py` 生成：构建时校验 XML，给每张 SVG 的 class/id 加文件前缀，再以 `<template>` 存放并内联进单文件
- 修改内容时优先改 `svg/` 与 `docs/`；修改展示页样式或交互时改 `tools/style.css`、`tools/app.js`、`tools/template.html`，然后执行：

```bash
python tools/build.py
```

- 中文字体栈：Noto Sans SC → Microsoft YaHei → PingFang SC → WenQuanYi Micro Hei，不请求外部字体
- 图内的 Token 切分、ID、向量、Token 数、延迟、成本与评测指标均为教学示意，不代表任何特定模型或系统的真实参数
