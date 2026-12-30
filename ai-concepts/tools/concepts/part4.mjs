/**
 * Part IV — 工程与安全治理
 */

export const concepts = [
  {
    no: "18",
    slug: "ai-evaluations",
    part: 3,
    en: "AI Evaluations",
    cn: "AI 评估",
    definition: "用有代表性的测试集、明确指标和可重复流程，衡量 AI 系统质量并驱动迭代的方法。",
    mechanism: [
      { stage: "输入", text: "评测集、基线与评分标准" },
      { stage: "处理", text: "批量运行被测系统；规则、模型或人工评分" },
      { stage: "输出", text: "指标、失败样本与对比报告；驱动修改后回归" }
    ],
    application: {
      text: "模型 / Prompt / 检索 / Agent 版本对比，上线前验收与回归测试。",
      chips: ["上线验收", "回归测试"]
    },
    insights: [
      { lead: "评测 ≠ 可观测", text: "评测在受控测试集上比较；可观测性看生产运行态。" },
      { lead: "测试集要代表真实", text: "覆盖典型、困难与边界样本；防止对测试集过拟合。" },
      { lead: "多指标与人工", text: "单一分数会误导；LLM 裁判需校准，关键场景保留人工。" }
    ],
    summary: "AI 评估用代表性测试集和明确指标对系统做可重复的比较，用失败样本和版本对比驱动迭代。",
    draw: drawEvaluations
  },
  {
    no: "19",
    slug: "ai-observability",
    part: 3,
    en: "AI Observability",
    cn: "AI 可观测性",
    definition: "采集并关联 AI 应用运行时的 Trace、日志与指标，以理解和诊断其行为与性能。",
    mechanism: [
      { stage: "输入", text: "请求进入应用" },
      { stage: "处理", text: "为检索、模型、工具等步骤埋点\n生成带 Trace ID 的 Span" },
      { stage: "输出", text: "可查询的调用链、延迟 / Token / 错误 / 成本与告警" }
    ],
    application: {
      text: "生产排障、延迟与 Token 成本优化、质量回放与合规审计。",
      chips: ["生产排障", "降本"]
    },
    insights: [
      { lead: "≠ 评估", text: "评估在测试集上比较质量；可观测性看生产运行态。" },
      { lead: "Trace 串起现场", text: "Trace ID 关联检索、模型、工具与重试；日志和指标互补。" },
      { lead: "隐私与成本", text: "Prompt / 响应日志要脱敏、控权与采样；Token、延迟与成本要监控。" }
    ],
    summary: "AI 可观测性用 Trace、日志和指标记录一次请求的完整执行链路，让延迟、Token、成本与错误可诊断、可追溯。",
    draw: drawObservability
  },
  {
    no: "20",
    slug: "ai-security",
    part: 3,
    en: "AI Security",
    cn: "AI 安全",
    definition: "用身份权限、数据保护、注入防御和操作控制，约束模型与 Agent 的访问和行动边界。",
    mechanism: [
      { stage: "输入", text: "用户、文档、网页、工具输出等不可信内容" },
      { stage: "处理", text: "身份认证与最小权限；数据分级、脱敏与隔离\n注入防护；操作审批" },
      { stage: "输出", text: "受控的回答与操作；全过程审计与告警" }
    ],
    application: {
      text: "企业 Copilot、客服、知识库问答和自动执行任务的 Agent。",
      chips: ["企业 Copilot", "自动执行"]
    },
    insights: [
      { lead: "注入不只来自用户", text: "检索文档、网页和工具结果都可能携带间接提示词注入。" },
      { lead: "纵深防御", text: "模型 / 提示词防护可被绕过；权限、沙箱、白名单与人工审批更关键。" },
      { lead: "把输出当不可信", text: "工具调用与代码执行前要校验参数、限制范围并记录审计。" }
    ],
    summary: "AI 安全用身份、数据、注入与操作四类控制构建纵深防御，让模型和 Agent 的能力保持在可信边界内。",
    draw: drawSecurity
  }
];

/* --------------------------------------------------------------------------
 * 18 — AI Evaluations
 * ------------------------------------------------------------------------ */
function drawEvaluations(S) {
  const metricCards = [
    { title: "任务成功率", base: 0.68, candidate: 0.8, status: "↑" },
    { title: "引用正确率", base: 0.72, candidate: 0.84, status: "↑" },
    { title: "格式合规率", base: 0.9, candidate: 0.96, status: "↑" },
    { title: "安全通过率", base: 0.8, candidate: 0.92, status: "↑" }
  ];
  const cardsXml = metricCards
    .map((metric, index) => {
      const x = 104 + index * 228;
      return (
        S.rect(x, 420, 210, 98, { rx: 10, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.1 }) +
        S.txt(x + 14, 444, metric.title, "node-title-sm", { fill: "#334155", size: 11.4 }) +
        S.txt(x + 196, 444, metric.status, "node-title-sm", { anchor: "end", fill: "#15803d", size: 13 }) +
        S.txt(x + 14, 469, "基线", "tiny", { fill: "#64748b", size: 8.8 }) +
        S.rect(x + 52, 460, metric.base * 100, 10, { rx: 5, fill: "#cbd5e1", stroke: "none", sw: 0 }) +
        S.txt(x + 14, 490, "候选", "tiny", { fill: "#64748b", size: 8.8 }) +
        S.rect(x + 52, 481, metric.candidate * 100, 10, { rx: 5, fill: "#3d4ed8", stroke: "none", sw: 0 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-evaluations",
    "AI 评估从测试集运行被测系统，评分并汇总指标，再通过失败样本分析、修改与回归测试迭代",
    [
      // Inputs / run / score
      S.rect(84, 248, 300, 100, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 274, "评测集", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.txt(104, 294, "代表性、困难与边界样本", "tiny", { size: 9.6 }),
      S.chip(104, 304, "典型", { width: 54, height: 22, padX: 8, fontSize: 9.3, fill: "#ffffff", stroke: "#c7d2fe", color: "#1e3a8a" }),
      S.chip(164, 304, "困难", { width: 54, height: 22, padX: 8, fontSize: 9.3, fill: "#ffffff", stroke: "#c7d2fe", color: "#1e3a8a" }),
      S.chip(224, 304, "边界", { width: 54, height: 22, padX: 8, fontSize: 9.3, fill: "#ffffff", stroke: "#c7d2fe", color: "#1e3a8a" }),

      S.rect(408, 248, 300, 100, { rx: 14, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(428, 274, "被测系统", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(428, 294, "模型 / Prompt / RAG / Agent", "tiny", { size: 9.6 }),
      S.txt(428, 318, "固定版本，才能比较", "tiny", { fill: "#64748b", size: 9.3 }),

      S.rect(732, 248, 280, 100, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(752, 274, "评分器", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(752, 294, "规则 · LLM judge · 人工", "tiny", { size: 9.6 }),
      S.txt(752, 318, "金标准 / rubric / 自动断言", "tiny", { fill: "#64748b", size: 9.3 }),

      S.arrow(384, 298, 404, 298, { color: "blue", width: 1.5 }),
      S.arrow(708, 298, 728, 298, { color: "blue", width: 1.5 }),
      S.arrow(872, 348, 872, 376, { color: "blue", width: 1.5 }),

      // Dashboard
      S.rect(84, 380, 952, 160, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 406, "指标与版本对比（示意）", "node-title-sm", { fill: "#334155", size: 12.3 }),
      S.txt(1016, 406, "基线 / 候选", "tiny", { anchor: "end", size: 9.2 }),
      cardsXml,

      // Failure loop
      S.rect(84, 560, 952, 112, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(104, 586, "失败样本分析 → 修改 → 回归测试", "node-title-sm", { fill: "#92400e", size: 12.2 }),
      S.rect(104, 598, 270, 56, { rx: 10, fill: "#ffffff", stroke: "#fde68a" }),
      S.txt(118, 618, "失败样本", "tiny-strong", { fill: "#92400e", size: 10.2 }),
      S.txt(118, 637, "检索缺失 / 格式错误 / 判断偏差", "tiny", { size: 9.1 }),
      S.arrow(378, 626, 388, 626, { color: "amber", width: 1.3 }),
      S.rect(392, 598, 200, 56, { rx: 10, fill: "#ffffff", stroke: "#fde68a" }),
      S.txt(406, 618, "归因", "tiny-strong", { fill: "#92400e", size: 10.2 }),
      S.txt(406, 637, "检索 / Prompt / 模型 / 数据", "tiny", { size: 9.1 }),
      S.arrow(596, 626, 606, 626, { color: "amber", width: 1.3 }),
      S.rect(610, 598, 170, 56, { rx: 10, fill: "#ffffff", stroke: "#fde68a" }),
      S.txt(624, 618, "修改", "tiny-strong", { fill: "#92400e", size: 10.2 }),
      S.txt(624, 637, "检索 / Prompt / 模型", "tiny", { size: 9.1 }),
      S.arrow(784, 626, 794, 626, { color: "amber", width: 1.3 }),
      S.rect(798, 598, 160, 56, { rx: 10, fill: "#ffffff", stroke: "#fde68a" }),
      S.txt(812, 618, "回归测试", "tiny-strong", { fill: "#92400e", size: 10.2 }),
      S.txt(812, 637, "重跑评测集，比较版本", "tiny", { size: 9.1 }),

      // Boundary
      S.rect(84, 684, 952, 44, { rx: 10, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(104, 712, "评测 ≠ 可观测性：评测在受控测试集上比较质量；可观测性看生产运行态。", "tiny", { size: 10 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 19 — AI Observability
 * ------------------------------------------------------------------------ */
function drawObservability(S) {
  const metrics = [
    { label: "总延迟", value: "3.2s", sub: "P95 4.1s" },
    { label: "Token 消耗", value: "1,520", sub: "输入 1,200 · 输出 320" },
    { label: "错误 / 重试", value: "0 / 1", sub: "工具超时后成功" },
    { label: "估算成本", value: "$0.0042", sub: "示意" }
  ];
  const metricXml = metrics
    .map((metric, index) => {
      const y = 288 + index * 64;
      return (
        S.rect(736, y, 280, 56, { rx: 10, fill: "#f8fafc", stroke: "#dbe3ef", sw: 1.1 }) +
        S.txt(752, y + 18, metric.label, "tiny", { fill: "#64748b", size: 9.2 }) +
        S.txt(752, y + 43, metric.value, "node-title", { fill: "#1e3a8a", size: 17 }) +
        S.txt(1000, y + 38, metric.sub, "tiny", { anchor: "end", size: 8.7 })
      );
    })
    .join("");

  const rows = [
    { top: 320, label: "agent.run · 3.2s", start: 310, end: 630, color: "#3d4ed8", indent: 104, root: true },
    { top: 354, label: "retrieval.search · 0.42s", start: 310, end: 352, color: "#0e7490", indent: 124 },
    { top: 388, label: "llm.generate · 2.1s", start: 352, end: 562, color: "#3d4ed8", indent: 124 },
    { top: 422, label: "tool.call · 0.5s", start: 562, end: 612, color: "#b45309", indent: 124 },
    { top: 456, label: "response · 0.2s", start: 612, end: 630, color: "#15803d", indent: 124 }
  ];
  const traceXml = rows
    .map((row) => {
      const barY = row.top + 2;
      const labelY = row.top + 16;
      return (
        (row.root ? "" : S.line(122, labelY - 5, 122, barY + 14, { stroke: "#cbd5e1", width: 1 })) +
        S.line(122, labelY - 5, row.indent - 4, labelY - 5, { stroke: "#cbd5e1", width: 1 }) +
        S.txt(row.indent, labelY, row.label, "tiny", { fill: "#334155", size: 9.4 }) +
        S.rect(row.start, barY, row.end - row.start, 14, { rx: 4, fill: row.color, stroke: "none", sw: 0 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-ai-observability",
    "一次 AI 请求的 Trace 时间线、Token 与延迟指标、日志，以及 Traces、Logs、Metrics 三类可观测性信号",
    [
      // Trace and waterfall
      S.rect(84, 246, 600, 320, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(104, 272, "一次请求的 Trace（示意）", "node-title", { fill: "#0f172a", size: 14 }),
      S.txt(664, 272, "trace_id: 7f3a9c", "code", { anchor: "end", fill: "#64748b", size: 9.2 }),
      S.txt(104, 296, "分析 Q3 差旅费用并生成图表", "tiny-strong", { fill: "#334155", size: 10 }),
      S.line(310, 310, 630, 310, { stroke: "#dbe3ef", width: 1 }),
      S.txt(310, 304, "0s", "tiny", { anchor: "middle", size: 8.4 }),
      S.txt(410, 304, "1s", "tiny", { anchor: "middle", size: 8.4 }),
      S.txt(510, 304, "2s", "tiny", { anchor: "middle", size: 8.4 }),
      S.txt(610, 304, "3s", "tiny", { anchor: "middle", size: 8.4 }),
      traceXml,
      S.line(104, 496, 664, 496, { stroke: "#e2e8f0", width: 1 }),
      S.txt(104, 518, "日志（用同一个 Trace ID 关联）", "tiny-strong", { fill: "#334155", size: 9.8 }),
      S.txt(104, 541, "[7f3a9c] retrieval.search docs=3 42ms", "code", { fill: "#64748b", size: 9 }),
      S.txt(104, 558, "[7f3a9c] tool.call timeout retry=1 500ms", "code", { fill: "#b45309", size: 9 }),

      // Metrics
      S.rect(716, 246, 320, 320, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(736, 272, "关键指标（示意）", "node-title", { fill: "#0f172a", size: 14 }),
      metricXml,

      // Three pillars
      S.rect(84, 590, 300, 100, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 618, "Traces", "node-title-sm", { fill: "#1e3a8a", size: 13 }),
      S.multiline(104, 642, "一次请求的调用链与 span；\n用因果关系还原执行现场。", "tiny", { lineHeight: 16, size: 9.8 }),
      S.rect(400, 590, 300, 100, { rx: 14, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(420, 618, "Logs", "node-title-sm", { fill: "#155e75", size: 13 }),
      S.multiline(420, 642, "事件、错误与上下文；\n可按 trace_id 关联到具体步骤。", "tiny", { lineHeight: 16, size: 9.8 }),
      S.rect(716, 590, 320, 100, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(736, 618, "Metrics", "node-title-sm", { fill: "#166534", size: 13 }),
      S.multiline(736, 642, "延迟、Token、成本、错误率与趋势；\n用聚合指标发现系统性问题。", "tiny", { lineHeight: 16, size: 9.8 }),

      S.txt(84, 716, "评估回答测试集上的“好不好”；可观测性回答生产中的“发生了什么、为什么”。", "core-note", { size: 10 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 20 — AI Security
 * ------------------------------------------------------------------------ */
function drawSecurity(S) {
  const block = (x, w, title, lines, fill, stroke, titleFill, textFill) => {
    return (
      S.rect(x, 252, w, 126, { rx: 13, fill, stroke, sw: 1.4 }) +
      S.txt(x + 14, 277, title, "node-title-sm", { fill: titleFill, size: 11.3 }) +
      S.multiline(x + 14, 301, lines, "tiny", { lineHeight: 15, size: 9.2, fill: textFill || "#475569" })
    );
  };

  const dataCards = [
    { title: "分类分级", sub: "按敏感度控制可见性" },
    { title: "最小必要", sub: "只提供任务所需片段" },
    { title: "脱敏 / 加密", sub: "传输与存储保护" },
    { title: "出域控制", sub: "限制外发、留存与训练使用" }
  ];
  const dataXml = dataCards
    .map((item, index) => {
      const x = 104 + index * 228;
      return (
        S.rect(x, 440, 210, 78, { rx: 10, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.1 }) +
        S.txt(x + 14, 467, item.title, "node-title-sm", { fill: "#334155", size: 11.4 }) +
        S.txt(x + 14, 490, item.sub, "tiny", { size: 9.3 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-ai-security",
    "不可信内容经过身份权限、注入防御、模型、操作控制进入外部系统，数据保护贯穿全链路",
    [
      block(84, 122, "不可信内容", "用户输入\n检索文档 / 网页\n工具输出", "#fef2f2", "#fecaca", "#991b1b"),
      block(226, 140, "01 身份与权限", "认证 · 最小权限\n作用域令牌", "#ffffff", "#c7d2fe", "#1e3a8a"),
      block(386, 160, "02 注入防御", "来源标记\n数据 / 指令隔离\n直接 / 间接注入检测", "#fffbeb", "#fde68a", "#92400e"),
      block(566, 160, "模型 / Agent", "只见必要上下文\n不持有长期密钥", "#0f172a", "#0f172a", "#ffffff", "#cbd5e1"),
      block(746, 150, "04 操作控制", "白名单 · 参数校验\n沙箱 · 审批 · 审计", "#ffffff", "#fde68a", "#92400e"),
      block(916, 120, "外部系统", "API / 数据\n执行动作", "#f0fdf4", "#bbf7d0", "#166534"),

      S.arrow(206, 315, 222, 315, { color: "red", width: 1.4 }),
      S.arrow(366, 315, 382, 315, { color: "amber", width: 1.4 }),
      S.arrow(546, 315, 562, 315, { color: "amber", width: 1.4 }),
      S.arrow(726, 315, 742, 315, { color: "amber", width: 1.4 }),
      S.arrow(896, 315, 912, 315, { color: "green", width: 1.4 }),

      // Data protection, cross-cutting
      S.rect(84, 398, 952, 140, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 426, "03 数据保护", "node-title-sm", { fill: "#334155", size: 12.2 }),
      S.txt(218, 426, "贯穿输入、检索、模型与输出", "tiny", { fill: "#64748b", size: 9.5 }),
      dataXml,

      // Principles
      S.rect(84, 562, 952, 150, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(104, 588, "防御原则", "node-title-sm", { fill: "#92400e", size: 12.2 }),
      S.txt(104, 614, "检索文档、网页和工具输出都可能携带间接提示词注入；模型输出同样可能被污染。", "tiny", { fill: "#92400e", size: 9.9 }),
      S.txt(104, 638, "不能只靠提示词或单一过滤器：权限、隔离、白名单、人工审批与审计共同构成纵深防御。", "tiny", { fill: "#92400e", size: 9.9 }),
      S.txt(104, 662, "把模型当作不可信组件：给它最小权限，把它生成的每个动作交给程序校验。", "tiny", { fill: "#92400e", size: 9.9 }),
      S.txt(104, 692, "目标不是“永不失败”，而是让失败可被限制、可被发现、可被追溯。", "tiny", { fill: "#92400e", size: 9.9 })
    ].join("")
  );
}
