/*!
 * AI Concepts — reusable SVG components
 *
 * A tiny, dependency-free string renderer for the 1600 × 900 knowledge
 * graphs. It is deliberately framework-free so the generated SVGs stay
 * self-contained, editable and usable offline.
 *
 * CommonJS usage:      const S = require("./svg-components.js");
 * Browser usage:       <script src="../components/svg-components.js"></script>
 *                      window.AIConceptsSVG.renderGraph(meta, body)
 *
 * Every component renders native SVG elements (rect, text, path, marker,
 * pattern, g). No text is converted to paths and no bitmap is embedded.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AIConceptsSVG = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var W = 1600;
  var H = 900;

  var T = {
    bg: "#f5f7fb",
    white: "#ffffff",
    ink: "#0f172a",
    text: "#334155",
    body: "#475569",
    muted: "#64748b",
    faint: "#94a3b8",
    line: "#dbe3ef",
    blue: "#3d4ed8",
    blueDark: "#2f3fc0",
    blueSoft: "#eef2ff",
    blueBorder: "#c7d2fe",
    cyan: "#0e7490",
    cyanSoft: "#ecfeff",
    cyanBorder: "#a5f3fc",
    amber: "#b45309",
    amberSoft: "#fffbeb",
    amberBorder: "#fde68a",
    green: "#15803d",
    greenSoft: "#f0fdf4",
    greenBorder: "#bbf7d0",
    red: "#b91c1c",
    redSoft: "#fef2f2",
    redBorder: "#fecaca"
  };

  var PARTS = [
    {
      id: "foundations",
      roman: "I",
      title: "模型基础与运行机制",
      en: "MODEL FOUNDATIONS",
      short: "模型基础",
      color: "#3d4ed8",
      soft: "#eef2ff",
      border: "#c7d2fe",
      ink: "#1e3a8a",
      description: "从文本到向量，从架构到生成：理解大模型如何被表示、训练与运行。"
    },
    {
      id: "context",
      roman: "II",
      title: "知识与上下文工程",
      en: "KNOWLEDGE & CONTEXT",
      short: "知识与上下文",
      color: "#0e7490",
      soft: "#ecfeff",
      border: "#a5f3fc",
      ink: "#155e75",
      description: "把正确的信息、结构与证据放进模型有限的上下文窗口。"
    },
    {
      id: "agents",
      roman: "III",
      title: "工具与 Agent 体系",
      en: "TOOLS & AGENTS",
      short: "工具与 Agent",
      color: "#b45309",
      soft: "#fffbeb",
      border: "#fde68a",
      ink: "#92400e",
      description: "让模型连接工具、外部能力与持久状态，形成可执行的智能体系统。"
    },
    {
      id: "governance",
      roman: "IV",
      title: "工程与安全治理",
      en: "ENGINEERING & SAFETY",
      short: "工程与安全",
      color: "#15803d",
      soft: "#f0fdf4",
      border: "#bbf7d0",
      ink: "#166534",
      description: "用评估、可观测性与安全控制，把 AI 能力纳入可管理、可审计的工程体系。"
    }
  ];

  var CSS = `
svg { max-width: 100%; height: auto; }
text { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Segoe UI", sans-serif; fill: #0f172a; }
.mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace; }
.eyebrow { font-size: 10.5px; letter-spacing: 1.35px; fill: #64748b; }
.eyebrow-right { text-anchor: end; }
.concept-no { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace; font-size: 58px; font-weight: 700; letter-spacing: -2px; fill: #3d4ed8; }
.title-en { font-size: 37px; font-weight: 700; letter-spacing: -0.6px; fill: #0f172a; }
.title-cn { font-size: 24px; font-weight: 600; fill: #334155; }
.definition { font-size: 15.5px; fill: #475569; }
.definition-label { font-size: 11px; font-weight: 700; letter-spacing: 1.2px; fill: #3d4ed8; }
.section-title { font-size: 17.5px; font-weight: 700; fill: #0f172a; }
.section-en { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9.5px; letter-spacing: 1.1px; fill: #94a3b8; }
.core-note { font-size: 10.5px; fill: #64748b; }
.core-note-strong { font-size: 11px; font-weight: 600; fill: #475569; }
.node-title { font-size: 14px; font-weight: 700; }
.node-title-sm { font-size: 12.5px; font-weight: 700; }
.node-sub { font-size: 11.5px; fill: #475569; }
.node-sub-sm { font-size: 10.8px; fill: #64748b; }
.node-tag { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9px; letter-spacing: 0.5px; fill: #64748b; }
.node-title-inv { fill: #ffffff; }
.node-sub-inv { fill: #dbeafe; }
.side-title { font-size: 17px; font-weight: 700; fill: #0f172a; }
.side-en { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9px; letter-spacing: 0.9px; fill: #94a3b8; }
.mech-stage { font-size: 13px; font-weight: 700; fill: #0f172a; }
.mech-text { font-size: 11.7px; fill: #475569; }
.mech-num { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9.5px; font-weight: 700; fill: #ffffff; }
.app-text { font-size: 12.4px; fill: #475569; }
.chip-text { font-size: 10.4px; font-weight: 600; fill: #3150b6; }
.kp-lead { font-size: 12.8px; font-weight: 700; fill: #0f172a; }
.kp-text { font-size: 11.5px; fill: #475569; }
.kp-num { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 8.8px; font-weight: 700; fill: #3d4ed8; }
.summary-label { font-size: 11.5px; font-weight: 600; letter-spacing: 1.1px; fill: #bfdbfe; }
.summary-label-en { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9px; letter-spacing: 1.2px; fill: #94a3b8; }
.summary-text { font-size: 20px; font-weight: 600; fill: #ffffff; }
.summary-meta { font-family: "JetBrains Mono", ui-monospace, Consolas, monospace; font-size: 9px; letter-spacing: 0.9px; fill: #94a3b8; }
.tiny { font-size: 10px; fill: #64748b; }
.tiny-strong { font-size: 10.5px; font-weight: 600; fill: #475569; }
.axis-label { font-size: 10.5px; fill: #64748b; }
.formula { font-family: "JetBrains Mono", ui-monospace, Consolas, "Liberation Mono", monospace; font-size: 16px; fill: #0f172a; }
.formula-sm { font-family: "JetBrains Mono", ui-monospace, Consolas, "Liberation Mono", monospace; font-size: 12.5px; fill: #334155; }
.code { font-family: "JetBrains Mono", ui-monospace, Consolas, "Liberation Mono", monospace; }
.connector { stroke-linecap: round; stroke-linejoin: round; }
`;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function attrs(obj) {
    return Object.keys(obj)
      .filter(function (key) { return obj[key] !== undefined && obj[key] !== null && obj[key] !== ""; })
      .map(function (key) { return " " + key + '="' + esc(obj[key]) + '"'; })
      .join("");
  }

  function rect(x, y, w, h, opts) {
    opts = opts || {};
    return (
      "<rect" +
      attrs({
        x: x,
        y: y,
        width: w,
        height: h,
        rx: opts.rx === undefined ? 12 : opts.rx,
        fill: opts.fill === undefined ? T.white : opts.fill,
        stroke: opts.stroke === undefined ? T.line : opts.stroke,
        "stroke-width": opts.sw === undefined ? 1.4 : opts.sw,
        "stroke-dasharray": opts.dash,
        opacity: opts.opacity,
        "fill-opacity": opts.fillOpacity,
        class: opts.cls
      }) +
      " />"
    );
  }

  function circle(cx, cy, r, opts) {
    opts = opts || {};
    return (
      "<circle" +
      attrs({
        cx: cx,
        cy: cy,
        r: r,
        fill: opts.fill === undefined ? T.blue : opts.fill,
        stroke: opts.stroke,
        "stroke-width": opts.sw,
        opacity: opts.opacity,
        "fill-opacity": opts.fillOpacity,
        class: opts.cls
      }) +
      " />"
    );
  }

  function line(x1, y1, x2, y2, opts) {
    opts = opts || {};
    return (
      "<line" +
      attrs({
        x1: x1,
        y1: y1,
        x2: x2,
        y2: y2,
        stroke: opts.stroke === undefined ? T.line : opts.stroke,
        "stroke-width": opts.width === undefined ? 1.4 : opts.width,
        "stroke-dasharray": opts.dash,
        "stroke-linecap": opts.cap === undefined ? "round" : opts.cap,
        opacity: opts.opacity,
        class: opts.cls
      }) +
      " />"
    );
  }

  function txt(x, y, value, cls, opts) {
    opts = opts || {};
    var styles = [];
    if (opts.fill) styles.push("fill:" + opts.fill);
    if (opts.size) styles.push("font-size:" + opts.size + "px");
    if (opts.weight) styles.push("font-weight:" + opts.weight);
    if (opts.spacing) styles.push("letter-spacing:" + opts.spacing + "px");
    if (opts.opacity) styles.push("opacity:" + opts.opacity);
    return (
      "<text" +
      attrs({
        x: x,
        y: y,
        class: cls,
        "text-anchor": opts.anchor,
        fill: opts.fill,
        "font-size": opts.size,
        "font-weight": opts.weight,
        "letter-spacing": opts.spacing,
        opacity: opts.opacity,
        transform: opts.transform,
        style: styles.length ? styles.join(";") : undefined
      }) +
      ">" +
      esc(value) +
      "</text>"
    );
  }

  function multiline(x, y, value, cls, opts) {
    opts = opts || {};
    var lineHeight = opts.lineHeight || 15;
    var lines = Array.isArray(value) ? value : String(value == null ? "" : value).split("\n");
    return lines
      .map(function (item, index) {
        return txt(x, y + lineHeight * index, item, cls, opts);
      })
      .join("");
  }

  function arrow(x1, y1, x2, y2, opts) {
    opts = opts || {};
    var colorKey = opts.color || "blue";
    var color = T[colorKey] || colorKey;
    var width = opts.width === undefined ? 1.8 : opts.width;
    var d = opts.d || "M " + x1 + " " + y1 + " L " + x2 + " " + y2;
    return (
      "<path" +
      attrs({
        d: d,
        fill: "none",
        stroke: color,
        "stroke-width": width,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-dasharray": opts.dash,
        "marker-end": opts.marker === false ? undefined : "url(#ar-" + colorKey + "-__UID__)",
        "marker-start": opts.both ? "url(#ar-" + colorKey + "-__UID__-rev)" : undefined,
        opacity: opts.opacity,
        class: "connector"
      }) +
      " />"
    );
  }

  function pillWidth(value, fontSize, mono) {
    var total = 0;
    var text = String(value || "");
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (/[\u2e80-\u9fff\uf900-\ufaff]/u.test(ch)) total += fontSize;
      else if (ch === " ") total += fontSize * 0.34;
      else if (mono) total += fontSize * 0.62;
      else if (/[A-Z]/.test(ch)) total += fontSize * 0.68;
      else total += fontSize * 0.57;
    }
    return total;
  }

  function chip(x, y, value, opts) {
    opts = opts || {};
    var fontSize = opts.fontSize || 10.4;
    var mono = !!opts.mono;
    var padX = opts.padX === undefined ? 10 : opts.padX;
    var h = opts.height || 22;
    var w = opts.width || Math.ceil(pillWidth(value, fontSize, mono) + padX * 2);
    var fill = opts.fill || T.blueSoft;
    var stroke = opts.stroke || T.blueBorder;
    var color = opts.color || "#3150b6";
    return (
      "<g>" +
      rect(x, y, w, h, { rx: h / 2, fill: fill, stroke: stroke, sw: 1 }) +
      txt(x + padX, y + h * 0.68, value, mono ? "chip-text mono" : "chip-text", { fill: color, size: fontSize }) +
      "</g>"
    );
  }

  var TONES = {
    blue: { fill: "#eef2ff", stroke: "#c7d2fe", title: "#1e3a8a", sub: "#475569" },
    primary: { fill: "#3d4ed8", stroke: "#2f3fc0", title: "#ffffff", sub: "#dbeafe" },
    ink: { fill: "#0f172a", stroke: "#0f172a", title: "#ffffff", sub: "#cbd5e1" },
    cyan: { fill: "#ecfeff", stroke: "#a5f3fc", title: "#155e75", sub: "#475569" },
    green: { fill: "#f0fdf4", stroke: "#bbf7d0", title: "#166534", sub: "#475569" },
    amber: { fill: "#fffbeb", stroke: "#fde68a", title: "#92400e", sub: "#475569" },
    red: { fill: "#fef2f2", stroke: "#fecaca", title: "#991b1b", sub: "#475569" },
    gray: { fill: "#f8fafc", stroke: "#dbe3ef", title: "#0f172a", sub: "#475569" }
  };

  /**
   * FlowNode — a reusable rounded node with a title and optional subtitle.
   * It keeps text as text and exposes all pieces as separate SVG elements.
   */
  function flowNode(o) {
    var tone = TONES[o.tone || "blue"] || TONES.blue;
    var w = o.w;
    var h = o.h;
    var cx = o.x + w / 2;
    var align = o.align || "middle";
    var anchor = align === "start" ? "start" : "middle";
    var tx = align === "start" ? o.x + (o.padX || 16) : cx;
    var hasSub = !!(o.sub || o.sub2);
    var titleY = hasSub ? o.y + h * 0.42 + 2 : o.y + h / 2 + 5;
    var subY = titleY + 17;
    var parts = [
      rect(o.x, o.y, w, h, {
        rx: o.rx === undefined ? 12 : o.rx,
        fill: o.fill || tone.fill,
        stroke: o.stroke || tone.stroke,
        sw: o.sw === undefined ? 1.5 : o.sw,
        dash: o.dash
      })
    ];
    if (o.tag) parts.push(txt(align === "start" ? o.x + (o.padX || 16) : cx, o.y + 15, o.tag, "node-tag", { anchor: align === "start" ? "start" : "middle" }));
    if (o.title) {
      parts.push(txt(tx, titleY, o.title, o.titleClass || "node-title", { anchor: anchor, fill: o.titleFill || tone.title, size: o.titleSize, weight: o.titleWeight }));
    }
    if (o.sub) {
      parts.push(multiline(tx, subY, o.sub, o.subClass || "node-sub", { anchor: anchor, fill: o.subFill || tone.sub, lineHeight: o.subLineHeight || 14.5, size: o.subSize, weight: o.subWeight }));
    }
    if (o.sub2) {
      parts.push(txt(tx, subY + (o.subLineHeight || 14.5), o.sub2, o.subClass || "node-sub", { anchor: anchor, fill: o.subFill || tone.sub, size: o.subSize }));
    }
    return "<g>" + parts.join("") + "</g>";
  }

  function diagramGroup(id, label, content) {
    return (
      "<g" +
      attrs({ id: id, "aria-label": label }) +
      ">" +
      content +
      "</g>"
    );
  }

  function markers(uid) {
    var keys = ["blue", "cyan", "amber", "green", "red", "muted", "ink"];
    return keys
      .map(function (key) {
        var color = T[key] || "#64748b";
        var marker =
          '<marker id="ar-' + key + "-" + uid + '" viewBox="0 0 10 10" refX="8.7" refY="5" markerWidth="7.2" markerHeight="7.2" orient="auto-start-reverse" markerUnits="strokeWidth">' +
          '<path d="M0 0.8 L9.2 5 L0 9.2 Z" fill="' + color + '"/>' +
          "</marker>";
        var reverse =
          '<marker id="ar-' + key + "-" + uid + '-rev" viewBox="0 0 10 10" refX="1.3" refY="5" markerWidth="7.2" markerHeight="7.2" orient="auto-start-reverse" markerUnits="strokeWidth">' +
          '<path d="M10 0.8 L0.8 5 L10 9.2 Z" fill="' + color + '"/>' +
          "</marker>";
        return marker + reverse;
      })
      .join("");
  }

  function defs(uid) {
    return (
      "<defs>" +
      markers(uid) +
      '<pattern id="dotgrid-' + uid + '" width="28" height="28" patternUnits="userSpaceOnUse">' +
      '<circle cx="1.3" cy="1.3" r="1.05" fill="#dde6f2"/>' +
      "</pattern>" +
      "</defs>"
    );
  }

  function header(meta) {
    var part = meta.partInfo;
    return (
      '<g id="header">' +
      circle(46, 26, 3.8, { fill: part.color }) +
      txt(58, 30, "PART " + part.roman + " · " + part.title, "eyebrow") +
      txt(1560, 30, "AI 时代的 20 个基本概念 · " + meta.no + " / 20", "eyebrow eyebrow-right") +
      txt(40, 98, meta.no, "concept-no") +
      txt(128, 74, meta.en, "title-en") +
      txt(128, 112, meta.cn, "title-cn") +
      '<text x="40" y="144" class="definition"><tspan class="definition-label">定义</tspan><tspan dx="14">' +
      esc(meta.definition) +
      "</tspan></text>" +
      line(40, 157, 1560, 157, { stroke: T.line, width: 1.1 }) +
      "</g>"
    );
  }

  /**
   * ConceptCard — the large left-hand panel that carries the core principle.
   * The body is authored by each concept module and can be any native SVG.
   */
  function conceptCard(body, uid) {
    return (
      '<g id="core-principle">' +
      rect(40, 170, 1036, 572, { rx: 18, fill: T.white, stroke: T.line, sw: 1.5 }) +
      rect(40, 170, 1036, 572, { rx: 18, fill: "url(#dotgrid-" + uid + ")", stroke: "none", sw: 0 }) +
      txt(64, 198, "核心原理", "section-title") +
      txt(146, 198, "CORE PRINCIPLE", "section-en") +
      line(64, 212, 1052, 212, { stroke: T.line, width: 1.1 }) +
      body +
      "</g>"
    );
  }

  function sideCard(y, h, title, en, children) {
    return (
      "<g>" +
      rect(1096, y, 464, h, { rx: 16, fill: T.white, stroke: T.line, sw: 1.5 }) +
      txt(1120, y + 30, title, "side-title") +
      txt(1536, y + 30, en, "side-en", { anchor: "end" }) +
      line(1120, y + 42, 1536, y + 42, { stroke: T.line, width: 1 }) +
      children +
      "</g>"
    );
  }

  function mechanismCard(meta) {
    var part = meta.partInfo;
    var children = [];
    var stageColors = [part.color, T.ink, T.green];
    var steps = meta.mechanism || [];
    var top = 224;
    var rowH = steps.length === 4 ? 46 : 61;
    for (var i = 0; i < steps.length; i += 1) {
      var rowTop = top + rowH * i;
      var cy = rowTop + (steps.length === 4 ? 19 : 24);
      var detailLines = String(steps[i].text || "").split("\n");
      children.push(
        circle(1118, cy, 12.5, { fill: stageColors[i] || stageColors[stageColors.length - 1] }) +
        txt(1118, cy + 3.4, "0" + (i + 1), "mech-num", { anchor: "middle" }) +
        txt(1141, cy - 4, steps[i].stage || "", "mech-stage")
      );
      var lineStartY = cy + 17;
      children.push(
        "<text" +
        ' x="1141" y="' +
        (cy + 14) +
        '" class="mech-text">' +
        detailLines
          .map(function (lineText, idx) {
            return '<tspan x="1141" dy="' + (idx === 0 ? 0 : 15) + '">' + esc(lineText) + "</tspan>";
          })
          .join("") +
        "</text>"
      );
      if (i < steps.length - 1) {
        var nextCy = top + rowH * (i + 1) + (steps.length === 4 ? 19 : 24);
        children.push(
          arrow(1118, lineStartY, 1118, nextCy - 16, { color: "muted", width: 1.35 })
        );
      }
    }
    return sideCard(170, 254, "工作机制", "MECHANISM", children.join(""));
  }

  function applicationCard(meta) {
    var app = meta.application || {};
    var lines = String(app.text || "").split("\n");
    var children = [];
    lines.forEach(function (lineText, index) {
      children.push(txt(1120, 498 + index * 16, lineText, "app-text"));
    });
    var chipX = 1120;
    (app.chips || []).forEach(function (label) {
      var w = Math.ceil(pillWidth(label, 10.4, false) + 20);
      children.push(chip(chipX, 526, label, { width: w }));
      chipX += w + 8;
    });
    return sideCard(436, 116, "实际应用", "IN PRACTICE", children.join(""));
  }

  function insightsCard(meta) {
    var children = [];
    var insights = meta.insights || [];
    var startY = 618;
    var rowH = 41;
    insights.forEach(function (item, index) {
      var cy = startY + rowH * index + 13;
      children.push(keyPoint({ index: index + 1, cy: cy, lead: item.lead, text: item.text }));
    });
    return sideCard(564, 178, "关键认知", "KEY INSIGHTS", children.join(""));
  }

  /**
   * KeyPoint — numbered lead + supporting line for the "关键认知" rail.
   */
  function keyPoint(o) {
    var cx = o.cx === undefined ? 1118 : o.cx;
    var tx = o.textX === undefined ? 1141 : o.textX;
    return (
      circle(cx, o.cy, 12, { fill: T.blueSoft, stroke: T.blueBorder, sw: 1 }) +
      txt(cx, o.cy + 3.2, "0" + o.index, "kp-num", { anchor: "middle" }) +
      txt(tx, o.cy - 3, o.lead || "", "kp-lead") +
      txt(tx, o.cy + 13, o.text || "", "kp-text")
    );
  }

  /**
   * Summary — the dark closing band. Reusable shell around the one-line takeaway.
   */
  function summary(meta) {
    var part = meta.partInfo;
    return (
      '<g id="summary">' +
      rect(40, 756, 1520, 114, { rx: 18, fill: T.ink, stroke: T.ink, sw: 0 }) +
      rect(56, 774, 4, 78, { rx: 2, fill: part.color, stroke: "none", sw: 0 }) +
      txt(84, 790, "一句话总结", "summary-label") +
      txt(184, 790, "IN ONE SENTENCE", "summary-label-en") +
      txt(1536, 790, "AI CONCEPTS / " + meta.no, "summary-meta", { anchor: "end" }) +
      txt(84, 833, meta.summary, "summary-text") +
      "</g>"
    );
  }

  /**
   * Render a complete 1600 × 900 knowledge graph.
   *
   * @param {object} meta  Concept metadata from tools/concepts/*.mjs
   * @param {string} body  Native-SVG body for the core-principle panel
   * @returns {string}     A self-contained SVG document
   */
  function renderGraph(meta, body) {
    var uid = meta.no;
    var titledBody = String(body);
    var idTitle = "title-" + uid;
    var idDesc = "desc-" + uid;
    var description =
      meta.cn + "（" + meta.en + "）：" + meta.definition + " " + meta.summary;
    var svg = (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      W +
      " " +
      H +
      '" width="' +
      W +
      '" height="' +
      H +
      '" role="img" aria-labelledby="' +
      idTitle +
      " " +
      idDesc +
      '" preserveAspectRatio="xMidYMid meet">' +
      "<title" +
      attrs({ id: idTitle }) +
      ">" +
      esc(meta.no + " " + meta.en + " · " + meta.cn) +
      "</title>" +
      "<desc" +
      attrs({ id: idDesc }) +
      ">" +
      esc(description) +
      "</desc>" +
      "<style>" +
      CSS +
      "</style>" +
      defs(uid) +
      rect(0, 0, W, H, { rx: 0, fill: T.bg, stroke: "none", sw: 0 }) +
      header(meta) +
      conceptCard(titledBody, uid) +
      mechanismCard(meta) +
      applicationCard(meta) +
      insightsCard(meta) +
      summary(meta) +
      "</svg>\n"
    );
    return svg.replace(/__UID__/g, uid);
  }

  return {
    W: W,
    H: H,
    T: T,
    PARTS: PARTS,
    CSS: CSS,
    esc: esc,
    attrs: attrs,
    rect: rect,
    circle: circle,
    line: line,
    txt: txt,
    multiline: multiline,
    arrow: arrow,
    chip: chip,
    pillWidth: pillWidth,
    flowNode: flowNode,
    diagramGroup: diagramGroup,
    header: header,
    conceptCard: conceptCard,
    mechanismCard: mechanismCard,
    applicationCard: applicationCard,
    insightsCard: insightsCard,
    keyPoint: keyPoint,
    summary: summary,
    renderGraph: renderGraph,

    // PascalCase aliases mirror the component names used in the design spec.
    Header: header,
    ConceptCard: conceptCard,
    FlowNode: flowNode,
    Arrow: arrow,
    DiagramGroup: diagramGroup,
    KeyPoint: keyPoint,
    Summary: summary
  };
});
