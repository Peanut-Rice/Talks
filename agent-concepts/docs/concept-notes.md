# 20 个概念技术说明

> 与 20 张 SVG 知识图配套的文字版技术说明。每个概念给出：核心定义、关键组成、边界辨析。
> 内容以 2027 年为时效基准；协议类概念（MCP 等）以正式规范为准。

## 第一部分：模型基础与运行机制

### 01 Transformer 与自注意力
现代大语言模型的基本架构。文本切分为 Token 并向量化后，加入位置编码，经多层 Transformer Block 逐层加工。每个 Block 包含 Multi-Head Self-Attention（聚合相关信息）与 Feed Forward Network（变换表示），辅以残差连接和 Layer Normalization 稳定深层训练。Self-Attention 通过 Q/K/V 线性投影与 softmax(QKᵀ/√d) 计算注意力权重，对 Value 加权聚合。
**边界**：Self-Attention 是核心机制之一，但 Transformer ≠ Self-Attention；现代模型多为 Decoder-only 自回归架构。

### 02 Tokenization
模型将人类语言转换为数字序列的机制。Tokenizer 按词表把文本切分为 Token（常见子词切分如 BPE），每个 Token 映射为词表中的数字索引（Token ID），模型在 ID 序列上计算，输出再解码回文本。
**边界**：Token ≠ 字 ≠ 词；一个汉字不一定对应一个 Token，英文单词也可能被拆分。Token 数量决定上下文窗口占用与 API 成本。

### 03 Embeddings
把文本等信息映射为高维数值向量的表示方式。语义相近的文本在向量空间中方向相近，常用余弦相似度度量相关性，支撑向量检索、聚类与语义匹配。
**边界**：Embedding 是表示层能力，不等于 RAG，也不等于完整语义理解；二维示意空间不代表真实维度。

### 04 模型推理与部署
Inference 是计算过程：Prefill 并行处理输入 Prompt，KV Cache 缓存中间结果，Decode 逐 Token 自回归生成。Serving 是工程体系：API 服务、推理引擎、并发调度、GPU 资源管理。量化（FP16→INT8→INT4）以可能的精度损失换取显存与成本下降。扩展：Model Routing 按任务选择模型。
**边界**：Inference ≠ Serving，两者相关但不等同。

### 05 预训练与微调
预训练通过自监督的 Next Token Prediction 从大规模数据形成通用能力，沉淀在参数中；微调（SFT、指令微调、偏好对齐）改变参数以适配特定任务与行为。三种能力增强方式正交：Fine-tuning 改参数、RAG 提供外部知识、Prompt/Context Engineering 组织输入。
**边界**：知识时效性强的场景优先 RAG 而非微调；三者可组合使用。

## 第二部分：知识与上下文工程

### 06 Context Engineering
对模型输入信息进行系统性选择、组织和管理的工程学科。上下文由系统指令、用户输入、对话历史、检索知识、工具定义、任务状态等多源信息构成，经筛选、组织、压缩后填入有限的上下文窗口。
**边界**：不只是优化 Prompt 措辞；Context Engineering ≠ Prompt Engineering，也 ≠ Agent Memory。

### 07 Structured Outputs
让模型输出可被程序可靠使用的结构化数据（通常为受 JSON Schema 约束的 JSON）。流程：任务要求 → Schema 定义 → 模型生成（Structured Generation）→ 格式验证 → 程序使用，验证失败进入错误处理。
**边界**：结构合法 ≠ 内容正确；Schema 校验不能代替业务规则校验。

### 08 RAG
检索增强生成：将外部知识检索与模型生成相结合的架构模式。离线阶段：文档 → 解析 → 切分 → 向量化 → 索引；在线阶段：问题 → 查询处理 → 检索 → 上下文构建 → LLM 生成 → 带引用的答案。
**边界**：RAG 不是单纯的向量数据库；知识可更新、答案可溯源是相对微调的核心优势。

### 09 Hybrid Search and Reranking
混合检索组合关键词检索（BM25，字面精确）与向量检索（语义召回）两条并行路径，候选经分数融合后由 Reranker 精排，取 Top-K 注入上下文。
**边界**：Hybrid Search 是组合检索方式，Reranking 是对结果再次排序，二者互补但不是同一过程；召回求全、精排求准。

### 10 Agent Memory
Agent 在多轮任务和长期交互中保留有价值信息的机制，包含提取、筛选、存储、检索、注入、更新、遗忘、巩固的生命周期。常见分类：工作记忆（当前任务）、情景记忆（交互事件）、语义记忆（长期事实与偏好）。
**边界**：Memory ≠ Conversation History ≠ Context Window；三类记忆是理解工具，不是所有框架的统一标准。

## 第三部分：Agent 能力与执行

### 11 Tool Calling
模型通过外部工具完成实际操作的标准循环：LLM 根据工具定义（名称/用途/参数 Schema）判断是否调用、生成调用请求；Runtime 校验并执行（SQL/API/脚本）；结果或错误反馈给 LLM 继续处理，循环直至产出最终输出。
**边界**：模型负责决策与参数生成，执行发生在外部运行环境；调用 ≠ 执行成功 ≠ 任务完成。

### 12 MCP（Model Context Protocol）
标准化连接模型应用与外部能力的协议。架构：Host（模型应用）内含用户界面/Agent Runtime 与 MCP Client；Client 与 MCP Server 通过 JSON-RPC（Transport 如 stdio/HTTP）通信；Server 暴露 Tools（可执行）、Resources（可读取）、Prompts（模板）三类能力；交互从初始化、能力协商开始。
**边界**：MCP 是协议，不是 Agent 框架也不是工具本身；Tool Calling 是调用机制，MCP 是连接标准。具体能力与消息结构以当前正式规范为准。

### 13 Agent Orchestration
Agent 理解目标、规划任务并组织执行的机制：任务拆解 → 执行计划 → 循环（执行 → 观察 → 验证）→ 未完成则反思调整 → 完成交付。执行组织模式：Sequential、Parallel、Conditional、Delegation；Multi-Agent 是扩展模式。扩展概念：Agent Runtime/Harness、Workflow Engineering、Planning、Reflection。Agent Runtime 是执行底座，Orchestration 是任务组织方式。
**边界**：Orchestration 负责组织执行过程；Durable Execution 负责跨时间、跨中断的可靠性。

### 14 Agent Skills
将专业知识、操作方法和工具封装为可复用能力。典型结构：SKILL.md（用途/触发条件/使用方法）+ scripts（可执行脚本）+ references（知识资料）+ assets（模板资源）。生命周期：发现 → 判断适用 → 加载说明 → 按需读取资源 → 执行 → 输出。Progressive Disclosure 控制上下文成本。
**边界**：Skill ≠ Tool ≠ Agent；Tool 提供操作接口，Skill 组织做事方法；目录结构以实际框架规范为准。

### 15 Durable Execution & State Management
让长时间任务可中断、可恢复、可追溯的机制：状态持久化、Checkpoint（关键步骤保存可恢复状态）、Resume（中断后继续）、Retry（临时故障重试）、Timeout（等待与重试的时限）、Idempotency（防重复副作用）、Compensation（补偿修正）、Event History。
**边界**：持久化状态 ≠ Agent Memory；Checkpoint ≠ 普通日志；Retry 不意味着所有操作可安全重复。这是 Agent 从短时交互走向长期任务系统的关键变化。

## 第四部分：Agent 治理与运营

### 16 Agent Evaluations
判断 Agent 是否真正完成任务的评估体系：测试任务集 → 执行 → 采集轨迹 → 指标（目标完成、工具选择、参数正确、步骤合理、输出达标、无不当操作）→ 分析定位 → 优化迭代 → 回归测试。自动指标与人工评估结合。
**边界**：Model Evaluation 关注模型能力，Agent Evaluation 关注完整任务执行表现；模型分数高 ≠ 任务完成率高。

### 17 AI Observability
理解、追踪 Agent 实际运行过程的能力。Trace 为完整执行链路，Span 为链路环节；三支柱：Traces（链路与调用关系）、Logs（事件与错误）、Metrics（延迟、吞吐、Token、成本、成功率）。
**边界**：目的是理解过程、定位故障、持续改进，不是监控大屏；与 Evaluations 的区别：看线上真实运行 vs 看测试集表现。

### 18 AI Security
防范恶意输入、数据泄露与不可信内容影响。威胁：Prompt Injection（含间接注入）、Jailbreak、数据泄露、敏感信息暴露、供应链风险。防御（纵深）：输入与外部内容隔离、不可信内容标记、指令优先级管理、敏感信息过滤、工具调用检查、输出安全校验。
**边界**：注入防御不能仅靠提示词声明，需权限隔离、工具限制与执行环境控制配合；身份授权与沙箱由第 19 张承担。

### 19 Agent Identity, Permissions & Sandbox
Agent 的身份、授权与执行隔离。链路：用户身份 → Agent 身份（独立身份/Service Account）→ 权限校验（Authentication/Authorization，RBAC/ABAC）→ 工具/API → 业务资源。原则：最小权限、权限范围收敛、凭证管理。沙箱隔离执行环境（文件/脚本/网络/外部工具）。
**边界**：Agent 不能天然继承用户全部权限；沙箱不是权限体系的替代品，身份授权与执行隔离共同发挥作用。

### 20 Human-in-the-Loop & Approval
在关键环节引入人工判断与审批。按风险分流：低风险自动执行 + 结果检查；高风险生成方案 → 提交审批（任务暂停）→ 人工决策（Approve/Reject/Modify/Escalate/Timeout）→ 执行 → 审计记录。
**边界**：HITL 是广义人机协同机制，Approval 是其中一种控制方式；人工审批不能替代身份权限、安全校验和执行审计。

## 参考口径

- MCP 的能力、传输与架构以官方规范为准：[MCP Specification](https://modelcontextprotocol.io/specification/latest)、[MCP Architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- Agent Skills 的目录结构与渐进披露以官方文档为准：[Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- Durable Execution、评估、可观测性等概念属于跨框架工程实践，本说明描述通用模式，不绑定某一具体产品实现。
