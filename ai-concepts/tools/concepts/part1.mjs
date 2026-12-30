/**
 * Part I — 模型基础与运行机制
 * Each concept supplies its own diagram body; the shared shell (header,
 * mechanism, application, insights, summary) is rendered by svg-components.js.
 */

export const concepts = [
  {
    no: "01",
    slug: "tokenization",
    part: 0,
    en: "Tokenization",
    cn: "分词与 Token 化",
    definition: "将原始文本切分为离散 Token，并按词表映射为整数 ID 的预处理过程。",
    mechanism: [
      { stage: "输入", text: "原始文本与指定的 tokenizer" },
      { stage: "处理", text: "规范化 → 按词表切分 Token\n→ 查表映射为整数 ID" },
      { stage: "输出", text: "Token 序列与整数 ID\n可附带 BOS / EOS 等特殊 Token" }
    ],
    application: {
      text: "上下文窗口、API 计费与多语言处理都以 Token 为计量单位。",
      chips: ["模型输入", "成本预算"]
    },
    insights: [
      { lead: "Token ≠ 词", text: "一个 Token 可以是字、子词、词或符号。" },
      { lead: "ID 依赖词表", text: "不同模型的词表不同，切分与 ID 也不同。" },
      { lead: "ID ≠ 语义", text: "整数 ID 只是索引；语义关系由 Embedding 学习。" }
    ],
    summary: "分词把文本变成模型可处理的 Token；Token ID 只是这些 Token 在词表中的整数索引。",
    draw: drawTokenization
  },
  {
    no: "02",
    slug: "transformers",
    part: 0,
    en: "Transformers",
    cn: "Transformer 架构",
    definition: "以自注意力为核心、由多层 Transformer 块堆叠而成的神经网络架构，是现代大语言模型的基础。",
    mechanism: [
      { stage: "输入", text: "Token 序列 → Embedding + 位置信息" },
      { stage: "处理", text: "N 层堆叠：自注意力聚合上下文\n前馈网络做逐位置变换" },
      { stage: "输出", text: "上下文隐藏状态 → 词表概率\n（预测下一个 Token）" }
    ],
    application: {
      text: "大语言模型、代码生成、机器翻译与多模态编码器。",
      chips: ["LLM", "代码 / 对话"]
    },
    insights: [
      { lead: "自注意力 ≠ 全部", text: "Transformer 层还包含前馈网络、残差与归一化。" },
      { lead: "结构并非唯一", text: "层数、宽度、头数与归一化位置由具体模型决定。" },
      { lead: "现代 LLM", text: "多为 decoder-only 栈，使用因果掩码；本图按此示意。" }
    ],
    summary: "Transformer 用堆叠的自注意力与前馈层编码上下文；decoder-only 大模型据此预测下一个 Token。",
    draw: drawTransformers
  },
  {
    no: "03",
    slug: "self-attention",
    part: 0,
    en: "Self-attention",
    cn: "自注意力机制",
    definition: "让序列中的每个 Token 用 Query 与所有 Key 匹配，再对 Value 加权求和，从而聚合上下文的机制。",
    mechanism: [
      { stage: "输入", text: "序列的隐藏表示 X（每个 Token 一个向量）" },
      { stage: "处理", text: "线性投影得 Q/K/V → 打分并 softmax\n→ 对 V 加权求和；多头并行后拼接" },
      { stage: "输出", text: "每个 Token 的上下文向量\n（可送入下一层或前馈网络）" }
    ],
    application: {
      text: "长上下文理解、代码依赖分析、翻译对齐与检索排序都依赖注意力。",
      chips: ["长文档", "代码上下文"]
    },
    insights: [
      { lead: "Q/K/V 同源", text: "自注意力的 Q、K、V 都来自同一序列；交叉注意力则来自不同来源。" },
      { lead: "权重随输入变化", text: "注意力权重由当前输入动态计算，不是固定规则。" },
      { lead: "多头看不同关系", text: "不同头可学习不同模式；权重本身不天然等于解释。" }
    ],
    summary: "自注意力用 Query–Key 匹配决定关注谁，再对 Value 加权求和，让每个 Token 动态聚合上下文。",
    draw: drawSelfAttention
  },
  {
    no: "04",
    slug: "embeddings",
    part: 0,
    en: "Embeddings",
    cn: "向量嵌入",
    definition: "将文本、图像等对象映射为连续向量，使语义相近的对象在向量空间中更接近的表示方法。",
    mechanism: [
      { stage: "输入", text: "文本 / 图像 / 音频等对象" },
      { stage: "处理", text: "用嵌入模型编码为定长向量\n所有对象进入同一向量空间" },
      { stage: "输出", text: "向量与相似度分数\n（余弦 / 点积）" }
    ],
    application: {
      text: "语义检索、聚类去重、推荐与 RAG 的召回层。",
      chips: ["语义检索", "聚类 / 去重"]
    },
    insights: [
      { lead: "两种常见用途", text: "Token 向量供模型输入；句向量常用于检索。" },
      { lead: "相似度有前提", text: "相似度取决于模型、数据与度量；跨模型不可直接比较。" },
      { lead: "维度不解释", text: "单个维度通常没有可解释语义；方位是整体学出来的。" }
    ],
    summary: "嵌入将对象映射为向量，用向量空间中的相似度表达语义邻近；它是检索与 RAG 的基础表示。",
    draw: drawEmbeddings
  },
  {
    no: "05",
    slug: "pretraining",
    part: 0,
    en: "Pretraining",
    cn: "预训练",
    definition: "在大规模语料上以自监督目标训练模型参数，使其学习语言与世界的统计规律。",
    mechanism: [
      { stage: "输入", text: "海量文本 / 代码等多源语料" },
      { stage: "处理", text: "清洗切分 → 批次采样\n预测目标 → 反向传播更新参数" },
      { stage: "输出", text: "预训练基座模型（参数 θ*）" }
    ],
    application: {
      text: "通用模型基座、代码模型；企业可做领域继续预训练。",
      chips: ["通用基座", "领域继续预训练"]
    },
    insights: [
      { lead: "标签来自数据", text: "下一 Token / 掩码 Token 等自监督目标无需人工逐条标注。" },
      { lead: "不是产品终点", text: "基座模型通常还需指令微调与对齐才能成为助手。" },
      { lead: "成本与规模", text: "预训练计算量巨大；领域适配常先用 RAG 或微调。" }
    ],
    summary: "预训练用大规模语料和自监督目标反复预测与更新，把通用规律压缩进模型参数。",
    draw: drawPretraining
  },
  {
    no: "06",
    slug: "fine-tuning",
    part: 0,
    en: "Fine-tuning",
    cn: "微调",
    definition: "从预训练模型出发，用任务或领域数据继续更新参数（全部或部分），使模型适配特定目标的过程。",
    mechanism: [
      { stage: "输入", text: "预训练基座 + 任务 / 领域数据" },
      { stage: "处理", text: "构造监督样本，计算损失并反向传播\n可全量微调，或只训练少量适配参数" },
      { stage: "输出", text: "微调模型 / 适配器（如 PEFT）" }
    ],
    application: {
      text: "固定输出格式、领域术语、客服话术、信息抽取与代码风格。",
      chips: ["格式 / 领域", "参数高效"]
    },
    insights: [
      { lead: "微调 ≠ RAG", text: "微调改参数与行为；RAG 在推理时注入外部知识。" },
      { lead: "数据质量优先", text: "少量高质量样本常胜过低质量海量样本。" },
      { lead: "需要防过拟合", text: "关注遗忘、偏置与评测，始终保留基线对比。" }
    ],
    summary: "微调用任务数据继续训练预训练模型，改变参数与行为，让模型适配特定领域、任务或输出格式。",
    draw: drawFineTuning
  },
  {
    no: "07",
    slug: "inference",
    part: 0,
    en: "Inference",
    cn: "模型推理",
    definition: "模型参数训练完成并冻结后，根据输入上下文逐步计算并生成输出的过程。",
    mechanism: [
      { stage: "输入", text: "提示词与已生成上下文" },
      { stage: "处理", text: "Token 化 → 前向计算\n得到下一 Token 概率并采样" },
      { stage: "输出", text: "新 Token；循环直到 EOS / 长度上限" }
    ],
    application: {
      text: "实时对话、代码补全、工具调用与批量文本处理。",
      chips: ["实时对话", "代码补全"]
    },
    insights: [
      { lead: "权重不再更新", text: "推理只做前向计算；学习发生在训练阶段。" },
      { lead: "逐 Token 生成", text: "每生成一个 Token 需要一次前向；输出按自回归展开。" },
      { lead: "延迟与缓存", text: "Prefill 与解码耗时不同；KV Cache 以显存换速度。" }
    ],
    summary: "推理在冻结权重下，根据已有上下文预测下一个 Token，并循环解码，直到生成完整输出。",
    draw: drawInference
  },
  {
    no: "08",
    slug: "quantization",
    part: 0,
    en: "Quantization",
    cn: "模型量化",
    definition: "将模型中的数值用更低比特表示，以减少内存占用与计算开销的方法。",
    mechanism: [
      { stage: "输入", text: "高精度权重 / 激活与校准数据" },
      { stage: "处理", text: "选择低精度格式或 scale / zero-point\n映射并存储；推理时反量化" },
      { stage: "输出", text: "更小、更省的部署模型（精度需评估）" }
    ],
    application: {
      text: "本地 / 边缘部署、显存受限服务、成本优化与高吞吐推理。",
      chips: ["边缘部署", "服务降本"]
    },
    insights: [
      { lead: "不只是压缩", text: "量化减少比特数，不改变网络结构与参数量。" },
      { lead: "格式有取舍", text: "FP16/BF16 是低精度浮点；INT8/INT4 需要缩放与硬件支持。" },
      { lead: "评估三件事", text: "精度下降、延迟收益与显存节省必须一起测。" }
    ],
    summary: "量化用更低比特表示权重 / 激活，以可控精度损失换取更小内存、更低成本与更高吞吐。",
    draw: drawQuantization
  }
];

/* --------------------------------------------------------------------------
 * 01 — Tokenization
 * ------------------------------------------------------------------------ */
function drawTokenization(S) {
  const tokens = [
    { text: "AI", w: 92, id: "1042" },
    { text: "时代", w: 104, id: "8873" },
    { text: "，", w: 56, id: "2196" },
    { text: "Token", w: 148, id: "5456" },
    { text: "不是", w: 96, id: "6310" },
    { text: "词", w: 72, id: "7782" },
    { text: "。", w: 56, id: "901" }
  ];
  const gap = 12;
  const total = tokens.reduce((sum, item) => sum + item.w, 0) + gap * (tokens.length - 1);
  let x = 84 + (968 - total) / 2;
  const tokenXml = [];
  const idXml = [];

  tokens.forEach((item, index) => {
    const cx = x + item.w / 2;
    tokenXml.push(
      S.rect(x, 394, item.w, 72, { rx: 12, fill: index === 3 ? "#dbe4ff" : "#eef2ff", stroke: "#c7d2fe" })
    );
    tokenXml.push(S.txt(cx, 431, item.text, "node-title", { anchor: "middle", fill: "#1e3a8a", size: 20 }));
    tokenXml.push(S.txt(cx, 455, "Token #" + index, "node-tag", { anchor: "middle", size: 8.8 }));

    idXml.push(S.arrow(cx, 470, cx, 494, { color: "muted", width: 1.25 }));
    idXml.push(S.rect(x, 500, item.w, 46, { rx: 10, fill: "#f8fafc", stroke: "#dbe3ef" }));
    idXml.push(S.txt(cx, 529, item.id, "code", { anchor: "middle", fill: "#0f172a", size: 17, weight: 600 }));
    x += item.w + gap;
  });

  return S.diagramGroup(
    "diagram-tokenization",
    "原始文本被切分为 Token，再通过词表映射为整数 ID",
    [
      // Input
      S.txt(84, 242, "原始文本", "tiny-strong"),
      S.rect(84, 250, 660, 94, { rx: 14, fill: "#ffffff", stroke: "#c7d2fe", sw: 1.6 }),
      S.txt(110, 308, "AI 时代，Token 不是词。", "node-title", { fill: "#0f172a", size: 29, weight: 600 }),
      S.txt(110, 332, "Tokenizer 在这个字符串上寻找词表中的 Token 边界", "tiny", { fill: "#64748b" }),
      S.arrow(414, 344, 414, 372, { color: "blue" }),
      S.txt(430, 363, "tokenizer", "node-tag", { size: 9.5 }),

      // The Token/word boundary
      S.rect(764, 250, 252, 94, { rx: 14, fill: "#fffbeb", stroke: "#fde68a", sw: 1.4 }),
      S.txt(788, 280, "Token ≠ 词", "node-title", { fill: "#92400e", size: 18 }),
      S.multiline(788, 305, "Token 可以是字、子词、词或符号。\n切分结果取决于 tokenizer 与词表。", "tiny", {
        fill: "#475569",
        lineHeight: 17,
        size: 11.2
      }),

      // Tokens
      S.txt(84, 386, "Token 序列（示意切分）", "tiny-strong"),
      ...tokenXml,

      // IDs
      S.txt(84, 492, "词表查找 → 整数 ID", "tiny-strong"),
      ...idXml,

      // Sequence
      S.arrow(568, 546, 568, 584, { color: "blue" }),
      S.rect(84, 594, 968, 56, { rx: 14, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(108, 627, "送入模型", "tiny-strong", { fill: "#93c5fd" }),
      S.txt(588, 628, "[1042, 8873, 2196, 5456, 6310, 7782, 901]", "code", {
        anchor: "middle",
        fill: "#ffffff",
        size: 16,
        weight: 600
      }),

      // Notes
      S.circle(90, 683, 2.2, { fill: "#94a3b8" }),
      S.txt(100, 687, "示意切分：同一文本在不同 tokenizer 中的 Token 数量与 ID 都可能不同。", "core-note", { size: 10.4 }),
      S.circle(90, 704, 2.2, { fill: "#94a3b8" }),
      S.txt(100, 708, "BOS / EOS / PAD 等特殊 Token 由模型与任务约定，不一定来自原始文本。", "core-note", { size: 10.4 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 02 — Transformers
 * ------------------------------------------------------------------------ */
function drawTransformers(S) {
  const seq = ["大模型", "正在", "学习", "上下文", "。"];
  const widths = [92, 64, 64, 78, 44];
  const rowWidth = widths.reduce((sum, w) => sum + w, 0) + 8 * (seq.length - 1);
  let cursor = 150 + (640 - rowWidth) / 2;
  const tokenXml = [];
  seq.forEach((token, index) => {
    tokenXml.push(
      S.flowNode({
        x: cursor,
        y: 248,
        w: widths[index],
        h: 34,
        title: token,
        tone: "blue",
        rx: 9,
        titleSize: 13.5,
        titleClass: "node-title-sm"
      })
    );
    cursor += widths[index] + 8;
  });

  const dist = [
    { token: "模型", value: "0.62", width: 314, color: "#3d4ed8" },
    { token: "系统", value: "0.18", width: 122, color: "#0e7490" },
    { token: "能力", value: "0.09", width: 78, color: "#15803d" }
  ];
  const bars = dist
    .map((item, index) => {
      const y = 672 + index * 17;
      return (
        S.txt(232, y + 9, item.token, "tiny", { anchor: "end", fill: "#334155", size: 10.5 }) +
        S.rect(246, y, item.width, 9, { rx: 4.5, fill: item.color, stroke: "none", sw: 0 }) +
        S.txt(252 + item.width, y + 9, item.value, "node-tag", { fill: "#64748b", size: 9.2 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-transformers",
    "Token 序列经过 Embedding、N 层 Transformer 块和输出头，得到下一个 Token 的概率分布",
    [
      // Input
      S.txt(150, 240, "输入 Token 序列", "tiny-strong"),
      ...tokenXml,
      S.arrow(470, 284, 470, 298, { color: "blue" }),

      // Embedding
      S.rect(150, 300, 640, 40, { rx: 12, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(470, 325, "Token Embedding  +  位置信息（如 RoPE）", "node-title-sm", {
        anchor: "middle",
        fill: "#1e3a8a",
        size: 13.2
      }),
      S.arrow(470, 340, 470, 360, { color: "blue" }),

      // Transformer block
      S.rect(150, 362, 640, 212, { rx: 16, fill: "#ffffff", stroke: "#3d4ed8", sw: 1.6 }),
      S.txt(172, 389, "Transformer Block", "node-title", { fill: "#0f172a", size: 14.5 }),
      S.txt(766, 389, "N 层堆叠", "node-tag", { anchor: "end", size: 9.4 }),
      S.rect(172, 402, 596, 64, { rx: 11, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(470, 431, "Multi-Head Self-Attention", "node-title-sm", { anchor: "middle", fill: "#1e3a8a" }),
      S.txt(470, 451, "因果掩码：只看当前 Token 及之前的 Token", "node-sub", { anchor: "middle", size: 10.8 }),
      S.arrow(470, 466, 470, 486, { color: "blue", width: 1.6 }),
      S.rect(172, 488, 596, 64, { rx: 11, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(470, 517, "Feed-Forward Network", "node-title-sm", { anchor: "middle", fill: "#155e75" }),
      S.txt(470, 537, "逐 Token 的两层 MLP + 非线性激活", "node-sub", { anchor: "middle", size: 10.8 }),

      // Implementation notes
      S.rect(816, 362, 220, 212, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(836, 390, "实现细节", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(836, 420, "残差 + 归一化", "tiny-strong", { size: 11.2 }),
      S.multiline(836, 437, "稳定深层训练\nPre/Post-Norm 因模型而异", "tiny", { lineHeight: 14, size: 10.2 }),
      S.txt(836, 480, "因果掩码", "tiny-strong", { size: 11.2 }),
      S.txt(836, 497, "decoder-only 不看未来", "tiny", { size: 10.2 }),
      S.txt(836, 530, "结构可变", "tiny-strong", { size: 11.2 }),
      S.multiline(836, 547, "层数、宽度、头数、激活函数\n均由模型设计决定", "tiny", { lineHeight: 14, size: 10.2 }),

      // Output head
      S.arrow(470, 574, 470, 592, { color: "blue" }),
      S.rect(210, 594, 520, 34, { rx: 10, fill: "#f8fafc", stroke: "#cbd5e1" }),
      S.txt(470, 616, "输出头：隐藏状态 → 词表 logits → softmax", "node-title-sm", {
        anchor: "middle",
        fill: "#334155",
        size: 12.2
      }),
      S.arrow(470, 628, 470, 644, { color: "green" }),

      // Distribution
      S.rect(150, 646, 640, 76, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(166, 664, "下一个 Token 概率（示意）", "tiny-strong", { fill: "#166534", size: 10.2 }),
      bars,
      S.txt(774, 716, "示意数据", "tiny", { anchor: "end", size: 9.2 }),

      // Notes
      S.txt(150, 734, "Embedding 把离散 Token ID 变成连续向量；位置信息让模型知道 Token 的先后顺序。", "core-note", {
        size: 10.4
      })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 03 — Self-attention
 * ------------------------------------------------------------------------ */
function drawSelfAttention(S) {
  const tokens = ["猫", "追", "老鼠", "因为", "它"];
  const rowLabels = tokens;
  const weights = [
    [0.72, null, null, null, null],
    [0.35, 0.65, null, null, null],
    [0.22, 0.48, 0.30, null, null],
    [0.10, 0.10, 0.25, 0.55, null],
    [0.52, 0.06, 0.28, 0.04, 0.10]
  ];
  const heat = (value) => {
    if (value >= 0.6) return { fill: "#1e3a8a", text: "#ffffff" };
    if (value >= 0.45) return { fill: "#2f3fc0", text: "#ffffff" };
    if (value >= 0.3) return { fill: "#4f5fd6", text: "#ffffff" };
    if (value >= 0.2) return { fill: "#8fa3ef", text: "#0f172a" };
    if (value >= 0.1) return { fill: "#c7d2fe", text: "#0f172a" };
    return { fill: "#e0e7ff", text: "#334155" };
  };

  const matrixX = 170;
  const matrixY = 300;
  const cellW = 58;
  const cellH = 38;
  const stepX = 62;
  const stepY = 42;
  const matrix = [];
  weights.forEach((row, r) => {
    row.forEach((value, c) => {
      const x = matrixX + c * stepX;
      const y = matrixY + r * stepY;
      if (value === null) {
        matrix.push(S.rect(x, y, cellW, cellH, { rx: 5, fill: "#f8fafc", stroke: "#e2e8f0", sw: 1 }));
        matrix.push(S.txt(x + cellW / 2, y + 24, "–", "node-tag", { anchor: "middle", fill: "#cbd5e1", size: 11 }));
      } else {
        const color = heat(value);
        matrix.push(S.rect(x, y, cellW, cellH, { rx: 5, fill: color.fill, stroke: "none", sw: 0 }));
        if (r === 4) {
          matrix.push(S.txt(x + cellW / 2, y + 24, value.toFixed(2), "node-tag", {
            anchor: "middle",
            fill: color.text,
            size: 10.2,
            weight: 600
          }));
        }
      }
    });
    matrix.push(S.txt(matrixX - 14, matrixY + r * stepY + 24, rowLabels[r], "axis-label", {
      anchor: "end",
      fill: r === 4 ? "#1e3a8a" : "#475569",
      size: 12.5,
      weight: r === 4 ? 600 : 400
    }));
  });
  tokens.forEach((token, c) => {
    matrix.push(S.txt(matrixX + c * stepX + cellW / 2, matrixY - 12, token, "axis-label", {
      anchor: "middle",
      fill: c === 4 ? "#1e3a8a" : "#475569",
      size: 12,
      weight: c === 4 ? 600 : 400
    }));
  });
  matrix.push(
    S.rect(matrixX - 6, matrixY + 4 * stepY - 4, cellW * 5 + 4 * 4 + 12, cellH + 8, {
      rx: 8,
      fill: "none",
      stroke: "#3d4ed8",
      sw: 1.5
    })
  );

  // Legend
  const legendColors = ["#e0e7ff", "#c7d2fe", "#8fa3ef", "#4f5fd6", "#1e3a8a"];
  const legend = legendColors
    .map((color, index) => S.rect(84 + index * 26, 526, 22, 9, { rx: 3, fill: color, stroke: "none", sw: 0 }))
    .join("");

  return S.diagramGroup(
    "diagram-self-attention",
    "自注意力权重矩阵、Q/K/V 投影、加权求和与注意力公式",
    [
      S.txt(84, 244, "注意力权重矩阵（行 = Query，列 = Key）", "tiny-strong", { size: 11.2 }),
      ...matrix,

      S.txt(84, 534, "低", "tiny", { size: 9.6 }),
      legend,
      S.txt(228, 534, "高", "tiny", { size: 9.6 }),
      S.txt(84, 564, "上三角为因果掩码；不加掩码时即为双向注意力。", "core-note", { size: 10.2 }),
      S.txt(84, 584, "单元格数值为示意，实际权重由 Q·K 经缩放与 softmax 得到。", "core-note", { size: 10.2 }),

      // Q/K/V projection card
      S.rect(540, 230, 492, 176, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(560, 256, "Q / K / V：同一序列的三种投影", "node-title-sm", { fill: "#0f172a", size: 13 }),
      S.rect(560, 270, 128, 104, { rx: 12, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(624, 316, "X", "node-title", { anchor: "middle", fill: "#1e3a8a", size: 24 }),
      S.txt(624, 342, "Token 向量序列", "node-sub", { anchor: "middle", size: 10.8 }),
      S.arrow(688, 300, 720, 286, { color: "blue", width: 1.5 }),
      S.arrow(688, 322, 720, 322, { color: "cyan", width: 1.5 }),
      S.arrow(688, 344, 720, 358, { color: "green", width: 1.5 }),
      S.rect(724, 270, 284, 34, { rx: 9, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(740, 292, "Query   Q = XW_Q", "formula-sm", { fill: "#1e3a8a", size: 12 }),
      S.rect(724, 310, 284, 34, { rx: 9, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(740, 332, "Key     K = XW_K", "formula-sm", { fill: "#155e75", size: 12 }),
      S.rect(724, 350, 284, 34, { rx: 9, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(740, 372, "Value   V = XW_V", "formula-sm", { fill: "#166534", size: 12 }),
      S.txt(560, 396, "W_Q / W_K / W_V 为可学习投影；多头时每组独立投影。", "tiny", { size: 9.8 }),

      // Weighted sum card
      S.rect(540, 418, 492, 154, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(560, 444, "打分 → 归一化 → 加权求和", "node-title-sm", { fill: "#0f172a", size: 13 }),
      S.txt(560, 474, "scores = QKᵀ / √dₖ", "formula-sm", { fill: "#334155", size: 12 }),
      S.txt(560, 504, "w = softmax(scores)", "formula-sm", { fill: "#3d4ed8", size: 12 }),
      S.txt(560, 542, "o(它) = Σᵢ wᵢ · vᵢ", "formula", { fill: "#0f172a", size: 18 }),
      S.txt(560, 562, "输出：它的上下文向量", "tiny-strong", { fill: "#166534", size: 10.6 }),

      // Formula strip
      S.rect(84, 592, 968, 120, { rx: 16, fill: "#eef2ff", stroke: "#c7d2fe", sw: 1.4 }),
      S.txt(108, 618, "核心公式", "section-en", { fill: "#64748b", size: 9.4 }),
      S.txt(108, 652, "Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V", "formula", {
        fill: "#1e3a8a",
        size: 20,
        weight: 600
      }),
      S.txt(108, 684, "Multi-Head = Concat(head₁, …, headₕ) W_O", "formula-sm", {
        fill: "#475569",
        size: 13
      }),
      S.txt(1028, 616, "每个 head 独立计算，所有 Query 并行", "tiny", { anchor: "end", size: 9.8 }),
      S.txt(1028, 684, "缩放因子 √dₖ 用于稳定 softmax", "tiny", { anchor: "end", size: 9.8 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 04 — Embeddings
 * ------------------------------------------------------------------------ */
function drawEmbeddings(S) {
  const objects = [
    { label: "A 差旅报销制度", color: "#3d4ed8", soft: "#eef2ff", border: "#c7d2fe" },
    { label: "B 费用报销办法", color: "#3d4ed8", soft: "#eef2ff", border: "#c7d2fe" },
    { label: "C 年假申请流程", color: "#0e7490", soft: "#ecfeff", border: "#a5f3fc" },
    { label: "D 服务器故障排查", color: "#b45309", soft: "#fffbeb", border: "#fde68a" }
  ];
  const inputXml = objects
    .map((item, index) => {
      const y = 270 + index * 50;
      return (
        S.rect(84, y, 220, 42, { rx: 11, fill: item.soft, stroke: item.border, sw: 1.3 }) +
        S.circle(102, y + 21, 4, { fill: item.color }) +
        S.txt(116, y + 26, item.label, "node-sub", { fill: "#334155", size: 12.2, weight: 600 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-embeddings",
    "不同文本被编码为向量，并在语义空间中以距离表达相似性",
    [
      S.txt(84, 244, "输入对象", "tiny-strong", { size: 11.2 }),
      inputXml,
      S.line(304, 291, 316, 291, { stroke: "#94a3b8", width: 1.3 }),
      S.line(304, 341, 316, 341, { stroke: "#94a3b8", width: 1.3 }),
      S.line(304, 391, 316, 391, { stroke: "#94a3b8", width: 1.3 }),
      S.line(304, 441, 316, 441, { stroke: "#94a3b8", width: 1.3 }),
      S.line(316, 291, 316, 441, { stroke: "#94a3b8", width: 1.3 }),
      S.arrow(316, 380, 328, 380, { color: "blue", width: 1.6 }),

      // Embedding model
      S.rect(330, 328, 154, 104, { rx: 14, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(407, 365, "Embedding 模型", "node-title-sm", { anchor: "middle", fill: "#ffffff", size: 13 }),
      S.multiline(407, 386, "共享参数\n把对象编码为向量", "node-sub", {
        anchor: "middle",
        fill: "#cbd5e1",
        lineHeight: 15,
        size: 10.8
      }),

      // One illustrative vector
      S.arrow(484, 380, 496, 380, { color: "blue", width: 1.6 }),
      S.rect(500, 328, 178, 104, { rx: 14, fill: "#ffffff", stroke: "#dbe3ef" }),
      S.txt(516, 352, "A 的向量（示意）", "tiny-strong", { size: 10.6 }),
      S.multiline(516, 380, "[0.18, -0.42,\n 0.77, … ]", "code", { fill: "#1e3a8a", lineHeight: 18, size: 12.4, weight: 600 }),
      S.txt(516, 418, "d 通常为数百至数千维", "tiny", { size: 9.2 }),
      S.arrow(678, 380, 700, 380, { color: "blue", width: 1.6 }),

      // Semantic map
      S.rect(704, 244, 328, 456, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(724, 270, "语义空间", "node-title-sm", { fill: "#0f172a", size: 14 }),
      S.txt(724, 288, "二维投影，仅用于表达邻近关系", "tiny", { size: 9.8 }),
      S.line(724, 646, 1008, 646, { stroke: "#cbd5e1", width: 1.2 }),
      S.line(724, 306, 724, 646, { stroke: "#cbd5e1", width: 1.2 }),
      S.txt(1008, 664, "语义维度 1 →", "tiny", { anchor: "end", size: 9.4 }),
      S.txt(730, 314, "↑ 语义维度 2", "tiny", { size: 9.4 }),

      S.circle(812, 388, 1, { fill: "none" }),
      "<ellipse cx=\"812\" cy=\"388\" rx=\"74\" ry=\"50\" fill=\"#eef2ff\" fill-opacity=\"0.62\" stroke=\"#c7d2fe\" stroke-width=\"1.1\" stroke-dasharray=\"5 5\" />",

      S.line(786, 376, 842, 408, { stroke: "#94a3b8", width: 1.2, dash: "4 4" }),
      S.circle(786, 376, 8.5, { fill: "#3d4ed8", stroke: "#ffffff", sw: 2 }),
      S.circle(842, 408, 8.5, { fill: "#3d4ed8", stroke: "#ffffff", sw: 2 }),
      S.circle(936, 542, 8.5, { fill: "#0e7490", stroke: "#ffffff", sw: 2 }),
      S.circle(790, 594, 8.5, { fill: "#b45309", stroke: "#ffffff", sw: 2 }),
      S.txt(786, 352, "A 差旅报销", "tiny", { anchor: "middle", fill: "#1e3a8a", size: 10.2, weight: 600 }),
      S.txt(842, 442, "B 费用报销", "tiny", { anchor: "middle", fill: "#1e3a8a", size: 10.2, weight: 600 }),
      S.txt(936, 568, "C 年假申请", "tiny", { anchor: "middle", fill: "#155e75", size: 10.2, weight: 600 }),
      S.txt(790, 620, "D 服务器故障", "tiny", { anchor: "middle", fill: "#92400e", size: 10.2, weight: 600 }),
      S.rect(804, 354, 56, 20, { rx: 10, fill: "#ffffff", stroke: "#c7d2fe", sw: 1 }),
      S.txt(832, 368, "0.92", "code", { anchor: "middle", fill: "#3d4ed8", size: 10.2, weight: 600 }),
      S.txt(724, 678, "二维投影仅表达邻近关系；真实向量不做二维解释。", "core-note", { size: 9.6 }),

      // Similarity formula
      S.rect(84, 488, 600, 104, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe", sw: 1.3 }),
      S.txt(104, 513, "相似度怎么算", "tiny-strong", { size: 11 }),
      S.txt(104, 544, "cos(a, b) = (a · b) / (‖a‖ · ‖b‖)", "formula", { fill: "#1e3a8a", size: 15.5 }),
      S.txt(104, 568, "点积 / 余弦衡量方向接近程度；模型与度量需要一起评估。", "tiny", { size: 9.9 }),
      S.txt(104, 586, "查询与文档必须由同一个嵌入模型编码，才可比较。", "tiny", { size: 9.9 }),

      // Two uses, explicitly separated
      S.rect(84, 606, 292, 94, { rx: 14, fill: "#ffffff", stroke: "#c7d2fe", sw: 1.2 }),
      S.txt(104, 632, "Token Embedding", "node-title-sm", { fill: "#1e3a8a", size: 12 }),
      S.multiline(104, 654, "词表 ID → 向量；\n进入 Transformer 前查表。", "tiny", { lineHeight: 16, size: 10.4 }),
      S.rect(392, 606, 292, 94, { rx: 14, fill: "#ffffff", stroke: "#a5f3fc", sw: 1.2 }),
      S.txt(412, 632, "句 / 文档 Embedding", "node-title-sm", { fill: "#155e75", size: 12 }),
      S.multiline(412, 654, "整段文本压缩为一个向量；\n用于语义检索与聚类。", "tiny", { lineHeight: 16, size: 10.4 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 05 — Pretraining
 * ------------------------------------------------------------------------ */
function drawPretraining(S) {
  const sources = ["网页", "书籍", "代码", "文档"];
  const sourceXml = sources
    .map((label, index) =>
      S.chip(104 + index * 49, 284, label, {
        width: 44,
        height: 22,
        padX: 7,
        fontSize: 9.4,
        fill: "#ffffff",
        stroke: "#dbe3ef",
        color: "#475569"
      })
    )
    .join("");

  return S.diagramGroup(
    "diagram-pretraining",
    "多源语料经过清洗后进入自监督训练循环，通过反向传播更新模型参数，形成基座模型",
    [
      S.txt(84, 242, "大规模语料", "tiny-strong", { size: 11.2 }),
      S.rect(84, 252, 250, 64, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 274, "多源语料", "node-title-sm", { fill: "#1e3a8a", size: 12 }),
      sourceXml,
      S.arrow(334, 284, 350, 284, { color: "muted", width: 1.5 }),
      S.rect(354, 252, 220, 64, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(374, 276, "清洗 / 去重 / 过滤", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(374, 298, "质量控制与安全过滤", "tiny", { size: 9.9 }),
      S.arrow(574, 284, 590, 284, { color: "muted", width: 1.5 }),
      S.rect(594, 252, 340, 64, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(614, 276, "Token 批次", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(614, 298, "输入序列 + 目标序列（来自原序列）", "tiny", { size: 9.9 }),

      // What the label is
      S.rect(84, 360, 200, 190, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(100, 386, "标签从哪来？", "node-title-sm", { fill: "#92400e", size: 12.5 }),
      S.txt(100, 414, "输入  x₁ x₂ x₃ x₄", "formula-sm", { fill: "#475569", size: 11 }),
      S.txt(100, 438, "目标  x₂ x₃ x₄ x₅", "formula-sm", { fill: "#475569", size: 11 }),
      S.multiline(100, 470, "目标 = 原序列的\n下一个 Token", "tiny", { fill: "#475569", lineHeight: 16, size: 10.5 }),
      S.txt(100, 522, "无需人工标注", "chip-text", { fill: "#92400e", size: 10.2 }),

      // Training loop
      S.rect(600, 360, 320, 84, { rx: 14, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(760, 393, "Transformer 模型", "node-title", { anchor: "middle", fill: "#ffffff", size: 14 }),
      S.txt(760, 416, "当前参数 θ", "node-sub", { anchor: "middle", fill: "#cbd5e1", size: 11 }),
      S.arrow(764, 316, 764, 356, { color: "blue", width: 1.6 }),
      S.rect(300, 360, 260, 84, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(430, 391, "预测下一个 Token", "node-title-sm", { anchor: "middle", fill: "#1e3a8a", size: 13 }),
      S.txt(430, 413, "词表概率分布", "node-sub", { anchor: "middle", size: 10.8 }),
      S.arrow(596, 402, 564, 402, { color: "muted", width: 1.5 }),
      S.txt(548, 393, "前向", "tiny", { anchor: "end", size: 9 }),
      S.rect(300, 486, 260, 84, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(430, 517, "交叉熵损失 L", "node-title-sm", { anchor: "middle", fill: "#92400e", size: 13 }),
      S.txt(430, 539, "预测 vs 真实下一个 Token", "node-sub", { anchor: "middle", size: 10.4 }),
      S.arrow(430, 446, 430, 482, { color: "amber", width: 1.5 }),
      S.rect(600, 486, 320, 84, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(760, 517, "反向传播", "node-title-sm", { anchor: "middle", fill: "#166534", size: 13 }),
      S.txt(760, 539, "计算梯度并更新 θ", "node-sub", { anchor: "middle", size: 10.8 }),
      S.arrow(562, 528, 596, 528, { color: "amber", width: 1.5 }),
      S.arrow(740, 486, 740, 448, { color: "blue", width: 1.6 }),
      S.txt(752, 471, "参数更新", "tiny", { fill: "#3d4ed8", size: 9.4 }),
      S.txt(918, 489, "循环", "tiny", { fill: "#64748b", size: 9.2 }),

      // Base model
      S.arrow(860, 570, 860, 610, { color: "blue", width: 1.6 }),
      S.txt(872, 594, "反复迭代后", "tiny", { fill: "#475569", size: 9.6 }),
      S.rect(84, 614, 968, 88, { rx: 16, fill: "#eef2ff", stroke: "#c7d2fe", sw: 1.5 }),
      S.txt(108, 648, "基座模型", "node-title", { fill: "#1e3a8a", size: 16 }),
      S.txt(108, 674, "冻结的参数 θ*：指令微调、对齐与部署的起点。", "node-sub", { fill: "#475569", size: 11.2 }),
      S.txt(1028, 648, "PRETRAINED BASE MODEL", "side-en", { anchor: "end", fill: "#64748b", size: 9.2 }),

      S.txt(84, 732, "预训练目标以 next-token 为例；BERT 类模型使用 masked LM，但同属预训练。", "core-note", { size: 10.1 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 06 — Fine-tuning
 * ------------------------------------------------------------------------ */
function drawFineTuning(S) {
  return S.diagramGroup(
    "diagram-fine-tuning",
    "预训练基座与任务数据进入微调；全量微调与参数高效微调得到不同的专用模型或适配器",
    [
      S.txt(84, 242, "起点", "tiny-strong", { size: 11.2 }),
      S.rect(84, 282, 236, 100, { rx: 14, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(104, 322, "预训练基座", "node-title", { fill: "#ffffff", size: 14.5 }),
      S.txt(104, 346, "通用能力 · 参数 θ", "node-sub", { fill: "#cbd5e1", size: 10.8 }),
      S.rect(84, 432, 236, 100, { rx: 14, fill: "#ecfeff", stroke: "#a5f3fc" }),
      S.txt(104, 472, "任务 / 领域数据", "node-title", { fill: "#155e75", size: 14 }),
      S.txt(104, 496, "指令–回答 / 标签 / 偏好", "node-sub", { fill: "#475569", size: 10.3 }),

      S.rect(382, 300, 200, 180, { rx: 16, fill: "#ffffff", stroke: "#c7d2fe", sw: 1.6 }),
      S.txt(482, 332, "微调", "node-title", { anchor: "middle", fill: "#1e3a8a", size: 16 }),
      S.multiline(482, 360, "构造监督样本\n计算损失\n反向传播", "node-sub", {
        anchor: "middle",
        lineHeight: 20,
        size: 11.2
      }),
      S.txt(482, 456, "Loss → 梯度", "code", { anchor: "middle", fill: "#64748b", size: 10 }),
      S.arrow(320, 332, 378, 360, { color: "muted", width: 1.6 }),
      S.arrow(320, 482, 378, 444, { color: "muted", width: 1.6 }),
      S.arrow(582, 368, 636, 324, { color: "blue", width: 1.6 }),
      S.arrow(582, 430, 636, 492, { color: "green", width: 1.6 }),
      S.txt(614, 336, "全量", "tiny", { anchor: "end", fill: "#3d4ed8", size: 9 }),

      // Full fine-tuning
      S.rect(640, 266, 368, 116, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe", sw: 1.4 }),
      S.txt(660, 296, "全量微调", "node-title-sm", { fill: "#1e3a8a", size: 13 }),
      S.txt(660, 320, "更新全部参数 θ", "tiny", { fill: "#475569", size: 10.6 }),
      S.txt(660, 338, "产出：专用模型", "tiny", { fill: "#475569", size: 10.6 }),
      S.rect(892, 286, 96, 18, { rx: 5, fill: "#3d4ed8", stroke: "none", sw: 0 }),
      S.txt(940, 319, "θ 全部更新", "tiny", { anchor: "middle", fill: "#1e3a8a", size: 9.2 }),

      // Parameter-efficient fine-tuning
      S.rect(640, 434, 368, 116, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0", sw: 1.4 }),
      S.txt(660, 464, "参数高效微调（PEFT）", "node-title-sm", { fill: "#166534", size: 13 }),
      S.txt(660, 488, "如 LoRA：冻结基座，只训练适配参数", "tiny", { fill: "#475569", size: 10.1 }),
      S.txt(660, 508, "产出：基座 + 适配器", "tiny", { fill: "#475569", size: 10.6 }),
      S.rect(884, 450, 68, 18, { rx: 5, fill: "#cbd5e1", stroke: "none", sw: 0 }),
      S.rect(960, 450, 28, 18, { rx: 5, fill: "#15803d", stroke: "none", sw: 0 }),
      S.txt(918, 484, "θ 冻结", "tiny", { anchor: "middle", fill: "#64748b", size: 9 }),
      S.txt(974, 484, "Δθ", "tiny", { anchor: "middle", fill: "#166534", size: 9 }),

      // Two clarifications
      S.rect(84, 596, 470, 96, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 624, "监督信号", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.multiline(104, 650, "指令–回答、标签、偏好数据等；\n数据形态取决于微调目标。", "tiny", { lineHeight: 16, size: 10.3 }),
      S.rect(582, 596, 470, 96, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(602, 624, "边界意识", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.multiline(602, 650, "微调改参数与行为；\nRAG 在推理时注入外部知识。", "tiny", { lineHeight: 16, size: 10.3 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 07 — Inference
 * ------------------------------------------------------------------------ */
function drawInference(S) {
  const sequence = [
    { text: "AI", w: 40, fill: "#ffffff", stroke: "#dbe3ef", color: "#334155" },
    { text: "正在", w: 54, fill: "#ffffff", stroke: "#dbe3ef", color: "#334155" },
    { text: "改变", w: 54, fill: "#ffffff", stroke: "#dbe3ef", color: "#334155" },
    { text: "工作", w: 54, fill: "#dcfce7", stroke: "#86efac", color: "#166534" },
    { text: "…", w: 24, fill: "#f8fafc", stroke: "#dbe3ef", color: "#64748b" }
  ];
  let cursor = 474;
  const sequenceXml = sequence
    .map((item) => {
      const xml = S.chip(cursor, 452, item.text, {
        width: item.w,
        height: 26,
        padX: 8,
        fontSize: 11.4,
        fill: item.fill,
        stroke: item.stroke,
        color: item.color
      });
      cursor += item.w + 5;
      return xml;
    })
    .join("");

  return S.diagramGroup(
    "diagram-inference",
    "推理时模型冻结参数，根据上下文逐 Token 预测并采样，把新 Token 追加到输出序列，循环直到停止条件",
    [
      S.rect(84, 252, 330, 96, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 280, "输入 Prompt", "node-title-sm", { fill: "#1e3a8a", size: 13 }),
      S.txt(394, 280, "初始上下文", "tiny", { anchor: "end", size: 9.2 }),
      S.txt(104, 307, "续写：AI 正在改变", "node-sub", { fill: "#0f172a", size: 13.5, weight: 600 }),
      S.txt(104, 330, "（示例）", "tiny", { size: 9.4 }),

      S.rect(460, 244, 300, 112, { rx: 14, fill: "#0f172a", stroke: "#0f172a", sw: 0 }),
      S.txt(610, 286, "模型前向（参数冻结）", "node-title", { anchor: "middle", fill: "#ffffff", size: 14 }),
      S.txt(610, 312, "隐藏状态 → 词表 logits", "node-sub", { anchor: "middle", fill: "#cbd5e1", size: 10.8 }),

      S.rect(800, 244, 220, 112, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(910, 283, "softmax + 采样", "node-title-sm", { anchor: "middle", fill: "#1e3a8a", size: 13 }),
      S.txt(910, 307, "贪心 / 温度 / Top-p", "node-sub", { anchor: "middle", size: 10.4 }),
      S.txt(910, 327, "logits → 概率", "tiny", { anchor: "middle", size: 9.4 }),

      S.rect(800, 424, 220, 90, { rx: 14, fill: "#fffbeb", stroke: "#fde68a" }),
      S.txt(910, 455, "追加 1 个 Token", "node-title-sm", { anchor: "middle", fill: "#92400e", size: 13 }),
      S.txt(910, 478, "直到 EOS / 长度上限", "node-sub", { anchor: "middle", size: 10.5 }),

      S.rect(460, 424, 300, 90, { rx: 14, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(474, 443, "上下文序列（生成中）", "tiny-strong", { fill: "#166534", size: 10.2 }),
      S.txt(746, 443, "→ 下一轮上下文", "tiny", { anchor: "end", size: 9 }),
      sequenceXml,
      S.txt(474, 500, "新 Token 追加后，再次前向", "tiny", { size: 9.4 }),

      S.rect(84, 424, 330, 100, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 452, "何时停止", "node-title-sm", { fill: "#334155", size: 12.5 }),
      S.txt(104, 478, "EOS / 最大长度 / stop 序列", "tiny", { fill: "#475569", size: 10.1 }),
      S.txt(104, 500, "满足条件后返回完整文本", "tiny", { fill: "#475569", size: 10.1 }),

      S.arrow(414, 300, 456, 300, { color: "blue", width: 1.6 }),
      S.arrow(760, 300, 796, 300, { color: "blue", width: 1.6 }),
      S.arrow(910, 356, 910, 420, { color: "amber", width: 1.6 }),
      S.arrow(796, 469, 764, 469, { color: "amber", width: 1.6 }),
      S.arrow(610, 424, 610, 360, { color: "green", width: 1.6 }),
      S.txt(778, 292, "logits", "tiny", { size: 9 }),
      S.txt(920, 392, "每轮 1 个 Token", "tiny", { size: 8.8 }),
      S.txt(622, 398, "下一轮", "tiny", { fill: "#166534", size: 9 }),

      S.rect(84, 566, 456, 82, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(104, 594, "KV Cache", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.multiline(104, 620, "缓存历史 K/V，避免每步重算；\n以显存换速度。", "tiny", { lineHeight: 15, size: 10.2 }),
      S.rect(564, 566, 488, 82, { rx: 14, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(584, 594, "Prefill / Decode", "node-title-sm", { fill: "#1e3a8a", size: 12.5 }),
      S.multiline(584, 620, "预填充并行处理提示词；\n解码阶段逐 Token 生成。", "tiny", { lineHeight: 15, size: 10.2 }),

      S.rect(84, 664, 968, 56, { rx: 14, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(104, 686, "达到停止条件后 → 最终输出（示意）", "tiny-strong", { fill: "#475569", size: 9.8 }),
      S.txt(104, 708, "AI 正在改变工作方式。", "node-title-sm", { fill: "#0f172a", size: 15.5 })
    ].join("")
  );
}

/* --------------------------------------------------------------------------
 * 08 — Quantization
 * ------------------------------------------------------------------------ */
function drawQuantization(S) {
  const rows = [
    { format: "FP32", bits: "32-bit", memory: "~28 GB", note: "训练基准；高精度推理" },
    { format: "FP16", bits: "16-bit", memory: "~14 GB", note: "范围较小，需防溢出" },
    { format: "BF16", bits: "16-bit", memory: "~14 GB", note: "动态范围大；训练/推理常用" },
    { format: "INT8", bits: "8-bit", memory: "~7 GB", note: "需 scale；依赖硬件加速" },
    { format: "INT4", bits: "4-bit", memory: "~3.5 GB", note: "压缩高；精度/算子需评估" }
  ];
  const tableXml = rows
    .map((row, index) => {
      const y = 310 + index * 40;
      return (
        S.rect(96, y - 4, 524, 36, { rx: 7, fill: index % 2 === 0 ? "#f8fafc" : "#ffffff", stroke: "none", sw: 0 }) +
        S.txt(104, y + 20, row.format, "node-title-sm", { fill: "#334155", size: 12.2 }) +
        S.txt(224, y + 19, row.bits, "code", { fill: "#64748b", size: 10.4 }) +
        S.txt(300, y + 20, row.memory, "code", { fill: "#1e3a8a", size: 11.6, weight: 600 }) +
        S.txt(400, y + 20, row.note, "tiny", { fill: "#64748b", size: 10.1 })
      );
    })
    .join("");

  const chartRows = [
    { format: "FP32", value: 28, label: "~28 GB", width: 214, color: "#0f172a" },
    { format: "FP16", value: 14, label: "~14 GB", width: 107, color: "#3d4ed8" },
    { format: "BF16", value: 14, label: "~14 GB", width: 107, color: "#0e7490" },
    { format: "INT8", value: 7, label: "~7 GB", width: 53.5, color: "#15803d" },
    { format: "INT4", value: 3.5, label: "~3.5 GB", width: 26.8, color: "#b45309" }
  ];
  const chartXml = chartRows
    .map((row, index) => {
      const y = 316 + index * 33;
      return (
        S.txt(674, y + 10, row.format, "node-title-sm", { fill: "#334155", size: 11.4 }) +
        S.rect(738, y, row.width, 11, { rx: 5.5, fill: row.color, stroke: "none", sw: 0 }) +
        S.txt(745 + row.width, y + 10, row.label, "code", { fill: "#64748b", size: 9.8 })
      );
    })
    .join("");

  return S.diagramGroup(
    "diagram-quantization",
    "对比 FP32、FP16、BF16、INT8、INT4 的位宽与权重显存，并展示量化与反量化示例",
    [
      S.rect(84, 246, 548, 296, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(104, 270, "精度格式与资源占用", "node-title-sm", { fill: "#0f172a", size: 13 }),
      S.rect(96, 278, 524, 27, { rx: 7, fill: "#eef2ff", stroke: "none", sw: 0 }),
      S.txt(104, 296, "格式", "tiny", { fill: "#475569", size: 9.8 }),
      S.txt(224, 296, "位宽", "tiny", { fill: "#475569", size: 9.8 }),
      S.txt(300, 296, "7B 权重显存", "tiny", { fill: "#475569", size: 9.8 }),
      S.txt(400, 296, "典型说明", "tiny", { fill: "#475569", size: 9.8 }),
      tableXml,
      S.txt(104, 530, "仅权重；未计 KV Cache、激活与框架开销；1 GB = 10^9 bytes。", "tiny", { size: 9.6 }),

      S.rect(654, 246, 398, 296, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(674, 270, "7B 参数权重的显存", "node-title-sm", { fill: "#0f172a", size: 13 }),
      S.txt(674, 287, "十进制 GB，近似值（仅权重）", "tiny", { size: 9.6 }),
      chartXml,
      S.multiline(674, 490, "FP16 / BF16 是 16 位浮点格式；\nINT8 / INT4 的收益依赖硬件与算子支持。", "tiny", {
        lineHeight: 16,
        size: 9.7
      }),

      S.rect(84, 556, 968, 158, { rx: 16, fill: "#ffffff", stroke: "#dbe3ef", sw: 1.5 }),
      S.txt(104, 582, "量化示例（对称量化，s = 0.05）", "node-title-sm", { fill: "#0f172a", size: 12.8 }),
      S.txt(104, 610, "Wq = clamp(round(W / s), qmin, qmax)   ；  W ≈ s · Wq", "formula", { fill: "#1e3a8a", size: 14.4 }),
      S.rect(104, 626, 230, 56, { rx: 11, fill: "#f8fafc", stroke: "#dbe3ef" }),
      S.txt(120, 648, "FP32 权重", "tiny-strong", { fill: "#334155", size: 10.4 }),
      S.txt(120, 669, "[0.12, -0.48, 0.91]", "code", { fill: "#475569", size: 11 }),
      S.arrow(336, 654, 364, 654, { color: "muted", width: 1.4 }),
      S.txt(350, 646, "÷s / round", "tiny", { anchor: "middle", size: 8.6 }),
      S.rect(368, 626, 188, 56, { rx: 11, fill: "#eef2ff", stroke: "#c7d2fe" }),
      S.txt(384, 648, "INT8 权重", "tiny-strong", { fill: "#1e3a8a", size: 10.4 }),
      S.txt(384, 669, "[2, -10, 18]", "code", { fill: "#1e3a8a", size: 11 }),
      S.arrow(558, 654, 584, 654, { color: "muted", width: 1.4 }),
      S.txt(571, 646, "×s", "tiny", { anchor: "middle", size: 8.6 }),
      S.rect(588, 626, 270, 56, { rx: 11, fill: "#f0fdf4", stroke: "#bbf7d0" }),
      S.txt(604, 648, "反量化近似", "tiny-strong", { fill: "#166534", size: 10.4 }),
      S.txt(604, 669, "[0.10, -0.50, 0.90]", "code", { fill: "#166534", size: 11 }),
      S.txt(104, 700, "对称量化省略 zero-point；非对称量化需保存 zero-point。INT8 映射范围 [-128, 127]。", "tiny", { size: 9.7 })
    ].join("")
  );
}
