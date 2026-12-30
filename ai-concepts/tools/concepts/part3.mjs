/**
 * Part III — 工具与 Agent 体系
 */

export const concepts = [
  {
    no: "13",
    slug: "tool-calling",
    part: 2,
    en: "Tool Calling",
    cn: "工具调用",
    definition: "模型输出结构化的工具调用请求，由应用程序执行外部工具并把结果返回模型的过程。",
    mechanism: [
      { stage: "输入", text: "用户请求 + 工具定义（名称、参数 Schema）" },
      { stage: "处理", text: "模型生成工具名与 JSON 参数\n运行时校验、鉴权并执行" },
      { stage: "输出", text: "工具结果回到模型；模型继续推理或给出最终答复" }
    ],
    application: {
      text: "查询业务数据、创建工单、发送通知、调用内部 API 与协同 Agent。",
      chips: ["内部 API", "Agent 任务"]
    },
    insights: [
      { lead: "模型只提议", text: "真正的执行、鉴权与副作用控制在应用 / 运行时。" },
      { lead: "调用 ≠ 协议", text: "调用是模型输出机制；MCP 是连接工具服务器的协议。" },
      { lead: "安全先行", text: "参数校验、最小权限、幂等、重试与审计缺一不可。" }
    ],
    summary: "工具调用让模型用结构化参数提议外部操作，由运行时校验并执行，再把结果回传驱动下一轮推理。",
    draw: drawToolCalling
  },
  {
    no: "14",
    slug: "mcp",
    part: 2,
    en: "MCP",
    cn: "模型上下文协议",
    definition: "一个开放协议：让 AI 应用（Host）通过 Client 连接 Server，以统一方式获得工具、资源与提示词。",
    mechanism: [
      { stage: "输入", text: "Host 配置的 Server 与用户授权" },
      { stage: "处理", text: "发现能力并建立 1:1 Client 连接\n按需读取资源或调用工具" },
      { stage: "输出", text: "外部上下文与操作结果，经 Client 返回 Host" }
    ],
    application: {
      text: "IDE / 桌面助手连接文件系统与代码库；企业知识库、工单与数据库接入 Agent 平台。",
      chips: ["IDE 助手", "企业系统"]
    },
    insights: [
      { lead: "Host 控权限", text: "Client 连接由 Host 创建；授权与用户同意也在 Host。" },
      { lead: "1 Client ↔ 1 Server", text: "每个 Client 维护到对应 Server 的连接；Host 可管理多个。" },
      { lead: "不是模型能力", text: "MCP 是集成协议；模型仍经工具调用使用这些能力。" }
    ],
    summary: "MCP 用统一的 JSON-RPC 协议连接 Host、Client 与 Server，让 AI 应用发现并调用外部工具、资源与提示词。",
    draw: drawMcp
  },
  {
    no: "15",
    slug: "agent-orchestration",
    part: 2,
    en: "Agent Orchestration",
    cn: "Agent 编排",
    definition: "由编排器在规划、执行、观察与校验之间循环，动态决定下一步的 Agent 运行方式。",
    mechanism: [
      { stage: "输入", text: "目标、约束、工具、记忆与 Skills" },
      { stage: "处理", text: "规划步骤 → 匹配并加载 Skills\n执行动作 → 观察结果 → 校验" },
      { stage: "输出", text: "结果与过程记录；或触发人工 / 停止条件" }
    ],
    application: {
      text: "多步骤研究分析、跨系统操作、代码修复与报告生成。",
      chips: ["复杂任务", "跨系统"]
    },
    insights: [
      { lead: "≠ 固定工作流", text: "工作流按预设路径；编排器按观察改下一步，并按需加载 Skills。" },
      { lead: "循环必须能停", text: "设置步数、时间、成本、置信度与人工审批等终止条件。" },
      { lead: "验证不可省", text: "执行结果要检查；否则错误会在循环中被放大。" }
    ],
    summary: "Agent 编排让模型在规划、执行、观察与校验之间循环，按结果动态决策，直到完成或触发停止条件。",
    draw: drawAgentOrchestration
  },
  {
    no: "16",
    slug: "agent-memory",
    part: 2,
    en: "Agent Memory",
    cn: "Agent 记忆",
    definition: "让 Agent 从交互中提取信息、持久化存储，并在后续任务中检索和更新的机制。",
    mechanism: [
      { stage: "输入", text: "对话、任务结果、工具输出与用户反馈" },
      { stage: "处理", text: "提取事实 / 偏好 / 事件；写入、合并、更新记忆库" },
      { stage: "输出", text: "按需检索相关记忆并注入当前上下文；支持遗忘与修正" }
    ],
    application: {
      text: "长期个人助手记住偏好、企业流程 Agent 复用历史工单、跨会话项目协作。",
      chips: ["长期助手", "个性化"]
    },
    insights: [
      { lead: "记忆 ≠ 上下文窗口", text: "上下文窗口是当前工作区；记忆库需要检索后才进入窗口。" },
      { lead: "记忆会出错", text: "需记录来源、时间与置信度，并支持纠正、过期和删除。" },
      { lead: "检索决定效果", text: "存得多不等于用得好；相关性、时效与权限同样关键。" }
    ],
    summary: "Agent 记忆把交互中值得保留的信息存入外部记忆库，在需要时检索回上下文，实现跨轮次、跨会话的连续性。",
    draw: drawAgentMemory
  },
  {
    no: "17",
    slug: "model-routing",
    part: 2,
    en: "Model Routing",
    cn: "模型路由",
    definition: "根据任务特征、能力需求与成本预算，为每个请求选择最合适模型或工具的策略层。",
    mechanism: [
      { stage: "输入", text: "请求、任务特征与预算 / 延迟约束" },
      { stage: "处理", text: "规则 / 分类器判定任务类型与难度\n匹配模型能力与成本" },
      { stage: "输出", text: "选中的模型及参数；失败时升级或回退" }
    ],
    application: {
      text: "企业 AI 网关、客服分流、成本与延迟治理、模型升级 / 降级。",
      chips: ["AI 网关", "成本治理"]
    },
    insights: [
      { lead: "不是越大越好", text: "任务质量、延迟与成本需要一起优化。" },
      { lead: "路由要可解释", text: "规则、分类器或评测驱动都可；要能审计与回放。" },
      { lead: "回退要设计", text: "超时、错误、低置信与安全请求应有升级或拒答路径。" }
    ],
    summary: "模型路由把请求交给能力、成本与延迟最匹配的模型，并通过回退与升级策略提升可用性。",
    draw: drawModelRouting
  }
];

/* --------------------------------------------------------------------------
 * 13 — Tool Calling
 * ------------------------------------------------------------------------ */
function drawToolCalling(S) {
  const lanes = [
    { x: 159, boxX: 84, w: 150, title: "用户", fill: "#f8fafc", stroke: "#dbe3ef", color: "#0f172a" },
    { x: 399, boxX: 274, w: 250, title: "应用 / 运行时", fill: "#eef2ff", stroke: "#c7d2fe", color: "#1e3a8a" },
    { x: 674, boxX: 564, w: 220, title: "模型", fill: "#0f172a", stroke: "#0f172a", color: "#ffffff" },
    { x: 922, boxX: 824, w: 196, title: "工具 / API", fill: "#f0fdf4", stroke: "#bbf7d0", color: "#166534" }
  ];
  const laneHeader = lanes
    .map(
      (lane) =>
        S.rect(lane.boxX, 248, lane.w, 52, { rx: 12, fill: lane.fill, stroke: lane.stroke, sw: 1.3 }) +
        S.txt(lane.x, 280, lane.title, "node-title-sm", { anchor: "middle", fill: lane.color, size: 13 })
    )
    .join("");
  const lifelines = lanes
    .map(
      (lane) =>
        S.line(lane.x, 302, lane.x, 628, { stroke: "#cbd5e1", width: 1.2, dash: "5 5" })
    )
    .join("");

  const steps = [
    { y: 318, x1: 159, x2: 399, label: "① 请求", color: "blue" },
    { y: 358, x1: 399, x2: 674, label: "② 问题 + 工具定义", color: "blue" },
    { y: 398, x1: 674, x2: 399, label: "③ tool_call(name, args)", color: "amber", code: true },
    { y: 438, x1: 399, x2: 922, label: "④ 校验 / 鉴权后执行", color: "amber" },
    { y: 478, x1: 922, x2: 399, label: "⑤ 结果 / 错误", color: "green" },
    { y: 518, x1: 399, x2: 674, label: "⑥ tool_result 回传", color: "green", code: true },
    { y: 558, x1: 674, x2: 399, label: "⑦ 最终回答", color: "blue" },
    { y: 598, x1: 399, x2: 159, label: "⑧ 展示 / 继续任务", color: "blue" }
  ];
  const stepXml = steps
    .map((step) => {
      const mid = (step.x1 + step.x2) / 2;
      return (
        S.arrow(step.x1, step.y, step.x2, step.y, { color: step.color, width: 1.6 }) +
        S.txt(mid, step.y - 7, step.label, step.code ? "code" : "tiny", {
          anchor: "middle",
          fill: step.color === "amber" ? "#92400e" : step.color === "green" ? "#166534" : "#334155",
          size: 9.9
        })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-tool-calling",
    "用户、应用运行时、模型与工具之间的工具调用时序：模型只输出调用请求，运行时执行并回传结果",
    [
      ...lanes.map((lane) => S.rect(lane.boxX, 248, lane.w, 52, { rx: 12, fill: lane.fill, stroke: lane.stroke, sw: 1.3 })),
      ...lanes.map((lane) => S.txt(lane.x, 280, lane.title, "node-title-sm", { anchor: "middle", fill: lane.color, size: 13 })),
      lifelines,
      stepXml,

      S.rect(84, 642, 480, 64, { rx: 12, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 662, "模型的工具调用（示意）", "tiny-strong", { fill: "#334155", size: 10.2 }),
      S.txt(104, 684, '{"name":"search_orders","arguments":{"order_id":"A1024"}}', "code", {
        fill: "#475569",
        size: 9.6
      }),

      S.multiline(604, 662, "模型提议，应用执行：鉴权、参数校验与副作用控制都在运行时。\nMCP 则是 Host 连接外部 Server 的协议，不是模型输出本身。", "core-note", {
        lineHeight: 19,
        size: 9.9
      })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 14 — MCP
 * ------------------------------------------------------------------------ */
function drawMcp(S) {
  const capabilities = (x, y) => {
    let cursor = x;
    return ["tools", "resources", "prompts"]
      .map((label) => {
        const w = Math.ceil(S.pillWidth(label, 9.4, true) + 18);
        const xml = S.chip(cursor, y, label, {
          width: w,
          height: 22,
          padX: 8,
          fontSize: 9.4,
          mono: true,
          fill: "#ffffff",
          stroke: "#bbf7d0",
          color: "#166534"
        });
        cursor += w + 7;
        return xml;
      })
      .join("");
  };
  const client = (x, y, name, target) =>
    S.rect(x, y, 170, 58, { rx: 11, fill: "#ffffff", stroke: "#c7d2fe", sw: 1.2 }) +
    S.txt(x + 16, y + 24, name, "node-title-sm", { fill: "#1e3a8a", size: 11.8 }) +
    S.txt(x + 16, y + 44, target + " · 1:1", "tiny", { fill: "#64748b", size: 9.4 });

  return S.diagramGroup(
    "diagram-mcp",
    "MCP 的 Host / Client / Server 架构：每个 Client 与一个 Server 建立连接，Server 提供 tools、resources 与 prompts",
    [
      // Host
      S.rect(84, 250, 390, 320, { rx: 16, fill: "#ffffff", stroke: "#3d4ed8", sw: 1.6 }),
      S.txt(104, 278, "MCP Host", "node-title-sm", { fill: "#1e3a8a", size: 13.5 }),
      S.txt(454, 278, "AI 应用", "tiny", { anchor: "end", fill: "#64748b", size: 9.6 }),
      S.rect(104, 296, 150, 88, { rx: 12, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(179, 334, "LLM", "node-title", { anchor: "middle", fill: "#ffffff", size: 17 }),
      S.txt(179, 356, "模型", "node-sub", { anchor: "middle", fill: "#cbd5e1", size: 10 }),
      client(278, 286, "MCP Client 1", "Server A"),
      client(278, 408, "MCP Client 2", "Server B"),
      S.line(104, 488, 454, 488, { stroke: "#e2e8f0", width: 1 }),
      S.multiline(104, 512, "Host 创建并管理 Client，决定权限与用户同意；\nServer 只提供能力，不替 Host 做授权。", "core-note", {
        lineHeight: 18,
        size: 9.7
      }),
      S.txt(104, 554, "连接生命周期 · 能力发现 · 用户同意", "tiny", { fill: "#64748b", size: 9.4 }),

      // Servers
      S.rect(640, 270, 380, 122, { rx: 16, fill: "#f0fdf4", stroke: "#bbf7d0", sw: 1.5 }),
      S.txt(660, 300, "MCP Server A", "node-title-sm", { fill: "#166534", size: 13 }),
      S.txt(1000, 300, "本地", "tiny", { anchor: "end", fill: "#15803d", size: 9.4 }),
      S.txt(660, 321, "文件系统 / 数据库", "tiny", { fill: "#475569", size: 10 }),
      S.txt(660, 341, "transport: stdio", "code", { fill: "#64748b", size: 9.5 }),
      capabilities(660, 356),

      S.rect(640, 452, 380, 122, { rx: 16, fill: "#f0fdf4", stroke: "#bbf7d0", sw: 1.5 }),
      S.txt(660, 482, "MCP Server B", "node-title-sm", { fill: "#166534", size: 13 }),
      S.txt(1000, 482, "远程", "tiny", { anchor: "end", fill: "#15803d", size: 9.4 }),
      S.txt(660, 503, "企业系统 / SaaS API", "tiny", { fill: "#475569", size: 10 }),
      S.txt(660, 523, "transport: Streamable HTTP", "code", { fill: "#64748b", size: 9.5 }),
      capabilities(660, 538),

      // Dedicated connections
      S.arrow(448, 315, 636, 331, { color: "blue", width: 1.6 }),
      S.arrow(448, 437, 636, 512, { color: "cyan", width: 1.6 }),
      S.txt(540, 404, "JSON-RPC 2.0", "tiny", { anchor: "middle", fill: "#475569", size: 9.4 }),
      S.txt(540, 446, "tools / resources / prompts", "tiny", { anchor: "middle", fill: "#64748b", size: 8.9 }),

      // Spec boundary
      S.rect(84, 598, 936, 116, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 624, "协议边界", "node-title-sm", { fill: "#334155", size: 12.4 }),
      S.txt(104, 650, "MCP 只负责上下文与能力的交换，不规定模型如何使用这些内容。", "tiny", { size: 10.1 }),
      S.txt(104, 671, "Host 管理连接、授权与用户同意；每个 Client 与对应 Server 建立专用连接。", "tiny", { size: 10.1 }),
      S.txt(104, 692, "传输：本地 stdio / 远程 Streamable HTTP；消息：JSON-RPC 2.0。", "tiny", { size: 10.1 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 15 — Agent Orchestration
 * ------------------------------------------------------------------------ */
function drawAgentOrchestration(S) {
  const stage = (x, title, sub, fill, stroke, color) =>
    S.rect(x, 262, 150, 84, { rx: 13, fill, stroke, sw: 1.3 }) +
    S.txt(x + 75, 294, title, "node-title-sm", { anchor: "middle", fill: color, size: 13 }) +
    S.txt(x + 75, 316, sub, "node-sub", { anchor: "middle", size: 10 });

  return S.diagramGroup(
    "diagram-agent-orchestration",
    "Agent 编排在目标、规划、执行、观察与校验之间循环，并带有工具、Skills、状态与停止条件",
    [
      // Loop from verification back to planning
      S.arrow(0, 0, 0, 0, {
        d: "M 704 262 L 704 236 L 329 236 L 329 258",
        color: "amber",
        width: 1.4,
        dash: "5 4"
      }),
      S.txt(518, 228, "未完成 / 不确定 / 新信息 → 重规划", "tiny", { anchor: "middle", fill: "#92400e", size: 9.2 }),

      stage(84, "目标与约束", "成功标准 / 预算", "#f8fafc", "#dbe3ef", "#334155"),
      S.rect(254, 262, 150, 84, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(329, 294, "规划", "node-title-sm", { anchor: "middle", fill: "#1e3a8a", size: 13 }),
      S.txt(329, 316, "拆解 / 下一步", "node-sub", { anchor: "middle", size: 10 }),
      S.rect(424, 262, 170, 84, { rx: 13, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(509, 294, "执行", "node-title-sm", { anchor: "middle", fill: "#155e75", size: 13 }),
      S.txt(509, 316, "工具 / 子 Agent", "node-sub", { anchor: "middle", size: 10 }),
      S.rect(614, 262, 180, 84, { rx: 13, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(704, 294, "观察与校验", "node-title-sm", { anchor: "middle", fill: "#92400e", size: 13 }),
      S.txt(704, 316, "结果 / 错误 / 置信度", "node-sub", { anchor: "middle", size: 9.7 }),
      S.rect(814, 262, 200, 84, { rx: 13, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(914, 294, "结果 / 下一步", "node-title-sm", { anchor: "middle", fill: "#166534", size: 13 }),
      S.txt(914, 316, "完成或触发停止", "node-sub", { anchor: "middle", size: 10 }),

      S.arrow(234, 304, 250, 304, { color: "blue", width: 1.5 }),
      S.arrow(404, 304, 420, 304, { color: "blue", width: 1.5 }),
      S.arrow(594, 304, 610, 304, { color: "blue", width: 1.5 }),
      S.arrow(794, 304, 810, 304, { color: "green", width: 1.5 }),
      S.txt(242, 294, "目标", "tiny", { size: 8.8 }),
      S.txt(412, 294, "行动", "tiny", { size: 8.8 }),
      S.txt(602, 294, "观察", "tiny", { size: 8.8 }),
      S.txt(802, 294, "通过", "tiny", { size: 8.8 }),

      // Resources
      S.rect(254, 456, 150, 90, { rx: 13, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(329, 484, "状态与记忆", "node-title-sm", { anchor: "middle", fill: "#334155", size: 11.8 }),
      S.multiline(329, 505, "进度 / 事实\n失败记录", "node-sub", { anchor: "middle", lineHeight: 15, size: 9.8 }),
      S.rect(424, 456, 170, 90, { rx: 13, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(509, 482, "工具 / 子 Agent / Skills", "node-title-sm", { anchor: "middle", fill: "#155e75", size: 10.9 }),
      S.multiline(509, 501, "检索 / 代码 / 工单 / 子 Agent\nSkills：指令 + 脚本 + 资源", "node-sub", { anchor: "middle", lineHeight: 14.5, size: 9.2 }),
      S.rect(814, 456, 200, 90, { rx: 13, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(914, 484, "停止条件", "node-title-sm", { anchor: "middle", fill: "#92400e", size: 11.8 }),
      S.multiline(914, 505, "目标达成 / 步数\n成本 / 人工审批", "node-sub", { anchor: "middle", lineHeight: 15, size: 9.8 }),

      S.arrow(329, 456, 329, 350, { color: "muted", width: 1.3 }),
      S.arrow(509, 456, 509, 350, { color: "cyan", width: 1.3 }),

      // Workflow comparison
      S.rect(84, 594, 930, 96, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 622, "固定工作流", "node-title-sm", { fill: "#334155", size: 11.8 }),
      S.txt(104, 648, "路径与分支由人预先定义，按步骤执行。", "tiny", { size: 9.9 }),
      S.line(500, 610, 500, 672, { stroke: "#dbe3ef", width: 1 }),
      S.txt(524, 622, "Agent 编排", "node-title-sm", { fill: "#1e3a8a", size: 11.8 }),
      S.txt(524, 648, "依据观察动态选择下一步，循环验证，条件满足时停止。", "tiny", { size: 9.9 }),
      S.txt(524, 670, "验证、停止条件与人工兜底是编排的一部分。", "tiny", { size: 9.5 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 16 — Agent Memory
 * ------------------------------------------------------------------------ */
function drawAgentMemory(S) {
  const rows = [
    { y: 298, title: "语义记忆", sub: "用户偏好、事实、规则", tag: "知识", color: "#3d4ed8", fill: "#eef2ff", stroke: "#c7d2fe" },
    { y: 370, title: "情景记忆", sub: "任务经过、结果、教训", tag: "经历", color: "#0e7490", fill: "#ecfeff", stroke: "#a5f3fc" },
    { y: 442, title: "程序记忆", sub: "Skills、SOP、工具用法", tag: "能力", color: "#15803d", fill: "#f0fdf4", stroke: "#bbf7d0" }
  ];
  const rowXml = rows
    .map(
      (row) =>
        S.rect(610, row.y, 390, 64, { rx: 10, fill: row.fill, stroke: row.stroke, sw: 1.2 }) +
        S.rect(610, row.y + 12, 4, 40, { rx: 2, fill: row.color, stroke: "none", sw: 0 }) +
        S.txt(626, row.y + 26, row.title, "node-title-sm", { fill: row.color, size: 12 }) +
        S.txt(626, row.y + 47, row.sub, "tiny", { fill: "#475569", size: 9.8 }) +
        S.txt(986, row.y + 27, row.tag, "tiny", { anchor: "end", fill: row.color, size: 9.2 })
    )
    .join("");

  return S.diagramGroup(
    "diagram-agent-memory",
    "Agent 从交互中提取记忆，存入语义、情景与程序记忆，检索后注入当前上下文，形成反馈循环",
    [
      S.rect(84, 246, 230, 80, { rx: 13, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 274, "交互 / 任务执行", "node-title-sm", { fill: "#1e3a8a", size: 12 }),
      S.txt(104, 296, "对话、工具结果、反馈", "tiny", { size: 9.6 }),
      S.rect(342, 246, 200, 80, { rx: 13, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(442, 274, "提取 / 合并", "node-title-sm", { anchor: "middle", fill: "#334155", size: 12 }),
      S.txt(442, 296, "事实 / 偏好 / 经历 / 技能", "tiny", { anchor: "middle", size: 9.6 }),
      S.arrow(314, 286, 338, 286, { color: "blue", width: 1.5 }),
      S.arrow(542, 286, 586, 286, { color: "blue", width: 1.5 }),
      S.txt(566, 263, "写入", "tiny", { size: 9 }),

      // Memory tower
      S.rect(590, 238, 430, 310, { rx: 16, fill: "#ffffff", stroke: "#3d4ed8", sw: 1.6 }),
      S.txt(610, 266, "Agent 记忆库", "node-title", { fill: "#1e3a8a", size: 15 }),
      S.txt(610, 285, "持久化存储 · 跨轮次 / 跨会话", "tiny", { size: 9.7 }),
      rowXml,
      S.line(610, 512, 1000, 512, { stroke: "#e2e8f0", width: 1 }),
      S.multiline(610, 526, "每条记忆带：来源 · 时间 · 置信度 · 权限\n支持合并、纠正、过期与删除。", "tiny", { lineHeight: 14, size: 9.1 }),

      // Retrieval / context / decision
      S.arrow(805, 548, 805, 584, { color: "cyan", width: 1.5 }),
      S.txt(818, 568, "检索", "tiny", { fill: "#155e75", size: 9 }),
      S.rect(590, 588, 200, 80, { rx: 13, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(690, 617, "检索 / 重排", "node-title-sm", { anchor: "middle", fill: "#155e75", size: 12 }),
      S.txt(690, 639, "相关性 · 时效 · 权限", "tiny", { anchor: "middle", size: 9.5 }),
      S.rect(330, 588, 230, 80, { rx: 13, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(445, 617, "注入当前上下文", "node-title-sm", { anchor: "middle", fill: "#334155", size: 12 }),
      S.txt(445, 639, "有限窗口 · 当前任务", "tiny", { anchor: "middle", size: 9.5 }),
      S.rect(84, 588, 210, 80, { rx: 13, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(189, 617, "下一次决策", "node-title-sm", { anchor: "middle", fill: "#166534", size: 12 }),
      S.txt(189, 639, "结合任务与记忆", "tiny", { anchor: "middle", size: 9.5 }),
      S.arrow(590, 628, 564, 628, { color: "blue", width: 1.5 }),
      S.arrow(330, 628, 298, 628, { color: "blue", width: 1.5 }),
      S.arrow(0, 0, 0, 0, {
        d: "M 189 588 L 189 332",
        color: "green",
        width: 1.4,
        dash: "5 4"
      }),
      S.txt(204, 450, "新交互", "tiny", { fill: "#166534", size: 9 }),

      // Boundary
      S.rect(84, 684, 952, 44, { rx: 10, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 712, "记忆 ≠ 上下文窗口：记忆是外部持久化存储；只有被检索、选择的部分才进入当前上下文。", "tiny", { size: 10.1 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 17 — Model Routing
 * ------------------------------------------------------------------------ */
function drawModelRouting(S) {
  const tagRow = (labels, x, y) => {
    let cursor = x;
    return labels
      .map((label) => {
        const w = Math.ceil(S.pillWidth(label, 9.6, false) + 18);
        const xml = S.chip(cursor, y, label, {
          width: w,
          height: 22,
          padX: 8,
          fontSize: 9.6,
          fill: "#f8fafc",
          stroke: "#dbe3ef",
          color: "#475569"
        });
        cursor += w + 6;
        return xml;
      })
      .join("");
  };
  const requestPill = (x, y, label, active) =>
    S.chip(x, y, label, {
      width: Math.ceil(S.pillWidth(label, 9.6, false) + 20),
      height: 22,
      padX: 9,
      fontSize: 9.6,
      fill: active ? "#3d4ed8" : "#f8fafc",
      stroke: active ? "#3d4ed8" : "#dbe3ef",
      color: active ? "#ffffff" : "#475569"
    });

  return S.diagramGroup(
    "diagram-model-routing",
    "请求经过任务特征分类与策略匹配，被路由到成本与能力最合适的模型，并保留回退路径",
    [
      // Request
      S.rect(84, 252, 250, 110, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 279, "请求", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.txt(104, 298, "来自用户 / 应用 / Agent", "tiny", { size: 9.2 }),
      requestPill(104, 306, "简单分类", false),
      requestPill(174, 306, "复杂推理", true),
      requestPill(104, 334, "长上下文", false),
      requestPill(174, 334, "多模态", false),
      S.txt(314, 279, "示例", "tiny", { anchor: "end", size: 9 }),
      S.arrow(334, 318, 366, 318, { color: "blue", width: 1.6 }),

      // Router
      S.rect(370, 248, 310, 170, { rx: 14, fill: "#ffffff", stroke: "#3d4ed8", sw: 1.6 }),
      S.txt(390, 278, "Model Router", "node-title-sm", { fill: "#1e3a8a", size: 13 }),
      S.txt(660, 278, "策略层", "tiny", { anchor: "end", size: 9.4 }),
      S.txt(390, 299, "规则 / 分类器 / 评测驱动", "tiny", { size: 9.5 }),
      S.circle(396, 324, 3.2, { fill: "#3d4ed8" }),
      S.txt(410, 328, "任务类型与难度", "tiny", { fill: "#334155", size: 10 }),
      S.circle(396, 350, 3.2, { fill: "#0e7490" }),
      S.txt(410, 354, "能力 / 上下文 / 模态", "tiny", { fill: "#334155", size: 10 }),
      S.circle(396, 376, 3.2, { fill: "#b45309" }),
      S.txt(410, 380, "成本 / 延迟 / 预算", "tiny", { fill: "#334155", size: 10 }),
      S.circle(396, 402, 3.2, { fill: "#15803d" }),
      S.txt(410, 406, "回退与升级", "tiny", { fill: "#334155", size: 10 }),

      // Candidate label
      S.txt(730, 228, "候选模型", "tiny-strong", { size: 10.8 }),

      // Model A
      S.rect(730, 238, 300, 84, { rx: 13, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(750, 262, "轻量模型", "node-title-sm", { fill: "#334155", size: 12.4 }),
      S.txt(750, 282, "分类 / 抽取 / 改写", "tiny", { size: 9.5 }),
      tagRow(["成本低", "延迟低"], 750, 294),

      // Model B — selected
      S.rect(730, 334, 300, 84, { rx: 13, fill: "#eef2ff", stroke: "#3d4ed8", sw: 1.8 }),
      S.txt(750, 358, "强推理模型", "node-title-sm", { fill: "#1e3a8a", size: 12.4 }),
      S.txt(750, 378, "复杂推理 / 代码 / 规划", "tiny", { size: 9.5 }),
      tagRow(["能力高", "成本高"], 750, 390),
      S.txt(1010, 344, "已选", "tiny-strong", { anchor: "end", fill: "#1e3a8a", size: 9.2 }),

      // Model C
      S.rect(730, 430, 300, 84, { rx: 13, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(750, 454, "专用模型", "node-title-sm", { fill: "#334155", size: 12.4 }),
      S.txt(750, 474, "长上下文 / 多模态", "tiny", { size: 9.5 }),
      tagRow(["上下文长", "模态多"], 750, 486),

      // Routes
      S.arrow(0, 0, 0, 0, {
        d: "M 680 292 C 700 292, 704 280, 726 280",
        color: "muted",
        width: 1.3
      }),
      S.arrow(0, 0, 0, 0, {
        d: "M 680 344 C 700 344, 704 376, 726 376",
        color: "blue",
        width: 1.8
      }),
      S.arrow(0, 0, 0, 0, {
        d: "M 680 392 C 700 392, 704 472, 726 472",
        color: "muted",
        width: 1.3
      }),

      // Fallback and feedback
      S.rect(84, 544, 456, 96, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(104, 572, "回退与升级", "node-title-sm", { fill: "#92400e", size: 11.8 }),
      S.txt(104, 596, "超时 / 错误 / 低置信 / 超预算", "tiny", { size: 9.7 }),
      S.txt(104, 616, "→ 升级更强模型 / 切换备用 / 转人工", "tiny", { size: 9.7 }),
      S.rect(560, 544, 470, 96, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(580, 572, "记录与评估", "node-title-sm", { fill: "#334155", size: 11.8 }),
      S.txt(580, 596, "记录任务特征、模型选择、成本与结果；", "tiny", { size: 9.7 }),
      S.txt(580, 616, "用评测数据调整策略与权重。", "tiny", { size: 9.7 }),
      S.txt(84, 676, "模型路由决定用哪个模型；Agent 编排决定下一步做什么。", "core-note", { size: 10 })
    ].join("")
  );
}
