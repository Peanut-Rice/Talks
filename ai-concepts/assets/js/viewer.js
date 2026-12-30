/* global AI_CONCEPTS */
(function () {
  "use strict";

  var DATA = window.AI_CONCEPTS;
  if (!DATA || !Array.isArray(DATA.concepts) || !Array.isArray(DATA.parts)) {
    return;
  }

  var concepts = DATA.concepts;
  var parts = DATA.parts;
  var total = concepts.length;
  var byNo = new Map(concepts.map(function (concept) { return [concept.no, concept]; }));
  var currentView = null;
  var currentNo = null;
  var lastCatalogScroll = 0;
  var lastLightboxTrigger = null;
  var baseTitle = "AI 时代的 20 个基本概念：一图读懂";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var catalogView = document.getElementById("catalog-view");
  var readerView = document.getElementById("reader-view");
  var themeIndex = document.getElementById("theme-index");
  var catalogRoot = document.getElementById("catalog-root");
  var routeAnnouncer = document.getElementById("route-announcer");

  var readerPart = document.getElementById("reader-part");
  var readerPartDot = document.getElementById("reader-part-dot");
  var readerIndex = document.getElementById("reader-index");
  var readerTitle = document.getElementById("reader-title");
  var readerEn = document.getElementById("reader-en");
  var readerCn = document.getElementById("reader-cn");
  var readerDefinition = document.getElementById("reader-definition");
  var readerImage = document.getElementById("reader-image");
  var downloadLink = document.getElementById("download-link");
  var originalLink = document.getElementById("original-link");
  var prevSlot = document.getElementById("prev-slot");
  var nextSlot = document.getElementById("next-slot");
  var lightboxTrigger = document.getElementById("lightbox-trigger");

  var lightbox = document.getElementById("lightbox");
  var lightboxTitle = document.getElementById("lightbox-title");
  var lightboxImage = document.getElementById("lightbox-image");
  var lightboxOriginal = document.getElementById("lightbox-original");
  var lightboxStage = document.getElementById("lightbox-stage");
  var lightboxClose = document.getElementById("lightbox-close");
  var zoomIn = document.getElementById("zoom-in");
  var zoomOut = document.getElementById("zoom-out");
  var zoomFit = document.getElementById("zoom-fit");
  var zoomLabel = document.getElementById("zoom-label");

  var zoom = { scale: 1, x: 0, y: 0, dragging: false, startX: 0, startY: 0, originX: 0, originY: 0 };

  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function partFor(concept) {
    return parts[concept.part];
  }

  function fileName(file) {
    return String(file).split("/").pop();
  }

  function setTitle(title) {
    document.title = title || baseTitle;
  }

  function announce(message) {
    if (routeAnnouncer) routeAnnouncer.textContent = message;
  }

  function renderThemeIndex() {
    themeIndex.innerHTML = parts
      .map(function (part, index) {
        var items = concepts.filter(function (concept) { return concept.part === index; });
        var range = items.length ? items[0].no + "–" + items[items.length - 1].no : "";
        return (
          '<a class="theme-row" href="#part-' + (index + 1) + '" style="--part-color:' + esc(part.color) + '">' +
          '<span class="theme-row-part">' + esc(part.roman) + "</span>" +
          '<span class="theme-row-body">' +
          '<span class="theme-row-title">' + esc(part.title) + "</span>" +
          '<span class="theme-row-meta">' + esc(part.en) + " · " + esc(range) + " · " + items.length + " CONCEPTS</span>" +
          "</span>" +
          '<span class="theme-row-arrow" aria-hidden="true">→</span>' +
          "</a>"
        );
      })
      .join("");
  }

  function renderCatalog() {
    catalogRoot.innerHTML = parts
      .map(function (part, index) {
        var items = concepts.filter(function (concept) { return concept.part === index; });
        var cards = items
          .map(function (concept) {
            return (
              '<a class="concept-card" href="#/' + esc(concept.no) + '" style="--part-color:' + esc(part.color) + ';--part-soft:' + esc(part.soft) + '" aria-label="查看 ' + esc(concept.no) + " " + esc(concept.en) + " " + esc(concept.cn) + '">' +
              '<span class="card-cover">' +
              '<img src="' + esc(concept.file) + '" alt="" width="1600" height="900" loading="lazy" decoding="async">' +
              "</span>" +
              '<span class="card-body">' +
              '<span class="card-en">' + esc(concept.no) + " · " + esc(concept.en) + "</span>" +
              '<span class="card-cn">' + esc(concept.cn) + "</span>" +
              '<span class="card-desc">' + esc(concept.definition) + "</span>" +
              '<span class="card-cta">查看图解 <span aria-hidden="true">→</span></span>' +
              "</span>" +
              "</a>"
            );
          })
          .join("");
        return (
          '<section class="part" id="part-' + (index + 1) + '" aria-labelledby="part-' + (index + 1) + '-title" style="--part-color:' + esc(part.color) + ';--part-soft:' + esc(part.soft) + '">' +
          '<header class="part-head">' +
          '<div class="part-rail" aria-hidden="true">' +
          '<span class="part-rail-num">' + esc(part.roman) + "</span>" +
          '<span class="part-rail-line"></span>' +
          "</div>" +
          '<div class="part-copy">' +
          '<p class="part-kicker">' + esc(part.en) + "</p>" +
          '<h2 id="part-' + (index + 1) + '-title">' + esc(part.title) + "</h2>" +
          '<p class="part-desc">' + esc(part.description) + "</p>" +
          "</div>" +
          '<span class="part-total">' + items.length + " 张</span>" +
          "</header>" +
          '<div class="concept-grid">' + cards + "</div>" +
          "</section>"
        );
      })
      .join("");
  }

  function applyView(view) {
    var reader = view === "reader";
    catalogView.hidden = reader;
    readerView.hidden = !reader;
    document.body.dataset.view = reader ? "reader" : "catalog";
    currentView = view;
  }

  function pageLink(concept, direction) {
    if (!concept) {
      return (
        '<span class="page-link ' + (direction === "prev" ? "page-prev" : "page-next") + ' is-disabled" aria-disabled="true">' +
        '<span class="page-kicker">' + (direction === "prev" ? "上一张" : "下一张") + "</span>" +
        '<span class="page-title"><span class="page-name">' + (direction === "prev" ? "已经是第一张" : "已经是最后一张") + "</span></span>" +
        "</span>"
      );
    }
    return (
      '<a class="page-link ' + (direction === "prev" ? "page-prev" : "page-next") + '" href="#/' + esc(concept.no) + '" title="' + esc(concept.en + " · " + concept.cn) + '">' +
      '<span class="page-kicker">' + (direction === "prev" ? "上一张" : "下一张") + "</span>" +
      '<span class="page-title"><span class="page-num">' + esc(concept.no) + '</span><span class="page-name">' + esc(concept.en + " · " + concept.cn) + "</span></span>" +
      "</a>"
    );
  }

  function renderReader(concept) {
    var part = partFor(concept);
    var index = concepts.findIndex(function (item) { return item.no === concept.no; });
    var prev = index > 0 ? concepts[index - 1] : null;
    var next = index < concepts.length - 1 ? concepts[index + 1] : null;
    var alt =
      concept.no + " " + concept.en + " " + concept.cn + "：" + concept.definition +
      " 知识图包含核心原理、工作机制、实际应用、关键认知与一句话总结。";

    readerView.style.setProperty("--part-color", part.color);
    readerView.style.setProperty("--part-soft", part.soft);
    readerPartDot.style.background = part.color;
    readerPart.textContent = "PART " + part.roman + " · " + part.title;
    readerIndex.textContent = concept.no + " / " + String(total).padStart(2, "0");
    readerEn.textContent = concept.en;
    readerCn.textContent = concept.cn;
    readerDefinition.textContent = concept.definition;
    readerImage.src = concept.file;
    readerImage.alt = alt;
    downloadLink.href = concept.file;
    downloadLink.setAttribute("download", fileName(concept.file));
    originalLink.href = concept.file;
    prevSlot.innerHTML = pageLink(prev, "prev");
    nextSlot.innerHTML = pageLink(next, "next");
    currentNo = concept.no;
    setTitle(concept.no + " " + concept.en + " · " + concept.cn + " — " + baseTitle);
  }

  function scrollToPart(partId) {
    var target = document.getElementById(partId);
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    var behavior = reduceMotion ? "auto" : "smooth";
    target.scrollIntoView({ behavior: behavior, block: "start" });
  }

  function route() {
    var rawHash = "";
    try {
      rawHash = decodeURIComponent(window.location.hash || "");
    } catch (error) {
      rawHash = window.location.hash || "";
    }

    if (lightbox && lightbox.open) lightbox.close();

    var conceptMatch = /^#\/?(\d{1,2})$/.exec(rawHash);
    var partMatch = /^#(part-\d+)$/.exec(rawHash);

    if (conceptMatch) {
      var concept = byNo.get(conceptMatch[1].padStart(2, "0"));
      if (concept) {
        if (currentView === "catalog") lastCatalogScroll = window.scrollY;
        renderReader(concept);
        applyView("reader");
        window.scrollTo(0, 0);
        if (readerTitle) readerTitle.focus({ preventScroll: true });
        announce("已打开第 " + concept.no + " 张，" + concept.en + "，" + concept.cn + "。");
        return;
      }
    }

    var previousView = currentView;
    applyView("catalog");
    setTitle(baseTitle);

    if (partMatch) {
      var partIndex = Number(partMatch[1].split("-")[1]) - 1;
      var part = parts[partIndex];
      window.requestAnimationFrame(function () {
        scrollToPart(partMatch[1]);
      });
      announce("已返回知识目录" + (part ? "，定位到" + part.title : "") + "。");
      return;
    }

    if (previousView === "reader") {
      window.requestAnimationFrame(function () {
        window.scrollTo(0, lastCatalogScroll);
      });
      announce("已返回知识目录。");
    } else {
      window.scrollTo(0, 0);
      announce("已返回知识目录。");
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox: native dialog, fit + zoom + pan
     ---------------------------------------------------------------------- */

  function applyZoom() {
    lightboxImage.style.transform =
      "translate(" + zoom.x + "px, " + zoom.y + "px) scale(" + zoom.scale.toFixed(3) + ")";
    zoomLabel.textContent = Math.round(zoom.scale * 100) + "%";
  }

  function setZoom(next) {
    var value = Math.min(4, Math.max(0.5, Number(next) || 1));
    zoom.scale = value;
    if (value <= 1) {
      zoom.x = 0;
      zoom.y = 0;
    }
    applyZoom();
  }

  function resetZoom() {
    zoom.x = 0;
    zoom.y = 0;
    setZoom(1);
  }

  function openLightbox() {
    var concept = byNo.get(currentNo);
    if (!concept || !lightbox) return;
    lastLightboxTrigger = document.activeElement;
    lightboxTitle.textContent = concept.no + " · " + concept.en + " · " + concept.cn;
    lightboxImage.src = concept.file;
    lightboxImage.alt = concept.no + " " + concept.en + " " + concept.cn + " 的原图";
    lightboxOriginal.href = concept.file;
    resetZoom();

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
      document.body.classList.add("modal-open");
      lightboxClose.focus();
    } else {
      window.open(concept.file, "_blank", "noopener");
    }
  }

  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }

  function endDrag(event) {
    if (!zoom.dragging) return;
    zoom.dragging = false;
    lightboxStage.classList.remove("is-dragging");
    if (event && event.pointerId !== undefined && lightboxStage.hasPointerCapture(event.pointerId)) {
      lightboxStage.releasePointerCapture(event.pointerId);
    }
  }

  function bindLightbox() {
    if (!lightbox) return;

    lightboxTrigger.addEventListener("click", openLightbox);
    lightboxClose.addEventListener("click", closeLightbox);
    zoomOut.addEventListener("click", function () { setZoom(zoom.scale / 1.2); });
    zoomIn.addEventListener("click", function () { setZoom(zoom.scale * 1.2); });
    zoomFit.addEventListener("click", resetZoom);

    lightbox.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      resetZoom();
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus({ preventScroll: true });
      }
    });

    lightboxStage.addEventListener(
      "wheel",
      function (event) {
        if (!lightbox.open) return;
        event.preventDefault();
        setZoom(zoom.scale * (event.deltaY < 0 ? 1.14 : 1 / 1.14));
      },
      { passive: false }
    );

    lightboxStage.addEventListener("dblclick", function () {
      setZoom(zoom.scale > 1.01 ? 1 : 2);
    });

    lightboxStage.addEventListener("pointerdown", function (event) {
      if (!lightbox.open || zoom.scale <= 1) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      zoom.dragging = true;
      zoom.startX = event.clientX;
      zoom.startY = event.clientY;
      zoom.originX = zoom.x;
      zoom.originY = zoom.y;
      lightboxStage.classList.add("is-dragging");
      lightboxStage.setPointerCapture(event.pointerId);
    });

    lightboxStage.addEventListener("pointermove", function (event) {
      if (!zoom.dragging) return;
      zoom.x = zoom.originX + event.clientX - zoom.startX;
      zoom.y = zoom.originY + event.clientY - zoom.startY;
      applyZoom();
    });

    lightboxStage.addEventListener("pointerup", endDrag);
    lightboxStage.addEventListener("pointercancel", endDrag);

    window.addEventListener("resize", function () {
      if (lightbox.open) resetZoom();
    });
  }

  /* ------------------------------------------------------------------------
     Keyboard navigation
     ---------------------------------------------------------------------- */

  function bindKeyboard() {
    document.addEventListener("keydown", function (event) {
      if (lightbox && lightbox.open) {
        if (event.key === "+" || event.key === "=") {
          event.preventDefault();
          setZoom(zoom.scale * 1.2);
        } else if (event.key === "-") {
          event.preventDefault();
          setZoom(zoom.scale / 1.2);
        }
        return;
      }

      if (currentView !== "reader" || currentNo === null) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      var target = event.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName || ""))) {
        return;
      }

      var index = concepts.findIndex(function (concept) { return concept.no === currentNo; });
      var next = event.key === "ArrowRight" ? concepts[index + 1] : concepts[index - 1];
      if (next) {
        event.preventDefault();
        window.location.hash = "#/" + next.no;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ---------------------------------------------------------------------- */

  if (!catalogView || !readerView || !themeIndex || !catalogRoot) return;

  renderThemeIndex();
  renderCatalog();
  bindLightbox();
  bindKeyboard();
  window.addEventListener("hashchange", route);

  if (!window.location.hash) {
    applyView("catalog");
    setTitle(baseTitle);
  } else {
    route();
  }
})();
