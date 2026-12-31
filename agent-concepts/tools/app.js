/* Agent 时代的 20 个基本概念 —— 展示系统逻辑（原生 JS，无框架，离线可用） */
'use strict';

var BASE_TITLE = 'Agent 时代的 20 个基本概念：一图读懂';

var THEMES = [
  { id: 1, name: '01 模型基础与运行机制', stage: '第一阶段 · 理解模型', question: 'Agent 如何思考？', color: 'var(--p1)' },
  { id: 2, name: '02 知识与上下文工程', stage: '第二阶段 · 组织知识', question: 'Agent 如何获得信息？', color: 'var(--p2)' },
  { id: 3, name: '03 Agent 能力与执行', stage: '第三阶段 · 赋予行动能力', question: 'Agent 如何采取行动？', color: 'var(--p3)' },
  { id: 4, name: '04 Agent 治理与运营', stage: '第四阶段 · 保障可靠运行', question: 'Agent 如何可靠运行？', color: 'var(--p4)' }
];

var CONCEPTS = [
  { num: '01', en: 'Tokenization', cn: 'Token 化', desc: '模型如何将人类语言转换为数字序列，Token 是处理文本的基本单位。' },
  { num: '02', en: 'Embeddings', cn: '向量嵌入', desc: '信息如何转换为向量表示：语义相近的内容在向量空间中彼此接近。' },
  { num: '03', en: 'Transformer & Self-Attention', cn: 'Transformer 与自注意力', desc: '大语言模型的基本架构：通过自注意力机制理解上下文中的信息。' },
  { num: '04', en: 'Pretraining & Fine-tuning', cn: '预训练与微调', desc: '模型能力如何形成，又如何适配特定任务。' },
  { num: '05', en: 'Inference & Serving', cn: '模型推理与部署', desc: '模型如何从输入生成输出，并作为服务稳定运行。' },
  { num: '06', en: 'Context Engineering', cn: '上下文工程', desc: '如何系统性组织模型需要的信息，让模型在正确的上下文中完成任务。' },
  { num: '07', en: 'Structured Outputs', cn: '结构化输出', desc: '如何让模型输出能够被程序可靠使用的数据。' },
  { num: '08', en: 'RAG', cn: '检索增强生成', desc: '如何通过外部知识增强生成，让模型"带着资料回答问题"。' },
  { num: '09', en: 'Hybrid Search & Reranking', cn: '混合检索与重排序', desc: '如何从大量知识中找到真正相关的内容。' },
  { num: '10', en: 'Agent Memory', cn: 'Agent 记忆', desc: 'Agent 如何在多轮任务和长期交互中保留有价值的信息。' },
  { num: '11', en: 'Tool Calling', cn: '工具调用', desc: '模型如何通过外部工具完成实际操作：模型负责决策，环境负责执行。' },
  { num: '12', en: 'MCP', cn: '模型上下文协议', desc: '如何以标准化方式连接模型应用与外部工具、资源和上下文。' },
  { num: '13', en: 'Agent Skills', cn: 'Agent 技能', desc: '如何将专业知识、操作方法和工具封装为可复用能力。' },
  { num: '14', en: 'Agent Orchestration', cn: 'Agent 编排', desc: 'Agent 如何理解目标、规划任务并组织多个步骤的执行。' },
  { num: '15', en: 'Durable Execution & State Management', cn: '持久化执行与状态管理', desc: 'Agent 如何可靠地完成跨越较长时间的复杂任务。' },
  { num: '16', en: 'Agent Identity, Permissions & Sandbox', cn: '身份、权限与沙箱', desc: 'Agent 以谁的身份执行，可以访问什么资源，能够执行哪些操作。' },
  { num: '17', en: 'AI Security', cn: 'AI 安全', desc: '如何防止 AI 系统受到恶意输入、数据泄露和不可信内容的影响。' },
  { num: '18', en: 'Human-in-the-Loop & Approval', cn: '人在回路与人工审批', desc: '哪些任务可以由 Agent 自主执行，哪些必须经过人工确认。' },
  { num: '19', en: 'Agent Evaluations', cn: 'Agent 评估', desc: '如何判断 Agent 是否真正完成了任务。' },
  { num: '20', en: 'AI Observability', cn: 'AI 可观测性', desc: '如何观察和分析 Agent 的实际运行过程。' }
];

var current = -1; // -1 表示目录页

function themeOf(i) { return Math.floor(i / 5); }

function renderHome() {
  var home = document.getElementById('ui-home');
  var html = '';
  THEMES.forEach(function (t, ti) {
    html += '<div class="ui-theme" style="--tc:' + t.color + '">';
    html += '<div class="ui-theme-head"><h2>' + t.name + '</h2><span>' + t.stage + ' · ' + t.question + '</span></div>';
    html += '<div class="ui-grid">';
    for (var i = ti * 5; i < ti * 5 + 5; i++) {
      var c = CONCEPTS[i];
      html += '<a class="ui-card" href="#/' + c.num + '" style="--tc:' + t.color + '">';
      html += '<div class="ui-num">' + c.num + '</div>';
      html += '<h3>' + c.cn + '</h3>';
      html += '<div class="ui-en">' + c.en + '</div>';
      html += '<p>' + c.desc + '</p>';
      html += '</a>';
    }
    html += '</div></div>';
  });
  home.innerHTML = html;
}

function conceptIndexFromHash() {
  var m = location.hash.match(/^#\/(\d{2})$/);
  if (!m) return -1;
  for (var i = 0; i < CONCEPTS.length; i++) {
    if (CONCEPTS[i].num === m[1]) return i;
  }
  return -1;
}

function setZoom(on) {
  var reader = document.getElementById('ui-reader');
  if (!reader.classList.contains('ui-active')) on = false;
  reader.classList.toggle('ui-zoom', on);
  document.body.classList.toggle('ui-locked', on);
}

function showConceptView(i) {
  current = i;
  var home = document.getElementById('ui-home');
  var reader = document.getElementById('ui-reader');
  home.classList.add('ui-hidden');
  reader.classList.add('ui-active');
  // 20 张 SVG 存在 template 中（不进入活跃 DOM）；这里只复制当前一张。
  var box = document.getElementById('svg-' + CONCEPTS[i].num);
  document.getElementById('ui-svgbox').innerHTML = box.innerHTML;
  document.getElementById('ui-navtitle').textContent = CONCEPTS[i].num + ' ' + CONCEPTS[i].cn + ' · ' + CONCEPTS[i].en;
  document.getElementById('ui-progress').textContent = (i + 1) + ' / ' + CONCEPTS.length;
  document.getElementById('ui-prev').disabled = (i === 0);
  document.getElementById('ui-next').disabled = (i === CONCEPTS.length - 1);
  document.title = CONCEPTS[i].num + ' ' + CONCEPTS[i].cn + ' — ' + BASE_TITLE;
  window.scrollTo(0, 0);
}

function showHomeView() {
  current = -1;
  setZoom(false);
  document.getElementById('ui-reader').classList.remove('ui-active');
  document.getElementById('ui-svgbox').innerHTML = '';
  document.getElementById('ui-home').classList.remove('ui-hidden');
  document.getElementById('ui-progress').textContent = '目录';
  document.title = BASE_TITLE;
  window.scrollTo(0, 0);
}

function route() {
  var i = conceptIndexFromHash();
  if (i >= 0) showConceptView(i);
  else showHomeView();
}

function showConcept(i) {
  if (i < 0 || i >= CONCEPTS.length) return;
  var target = '#/' + CONCEPTS[i].num;
  if (location.hash !== target) {
    location.hash = target;
    return;
  }
  showConceptView(i);
}

function goHome() {
  if (location.hash) {
    location.hash = '';
    return;
  }
  showHomeView();
}

function goBack() {
  if (current >= 0) {
    goHome();
    return;
  }
  window.location.href = '../index.html';
}

function step(d) { showConcept(current + d); }

function toggleZoom() {
  if (current < 0) return;
  var reader = document.getElementById('ui-reader');
  setZoom(!reader.classList.contains('ui-zoom'));
}

function downloadSvg() {
  if (current < 0) return;
  var svg = document.querySelector('#ui-svgbox svg');
  if (!svg) return;
  var clone = svg.cloneNode(true);
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  var text = new XMLSerializer().serializeToString(clone);
  var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + text], { type: 'image/svg+xml' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = CONCEPTS[current].num + '-' + CONCEPTS[current].en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.svg';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 200);
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') { if (current >= 0 && current < CONCEPTS.length - 1) step(1); }
  else if (e.key === 'ArrowLeft') { if (current > 0) step(-1); }
  else if (e.key === 'Escape') {
    var r = document.getElementById('ui-reader');
    if (r.classList.contains('ui-zoom')) setZoom(false);
    else if (current >= 0) goHome();
  }
  else if (e.key === 'f' || e.key === 'F') { if (current >= 0) toggleZoom(); }
});

window.addEventListener('hashchange', route);
renderHome();
route();
