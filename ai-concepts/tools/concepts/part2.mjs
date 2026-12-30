/**
 * Part II — 知识与上下文工程
 */

export const concepts = [
  {
    no: "09",
    slug: "context-engineering",
    part: 1,
    en: "Context Engineering",
    cn: "上下文工程",
    definition: "为模型每一步推理动态设计其可见信息：指令、知识、历史、工具与任务状态，以及它们的组织方式。",
    mechanism: [
      { stage: "输入", text: "系统指令、任务、检索结果、历史、工具与 Skills" },
      { stage: "处理", text: "选择、排序、压缩；在 Token 预算内组装" },
      { stage: "输出", text: "送给模型的上下文；随步骤更新" }
    ],
    application: {
      text: "Agent 运行时、长对话、工具密集流程与企业知识助手。",
      chips: ["Agent 运行时", "长任务"]
    },
    insights: [
      { lead: "包含 Prompt，但更广", text: "Prompt 是指令与措辞；上下文工程管理整个信息状态。" },
      { lead: "有限预算", text: "上下文窗口有限；选择、摘要、压缩与清理同样重要。" },
      { lead: "动态管理", text: "每轮重排；Skills 先放元数据，正文按需进入。" }
    ],
    summary: "上下文工程为每一步推理挑选、压缩并排列正确的信息，让有限的上下文窗口承载任务真正需要的内容。",
    draw: drawContextEngineering
  },
  {
    no: "10",
    slug: "structured-outputs",
    part: 1,
    en: "Structured Outputs",
    cn: "结构化输出",
    definition: "用 JSON Schema 等模式约束模型的输出结构，使结果能被程序直接解析和校验。",
    mechanism: [
      { stage: "输入", text: "任务提示 + Schema（字段、类型、枚举）" },
      { stage: "处理", text: "模型按 Schema 生成；或用约束解码限制候选 Token" },
      { stage: "输出", text: "结构合法的 JSON / 对象，再经业务校验" }
    ],
    application: {
      text: "工单 / 发票字段抽取、API 参数生成、数据入库与 Agent 工具调用。",
      chips: ["数据抽取", "工具参数"]
    },
    insights: [
      { lead: "语法 ≠ 语义", text: "JSON 合法不代表字段值正确；仍需业务校验。" },
      { lead: "Schema 是契约", text: "字段命名、类型与约束越清晰，生成与校验越稳定。" },
      { lead: "约束解码更强", text: "仅在提示里要求 JSON 与在解码时强制 Schema 不是一回事。" }
    ],
    summary: "结构化输出用明确的 Schema 约束模型生成，让自然语言结果变成程序可解析、可校验的接口。",
    draw: drawStructuredOutputs
  },
  {
    no: "11",
    slug: "rag",
    part: 1,
    en: "RAG",
    cn: "检索增强生成",
    definition: "在生成答案前检索外部知识，并把相关片段与问题一起送入模型的架构。",
    mechanism: [
      { stage: "输入", text: "文档库 + 用户问题" },
      { stage: "处理", text: "离线切分 / 向量化 / 建索引\n在线检索相关片段并组装上下文" },
      { stage: "输出", text: "带引用与证据的答案" }
    ],
    application: {
      text: "企业知识库问答、制度 / 合同检索、客服与代码库问答。",
      chips: ["企业知识库", "制度问答"]
    },
    insights: [
      { lead: "RAG ≠ 微调", text: "RAG 注入外部知识；微调改变模型参数与行为。" },
      { lead: "上限在检索", text: "召回不到正确证据，生成阶段很难补救。" },
      { lead: "引用可验证", text: "保留来源与片段定位，支持审计与纠错。" }
    ],
    summary: "RAG 先检索外部证据，再把证据与问题一起交给模型生成答案，让回答更及时、可追溯。",
    draw: drawRag
  },
  {
    no: "12",
    slug: "hybrid-search-and-reranking",
    part: 1,
    en: "Hybrid Search and Reranking",
    cn: "混合检索与重排序",
    definition: "同时使用关键词检索与向量检索召回候选，再融合并重排结果，以兼顾召回率与精度。",
    mechanism: [
      { stage: "输入", text: "查询与候选文档集" },
      { stage: "处理", text: "稀疏 + 稠密检索并行召回\n融合后对少量候选重排" },
      { stage: "输出", text: "排序后的 Top-k 相关结果" }
    ],
    application: {
      text: "企业搜索、RAG 检索层、法律 / 制度检索与商品搜索。",
      chips: ["企业搜索", "RAG 检索"]
    },
    insights: [
      { lead: "两条腿走路", text: "关键词擅长精确匹配；向量擅长同义与语义泛化。" },
      { lead: "先召回再精排", text: "重排成本高，通常只作用于融合后的少量候选。" },
      { lead: "融合与参数要评估", text: "RRF 不依赖分数尺度；Top-k、权重与阈值需评测。" }
    ],
    summary: "混合检索用关键词与向量两条路径扩大召回，再通过融合和重排把最相关的结果推到前面。",
    draw: drawHybridSearch
  }
];

/* --------------------------------------------------------------------------
 * 09 — Context Engineering
 * ------------------------------------------------------------------------ */
function drawContextEngineering(S) {
  const sources = [
    { title: "系统指令", sub: "角色、规则、安全边界", color: "#3d4ed8" },
    { title: "用户任务", sub: "目标、约束、验收标准", color: "#0e7490" },
    { title: "检索证据", sub: "文档片段与来源", color: "#3d4ed8" },
    { title: "对话历史", sub: "近期轮次与摘要", color: "#64748b" },
    { title: "工具 / Skills 定义与结果", sub: "可用能力、Skill 包与调用输出", color: "#b45309" },
    { title: "任务状态 / 记忆", sub: "进度、待办、失败记录", color: "#15803d" }
  ];
  const sourceXml = sources
    .map((item, index) => {
      const y = 256 + index * 60;
      return (
        S.rect(84, y, 280, 50, { rx: 11, fill: "#ffffff", stroke: "#dbe3ef" }) +
        S.rect(84, y + 9, 4, 32, { rx: 2, fill: item.color, stroke: "none", sw: 0 }) +
        S.txt(104, y + 22, item.title, "node-title-sm", { fill: "#334155", size: 11.8 }) +
        S.txt(104, y + 39, item.sub, "tiny", { size: 9.7 })
      );
    })
    .join("");

  const steps = [
    { title: "选择与排序", detail: "相关性优先，位置与顺序有意义" },
    { title: "压缩与摘要", detail: "减少冗余，保留可验证信息" },
    { title: "预算分配", detail: "固定 / 可压缩 / 可替换" },
    { title: "每步更新", detail: "随新结果重写，而非一次性拼接" }
  ];
  const stepXml = steps
    .map((step, index) => {
      const cy = 356 + index * 57;
      return (
        S.circle(423, cy, 11, { fill: "#eef2ff", stroke: "#c7d2fe", sw: 1 }) +
        S.txt(423, cy + 3.2, "0" + (index + 1), "kp-num", { anchor: "middle" }) +
        S.txt(444, cy - 2, step.title, "node-title-sm", { fill: "#1e3a8a", size: 12 }) +
        S.txt(444, cy + 15, step.detail, "tiny", { size: 9.6 })
      );
    })
    .join("");

  const segments = [
    { y: 318, h: 34, title: "系统指令与安全边界", tag: "固定", fill: "#0f172a", stroke: "#0f172a", color: "#ffffff", tagColor: "#93c5fd" },
    { y: 357, h: 28, title: "当前任务目标", tag: "固定", fill: "#eef2ff", stroke: "#c7d2fe", color: "#1e3a8a" },
    { y: 390, h: 38, title: "工具 / Skills 定义与结果", tag: "按需", fill: "#fffbeb", stroke: "#fde68a", color: "#92400e" },
    { y: 433, h: 50, title: "检索证据", sub: "片段 · 来源 · 时间", tag: "可替换", fill: "#eef2ff", stroke: "#c7d2fe", color: "#1e3a8a" },
    { y: 488, h: 44, title: "近期对话", sub: "早期轮次可摘要", tag: "可压缩", fill: "#f8fafc", stroke: "#dbe3ef", color: "#334155" },
    { y: 537, h: 36, title: "任务状态 / 长期记忆", tag: "可更新", fill: "#f0fdf4", stroke: "#bbf7d0", color: "#166534" }
  ];
  const segmentXml = segments
    .map((seg) => {
      const hasSub = !!seg.sub;
      return (
        S.rect(720, seg.y, 286, seg.h, { rx: 8, fill: seg.fill, stroke: seg.stroke, sw: 1.1 }) +
        S.txt(734, seg.y + (hasSub ? 21 : 22), seg.title, "tiny-strong", { fill: seg.color, size: 10.4 }) +
        (hasSub ? S.txt(734, seg.y + 38, seg.sub, "tiny", { fill: seg.color, size: 9.2 }) : "") +
        S.txt(998, seg.y + (hasSub ? 19 : 22), seg.tag, "tiny", { anchor: "end", fill: seg.tagColor || "#64748b", size: 8.8 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-context-engineering",
    "多源信息经过上下文构建器的选择、压缩与预算分配，组装为有限的上下文窗口",
    [
      S.txt(84, 242, "候选信息源", "tiny-strong", { size: 11.2 }),
      sourceXml,
      S.line(364, 281, 374, 281, { stroke: "#94a3b8", width: 1.2 }),
      S.line(364, 341, 374, 341, { stroke: "#94a3b8", width: 1.2 }),
      S.line(364, 401, 374, 401, { stroke: "#94a3b8", width: 1.2 }),
      S.line(364, 461, 374, 461, { stroke: "#94a3b8", width: 1.2 }),
      S.line(364, 521, 374, 521, { stroke: "#94a3b8", width: 1.2 }),
      S.line(364, 581, 374, 581, { stroke: "#94a3b8", width: 1.2 }),
      S.line(374, 281, 374, 581, { stroke: "#94a3b8", width: 1.2 }),
      S.arrow(374, 431, 396, 431, { color: "blue", width: 1.6 }),
      S.txt(84, 634, "窗口有限：选择与压缩本身就是设计。", "core-note", { size: 9.8 }),

      // Context builder
      S.rect(400, 268, 260, 372, { rx: 16, fill: "#ffffff", stroke: "#3d4ed8", sw: 1.6 }),
      S.txt(420, 298, "Context Builder", "node-title", { fill: "#1e3a8a", size: 15 }),
      S.txt(420, 318, "每轮按任务重新组装", "tiny", { size: 9.7 }),
      stepXml,
      S.line(420, 566, 640, 566, { stroke: "#e2e8f0", width: 1 }),
      S.txt(420, 592, "Prompt 是上下文中的一段", "tiny", { fill: "#64748b", size: 9.8 }),

      // Context window
      S.rect(700, 258, 336, 390, { rx: 16, fill: "#ffffff", stroke: "#c7d2fe", sw: 1.6 }),
      S.txt(720, 284, "上下文窗口", "node-title", { fill: "#1e3a8a", size: 15 }),
      S.txt(720, 303, "有限 Token 预算 · 示意排列", "tiny", { size: 9.7 }),
      segmentXml,
      S.rect(720, 578, 286, 28, { rx: 8, fill: "none", stroke: "#cbd5e1", sw: 1.1, dash: "5 4" }),
      S.txt(734, 597, "剩余 Token 预算", "tiny", { fill: "#64748b", size: 10.2 }),
      S.arrow(660, 431, 696, 431, { color: "blue", width: 1.6 }),
      S.txt(678, 419, "写入", "tiny", { anchor: "middle", size: 9 }),
      S.txt(720, 632, "信息更多，不等于信号更强。", "core-note", { size: 9.8 }),

      // Boundary
      S.rect(84, 664, 952, 56, { rx: 12, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 686, "Prompt Engineering", "tiny-strong", { fill: "#1e3a8a", size: 10.6 }),
      S.txt(248, 686, "优化指令与示例的措辞", "tiny", { size: 9.8 }),
      S.txt(520, 686, "Context Engineering", "tiny-strong", { fill: "#166534", size: 10.6 }),
      S.txt(680, 686, "管理每一步可见的全部信息", "tiny", { size: 9.8 }),
      S.txt(104, 706, "两者不是替代关系：Prompt 是上下文中被精心设计的一部分。", "tiny", { size: 9.8 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 10 — Structured Outputs
 * ------------------------------------------------------------------------ */
function drawStructuredOutputs(S) {
  return S.diagramGroup(
    "diagram-structured-outputs",
    "模型在 JSON Schema 约束下生成可解析对象，并经校验后接入业务系统",
    [
      // Main generation path
      S.rect(84, 250, 200, 68, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 279, "任务提示", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.txt(104, 300, "从邮件中抽取发票信息", "tiny", { size: 9.9 }),
      S.rect(314, 250, 190, 68, { rx: 13, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(409, 279, "模型", "node-title-sm", { anchor: "middle", fill: "#ffffff", size: 12.5 }),
      S.txt(409, 300, "生成候选 Token", "node-sub", { anchor: "middle", fill: "#cbd5e1", size: 10.2 }),
      S.rect(534, 250, 220, 68, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(644, 279, "约束解码器", "node-title-sm", { anchor: "middle", fill: "#1e3a8a", size: 12.5 }),
      S.txt(644, 300, "按 Schema 过滤候选 Token", "node-sub", { anchor: "middle", size: 10.1 }),
      S.arrow(284, 284, 310, 284, { color: "blue", width: 1.6 }),
      S.arrow(504, 284, 530, 284, { color: "blue", width: 1.6 }),
      S.arrow(754, 284, 780, 284, { color: "green", width: 1.6 }),

      // JSON schema
      S.rect(534, 344, 220, 246, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(554, 370, "JSON Schema（示例）", "node-title-sm", { fill: "#92400e", size: 12 }),
      S.multiline(
        554,
        396,
        "type: object\nrequired:\n  - invoice_id\n  - amount\n  - currency\nproperties:\n  invoice_id: string\n  amount: number\n  currency: enum[CNY,USD]\nadditionalProperties: false",
        "code",
        { fill: "#475569", lineHeight: 15, size: 9.35 }
      ),
      S.arrow(644, 340, 644, 322, { color: "amber", width: 1.5 }),
      S.txt(656, 336, "Schema 约束", "tiny", { fill: "#b45309", size: 9 }),

      // Free-form contrast
      S.arrow(380, 318, 380, 348, { color: "muted", width: 1.3, dash: "5 4" }),
      S.txt(392, 338, "无 Schema", "tiny", { size: 9 }),
      S.rect(84, 352, 390, 238, { rx: 14, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(104, 382, "自然语言输出（无 Schema）", "node-title-sm", { fill: "#334155", size: 12.4 }),
      S.multiline(104, 410, "好的，这张发票的金额是 128 元，\n币种是人民币，抬头是……", "tiny", {
        fill: "#475569",
        lineHeight: 17,
        size: 11
      }),
      S.circle(110, 466, 2.3, { fill: "#94a3b8" }),
      S.txt(120, 470, "字段藏在句子里，位置与类型不稳定。", "core-note", { size: 10 }),
      S.circle(110, 492, 2.3, { fill: "#94a3b8" }),
      S.txt(120, 496, "仅靠提示要求 JSON，也可能缺字段或类型漂移。", "core-note", { size: 9.5 }),
      S.rect(104, 526, 350, 42, { rx: 9, fill: "#fffbeb", stroke: "#fde68a" }),
      S.multiline(120, 545, "可读性高，供人阅读；进入系统前仍需解析与校验。", "tiny", {
        fill: "#92400e",
        size: 9.7
      }),

      // Structured output
      S.rect(784, 232, 250, 116, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(804, 255, "JSON 输出（示意）", "node-title-sm", { fill: "#166534", size: 11.7 }),
      S.multiline(804, 276, "{\n  \"invoice_id\": \"INV-1042\",\n  \"amount\": 128.0,\n  \"currency\": \"CNY\"\n}", "code", {
        fill: "#166534",
        lineHeight: 13.5,
        size: 10.3
      }),
      S.arrow(909, 348, 909, 458, { color: "green", width: 1.5 }),

      // Validation & use
      S.rect(784, 462, 250, 128, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(804, 488, "校验与使用", "node-title-sm", { fill: "#334155", size: 12 }),
      S.txt(804, 514, "1  Schema / 类型校验", "tiny", { size: 9.8 }),
      S.txt(804, 534, "2  业务规则校验", "tiny", { size: 9.8 }),
      S.txt(804, 554, "3  入库 / API / Agent 工具", "tiny", { size: 9.8 }),

      // Non-negotiable boundary
      S.rect(84, 612, 952, 100, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 640, "语法合法 ≠ 语义正确", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.txt(104, 666, "Schema 保证结构与部分语法约束；字段值、业务事实与权限仍需校验。", "tiny", { size: 10.2 }),
      S.txt(104, 688, "受约束解码的保证因模型 / API 而异；结构合法不等于内容正确。", "tiny", { size: 10.2 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 11 — RAG
 * ------------------------------------------------------------------------ */
function drawRag(S) {
  return S.diagramGroup(
    "diagram-rag",
    "RAG 离线建立文档索引，在线检索证据并组装上下文，由模型生成带引用的答案",
    [
      // Indexing lane
      S.txt(84, 242, "离线：建立索引", "tiny-strong", { size: 11 }),
      S.rect(84, 252, 170, 66, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 279, "文档库", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.txt(104, 299, "制度 / 手册 / 网页", "tiny", { size: 9.4 }),
      S.arrow(254, 285, 274, 285, { color: "blue", width: 1.6 }),
      S.rect(278, 252, 180, 66, { rx: 13, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(298, 279, "切分 Chunk", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(298, 299, "长度 / 结构 / 重叠", "tiny", { size: 9.4 }),
      S.arrow(458, 285, 478, 285, { color: "blue", width: 1.6 }),
      S.rect(482, 252, 180, 66, { rx: 13, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(502, 279, "Embedding", "node-title-sm", { fill: "#155e75", size: 12.5 }),
      S.txt(502, 299, "同一嵌入模型", "tiny", { size: 9.4 }),
      S.arrow(662, 285, 682, 285, { color: "blue", width: 1.6 }),
      S.rect(686, 252, 290, 66, { rx: 13, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(706, 279, "向量索引 + 元数据", "node-title-sm", { fill: "#166534", size: 12.5 }),
      S.txt(706, 299, "来源 / 版本 / 权限 / 时间", "tiny", { size: 9.4 }),

      // Online retrieval
      S.txt(84, 394, "在线：检索与生成", "tiny-strong", { size: 11 }),
      S.flowNode({ x: 84, y: 404, w: 130, h: 74, title: "用户问题", sub: "发票丢了？", tone: "blue", titleSize: 12.5, titleClass: "node-title-sm", subSize: 10.3 }),
      S.flowNode({ x: 234, y: 404, w: 130, h: 74, title: "查询向量", sub: "Embedding", tone: "blue", titleSize: 12.5, titleClass: "node-title-sm", subSize: 10.5 }),
      S.flowNode({ x: 384, y: 404, w: 150, h: 74, title: "检索 Top-k", sub: "向量索引", tone: "cyan", titleSize: 12.5, titleClass: "node-title-sm", subSize: 10.5 }),
      S.flowNode({ x: 554, y: 404, w: 170, h: 74, title: "上下文组装", sub: "问题 + 证据片段", tone: "gray", titleSize: 12.5, titleClass: "node-title-sm", subSize: 10.5 }),
      S.flowNode({ x: 744, y: 404, w: 150, h: 74, title: "LLM 生成", sub: "基于证据作答", tone: "ink", titleSize: 12.5, titleClass: "node-title-sm", subSize: 10.3, subClass: "node-sub-inv" }),

      S.arrow(214, 441, 230, 441, { color: "blue", width: 1.5 }),
      S.arrow(364, 441, 380, 441, { color: "blue", width: 1.5 }),
      S.arrow(534, 441, 550, 441, { color: "blue", width: 1.5 }),
      S.arrow(724, 441, 740, 441, { color: "blue", width: 1.5 }),

      // Index -> retrieval
      S.arrow(0, 0, 0, 0, {
        d: "M 830 320 C 830 356, 459 340, 459 400",
        color: "cyan",
        width: 1.5
      }),
      S.txt(652, 356, "相似度检索", "tiny", { fill: "#155e75", size: 9.2 }),

      // Answer and citations
      S.arrow(819, 478, 819, 508, { color: "green", width: 1.6 }),
      S.rect(84, 512, 952, 152, { rx: 16, fill: "#f0fdf4", stroke: "#bbf7d0", sw: 1.5 }),
      S.txt(104, 540, "答案（示例）", "node-title-sm", { fill: "#166534", size: 12.5 }),
      S.txt(1008, 540, "带引用 · 可追溯", "tiny", { anchor: "end", fill: "#166534", size: 9.5 }),
      S.multiline(104, 570, "发票丢失时，可先提交补开证明和情况说明。[1]\n具体材料与时限以制度为准。[2]", "tiny", { lineHeight: 19, size: 11.5 }),
      S.line(612, 534, 612, 642, { stroke: "#bbf7d0", width: 1 }),
      S.txt(636, 540, "引用来源", "node-title-sm", { fill: "#166534", size: 12 }),
      S.rect(636, 554, 380, 34, { rx: 9, fill: "#ffffff", stroke: "#bbf7d0" }),
      S.txt(650, 576, "[1]  差旅报销制度 · §3.2", "tiny", { fill: "#166534", size: 10.3 }),
      S.rect(636, 596, 380, 34, { rx: 9, fill: "#ffffff", stroke: "#bbf7d0" }),
      S.txt(650, 618, "[2]  票据遗失处理指引 · §2.1", "tiny", { fill: "#166534", size: 10.3 }),

      S.txt(84, 700, "RAG 不修改模型参数；效果取决于检索质量、上下文组装与引用校验。", "core-note", { size: 10 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 12 — Hybrid Search and Reranking
 * ------------------------------------------------------------------------ */
function drawHybridSearch(S) {
  const lane = (x, color, title, subtitle, docs) => {
    const rows = docs
      .map((doc, index) => {
        const y = 376 + index * 31;
        return (
          S.circle(x + 24, y + 9, 8.5, { fill: color === "#0e7490" ? "#ecfeff" : "#eef2ff", stroke: color === "#0e7490" ? "#a5f3fc" : "#c7d2fe", sw: 1 }) +
          S.txt(x + 24, y + 12.4, "0" + (index + 1), "kp-num", { anchor: "middle", fill: color, size: 8.2 }) +
          S.txt(x + 40, y + 13, doc, "tiny", { fill: "#334155", size: 10.4 })
        );
      })
      .join("");
    return (
      S.rect(x, 324, x === 84 ? 420 : 480, 150, { rx: 14, fill: "#ffffff", stroke: color === "#0e7490" ? "#a5f3fc" : "#c7d2fe", sw: 1.4 }) +
      S.txt(x + 20, 350, title, "node-title-sm", { fill: color === "#0e7490" ? "#155e75" : "#1e3a8a", size: 12.7 }) +
      S.txt(x + 20, 365, subtitle, "tiny", { size: 9.4 }) +
      rows
    );
  };

  return S.diagramGroup(
    "diagram-hybrid-search",
    "查询并行进入关键词检索与向量检索，结果融合后重排，返回最终 Top-k",
    [
      S.rect(320, 242, 320, 56, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(346, 263, "用户查询", "tiny-strong", { fill: "#1e3a8a", size: 9.8 }),
      S.txt(346, 285, "报销发票丢失怎么办", "node-title-sm", { fill: "#0f172a", size: 14 }),

      S.arrow(0, 0, 0, 0, { d: "M 400 298 C 360 310, 300 312, 294 320", color: "blue", width: 1.5 }),
      S.arrow(0, 0, 0, 0, { d: "M 560 298 C 600 310, 760 312, 796 320", color: "cyan", width: 1.5 }),

      lane(
        84,
        "#3d4ed8",
        "关键词检索（SPARSE）",
        "BM25 · 精确词匹配",
        ["报销发票丢失怎么办", "报销发票丢失的补救", "差旅报销需要哪些材料"]
      ),
      lane(
        556,
        "#0e7490",
        "向量检索（DENSE）",
        "Embedding · 语义相近",
        ["票据遗失可申请补开证明", "报销凭证遗失的处理办法", "出差费用报销材料清单"]
      ),

      // Fusion
      S.arrow(294, 474, 294, 504, { color: "blue", width: 1.5 }),
      S.arrow(0, 0, 0, 0, {
        d: "M 796 474 C 796 492, 700 494, 600 494 C 460 494, 370 488, 340 504",
        color: "cyan",
        width: 1.5
      }),
      S.rect(84, 508, 280, 120, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 536, "结果融合（RRF）", "node-title-sm", { fill: "#1e3a8a", size: 12.4 }),
      S.txt(104, 561, "score(d) = Σ 1/(k + rankᵢ(d))", "code", { fill: "#475569", size: 10.2 }),
      S.txt(104, 582, "不依赖原始分数尺度", "tiny", { size: 9.5 }),
      S.txt(104, 600, "可加权 / 可归一化", "tiny", { size: 9.5 }),

      // Rerank
      S.rect(396, 508, 300, 120, { rx: 14, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(416, 536, "重排（Reranker）", "node-title-sm", { fill: "#0f172a", size: 12.4 }),
      S.txt(416, 561, "Cross-Encoder / LLM", "code", { fill: "#3d4ed8", size: 10.3 }),
      S.txt(416, 582, "对 query–doc 逐对打分", "tiny", { size: 9.6 }),
      S.txt(416, 600, "只处理少量候选", "tiny", { size: 9.6 }),
      S.arrow(364, 568, 392, 568, { color: "muted", width: 1.5 }),

      // Final
      S.arrow(696, 568, 724, 568, { color: "muted", width: 1.5 }),
      S.rect(728, 508, 308, 120, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(748, 536, "最终 Top-k", "node-title-sm", { fill: "#166534", size: 12.4 }),
      S.txt(748, 562, "01  票据遗失可申请补开证明", "tiny", { fill: "#166534", size: 9.6 }),
      S.txt(748, 586, "02  报销发票丢失的补救", "tiny", { fill: "#166534", size: 9.6 }),
      S.txt(748, 610, "03  报销凭证遗失的处理办法", "tiny", { fill: "#166534", size: 9.6 }),

      S.txt(84, 662, "关键词擅长精确匹配；向量擅长同义与语义泛化。", "core-note", { size: 10 }),
      S.txt(84, 684, "融合与重排参数（Top-k、权重、阈值）需用评测集确定。", "core-note", { size: 10 })
    ].join("")
  );
}
