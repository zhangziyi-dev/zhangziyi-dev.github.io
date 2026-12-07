/* 墨隐山房 · 交互 */
(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "moyin-theme";

  /* ---------- 昼夜：宣纸 / 夜墨 ---------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.textContent = theme === "night" ? "夜" : "昼";
      btn.setAttribute("aria-label", theme === "night" ? "切换为宣纸底色" : "切换为夜墨底色");
      btn.setAttribute("title", theme === "night" ? "夜墨" : "宣纸");
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) { saved = null; }
  applyTheme(saved === "night" ? "night" : "day");

  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".theme-toggle");
    if (!btn) return;
    var next = root.getAttribute("data-theme") === "night" ? "day" : "night";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* 忽略 */ }
  });

  /* ---------- 顶部墨线 ---------- */
  var bar = document.querySelector(".progress-ink");
  function paintProgress() {
    if (!bar) return;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = height > 0 ? window.scrollY / height : 0;
    bar.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      paintProgress();
      ticking = false;
    });
  }, { passive: true });
  paintProgress();

  /* ---------- 渐显 ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealItems.forEach(function (item) { io.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- 当前栏目高亮 ---------- */
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var file = href.split("/").pop();
    if (file === path || (path.indexOf("posts/") === 0 && /essays|index/.test(file || ""))) {
      if (file === path) link.setAttribute("aria-current", "page");
    }
  });

  /* ---------- 卷首页轻移 ---------- */
  var mountains = document.querySelector(".hero__mountains");
  if (mountains && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y > window.innerHeight) return;
      mountains.style.transform = "translate3d(0," + (y * 0.06) + "px,0)";
    }, { passive: true });
  }
})();
