# Talks

讨论文档集 — 用于方案讨论、架构推演与技术交流

## 文档索引

- [设计规范 · Design System](DESIGN-SYSTEM.md) — 视觉规则的事实来源：中文走系统字体、拉丁与数字走等宽、配色家族、验证方法（**改视觉前先读**）。[DESIGN.md](DESIGN.md) 是外部风格参考（Pirsch Analytics），非本仓库规范
- [2027 · 三项重点工作](ai-2027-plan.html) — 从「能力就位」到「产出可用」：数字劳动力 / 专业能力沉淀 / 数据与 AI 基础能力体系化三条主线，每条按「今年到哪了 → 缺口 → 明年做什么 → 怎么算到位」四段写；含 2026 交付物承接表、三条边界去重表与防刷指标
- [AI 的下一步 · 从生成答案到生成理解工具](ai_understanding_tool.html) — AI 学习记录上的认知节点：AI 产出正从"答案"变成"认知工具"，理解成为新瓶颈；含 ASD-STE100 改写对照、"应用 vs 能力"可视化与交互实验
- [E-Work · 你的 AI 同事](e-work-intro.html) — 集团内网 AI 智能助手使用手册：含横/竖两版 60 秒宣传片、三种工作方式、六项核心技能与 addoil 出错兜底机制
- [AI 驱动软件研发机制 · 四区架构](AI-SE.html) — 外网 AI 创造 + 审查 → 安全摆渡 → 内网适配 → 自动部署
- [金控集团 · 国企智能办公 AI 架构](AI-Architecture.html) — 面向金融控股集团的智能化办公架构方案（含企业指标数据能力发布平台）
- [大模型在审计条线的应用 · 交流材料](AI-Audit-PPT.html) — 大模型用于审计领域的 PPT 风格幻灯片（13 页翻页式）
- [AI Engineering · Prompt → Context → Harness → Loop](AI-Engineering.html) — 大模型应用深化的四次升维：从 Prompt 到 Loop Engineering
- [从 Workflow 到 Agent：企业AI应用的范式转移](workflow-to-agent.html) — Agent 时代，企业通过构建 Agent Runtime 将业务知识、工具能力和领域 Skill 封装为可复用能力
- [从 AI 应用到数字员工 · 初步思考](digital-employee.html) — **BETA**。承接 AI 架构图，回答如何从「AI 应用」过渡到「数字员工」：核心判断是技术侧已具备上岗条件、缺口集中在组织层；含存量盘点、七道组织关口、三个岗位画像、三阶段路线、等效人力核算口径与六个翻车风险

## 更新日志

### 2026-12-14
- **改版：** 命题换成「2026 是 Agent 元年，2027 探索数字劳动力」——元年解决「AI 能干活」，探索年解决「哪些活交给它」，把年度性质从「证明撑得住」改为「拿出探索结论」；开头补元年背景，01 节新增「探索年的验收标准是结论，不是规模」一节，要求交出可交清单、证伪清单与可复制的做法
- **立项单位：** 主线一的单位由「场景」改为「工作包」（输入从哪来、输出交给谁、谁签收、失败退回哪一步），A-01 同步重写
- **方法：** 主线二补「选题可以倒推、验收必须正推」；07 节 Q1 增加三个替换测试（换模型、换输入、换人），用来检验能力长在体系上还是长在某个模型或某个人身上
- **依据：** 吸收《从 AI 应用到数字劳动力》一文的分工定义与持续运营视角，只作观点参考，不引外部数据；监管口径与年度时间轴仍以本方案为准

### 2026-12-11
- **新增文档：** 2027 · 三项重点工作 ([ai-2027-plan.html](ai-2027-plan.html)) — 承接 2026 已建成的能力（三入口 / Agent 平台 / 统一技能库 / 两座库 / 模型网关 / 两个治理点），把年度三条主线写成可验收的四段式：每条「今年到哪了 → 缺口是什么 → 明年做什么 → 怎么算到位」。刻意不并入 digital-employee（组织侧论证超前）与 AI-Architecture（架构图是现状、三条是演进），改为独立主线页，各条链到对应文档做深
- **内容要点：** 用「三条对应三种失败模式」立必要性（答得挺好活干不完 / 每个场景从头做一遍 / 场景一多就失控），并给出唯一取舍标准——不能降低这三种失败概率的事不进清单。每条主线按「缺口 G-01… → 动作 A-01…」一一对应：① 收在平台侧四项能力（任务定义 / 过程可见 / 可中断可接管 / 产出归档）并写明边界声明；② 给出「制度 → 规则 → 技能 → 智能体」四步流水线、该沉判定表、「拆不动就退回制度」与退役机制；③ 用四个「不再」加三处执行点（网关 / 身份注入 / 任务入口）定义体系化，算力改为三个阈值。另含口径去重表、六个口径定义、六条反指标与「今年明确不做」四条
- **合并润色（同日）：** 吸收另一份优化稿的长处，结构与判断不动——补 2026 背景段（入口/平台/技能库/资源/网关/身份审计已搭建，组件建成不等于能力成熟）；三段缺口标题统一改为「已有 X，尚缺 Y」的判断句；涉及其他部门的表述留缓冲（技能库改为「尚未形成统一注册、调用与跨场景复用」，成本改为「计量未到责任单位」，算力改为「以实际负载为依据，优先优化、审慎扩容」）；③ 的接入周期注明「先核实 2026 基线再设目标」，「不做」第四条改为「不脱离实际需求提前扩算力」
- **改版（同日，按评审意见）：** 命题上移——由「2026 建成了能力，2027 要证明它撑得住」改为「2026 解决从无到有，2027 解决从有到用与从单点到规模化」，并把三条主线重述为价值链三段：产出形态（数字劳动力）、核心供给（专业能力）、支撑体系（体系化运营），链尾接「业务价值」；能力沉淀一节改为隐性知识的四道闸门「可表达 → 可执行 → 可验证 → 可复用」；基础设施一节改为四类统一供给（数据 / 模型 / 身份 / 治理，各一个出口），四个「不再」降为该表的验收判据；指标删去「规则强制拦截数」这一伪成果指标，改用「复用有效的能力数」与「场景接入周期」，并新增「两个容易用错的数」一节；Q1 由「跑一条纵切」改为「用一条真实任务把标准试出来」，验收物是业务签字的走通记录、被任务改过的模板与可执行的规则集
- **按反馈校正（同日）：** 统一技能库改为「已部署、尚未规模启用」——原写作「已转为基础能力」属高估，承接方式改为「待启用」，主线二的缺口同步改写为「库建好了，东西没放进去」，验收注明基线为零；AI-SE 四区研发机制属探索性工作，从承接表移除，并在注中写明「有意搁置」
- **口径声明：** 明确写出「本文只盘点能力就位情况，使用数据以运营报表为准」，避免把「技能库存量」误读为「在用能力」
- **视觉：** 复用族 Ⅲ（暖白墨绿金）与统一外壳，未新开色板；中文一律系统 CJK，含中文的微标签走 `--label`；4 张四列表格在 ≤680px 折为带字段名的堆叠卡片，不做横向滚动
- **验证：** 计算字体断言（中文元素首字体均非 `JetBrains Mono`）+ 几何检测（360 / 390 / 500 / 681 / 768 / 900 / 1024 / 1440 八档：`scrollWidth` 均小于视口、无元素溢出、无裁切）

### 2026-12-01
- **宣传片：** E-Work ([e-work-intro.html](e-work-intro.html)) 新增「01 宣传片」章节，接入横版 `16:9` 与竖版 `9:16` 两支 60 秒片（`Videos/`），配 WebP 海报与 `preload="none"`——页面初始不下载任何视频字节，点击才拉流。原 01–07 顺延为 02–08，导航、章节标签与 Hero 主按钮同步；打印样式隐藏整段
- **视频处理：** 两支片重封装为 faststart（`moov` 前置，否则线上要拉完文件尾才起播），并转码压缩：20MB→5.6MB、18MB→5.0MB（libx264 CRF 26，PSNR 46.2 / 48.5 dB），文件名改为 `e-work-film-landscape.mp4` / `e-work-film-portrait.mp4`
- **架构图：** [AI-Architecture.html](AI-Architecture.html) 统一 Skills Hub 更名「统一技能库」并把插件纳入库内（四张卡），业务系统层新增「★ 审计系统」，`NanoBot` 更名为 `NanoBot / DSH`；「调用 Skills」连线改走两列之间的走廊，修掉三处文字与标签被遮挡的问题

### 2026-11-03
- **回链：** 原本读完即「死路」的 5 篇文档（[AI-SE](AI-SE.html)、[AI-Architecture](AI-Architecture.html)、[AI-Engineering](AI-Engineering.html)、[AI-Audit-PPT](AI-Audit-PPT.html)、[Workflow → Agent](workflow-to-agent.html)）补上「← 返回文档索引」——族Ⅰ 页脚药丸描边、族Ⅱ 页脚栏描边、PPT 左下角 HUD，均沿用本页 token，打印时隐藏
- **配图：** `Images/Workflow vs Agent.png`（1.2MB）转 WebP q85 → **117KB**（缩至 1/10，分辨率仍为 1197×1089）；两篇带图文档补 `width` / `height`、`decoding="async"`，并用 `fetchpriority="high"`（两张图都在首屏，不用 `loading="lazy"`），消除布局抖动
- **分享：** 8 篇补齐 `description`、`og:title/description/type/locale/site_name`、`theme-color`（按各自配色家族取值）与内联 SVG favicon（data URI，不新增文件）。**未加** `og:image` / `og:url`：仓库尚无可确认的线上域名，宁可留空也不写错链接
- **主题互通：** `AI-SE` / `AI-Architecture` 接入 `talks.theme`（`<head>` 首屏前恢复），四个色点补 `type` / `aria-label` / `aria-pressed`，`theme-color` 随主题同步；与索引页来回跳转不再被重置回深色
- **索引徽章：** `NEW` 不再手写 —— 按条目 `<time datetime>` 现算（45 天窗口，已有 `BETA` 的条目不重复挂），当前只有「AI 的下一步」命中；无 JS 时不出徽章
- **无障碍：** 架构图 `<svg role="img" aria-label>`、主题按钮 `aria-pressed`、PPT 导航 `role="group"` + 翻页圆点 `aria-label` / `aria-current`（运行时挂载）、Token 图表 `role="img"`、PPT 收尾页 `h1 → h2`（全篇单一 `h1`）、`workflow-to-agent` 页脚改语义化 `<footer aria-label>`
- **减动效：** `AI-SE` / `AI-Architecture` 的无限 pulse 补 `prefers-reduced-motion: reduce`——规则必须写在样式表末尾，否则会被后面的 `.pulse-dot` 同优先级覆盖
- **打印：** PPT 打印时 `#deck` 由 `fixed` 转静态流、每页分页、隐藏 canvas 背景与翻页 UI；`workflow-to-agent` 打印强制 `.reveal` 可见（否则可能印在动画中途的透明态）并隐藏回链
- **修复：** `AI-Architecture` 卡片网格由固定 `repeat(4, 1fr)` 改 `auto-fit`，375px 下的横向溢出（39px）消失，卡片宽度从 72px 恢复到 311px
- **文案：** 索引 hero 的「更新」改为「最新」——该值取的是最新文档日期，不是站点更新时间，避免与 README 更新日志的日期混淆

### 2026-10-27
- **调整：** 文档索引 ([index.html](index.html)) 不再列出 README —— README 面向仓库维护者，不属于这个阅读索引的目标内容；列表条目 9 → 8，`文档` 计数、空态筛选计数与页长同步收敛，末尾条目为 AI-SE。README 仍可从 GitHub 仓库首页进入

### 2026-10-26
- **视觉升级：** 文档索引 ([index.html](index.html)) 重做版式 —— 中文从等宽栈迁回系统无衬线栈（修复 [DESIGN-SYSTEM.md §1.2](DESIGN-SYSTEM.md) 记录的「中文落在 `--mono`」缺陷），拉丁/数字/微标签继续走 `JetBrains Mono` + `tabular-nums`；改为 flush 列表（发丝分隔线、序号 + 文件类型、日期列），条目按日期倒序、README 置末
- **新增交互：** 吸顶毛玻璃顶栏（主题切换器迁入）、关键词筛选（`/` 唤起、`Esc` 清除、空结果提供「清除筛选」）、主题选择写入 `localStorage` 并在首屏前恢复（无闪烁）
- **可维护性：** 序号由 CSS counter 生成，新增条目不再手写编号；`<template>` 取代原先转义过的 `<pre>` 模板
- **规范同步：** 配色仍为族 Ⅰ 四主题，新增 `--accent-ink` / `--accent-soft` / `--warn` / `--warn-soft` / `--bar` 五个派生 token（未新开色板）；补 `aria-label` / `aria-pressed` / `aria-live`、`prefers-reduced-motion` 与 `@media print`
- **验证：** 计算字体断言（中文元素首字体为 `-apple-system`，微标签为 `JetBrains Mono`）+ 几何检测（1440 / 768 / 701 / 390 / 360 / 320 均无横向滚动、无裁切），并实测四主题、筛选、空态、键盘焦点、无 JS 回退与打印样式
- **外壳统一：** E-Work ([e-work-intro.html](e-work-intro.html)) 与 数字员工 ([digital-employee.html](digital-employee.html)) 合并族 Ⅲ 页面外壳 —— 同一套 `sticky` 56px 顶栏、1000px 内容宽、圆点品牌锁形、12px 导航、72px 章节节奏、14px 描边卡片（零阴影）与「品牌 + 索引 + 上一篇/下一篇」页脚；e-work 补上缺失的「04 流程」，移动端导航改为两行横向滚动并加 `scroll-margin-top`
- **重做学习笔记：** AI 的下一步 ([ai_understanding_tool.html](ai_understanding_tool.html)) 移动端阅读优先 —— 正文 16px / 1.9 行高、卡片内边距 15–18px、对照/模拟/接口单列、五步流程改纵向编号轨道、标题按语义断行；新增吸顶栏 + 2px 阅读进度、7 个章节编号与页脚返回；模拟器首屏即有结果、滑杆 `max` 同步、四种接口改为 `button` + `aria-pressed`，并补 `aria-live`、打印与无 JS 兜底
- **索引精选行：** 文档索引 ([index.html](index.html)) 首条在 ≥701px 升为 14px 圆角精选行（真实编号 `01`、强调线常亮、标题 18px），≤700px 回落为普通行；标题与列表正文 x 坐标精确对齐（386 = 386），桌面页长仅 +13px、手机不变
- **规范同步（续）：** 族 Ⅳ（冷灰蓝）完成 token 化，四族配色均进入 `:root`；[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) 更新文档分类（补 digital-employee）、断点表、打印/减动效/无障碍现状，并清掉「学习笔记颜色未 token 化」「e-work 缺打印与移动导航」两条已解决项；[CLAUDE.md](CLAUDE.md) 同步文档数与移动导航约束
- **验证（续）：** 族 Ⅲ 两页与学习笔记页均跑计算字体 + 几何检测（380–1440 无横向滚动、无裁切）；族 Ⅲ 锚点落位 77/100px，学习笔记在 320px 起标题仍按语义断行、全页无 CJK-on-mono

### 2026-10-15
- **新增文档：** 从 AI 应用到数字员工 · 初步思考 ([digital-employee.html](digital-employee.html)) — **beta 版，独立单页**。核心判断：从「AI 应用」到「数字员工」隔的不是模型能力，而是**主体资格的授予**——现有架构回答「AI 能不能用」，数字员工要回答「AI 算不算数」；技术侧已具备上岗条件，缺口集中在组织层，因此**下一阶段的重心不在写代码**。含存量盘点（技术侧就位 vs 组织侧空缺）、**七道组织关口**（岗位化 / 身份化 / 授权分级 / 成本核算 / 上岗准入 / 问责双签 / 运营与退役，按依赖顺序而非风险高低排列）、三个岗位画像（制度合规问答员 / 审计底稿整理员 / 经营指标简报员）、三阶段路线图、等效人力核算口径，以及**六个翻车风险**（问责真空 / 影子成本低估 / 超级助手 / 叙事错位 / AI 炼化 / 能力不足）
- **引用核实：** 上述文档第 08 节引用监管条款时，已按[《国家金融监督管理总局关于银行业保险业人工智能安全开发应用的指导意见》（金发〔2026〕8 号，2026-06-18）](https://www.hnswjrb.gov.cn/2026/08-26/3657373.html)原文逐条核对（第（二）（三）（五）（十六）（十七）（十八）（二十四）条）。确认该文件抄送单位含「各金融控股公司」，且**全文未使用「数字员工」一词**，只用「金融智能体」与「人机协同」——故内部制度文件建议采用监管术语
- **视觉：** 该文档配色复用族 Ⅲ（暖白墨绿金，与 [e-work-intro.html](e-work-intro.html) 同族），**未新开色板**；中文一律走系统 CJK 字体，新增 `--label` token 避免中文落在 `--mono` 栈上（见 §1.2）

### 2026-10-03
- **新增规范：** [设计规范 · Design System](DESIGN-SYSTEM.md) — 把此前散落在各文档中的视觉约定固化为可执行规则：中文不下载网页字体（附实测依据与副作用说明）、拉丁/数字走等宽、微标签写法、配色家族划分、以及**用几何检测而非逐像素对照做视觉验证**（附一次误判的完整记录）。同时重写 [`CLAUDE.md`](CLAUDE.md)：文档分类由 3 类修正为 4 类、字体表与主题说明改为与代码一致、明确 `Images/` 大小写与「禁止把中文放进 `--mono`」
- **排版升级（续）：** E-Work · 你的 AI 同事 ([e-work-intro.html](e-work-intro.html)) 接入同一套排版策略 — 拉丁与数字改用 `JetBrains Mono` + `tabular-nums`（编号、TIP 序号、Hero 统计数字对齐）
- **决策记录（含一次自我修正）：** 中文**不**引入网页字体。实测 Google Fonts 的 `Noto Sans SC` 按 unicode-range 切分为 404 个 `@font-face` 子集、4 个字重合计数 MB，且不覆盖拉丁字形。故中文改用系统 CJK 字体栈（`PingFang SC` / `Microsoft YaHei` / `Noto Sans SC` 本地回退），只下载体积很小的等宽字体。**注意：** 移除后中文渲染确实会变（经 2 倍缩放逐像素实测，同为 CJK 字形、差异集中在抗锯齿层面，正常阅读尺寸下不可分辨），并非"零视觉变化"——这一点曾判断有误，特此更正
- **清理：** 移除 AI 的下一步 ([ai_understanding_tool.html](ai_understanding_tool.html)) 中未被实际使用的 `Noto Sans SC` 字体请求，与其余文档的字体加载策略对齐
- **清理：** AI Engineering ([AI-Engineering.html](AI-Engineering.html)) 与 从 Workflow 到 Agent ([workflow-to-agent.html](workflow-to-agent.html)) 同样移除中文网页字体请求，保留 `DM Sans`（拉丁）与 `JetBrains Mono`；中文改用 `PingFang SC` / `Microsoft YaHei` 系统字体，字体栈长度已统一。几何检测确认无溢出、无裁切、无横向滚动
- **说明：** 上述清理使 AI-Engineering 的 `h1` 字体栈首位由 `Noto Sans SC` 变为 `DM Sans`。原写法下 `Noto Sans SC` 对拉丁字形覆盖不全，导致标题渲染在 Noto 与 DM Sans 之间摇摆（字高在 30px / 28px 间波动）；改后拉丁恒定由 DM Sans 渲染，渲染稳定性反而提升
- **修复：** E-Work 文档中 `.skill .trigger` 的六处中文文案（如"读 PDF · 提取表格 · 合并"）原本挂在等宽字体栈上，中文字形由浏览器回退渲染、字重与正文不一致，已改回无衬线栈
- **排版升级：** 双字体栈落地 — 拉丁与数字统一走 `JetBrains Mono`（等宽 + `tabular-nums`），微标签改为等宽大写宽字距。先行应用于 ([ai_understanding_tool.html](ai_understanding_tool.html))，做法为纯增量：新增 `--sans` / `--mono` token 与字体 `<link>`，不改配色、布局与信息结构
- **修复：** 从 Workflow 到 Agent ([workflow-to-agent.html](workflow-to-agent.html)) 的配图路径大小写错误（`images/` → `Images/`），在大小写敏感的环境（GitHub Pages / Linux）下原本会 404
- **新增文档：** AI 的下一步 · 从生成答案到生成理解工具 ([ai_understanding_tool.html](ai_understanding_tool.html)) — 固定浅色主题单页，是这条学习线上第一次把镜头从"AI 能做什么"转向"理解本身"。同一思想的两种表达（普通咨询式 vs 接近 ASD-STE100）对照、因果链拆解、"应用 → 能力"双向图示、以及一个"应用数量 × 能力复用"交互实验；落点是"未来 AI 可以产生大量一次性的、定制的、用完即丢的认知工具"
- **替换文档：** AI 的下一步 · 从生成答案到生成理解工具 取代了早先的 `ai_understanding_asd_ste100.html` — 从"通用理解路径 + 自由输入模拟器"收敛为围绕"应用建设 → 能力建设"单一命题的完整论证

### 2026-08-13
- **新增文档：** E-Work · 你的 AI 同事 ([e-work-intro.html](e-work-intro.html)) — 集团内网 AI 智能助手使用手册。内容整合自 E-Work 项目三份源文件：SOUL.md（人格 + 协议底座）、quickstart（教学入口）、addoil（失败激活开关）

### 2026-07-27
- **移除文档：** 金控集团 · 审计条线 AI 应用规划（`ai-audit.html`） — 内容已整合至其他文档
- **更新文档：** AI 架构 ([AI-Architecture.html](AI-Architecture.html))、审计条线交流材料 ([AI-Audit-PPT.html](AI-Audit-PPT.html))

### 2026-07-23
- **架构图更新：** 从实现蓝图向能力架构收敛 — 去掉了图例、治理约束层和大量标注，结构本身开始自解释
- **业务层重构：** 从五系统独立连接抽象为"调用 Skills / MCP 数据"两条能力路径
- **模型网关升维：** 不再仅是 LiteLLM 技术选型，承载五维能力（接入 / 调度 / 治理 / 运营 / 审计）
- **信息卡简化：** 去掉技术选型括号 —"用什么"淡出，"能做什么"浮现
- **表达层进化：** 底层逻辑不变，表达层持续收敛

### 2026-07-13
- **新增文档：** 从 Workflow 到 Agent · 企业AI应用的范式转移 ([workflow-to-agent.html](workflow-to-agent.html)) — 浅色主题响应式幻灯片，支持 PC / 手机双端阅读

### 2026-07-09
- **新增文档：** AI Engineering · Prompt → Context → Harness → Loop ([AI-Engineering.html](AI-Engineering.html)) — 大模型应用四次升维与 Token 成本膨胀分析
- **新增文档：** 大模型在审计条线的应用 · 交流材料 ([AI-Audit-PPT.html](AI-Audit-PPT.html)) — 大模型用于审计领域的 PPT 风格幻灯片


### 2026-07-06
- **架构更新：** MCP-指标库从 3 原子工具扩展为四类能力组（Query / Analysis / Metadata / Governance）
- **新增：** 企业指标数据能力发布平台方案 — Hadoop + Trino + Google MCP Toolbox
- **治理约束层补充：** 增加"外部 Agent 须经网关鉴权"
- **架构图更新：** 统一指标库底部标注技术栈（Trino → Hadoop · Google MCP Toolbox）

### 2026-06-23
- **新增文档：** 金控集团 · 审计条线 AI 应用规划（`ai-audit.html`，已于 2026-07-27 移除）

### 2026-06-18
- **架构更新：** 新增 AI 算力路由层作为共享模型网关
- **NanoBot 定位：** 定调为 Skills 服务平台，算力路由管底层模型调度
- **双路 LLM 调用理清：** 调 Skills 走 NanoBot，直接调模型走算力路由