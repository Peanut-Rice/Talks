# 验收清单 — AI 时代的 20 个基本概念：一图读懂

验收日期：2026-12-30

验证环境：Windows 11；Node.js v24.22.1；Google Chrome 159.0.8154.113（headless 渲染与 DevTools Protocol 交互测试）

## 1. 需求逐项验收

| 验收项目 | 标准 | 结果 | 证据 |
|---|---|---|---|
| 概念覆盖 | 完整覆盖 20 个指定概念 | ✅ 通过 | `svg/manifest.json`；四部分 8 / 4 / 5 / 3 |
| 图形数量 | 20 张独立 SVG | ✅ 通过 | 20 个 `svg/NN-*.svg` 文件 |
| 画布规范 | 统一 16:9 比例 | ✅ 通过 | 20/20 为 `viewBox="0 0 1600 900"`，宽高 1600 × 900 |
| 技术准确性 | 关键机制和流程无明显错误 | ✅ 通过 | 逐图人工复核；九个易混边界见 [`CONTENT.md`](CONTENT.md) |
| 图形可编辑性 | 文字、节点、箭头等为独立 SVG 元素 | ✅ 通过 | 无 `<image>` / `<foreignObject>`；保留 `<text>`、`<rect>`、`<path>`、`<marker>` |
| 视觉一致性 | 统一设计语言 | ✅ 通过 | 共享外壳与组件库；20 张图使用同一 palette、字号层级、圆角与箭头规范 |
| 内容可读性 | 正常尺寸下文字清晰 | ✅ 通过 | 1600 × 900 原尺寸逐张检查；阅读页可放大，放大层支持 50%–400% |
| 展示功能 | 目录、导航、放大、下载正常 | ✅ 通过 | 浏览器自动化检查见第 3 节 |
| 离线能力 | 不依赖外部网络 | ✅ 通过 | 页面运行期间 24 个资源请求全部为 `file://`；外部请求 0 |
| 文件交付 | 提供完整源文件和使用说明 | ✅ 通过 | 见第 4 节文件清单 |

## 2. 文件与结构验收

- [x] 20 个概念按四个主题正确分组，编号 01–20。
- [x] 每个 SVG 包含六个区域：标题 / 定义、核心原理、工作机制、实际应用、关键认知、一句话总结。
- [x] 每张图有 `role="img"`、`aria-labelledby`、`<title>`、`<desc>`。
- [x] 每张图保留独立 `<text>` 文本、`<tspan>` 多行文本、箭头 marker 与点阵 pattern。
- [x] 没有截图替代 SVG，没有把整图作为背景图片，没有嵌入位图素材。
- [x] 20 张 SVG 均为可独立打开的自包含文件。
- [x] 展示页使用原生 HTML / CSS / JS；无前端框架、无 CDN、无后端、无数据库。
- [x] 支持 `file://` 直接打开；图片使用本地相对路径。
- [x] 提供 [`README.md`](README.md)、[`DESIGN-SPEC.md`](DESIGN-SPEC.md)、[`CONTENT.md`](CONTENT.md)、[`ACCEPTANCE.md`](ACCEPTANCE.md) 与 [`components/README.md`](components/README.md)。
- [x] 已在根目录 [`index.html`](../index.html) 与 [`README.md`](../README.md) 添加同一句文档摘要。

自动校验结果：

```text
Validation passed.
  SVG files: 20
  Themes: 8 / 4 / 5 / 3 concepts
  Canvas: 1600 × 900 for every file
  SVG-only content: no bitmap, foreignObject, script or external URL
  All six regions present in every graph
```

UTF-8 XML 解析：20 / 20 通过，文档根元素均为 `svg`，`viewBox` 均为 `0 0 1600 900`。

20 个 SVG 合计 412,785 bytes（约 403 KB，平均约 20 KB / 张）。

## 3. 展示页交互验收

使用 Chrome headless + DevTools Protocol 对 `index.html` 进行的自动化检查：

| 检查 | 结果 |
|---|---|
| 首页卡片数 | 20 |
| 首页主题分组数 | 4 |
| 首页 SVG 预览数 | 20 |
| 根目录文档索引 | 新文档位于首条，计数 10，最新日期 2026.12.30 |
| 点击 `#/01` 卡片进入阅读页 | 通过；阅读视图可见、目录隐藏、hash 为 `#/01` |
| 标题 / 定义 | 通过；`Tokenization` / `分词与 Token 化` |
| 阅读图加载 | 通过；自然宽度 > 0 |
| 下载链接 | 通过；`download="01-tokenization.svg"` |
| 第一张的「上一张」 | 正确禁用 |
| 「下一张」 | 通过；进入 `#/02`，返回 `#/01` 可用 |
| 键盘 `→` | 通过；从 `#/02` 先到 `#/03` |
| 返回知识目录 | 通过；恢复目录视图 |
| 主题锚点 `#part-3` | 通过；返回目录并定位到第三节（滚动位置保留 88px 粘性顶栏偏移） |
| 深链 `#/14` | 通过；MCP 图加载成功 |
| 全屏放大层 | 通过；原生 `<dialog>` 打开，页面滚动锁定 |
| 放大按钮 | 通过；100% → 144%，`transform: scale(1.44)` |
| 滚轮缩放 / 拖动平移 / `Esc` | 通过；滚轮后 114%，拖动后 `translate(80px, 40px)`，`Esc` 关闭 |
| 关闭放大层 | 通过；`dialog.open=false`，滚动锁定解除 |
| 外部网络请求 | 0（24 个资源请求均为 `file://`） |
| 控制台异常 | 0 |
| 1440px 桌面横向溢出 | 无（`scrollWidth = innerWidth = 1440`） |
| 390px 设备模拟横向溢出 | 无（文档宽度与视口一致；卡片宽度 354px） |
| 1440 / 390 下的字体栈 | 系统 CJK 字体 + 系统等宽字体栈；无在线字体 |

本检查覆盖了「目录 → 阅读 → 放大 → 返回 → 主题定位 → 深链」的完整链路；全屏层的按钮缩放、滚轮缩放、拖动平移、`Esc` 关闭与焦点返回均已自动化验证。

## 4. 内容与图形验收

- [x] 20 个概念的英文 / 中文标题、定义、机制、应用、关键认知与总结齐全。
- [x] 所有定义与边界说明经人工复核；概念范围未被替换或扩张。
- [x] Token 与 Token ID、Transformer 与 Self-attention、Embedding 与 RAG、Fine-tuning 与 RAG、Context Engineering 与 Prompt Engineering、Tool Calling 与 MCP、Agent Orchestration 与工作流、Agent Memory 与上下文窗口、Evaluation 与 Observability 均在图中明确区分。
- [x] 示意数据已明确标注；未把示意 Token ID、权重、向量、显存、延迟、成本或评测数值写成真实参数。
- [x] MCP 图采用 Host / Client / Server、1 Client ↔ 1 Server、工具 / 资源 / 提示词、JSON-RPC 2.0、`stdio` / `Streamable HTTP`；未使用过时的 HTTP+SSE 描述；技术核对的规范版本为 2026-07-28；Skills over MCP 只作为可选扩展说明。
- [x] Agent 编排图包含规划 / 执行 / 观察 / 校验循环、工具 / Skills / 状态、停止条件与工作流对照。
- [x] Agent Skills 已按“主归属 15、渐进加载交叉引用 09、程序记忆分类交叉引用 16”纳入；未新增第 21 个概念；没有把 Skill 等同于 tool_call 或 MCP。
- [x] RAG 图包含离线建库、在线检索、上下文组装、生成与引用。
- [x] 量化图包含 FP32 / FP16 / BF16 / INT8 / INT4 位宽与 7B 仅权重显存对比、反量化示例与 zero-point 说明。
- [x] 视觉一致性通过共享外壳与组件库实现；逐张 PNG 复核通过。
- [x] 文本包围盒检查：20 个文件全部文本位于 1600 × 900 内，文本元素之间未发现 > 3px 的重叠。

## 5. 文件清单

```text
ai-concepts/
├── index.html
├── README.md
├── DESIGN-SPEC.md
├── CONTENT.md
├── ACCEPTANCE.md
├── assets/css/viewer.css
├── assets/js/concepts-data.js
├── assets/js/viewer.js
├── components/svg-components.js
├── components/README.md
├── tools/build.mjs
├── tools/validate.mjs
├── tools/concepts/part1.mjs
├── tools/concepts/part2.mjs
├── tools/concepts/part3.mjs
├── tools/concepts/part4.mjs
└── svg/
    ├── 01-tokenization.svg
    ├── ...
    ├── 20-ai-security.svg
    └── manifest.json
```

20 个 SVG 可直接作为独立文件分发、编辑或嵌入其他文档；展示页只是其中一个离线入口。

## 6. 说明与边界

1. 图中的示例数据均为教学示意，具体实现取决于模型、tokenizer、推理框架、检索系统与业务数据。
2. MCP 规范仍会演进；本图的架构关系与核心能力以 2026-07-28 版为参考。后续若规范发生结构性变化，应优先更新 `CONTENT.md` 中的版本说明，再更新图形。
3. 展示页的放大查看依赖原生 `<dialog>`；现代桌面浏览器均支持。若运行环境不支持 `showModal()`，脚本会回退到新窗口打开原图。
4. 无障碍检查覆盖语义结构、键盘操作、焦点、替代文本与减动效；未进行正式 WCAG 全量审计。
5. 移动端为加分项（本需求以主流桌面浏览器为目标）；已验证 390px 设备模拟下无横向溢出，卡片改为单列，阅读页换行正常。

## 7. 复核命令

```bash
cd ai-concepts
node tools/build.mjs
node tools/validate.mjs
```

XML 复核（PowerShell，必须显式按 UTF-8 读取）：

```powershell
Get-ChildItem .\svg -Filter *.svg | ForEach-Object {
  [xml]$x = Get-Content -Raw -Encoding UTF8 $_.FullName
  if ($x.DocumentElement.viewBox -ne '0 0 1600 900') { throw $_.Name }
}
```

浏览器复核：直接打开 `index.html`，检查目录卡片、阅读页、上一张 / 下一张、下载、打开原图、放大查看、返回目录与主题锚点。
