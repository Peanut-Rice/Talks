# 产品需求文档：Agent 时代的 20 个基本概念——一图读懂

> **交付顺序说明（2026-12-31）**：最终展示已按「理解模型 → 组织知识 → 赋予行动能力 → 保障可靠运行」重新排序；本文件保留原始需求的概念清单与详细说明，最终编号与顺序以 `index.html` 和 `README.md` 为准。

**项目类型：** AI 技术知识可视化产品  
**产品形式：** SVG 知识图 + HTML 离线展示  
**核心规模：** 4 个主题、20 个核心概念、20 张独立 SVG  
**目标版本：** 2027  
**设计原则：** 技术准确、图解优先、简洁直观、可编辑、可扩展

---

# 一、项目背景与定位

## 1.1 项目背景

随着大语言模型逐步从对话工具发展为能够调用工具、组织任务和持续执行工作的 Agent，AI 技术体系也在发生变化。

传统 AI 入门知识主要关注模型架构、训练机制和推理过程，而 Agent 工程还需要关注知识与上下文、可复用能力、外部工具连接、复杂任务编排、状态保存与恢复、身份权限、安全控制、人工审批，以及执行质量评估。

因此，本项目不再以 LLM 基础知识为主线，而是围绕 Agent 的构建、运行和治理组织知识。

## 1.2 产品定位

项目名称：**《Agent 时代的 20 个基本概念：一图读懂》**

通过 20 张专业 SVG 知识图，将 Agent 工程涉及的核心技术概念转化为直观的视觉表达。

这不是一套模型理论课程，也不是某个 Agent 框架的使用教程，而是一套帮助技术人员建立 Agent 系统性认知的基础知识图谱。

## 1.3 学习目标

完成学习后，读者应当能够：

1. 理解现代大语言模型的基本工作机制和能力边界。
2. 理解知识、上下文和记忆如何支持 Agent 工作。
3. 理解 Agent 如何调用工具、组合能力和组织任务。
4. 理解长期任务的状态管理和可靠执行机制。
5. 理解 Agent 的安全、权限、评估和人工干预机制。
6. 能够从整体架构上理解一个完整 Agent 系统。

## 1.4 目标读者

- 企业 AI 技术人员；
- Agent 应用开发人员；
- AI 平台和基础设施建设人员；
- 企业数字化与智能化管理人员；
- 希望系统理解 Agent 技术体系的学习者。

不要求读者具备深度学习算法研究背景，但应具备基本的软件和计算机技术常识。

---

# 二、整体知识体系

## 2.1 四个主题

20 个概念划分为四个主题，每个主题 5 个概念。

| 主题 | 核心问题 | 学习目标 |
|---|---|---|
| 01 模型基础与运行机制 | Agent 如何思考？ | 理解模型能力及运行机制 |
| 02 知识与上下文工程 | Agent 如何获得信息？ | 理解知识、上下文和记忆 |
| 03 Agent 能力与执行 | Agent 如何采取行动？ | 理解能力封装、工具调用和任务执行 |
| 04 Agent 治理与运营 | Agent 如何可靠运行？ | 理解安全、权限、评估和人工控制 |

整体逻辑：

**模型提供智能基础，知识与上下文提供信息基础，Agent 能力与执行形成行动能力，治理与运营保障持续运行。**

## 2.2 最终确定的 20 个概念

### 第一部分：模型基础与运行机制

| 编号 | 概念 | 核心定位 |
|---|---|---|
| 01 | Transformer 与自注意力 | 大语言模型的基本架构 |
| 02 | Tokenization | 文本如何转换为模型输入 |
| 03 | Embeddings | 信息如何转换为向量表示 |
| 04 | 模型推理与部署（Inference & Serving） | 模型如何运行并提供服务 |
| 05 | 预训练与微调（Pretraining & Fine-tuning） | 模型能力如何形成和适配 |

### 第二部分：知识与上下文工程

| 编号 | 概念 | 核心定位 |
|---|---|---|
| 06 | Context Engineering | 如何组织模型需要的上下文 |
| 07 | Structured Outputs | 如何获得结构化、可验证的输出 |
| 08 | RAG | 如何通过外部知识增强生成 |
| 09 | Hybrid Search and Reranking | 如何提高知识检索质量 |
| 10 | Agent Memory | 如何保存和利用长期记忆 |

### 第三部分：Agent 能力与执行

| 编号 | 概念 | 核心定位 |
|---|---|---|
| 11 | Tool Calling | 模型如何调用外部工具 |
| 12 | MCP | 如何标准化连接外部工具和上下文 |
| 13 | Agent Orchestration | 如何规划和组织任务执行 |
| 14 | Agent Skills | 如何封装和复用专业能力 |
| 15 | Durable Execution & State Management | 如何实现长期任务的状态保存和可靠恢复 |

### 第四部分：Agent 治理与运营

| 编号 | 概念 | 核心定位 |
|---|---|---|
| 16 | Agent Evaluations | 如何评价 Agent 的任务执行质量 |
| 17 | AI Observability | 如何观察和分析 Agent 的运行过程 |
| 18 | AI Security | 如何识别和防范 AI 系统安全风险 |
| 19 | Agent Identity, Permissions & Sandbox | 如何管理 Agent 身份、权限和执行环境 |
| 20 | Human-in-the-Loop & Approval | 如何在关键环节引入人工判断和审批 |

以上 20 项为固定范围，不再随意增删。

---

# 三、20 个概念的详细内容与图解设计

每个概念必须先完成技术内容设计，再进行 SVG 绘制。

## 第一部分：模型基础与运行机制

### 01 Transformer 与自注意力（Transformer & Self-Attention）

**核心问题：模型如何理解上下文中的信息？**

核心知识：

- Transformer 的整体架构；
- Token Embedding；
- Positional Encoding；
- Self-Attention；
- Feed Forward Network；
- 多层 Transformer Block；
- Decoder-only 架构与现代自回归语言模型。

图解要求：

绘制简化的 Decoder-only Transformer 架构，展示：

输入 Token → Embedding → 多层 Transformer Block → 输出层。

在 Transformer Block 内部重点展示 Multi-Head Self-Attention、Feed Forward Network、Residual Connection 和 Layer Normalization。

另外通过局部放大图解释 Self-Attention：

Query、Key、Value → 注意力权重计算 → 加权信息聚合。

需要强调：Self-Attention 是 Transformer 的核心组成机制之一，但 Transformer 不等于 Self-Attention。不要求展开复杂数学公式，但应展示注意力权重的基本计算关系。

### 02 Tokenization（Token 化）

**核心问题：模型如何将人类语言转换为数字序列？**

核心知识：

- Token 的概念；
- Tokenizer 的作用；
- Token ID；
- 常见子词切分方式；
- 中文和英文的 Token 切分差异；
- Token 数量与上下文窗口、推理成本的关系。

图解要求：

使用一句中文和一句英文作为示例，展示：

原始文本 → Token 切分 → Token ID → 模型输入。

通过对比展示：

- 一个汉字不一定对应一个 Token；
- 一个英文单词也可能被拆分为多个 Token；
- Token ID 是词表中的数字索引。

应用场景：解释 Token 预算、上下文限制和 API 使用成本。

### 03 Embeddings（向量嵌入）

**核心问题：模型如何将文本和其他信息表示为向量？**

核心知识：

- Embedding 的基本含义；
- 文本到向量的转换；
- 向量维度；
- 语义空间；
- 向量相似度；
- Cosine Similarity；
- 向量检索的基本原理。

图解要求：

展示文本输入 → Embedding Model → 数值向量 → 向量空间。

通过二维示意空间展示语义相近的文本聚集在一起。例如“如何申请信用卡”“信用卡办理流程”“如何查询信用卡账单”等表达不同但语义可能接近。

注意：二维空间仅作为示意，不能暗示真实 Embedding 必然只有二维。

需要明确 Embedding 是信息表示方式，不等于 RAG，也不等于完整的语义理解过程。

### 04 模型推理与部署（Inference & Serving）

**核心问题：模型如何从输入生成输出，并作为服务运行？**

核心知识：

- Inference 的基本过程；
- Prompt 输入；
- Prefill；
- KV Cache；
- Autoregressive Decoding；
- Token-by-Token Generation；
- Model Serving；
- 并发请求和资源调度；
- GPU 显存与计算资源；
- 模型量化。

图解要求：

分为两个区域。

**区域一：模型推理过程**

输入 Prompt → Prefill → KV Cache → Decode → 输出 Token。

**区域二：模型服务架构**

客户端请求 → API 服务 → 模型推理引擎 → GPU → 返回结果。

用对比方式展示 FP16、INT8、INT4，解释量化如何降低权重存储和显存占用，以及可能产生的精度损失。

需要明确：Inference 是模型计算过程，Serving 是将推理能力提供为服务的工程体系。两者相关，但不等同。

### 05 预训练与微调（Pretraining & Fine-tuning）

**核心问题：模型的能力如何形成，又如何适配特定任务？**

核心知识：

- 预训练数据；
- 自监督学习；
- Next Token Prediction；
- 模型参数；
- 基础模型；
- Supervised Fine-tuning；
- 指令微调；
- 偏好对齐的基本概念。

图解要求：

展示模型能力形成的阶段：

大规模数据 → 预训练 → 基础模型 → 微调与对齐 → 专用模型。

通过对比展示：预训练主要形成通用能力，微调主要改变模型参数，使其适配特定任务、行为和输出要求。

同时展示三种不同的能力增强方式：

- Fine-tuning：调整模型参数；
- RAG：提供外部知识；
- Prompt / Context Engineering：组织模型输入。

重点讲清楚三者的区别。不展开分布式训练、反向传播等深度算法细节。

---

## 第二部分：知识与上下文工程

### 06 Context Engineering（上下文工程）

**核心问题：如何让模型在正确的上下文中完成任务？**

核心知识：

- System Instructions；
- User Input；
- Conversation History；
- Retrieved Knowledge；
- Tool Definitions；
- Task State；
- Context Window；
- Context Selection；
- Context Compression。

图解要求：

以一个 Agent 接收任务为例，展示上下文的组成：

系统指令 + 用户任务 + 历史信息 + 外部知识 + 工具描述 + 当前状态。

这些信息经过筛选、组织和压缩，形成模型本轮推理所需的上下文。

建议采用分层结构图：信息来源 → 上下文构建 → 模型输入。

重点说明：Context Engineering 不只是优化 Prompt，而是对模型输入信息进行系统性的组织和管理。

### 07 Structured Outputs（结构化输出）

**核心问题：如何让模型输出能够被程序可靠使用的数据？**

核心知识：

- 自然语言输出；
- JSON；
- Schema；
- JSON Schema；
- 类型约束；
- 字段约束；
- 格式验证；
- 输出解析与错误处理；
- Structured Generation。

图解要求：

使用同一个任务展示两种输出。

自然语言：

“客户张先生的贷款申请金额为50万元，风险等级为中等。”

结构化输出：

```json
{
  "customer": "张先生",
  "amount": 500000,
  "risk_level": "medium"
}
```

展示处理过程：

任务要求 → Schema 定义 → 模型生成 → 格式验证 → 程序使用。

需要区分：结构合法不等于内容正确，Schema 校验不能代替业务规则校验。

### 08 RAG（Retrieval-Augmented Generation）

**核心问题：如何让模型利用外部知识回答问题？**

核心知识：

- 文档采集；
- 文档解析；
- Chunking；
- Embedding；
- Indexing；
- Retrieval；
- Context Assembly；
- Generation；
- Citation。

图解要求：

使用完整的 RAG 数据流图。

知识准备阶段：

文档 → 解析 → 切分 → 向量化 → 建立索引。

问答阶段：

用户问题 → 查询处理 → 检索 → 相关知识 → 上下文构建 → LLM 生成 → 答案。

同时展示知识库与模型的关系。

强调：RAG 是一种将外部知识检索与模型生成相结合的架构模式，不是单纯的向量数据库。

### 09 Hybrid Search and Reranking（混合检索与重排序）

**核心问题：如何从大量知识中找到真正相关的内容？**

核心知识：

- Keyword Search；
- BM25；
- Vector Search；
- Semantic Similarity；
- Hybrid Search；
- Score Fusion；
- Reranker；
- Top-K Retrieval。

图解要求：

展示两条并行检索路径：

路径一：用户问题 → 关键词检索 → 候选结果。

路径二：用户问题 → 向量化 → 向量检索 → 候选结果。

两条路径汇合：

候选集合 → 结果融合 → Reranker → Top-K → 最终上下文。

通过示例展示关键词匹配和语义匹配的差异。

需要说明：

- Hybrid Search 是组合不同检索方式；
- Reranking 是对初步检索结果再次排序；
- 二者相互补充，但不是同一个过程。

### 10 Agent Memory（Agent 记忆）

**核心问题：Agent 如何在多轮任务和长期交互中保留有价值的信息？**

核心知识：

- Working Memory；
- Episodic Memory；
- Semantic Memory；
- Memory Extraction；
- Memory Storage；
- Memory Retrieval；
- Memory Update；
- Memory Forgetting；
- Memory Consolidation。

图解要求：

采用记忆生命周期图：

交互与任务 → 信息提取 → 记忆筛选 → 存储 → 后续检索 → 上下文注入 → 记忆更新。

可以将记忆分为：

- 工作记忆：当前任务执行所需的信息；
- 情景记忆：过去发生的交互和事件；
- 语义记忆：长期保留的事实、偏好和知识。

注意：这些是帮助理解的常见分类，不应将其描述为所有 Agent 框架统一采用的标准。

重点讲清楚：Memory 不等于 Conversation History，也不等于 Context Window。记忆需要经过筛选、存储、检索和更新。

---

## 第三部分：Agent 能力与执行

这是整套知识图谱的重点部分。

### 11 Tool Calling（工具调用）

**核心问题：模型如何通过外部工具完成实际操作？**

核心知识：

- Tool Definition；
- Function Schema；
- Tool Selection；
- Tool Arguments；
- Tool Execution；
- Tool Result；
- Tool Error；
- Result Feedback。

图解要求：

展示标准工具调用循环：

用户任务 → LLM 判断 → 生成工具调用请求 → Runtime 执行工具 → 返回工具结果 → LLM 继续处理 → 最终输出。

通过示例展示：用户要求查询某个业务指标，Agent 调用指标查询工具，工具执行 SQL 或访问业务 API，返回数据后由模型进行分析。

强调：模型通常负责决定是否调用工具及生成参数，真正执行工具的是外部运行环境。

工具调用不等于工具执行成功，也不等于 Agent 已经完成任务。

### 12 MCP（Model Context Protocol）

**核心问题：如何以标准化方式连接模型应用与外部工具、资源和上下文？**

核心知识：

- MCP Host；
- MCP Client；
- MCP Server；
- Tools；
- Resources；
- Prompts；
- JSON-RPC；
- Transport；
- Capability Negotiation。

图解要求：

必须准确展示 MCP 的核心架构。

Host 内部：

用户界面 / Agent Runtime → MCP Client。

外部：

MCP Client ↔ MCP Server。

MCP Server 提供 Tools、Resources、Prompts。

展示 Client 与 Server 之间的初始化、能力协商和请求交互。

需要明确：MCP 是协议，不是 Agent 框架，也不是具体工具本身。

Tool Calling 是模型调用工具的机制，MCP 是标准化连接外部能力的一种协议。

MCP 的具体能力和消息结构应依据当前正式规范，不得采用过时架构描述。

### 13 Agent Orchestration（Agent 编排）

**核心问题：Agent 如何理解目标、规划任务并组织多个步骤的执行？**

核心知识：

- Task Decomposition；
- Planning；
- Execution Loop；
- Observation；
- Reflection；
- Verification；
- Retry；
- Workflow；
- Conditional Branching；
- Parallel Execution；
- Multi-Agent Coordination。

图解要求：

以一个复杂任务为例：

用户目标 → 任务分析 → 任务拆解 → 执行计划 → 工具调用 / 子任务 → 观察结果 → 判断是否完成 → 继续执行或调整计划 → 最终交付。

需要展示 Agent 的循环执行结构，而不是只画单向流程。

同时展示：

- Sequential：顺序执行；
- Parallel：并行执行；
- Conditional：条件分支；
- Delegation：任务委派。

Multi-Agent 作为编排的一种扩展模式，在本图中介绍，不单独占据一个概念。

必须区分：Orchestration 负责组织执行过程；Durable Execution 负责保障执行过程跨时间、跨中断的可靠性。

### 14 Agent Skills（Agent 技能）

**核心问题：如何将专业知识、操作方法和工具封装为可复用能力？**

核心知识：

- Skill Definition；
- Skill Directory；
- SKILL.md；
- Instructions；
- Scripts；
- Resources；
- Progressive Disclosure；
- Skill Discovery；
- Skill Loading；
- Skill Execution；
- Skill Reuse。

图解要求：

展示一个 Skill 的典型目录结构：

```text
my-skill/
├── SKILL.md
├── scripts/
├── references/
└── assets/
```

重点展示：

- SKILL.md：描述技能用途、触发条件、使用方法和执行规范；
- scripts：封装可执行脚本；
- references：提供专业知识和参考资料；
- assets：提供模板及其他资源。

展示 Skill 的生命周期：

发现技能 → 判断是否适用 → 加载说明 → 按需读取资源 → 执行步骤 → 输出结果。

需要明确：Skill 不等于 Tool，也不等于 Agent。

Tool 提供具体操作接口；Skill 组织完成某类任务所需的知识、指令和资源。

不同 Agent 框架的 Skill 规范可能不同，应以实际实现为准，不把某一种目录结构视为所有平台的统一标准。

### 15 Durable Execution & State Management（持久化执行与状态管理）

**核心问题：Agent 如何可靠地完成跨越较长时间的复杂任务？**

这是本次知识体系新增的重点概念。

核心知识：

- Task State；
- Execution State；
- Checkpoint；
- Persistence；
- Resume；
- Retry；
- Timeout；
- Idempotency；
- Compensation；
- Long-running Workflow；
- Event History。

图解要求：

以一个跨多个步骤的业务任务为例：

任务启动 → 执行步骤 A → 保存状态 → 执行步骤 B → 等待外部事件或人工审批 → 恢复执行 → 执行步骤 C → 完成任务。

重点展示：

1. 状态持久化：保存任务进度和关键数据。
2. Checkpoint：在关键步骤保存可恢复的执行状态。
3. Resume：进程或任务中断后继续执行。
4. Retry：遇到临时故障时重试。
5. Idempotency：防止重复执行造成重复副作用。
6. Compensation：必要时执行补偿操作。

通过对比展示：

普通请求执行：请求 → 处理 → 返回。

持久化任务执行：创建任务 → 持续执行 → 保存状态 → 暂停 / 中断 → 恢复执行 → 完成。

必须强调：

- 持久化状态不等于 Agent Memory；
- Checkpoint 不等于普通日志；
- Retry 不意味着所有操作都可以安全重复；
- 幂等性与补偿机制对于业务系统集成非常重要。

本图需要体现 Agent 从短时交互向长期任务执行系统演进的关键变化。

---

## 第四部分：Agent 治理与运营

### 16 Agent Evaluations（Agent 评估）

**核心问题：如何判断 Agent 是否真正完成了任务？**

核心知识：

- Evaluation Dataset；
- Test Cases；
- Task Success Rate；
- Goal Completion；
- Tool Selection Accuracy；
- Tool Call Accuracy；
- Trajectory Evaluation；
- Groundedness；
- Regression Testing；
- Human Evaluation。

图解要求：

展示 Agent 评估闭环：

测试任务 → Agent 执行 → 采集执行轨迹 → 评价指标 → 结果分析 → 问题定位 → 优化迭代。

建议使用一个简单的评分示意：

- 任务目标是否完成；
- 工具是否选择正确；
- 参数是否正确；
- 中间步骤是否合理；
- 输出是否满足要求；
- 是否产生不应发生的操作。

区分：Model Evaluation 关注模型本身的能力；Agent Evaluation 关注完整任务执行表现。

本图以 Agent 评估为主，同时介绍模型评估作为基础。

### 17 AI Observability（AI 可观测性）

**核心问题：如何理解和追踪 Agent 的实际运行情况？**

核心知识：

- Trace；
- Span；
- Logs；
- Metrics；
- Latency；
- Token Usage；
- Cost；
- Tool Errors；
- Model Calls；
- Execution Timeline。

图解要求：

以一个 Agent 任务的执行链路为例：

用户请求 → Agent → LLM Call → Tool Call → MCP Server → Tool Result → LLM Call → Final Output。

在链路中展示 Trace 和 Span 的关系。

同时展示三个主要观察维度：

- Traces：完整执行链路和调用关系；
- Logs：具体事件和错误信息；
- Metrics：延迟、吞吐、Token、成本和成功率。

重点强调：Observability 是为了理解运行过程、定位故障和持续改进，而不是简单展示一个监控大屏。

### 18 AI Security（AI 安全）

**核心问题：如何防止 AI 系统受到恶意输入、数据泄露和不可信内容的影响？**

核心知识：

- Prompt Injection；
- Indirect Prompt Injection；
- Jailbreak；
- Data Leakage；
- Sensitive Information Exposure；
- Untrusted Content；
- Output Validation；
- Model Security；
- Supply Chain Risks。

图解要求：

以 Agent 接收外部内容并调用工具的过程为背景。

展示攻击路径：

不可信文档 / 网页 / 用户输入 → Prompt Injection → Agent 判断受到干扰 → 不当工具调用或敏感数据泄露。

同时展示防护机制：

- 输入与外部内容隔离；
- 不可信内容标记；
- 指令优先级管理；
- 敏感信息过滤；
- 工具调用检查；
- 输出安全校验。

需要明确：Prompt Injection 不能仅靠提示词声明禁止来彻底解决，需要结合权限隔离、工具限制和执行环境控制。

AI Security 重点关注内容、数据和模型层面的安全威胁。身份授权与沙箱控制在第 19 张图中单独讲解。

### 19 Agent Identity, Permissions & Sandbox（身份、权限与沙箱）

**核心问题：Agent 以谁的身份执行，可以访问什么资源，能够执行哪些操作？**

核心知识：

- Agent Identity；
- User Identity；
- Service Account；
- Authentication；
- Authorization；
- RBAC；
- ABAC；
- Least Privilege；
- Permission Scope；
- Credential Management；
- Sandbox；
- Isolation。

图解要求：

采用身份与执行权限架构图：

用户身份 → Agent 身份 → 权限校验 → 工具/API → 业务资源。

同时展示沙箱：

Agent Runtime → Sandbox → 文件系统 / 脚本 / 网络 / 外部工具。

通过对比展示普通用户权限、Agent 被授予的权限、受限执行环境。

重点说明：

Agent 不能天然继承用户的全部权限。

应遵循最小权限原则，区分用户授权、Agent 身份、服务账号和工具自身权限。

沙箱用于隔离执行环境，限制文件、网络和系统资源访问。

需要强调：沙箱不是权限体系的替代品，身份授权与执行隔离应共同发挥作用。

### 20 Human-in-the-Loop & Approval（人在回路与人工审批）

**核心问题：哪些任务可以由 Agent 自主执行，哪些必须经过人工确认？**

核心知识：

- Human-in-the-Loop；
- Human-on-the-Loop；
- Human Approval；
- Escalation；
- Review；
- Rejection；
- Intervention；
- Timeout；
- Approval Policy；
- Audit Trail。

图解要求：

以一个包含不同风险等级的 Agent 任务为例。

低风险操作：

Agent 判断 → 自动执行 → 结果检查。

高风险操作：

Agent 生成操作方案 → 提交审批 → 人工确认 → 执行 → 留存审计记录。

展示审批分支：

- Approve：批准执行；
- Reject：拒绝执行；
- Modify：修改后执行；
- Escalate：升级处理；
- Timeout：超时等待或按策略处理。

同时展示：审批前暂停 → 等待人工决策 → 恢复任务执行。

需要明确：HITL 是更广义的人机协同机制，Approval 是其中一种控制方式。

人工审批不能替代身份权限、安全校验和执行审计。

---

# 四、20 个概念之间的关系

不能将20张图设计成彼此孤立的技术知识卡片。必须建立概念之间的关联，使学习者最终能够形成整体认知。

## 4.1 关键概念关系

| 概念组合 | 关系 |
|---|---|
| Transformer / Self-Attention | 整体架构与内部机制 |
| Embeddings / RAG | 向量表示与检索增强生成 |
| Context Engineering / Agent Memory | 当前上下文与长期记忆 |
| RAG / Hybrid Search | 检索增强架构与检索策略 |
| Tool Calling / MCP | 工具调用机制与标准化连接协议 |
| MCP / Skills | 外部能力连接与专业能力封装 |
| Orchestration / Durable Execution | 任务组织与可靠持续执行 |
| Evaluations / Observability | 质量评价与运行过程监控 |
| Security / Permissions | 安全威胁防护与操作授权 |
| HITL / Approval | 人工参与与正式审批机制 |

## 4.2 需要作为扩展知识说明的内容

以下概念不单独占用20个编号，但必须在相关知识图中适当体现：

| 扩展概念 | 归属 | 说明 |
|---|---|---|
| Model Routing | 04 模型推理与部署 | 按任务选择模型，兼顾能力、延迟和成本 |
| Agent Runtime / Harness | 13 Agent Orchestration | 组织模型、上下文、工具、Skills 和执行环境 |
| Workflow Engineering | 13 Agent Orchestration | 任务步骤、条件分支、并行和流程设计 |
| Multi-Agent | 13 Agent Orchestration | 多 Agent 分工、委派、协作和结果汇总 |
| Planning | 13 Agent Orchestration | 任务规划和执行策略 |
| Reflection | 13 Agent Orchestration | 执行结果检查和计划调整 |
| Model Quantization | 04 模型推理与部署 | 降低模型部署的资源占用 |
| Model Evaluation | 16 Agent Evaluations | 作为 Agent 评估的基础组成 |

不要求对上述扩展内容展开与核心概念相同的篇幅。

---

# 五、SVG 知识图设计规范

## 5.1 总体视觉方向

采用现代科技知识图解风格。

关键词：简洁、专业、清晰、结构化、信息密度适中、技术表达准确。

避免：

- 传统 PPT 风格；
- 大量文字堆砌；
- 过度装饰；
- 过多渐变和阴影；
- 无意义的科技背景；
- 为追求视觉效果而扭曲技术关系。

## 5.2 画布规格

每张图采用：

- SVG ViewBox：1600 × 900；
- 比例：16:9；
- 横向布局；
- 自适应缩放；
- 背景以白色或浅灰蓝为主。

重要信息必须在普通屏幕尺寸下清晰可读。

## 5.3 配色体系

| 用途 | 建议颜色 |
|---|---|
| 主标题与核心结构 | 深蓝 |
| 模型和计算 | 蓝色 |
| 知识与数据 | 青绿色 |
| 工具与执行 | 橙色 |
| 治理与安全 | 紫色 |
| 风险和异常 | 红色 |
| 中性说明 | 灰色 |

不同主题可以使用不同的强调色，但整体视觉语言必须一致。颜色不仅用于装饰，还应具有明确的语义。

## 5.4 字体规范

- 中文优先使用系统常见无衬线字体；
- 英文技术术语保留原始名称；
- 标题、正文和注释建立统一字号层级；
- 不将文字全部转换为 Path；
- 保留可编辑的 SVG Text 元素。

## 5.5 图形表现方式

| 图形类型 | 适用概念 |
|---|---|
| 网络架构图 | Transformer、MCP、Agent Runtime |
| 流程图 | RAG、Tool Calling、Agent Orchestration |
| 关系图 | Embeddings、Agent Memory |
| 对比图 | Tokenization、Structured Outputs |
| 数据流图 | Context Engineering、Hybrid Search |
| 时序图 | Tool Calling、MCP、Approval |
| 状态机 | Durable Execution、Agent Memory |
| 安全边界图 | AI Security、Identity & Permissions |
| 监控链路图 | Observability、Evaluations |

不要强迫所有图采用相同布局。

## 5.6 单张图的信息结构

每张图原则上包含以下区域：

**A. 标题区**
- 编号；
- 英文术语；
- 中文名称；
- 一句话核心定义。

**B. 原理图解区**

占据画面主要空间，通过架构、流程、关系、时序等方式表达技术本质。

**C. 工作机制区**

解释关键步骤、输入输出及其逻辑关系。

**D. 应用场景区**

结合 Agent 或企业 AI 场景进行说明。

**E. 关键认知区**

提炼 2～4 条必须掌握的知识。

**F. 总结区**

一句话概括概念的核心价值。

允许根据具体概念调整布局，但必须保证信息完整和视觉平衡。

---

# 六、技术实现规范

## 6.1 原生 SVG

全部知识图使用原生 SVG 绘制。

允许使用：

- rect；
- circle；
- ellipse；
- line；
- polyline；
- polygon；
- path；
- text；
- tspan；
- g；
- defs；
- marker；
- symbol；
- use。

不允许：

- 使用 PNG/JPG 截图代替 SVG；
- 使用整张背景图片承载图解；
- 使用外部在线图片；
- 使用外部在线图标库；
- 将整张图转为不可编辑的单一 Path。

## 6.2 组件化设计

建立可复用的 SVG 组件：

- Header：标题；
- Section：信息区域；
- FlowNode：流程节点；
- Arrow：方向箭头；
- Actor：参与者；
- Database：存储节点；
- ModelBlock：模型节点；
- ToolBlock：工具节点；
- DecisionNode：条件判断；
- StateNode：状态节点；
- KeyPoint：关键认知；
- Summary：总结。

组件应具备统一的尺寸、颜色、字体和连接规范。

## 6.3 SVG 可编辑性

每张 SVG 必须保持合理的图层和分组结构。

建议：

- 每个功能区域使用独立 g 分组；
- 关键节点保留独立元素；
- 文字保持可编辑；
- 使用 defs 定义公共样式；
- 使用 symbol/use 复用重复图形；
- 为重要元素增加语义化 ID；
- 保持 XML 结构规范。

## 6.4 HTML 展示系统

制作一个纯静态 HTML 页面，用于集中展示20张 SVG。

技术要求：

- 原生 HTML、CSS、JavaScript；
- 不依赖 React、Vue 等前端框架；
- 不依赖 CDN；
- 不需要后端；
- 不需要数据库；
- 支持本地离线运行。

功能要求：

1. 首页展示20个概念。
2. 按四个主题分组。
3. 显示概念编号、名称和简介。
4. 点击进入独立知识图。
5. 支持上一张、下一张。
6. 支持全屏或放大查看。
7. 支持下载单张 SVG。
8. 支持返回目录。
9. 支持键盘方向键切换。
10. 显示当前阅读进度。

建议采用目录与主阅读区域结合的界面。

## 6.5 文件组织

```text
agent-concepts/
├── index.html
├── README.md
├── requirements.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── svg/
│   ├── 01-transformer-attention.svg
│   ├── 02-tokenization.svg
│   ├── 03-embeddings.svg
│   ├── 04-inference-serving.svg
│   ├── 05-pretraining-finetuning.svg
│   ├── 06-context-engineering.svg
│   ├── 07-structured-outputs.svg
│   ├── 08-rag.svg
│   ├── 09-hybrid-search.svg
│   ├── 10-agent-memory.svg
│   ├── 11-tool-calling.svg
│   ├── 12-mcp.svg
│   ├── 13-agent-orchestration.svg
│   ├── 14-agent-skills.svg
│   ├── 15-durable-execution.svg
│   ├── 16-agent-evaluations.svg
│   ├── 17-ai-observability.svg
│   ├── 18-ai-security.svg
│   ├── 19-agent-identity-permissions.svg
│   └── 20-human-in-the-loop.svg
└── components/
    └── svg-components.js
```

---

# 七、内容质量与技术审核

技术准确性是本项目的第一优先级。

## 7.1 内容制作流程

每个概念按照以下流程完成：

1. 明确概念定义。
2. 确定核心技术边界。
3. 梳理关键组成部分。
4. 确定图解结构。
5. 编写简洁说明文字。
6. 绘制 SVG。
7. 检查技术逻辑。
8. 检查视觉效果。

不得直接根据概念名称生成装饰性图形。

## 7.2 重点审核问题

必须特别注意：

- Transformer 与 Self-Attention 的关系；
- Embedding 与 RAG 的区别；
- Fine-tuning 与 RAG 的区别；
- Inference 与 Serving 的区别；
- Context Engineering 与 Prompt Engineering 的区别；
- Context Engineering 与 Agent Memory 的区别；
- Tool Calling 与 MCP 的区别；
- MCP 与 Skills 的区别；
- Agent Orchestration 与 Durable Execution 的区别；
- Agent Runtime 与 Orchestration 的区别；
- Agent Evaluation 与 AI Observability 的区别；
- AI Security 与 Identity & Permissions 的区别；
- Human-in-the-Loop 与 Approval 的区别。

## 7.3 事实和规范

对于协议、架构和具体技术实现：

- 优先参考正式技术规范；
- 对快速演进的技术核实最新版本；
- 区分通用原理与特定框架实现；
- 区分行业标准与工程实践；
- 不将某一框架的实现方式描述为唯一标准；
- 示意数据必须明确标记为示例。

MCP、Skills、Agent Runtime、Durable Execution 等概念尤其需要注意版本和实现差异。

---

# 八、实施计划

采用分阶段开发和评审。

## 第一阶段：设计验证

先制作3张代表性图：

| 编号 | 概念 | 验证重点 |
|---|---|---|
| 01 | Transformer 与自注意力 | 架构图和局部机制图 |
| 06 | Context Engineering | 信息组织和数据流图 |
| 15 | Durable Execution & State Management | 状态机和任务生命周期图 |

这三张图分别验证复杂技术架构、多源信息组织和动态执行过程的可视化方式。

完成后评审：

1. 技术内容是否准确；
2. 图解是否一目了然；
3. 文字是否过多；
4. 视觉风格是否统一；
5. SVG 结构是否方便复用和修改；
6. 16:9 画布的信息密度是否合理。

通过评审后再进入批量制作。

## 第二阶段：完成20张知识图

按照既定编号完成剩余概念。

每张图独立验收，不因批量生产降低内容质量。

特别是第三部分 Agent 能力与执行，应给予更多设计精力。

## 第三阶段：HTML 展示系统

完成20张 SVG 的集中展示页面，确保离线运行、导航、放大和下载功能正常。

## 第四阶段：整体知识体系检查

检查20张图之间是否存在概念重复、定义冲突、技术边界模糊、流程关系不一致和前后知识断层。

最后形成完整的 Agent 技术认知地图。

---

# 九、验收标准

| 验收维度 | 验收要求 |
|---|---|
| 概念完整性 | 完整覆盖20个指定概念 |
| 内容准确性 | 技术定义和机制无明显错误 |
| 体系完整性 | 四个主题形成完整逻辑 |
| 图解质量 | 每张图能直观解释核心原理 |
| 视觉一致性 | 配色、字体、图形语言统一 |
| 差异化表达 | 不同概念采用适合其原理的图解形式 |
| SVG 规范 | 原生 SVG，结构合理 |
| 可编辑性 | 文字、节点和连线可独立修改 |
| 自适应性 | 不同显示尺寸下保持清晰 |
| HTML 功能 | 目录、导航、放大、下载正常 |
| 离线运行 | 不依赖外部网络 |
| 文件完整性 | 提供全部源文件和说明文档 |

---

# 十、最终交付物

1. 20 张独立 SVG 知识图。
2. 一个完整的离线 HTML 展示系统。
3. 一套可复用 SVG 组件。
4. 一份 SVG 视觉设计规范。
5. 一份20个概念的技术说明。
6. 一份完整的项目 README。
7. 一份最终验收报告。

## 十一、项目最终目标

最终形成一套完整的 Agent 基础技术知识可视化产品。

它不仅能够解释20个技术概念，还应该帮助读者建立一个整体认知：

**模型提供智能，知识提供信息，Skills 和工具提供能力，Orchestration 组织任务，Durable Execution 保证持续执行，治理机制保障安全和可靠。**

通过这套知识图，读者能够从理解 LLM 的基本原理，进一步走向理解 Agent 的系统架构、工程实现和运行治理。

这才是本项目真正希望达到的目标。
