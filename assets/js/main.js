/* FLOPXL STUDIO — interactions */
(function () {
  "use strict";
  var WORKS = window.WORKS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; });
  };
  var nl2br = function (s) { return esc(s).replace(/\n/g, "<br>"); };

  /* ───────── Works grid ───────── */
  var grid = $("#worksGrid");
  function cardHTML(w) {
    return '' +
      '<article class="work reveal" data-id="' + w.id + '" data-cat="' + w.cat + '" data-size="' + w.size + '" tabindex="0" role="button" aria-label="' + esc(w.title) + ' 케이스 스터디 열기">' +
        '<div class="work-media">' +
          '<img src="' + w.hero + '" alt="' + esc(w.title) + ' — ' + esc(w.kr) + '" loading="lazy" decoding="async" width="1200" height="1500">' +
          '<span class="work-badge">Concept Showcase · 2026</span>' +
          '<span class="work-view">View case <i aria-hidden="true">↗</i></span>' +
        '</div>' +
        '<div class="work-info">' +
          '<div class="work-row"><span class="work-no">' + w.no + '</span><span class="work-cat">' + esc(w.catLabel) + '</span><span class="work-yr">' + w.year + '</span></div>' +
          '<h3 class="work-title">' + esc(w.title) + '</h3>' +
          '<p class="work-kr">' + esc(w.kr) + '</p>' +
        '</div>' +
      '</article>';
  }
  grid.innerHTML = WORKS.map(cardHTML).join("");

  /* filters */
  var filters = $$(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("is-on"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("is-on"); btn.setAttribute("aria-selected", "true");
      var f = btn.getAttribute("data-filter");
      $$(".work").forEach(function (el) {
        var show = f === "all" || el.getAttribute("data-cat") === f;
        el.classList.toggle("is-hidden", !show);
      });
      grid.classList.toggle("is-filtered", f !== "all");
      observeReveals();
    });
  });

  /* ───────── Modal ───────── */
  var modal = $("#caseModal");
  var body = $("#modalBody");
  var panel = $(".modal-panel", modal);
  var currentIdx = 0;
  var lastFocus = null;

  function list(arr) { return "<ul class=\"cs-list\">" + arr.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"; }
  function block(k, t, html) {
    return '<div class="cs-block reveal"><div class="cs-k"><span>' + k + '</span>' + t + '</div><div class="cs-c">' + html + '</div></div>';
  }

  function detailMock(d) {
    var secs = d.sections.map(function (s) {
      if (s.type === "cover") {
        return '<section class="mk-sec mk-cover">' +
          '<div class="mk-cover-tx"><span class="mk-kicker">' + esc(s.kicker) + '</span><h4>' + nl2br(s.title) + '</h4><p>' + esc(s.body) + '</p></div>' +
          '<figure><img src="' + s.img + '" alt="" loading="lazy"></figure>' +
        '</section>';
      }
      if (s.type === "points") {
        return '<section class="mk-sec mk-points"><span class="mk-kicker">' + esc(s.kicker) + '</span><h4>' + nl2br(s.title) + '</h4>' +
          '<div class="mk-point-grid">' + s.points.map(function (p, i) {
            return '<div class="mk-point"><b>0' + (i + 1) + '</b><h5>' + esc(p.h) + '</h5><p>' + esc(p.p) + '</p></div>';
          }).join("") + '</div></section>';
      }
      if (s.type === "stats") {
        return '<section class="mk-sec mk-stats">' + s.items.map(function (it) {
          return '<div><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></div>';
        }).join("") + '</section>';
      }
      if (s.type === "ingredients") {
        return '<section class="mk-sec mk-ing"><span class="mk-kicker">' + esc(s.kicker) + '</span><div class="mk-stats mk-stats-3">' + s.items.map(function (it) {
          return '<div><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></div>';
        }).join("") + '</div></section>';
      }
      if (s.type === "image") {
        return '<section class="mk-sec mk-image"><figure><img src="' + s.img + '" alt="" loading="lazy"></figure><figcaption>' + esc(s.cap) + '</figcaption></section>';
      }
      if (s.type === "split") {
        return '<section class="mk-sec mk-split"><div class="mk-split-tx"><span class="mk-kicker">' + esc(s.kicker) + '</span><h4>' + nl2br(s.title) + '</h4><p>' + esc(s.body) + '</p></div><figure><img src="' + s.img + '" alt="" loading="lazy"></figure></section>';
      }
      if (s.type === "steps") {
        return '<section class="mk-sec mk-steps"><span class="mk-kicker">' + esc(s.kicker) + '</span><h4>' + esc(s.title) + '</h4><ol>' + s.steps.map(function (st) {
          return '<li><b>' + esc(st[0]) + '</b><div><h5>' + esc(st[1]) + '</h5><p>' + esc(st[2]) + '</p></div></li>';
        }).join("") + '</ol></section>';
      }
      if (s.type === "spec") {
        return '<section class="mk-sec mk-spec"><span class="mk-kicker">' + esc(s.kicker) + '</span><h4>' + esc(s.title) + '</h4><table>' + s.rows.map(function (r) {
          return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
        }).join("") + '</table></section>';
      }
      if (s.type === "closing") {
        return '<section class="mk-sec mk-closing"><h4>' + nl2br(s.title) + '</h4><p>' + esc(s.body) + '</p><span class="mk-cta">' + esc(s.cta) + ' →</span></section>';
      }
      return "";
    }).join("");
    return '<div class="mock-wrap reveal"><div class="mock-bar"><span>SMARTPHONE 750px 상세페이지 미리보기</span><span>' + esc(d.store) + '</span></div><div class="mock-page">' + secs + '</div></div>';
  }

  function brandBlock(b) {
    return '<div class="brand-wrap reveal">' +
      '<div class="brand-sw">' + b.palette.map(function (c) {
        return '<div class="sw"><i style="background:' + c.hex + '"></i><b>' + esc(c.name) + '</b><span>' + c.hex + '</span></div>';
      }).join("") + '</div>' +
      '<div class="brand-type"><p><span>TYPE / DISPLAY</span>' + esc(b.typeD) + '</p><p><span>TYPE / BODY</span>' + esc(b.typeB) + '</p><p><span>USAGE</span>' + esc(b.note) + '</p></div>' +
    '</div>';
  }

  function filmBlock(f) {
    return '<div class="film-wrap reveal">' +
      '<div class="film-meta">' +
        '<div><span>RATIO</span><b>' + esc(f.ratio) + '</b></div>' +
        '<div><span>LENGTH</span><b>' + esc(f.lengths) + '</b></div>' +
        '<div><span>GRADE</span><b>' + esc(f.grade) + '</b></div>' +
        '<div><span>FRAME</span><b>' + esc(f.fps) + '</b></div>' +
      '</div>' +
      '<div class="film-tl"><div class="film-tl-bar"><i></i></div><span>00:00</span><span>SHOT LIST</span><span>END</span></div>' +
      '<table class="shot-list"><tbody>' + f.shots.map(function (s) {
        return '<tr><th>' + esc(s[0]) + '</th><td>' + esc(s[1]) + '</td></tr>';
      }).join("") + '</tbody></table>' +
      '<p class="film-note">' + esc(f.note) + '</p>' +
    '</div>';
  }

  function modalHTML(w) {
    var gallery = (w.cat === "detail") ? "" :
      '<div class="cs-gallery">' + w.gallery.map(function (g) {
        return '<figure class="reveal"><img src="' + g.src + '" alt="' + esc(w.title) + ' detail" loading="lazy"><figcaption>' + esc(g.cap) + '</figcaption></figure>';
      }).join("") + '</div>';

    var extra = "";
    if (w.brand) extra += brandBlock(w.brand);
    if (w.film) extra += filmBlock(w.film);
    if (w.detail) extra += detailMock(w.detail);

    return '' +
      '<header class="cs-head">' +
        '<div class="cs-eyebrow"><span class="cs-no">' + w.no + '</span><span>' + esc(w.catLabel) + '</span><span class="cs-badge">' + esc(w.label) + '</span></div>' +
        '<h2 class="cs-title" id="mTitle">' + esc(w.title) + '</h2>' +
        '<p class="cs-kr">' + esc(w.kr) + '</p>' +
        '<p class="cs-summary">' + esc(w.summary) + '</p>' +
        '<dl class="cs-meta">' + Object.keys(w.meta).map(function (k) {
          return '<div><dt>' + esc(k) + '</dt><dd>' + esc(w.meta[k]) + '</dd></div>';
        }).join("") + '</dl>' +
      '</header>' +
      '<figure class="cs-hero"><img src="' + w.hero + '" alt="' + esc(w.title) + '">' +
        '<figcaption><span>' + esc(w.label) + '</span><span>FLOPXL STUDIO</span></figcaption></figure>' +
      block("01", "PROBLEM · 문제 정의", list(w.problem)) +
      block("02", "APPROACH · 전략과 컨셉", list(w.approach)) +
      block("03", "SOLUTION · 디자인 솔루션", list(w.solution)) +
      block("04", "EXPECTED EFFECT · 기대 효과", list(w.effect)) +
      '<div class="cs-deliver reveal"><span>DELIVERABLES</span><div>' + w.deliverables.map(function (d) { return '<i>' + esc(d) + '</i>'; }).join("") + '</div></div>' +
      gallery + extra +
      '<div class="cs-cta reveal">' +
        '<div><span>NEXT STEP</span><h3>이와 비슷한 프로젝트가 필요하신가요?</h3><p>메일로 목표와 마감일을 알려주시면 48시간 안에 방향과 견적을 회신드립니다.</p></div>' +
        '<a class="btn btn-dark" href="mailto:intimate@naver.com?subject=' + encodeURIComponent("[FLOPXL STUDIO] " + w.title + " 스타일 문의") + '">견적 문의하기 <span aria-hidden="true">↗</span></a>' +
      '</div>';
  }

  function openCase(id, push) {
    var idx = WORKS.findIndex(function (w) { return w.id === id; });
    if (idx < 0) return;
    currentIdx = idx;
    var w = WORKS[idx];
    lastFocus = document.activeElement;
    body.innerHTML = modalHTML(w);
    modal.hidden = false;
    modal.classList.remove("is-out");
    requestAnimationFrame(function () { modal.classList.add("is-open"); });
    document.body.classList.add("modal-open");
    $(".modal-body", modal).scrollTop = 0;
    $(".modal-close", modal).focus({ preventScroll: true });
    $("#mPrevT").textContent = WORKS[(idx - 1 + WORKS.length) % WORKS.length].title;
    $("#mNextT").textContent = WORKS[(idx + 1) % WORKS.length].title;
    if (push !== false && history.replaceState) history.replaceState(null, "", "#work/" + id);
    initReveals(body);
  }
  function closeCase() {
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(function () { modal.hidden = true; body.innerHTML = ""; }, 260);
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function step(dir) {
    currentIdx = (currentIdx + dir + WORKS.length) % WORKS.length;
    openCase(WORKS[currentIdx].id);
  }

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".work"); if (card) openCase(card.getAttribute("data-id"));
  });
  grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest(".work"); if (card) { e.preventDefault(); openCase(card.getAttribute("data-id")); }
  });
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeCase(); });
  $("#mPrev").addEventListener("click", function () { step(-1); });
  $("#mNext").addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  if (location.hash.indexOf("#work/") === 0) {
    var id = location.hash.replace("#work/", "");
    if (WORKS.some(function (w) { return w.id === id; })) setTimeout(function () { openCase(id, false); }, 350);
  }

  /* ───────── Reveal on scroll ───────── */
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  }
  function observeReveals(scope) {
    $$(".reveal:not(.is-in)", scope || document).forEach(function (el) {
      if (!io) { el.classList.add("is-in"); return; }
      if (el.closest(".work") && el.classList.contains("reveal")) return; // cards reveal via parent observer below
      io.observe(el);
    });
  }
  function initReveals(scope) {
    $$(".reveal:not(.is-in)", scope).forEach(function (el) {
      if (!io) { el.classList.add("is-in"); return; }
      io.observe(el);
    });
  }
  initReveals(document);

  /* ───────── Nav state / mobile menu ───────── */
  var nav = $("#nav");
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var menuBtn = $("#menuBtn"), mmenu = $("#mobileMenu");
  var setMenu = function (open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    mmenu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });

  /* smooth anchor nav (also closes menu / modal) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-nav]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) !== "#") return;
    var target = document.querySelector(href === "#top" ? "#top" : href);
    if (!target) return;
    e.preventDefault();
    if (!modal.hidden) closeCase();
    setMenu(false);
    var top = target.getBoundingClientRect().top + window.scrollY - (href === "#top" ? 0 : 70);
    window.scrollTo({ top: top, behavior: "smooth" });
    history.replaceState(null, "", href === "#top" ? location.pathname : href);
  });

  /* ───────── Copy email ───────── */
  var copyBtn = $("#copyEmail"), toast = $("#toast");
  var showToast = function (msg) {
    toast.textContent = msg; toast.classList.add("is-on");
    clearTimeout(showToast._t); showToast._t = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  };
  copyBtn.addEventListener("click", function () {
    var email = copyBtn.getAttribute("data-email");
    var done = function () { copyBtn.classList.add("is-done"); copyBtn.querySelector("span").textContent = "복사됨 ✓"; showToast("이메일 주소가 복사되었습니다 — " + email); setTimeout(function () { copyBtn.classList.remove("is-done"); copyBtn.querySelector("span").textContent = "주소 복사"; }, 2400); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () { fallbackCopy(email); done(); });
    } else { fallbackCopy(email); done(); }
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta);
  }

  /* ───────── FAQ single-open ───────── */
  $$(".qa").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) $$(".qa").forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ───────── Loaded state ───────── */
  window.addEventListener("load", function () { document.body.classList.remove("is-loading"); });
  setTimeout(function () { document.body.classList.remove("is-loading"); }, 900);
})();
