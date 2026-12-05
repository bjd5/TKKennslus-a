/* forsida.js – þema og sívalningur áfanganna. Þemað er geymt undir sama lykli og á áfangavefjunum. */
(function () {
  "use strict";
  var doc = document.documentElement;

  /* ---------- Þema ---------- */
  function currentTheme() {
    var t = doc.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var btn = document.querySelector(".theme-btn");
  function labelBtn() {
    var dark = currentTheme() === "dark";
    btn.textContent = dark ? "☀ Ljóst" : "☾ Dökkt";
    btn.setAttribute("aria-label", dark ? "Skipta yfir í ljóst þema" : "Skipta yfir í dökkt þema");
  }
  btn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    doc.setAttribute("data-theme", next);
    try { localStorage.setItem("tk-theme", next); } catch (e) {}
    labelBtn();
  });
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", labelBtn);
  labelBtn();

  /* ---------- Sívalningur ---------- */
  var stage = document.getElementById("stage");
  var ring = stage.querySelector(".folders");
  var items = Array.prototype.slice.call(ring.children);
  var n = items.length;
  var count = document.getElementById("count");
  count.textContent = n === 1 ? "1 kennsluvefur" : n + " kennsluvefir";
  if (n < 2) return;

  var links = items.map(function (li) { return li.querySelector("a.folder"); });
  var caption = document.getElementById("caption");
  var capName = document.getElementById("cap-name");
  var capCode = document.getElementById("cap-code");
  var capDesc = document.getElementById("cap-desc");
  var capMeta = document.getElementById("cap-meta");
  var cta = document.getElementById("cta");
  var dock = document.getElementById("dock");
  var dotsEl = document.getElementById("dots");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var step = 360 / n;
  var rot = 0;          // núverandi snúningur (gráður)
  var target = 0;       // þangað sem hann stefnir
  var shown = -1;       // sá áfangi sem skýringin sýnir
  var raf = 0, last = 0;

  document.body.classList.add("cyl");
  dock.hidden = false;

  var dots = links.map(function (a, i) {
    var d = document.createElement("button");
    d.type = "button"; d.className = "dot"; d.setAttribute("role", "tab");
    d.setAttribute("aria-label", a.querySelector(".name").textContent);
    d.addEventListener("click", function () { goTo(i); });
    dotsEl.appendChild(d);
    return d;
  });

  function mod(a, m) { return ((a % m) + m) % m; }
  function lim(angle) { return Math.max(-(n - 1) * step, Math.min(0, angle)); }   // enginn hringur: fyrsti og síðasti áfangi
  function indexOf(angle) { return Math.max(0, Math.min(n - 1, Math.round(-angle / step))); }

  function layout() { render(); }

  // Cover Flow: miðflöturinn snýr beint fram, hinir halla og raðast þétt til hliðar
  function render() {
    var w = items[0].offsetWidth;
    for (var i = 0; i < n; i++) {
      var p = i + rot / step;                                  // staða miðað við miðju, í flötum
      var ap = Math.abs(p), pc = Math.max(-1, Math.min(1, p));
      var sign = p < 0 ? -1 : 1;
      var x = ap <= 1 ? p * w * 0.95 : sign * w * (0.95 + (ap - 1) * 0.6);
      var z = -Math.abs(pc) * w * 0.55 - Math.max(0, ap - 1) * w * 0.12;
      items[i].style.transform = "translateX(" + x.toFixed(1) + "px) translateZ(" + z.toFixed(1) + "px) rotateY(" + (-pc * 62).toFixed(2) + "deg)";
      items[i].style.zIndex = Math.round(100 - ap * 10);
      links[i].style.setProperty("--shade", Math.min(0.6, Math.min(ap, 2) * 0.22).toFixed(3));
    }
    var idx = indexOf(target);
    if (idx !== shown) show(idx);
  }

  function show(idx) {
    var first = shown < 0;
    shown = idx;
    links.forEach(function (a, i) {
      a.tabIndex = i === idx ? 0 : -1;
      if (i === idx) a.removeAttribute("aria-hidden"); else a.setAttribute("aria-hidden", "true");
    });
    document.getElementById("prev").disabled = idx === 0;
    document.getElementById("next").disabled = idx === n - 1;
    dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === idx ? "true" : "false"); });
    var a = links[idx];
    document.body.style.setProperty("--glow", getComputedStyle(a).getPropertyValue("--f").trim() || "var(--mag)");
    var swap = function () {
      capName.textContent = a.querySelector(".name").textContent;
      capCode.textContent = a.querySelector(".tab").textContent;
      capDesc.textContent = a.querySelector(".desc").textContent;
      capMeta.innerHTML = a.querySelector(".meta").innerHTML;
      cta.href = a.getAttribute("href");
      cta.setAttribute("aria-label", "Opna áfanga: " + a.querySelector(".name").textContent);
      caption.classList.remove("swap");
    };
    if (first || reduce) swap();
    else { caption.classList.add("swap"); setTimeout(swap, 140); }
    try { sessionStorage.setItem("tk-cyl", idx); } catch (e) {}
  }

  function tick(t) {
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    var diff = target - rot;
    if (Math.abs(diff) < 0.02) { rot = target; render(); raf = 0; return; }
    rot += diff * (1 - Math.exp(-dt * 7.5));
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { if (reduce) { rot = target; render(); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  function snap(angle) { return lim(Math.round(angle / step) * step); }
  function goTo(i) {
    // beint að áfanga i
    target = -i * step;
    run();
  }
  function move(dir) { target = lim(snap(target) - dir * step); run(); }

  /* ---------- Stýring: draga, hjól, lyklar, smellir ---------- */
  var drag = null, moved = false, downFront = -1;
  stage.addEventListener("pointerdown", function (e) {
    downFront = indexOf(target);                  // hvaða flötur var fremstur þegar ýtt var niður
    if (e.button !== 0 && e.pointerType === "mouse") return;
    drag = { x: e.clientX, id: e.pointerId, lastX: e.clientX, lastT: e.timeStamp, v: 0, active: false };
    moved = false;
  });
  stage.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    if (!drag.active) {
      if (Math.abs(dx) < 6) return;
      drag.active = true; moved = true;
      stage.classList.add("dragging");
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var w = items[0].offsetWidth || 300;
    var k = step / (w * 0.5);                     // ein flatarbreidd á skjánum ≈ eitt skref
    var delta = (e.clientX - drag.lastX) * k;
    var dtm = Math.max(1, e.timeStamp - drag.lastT);
    drag.v = 0.8 * drag.v + 0.2 * (delta / dtm * 1000);
    drag.lastX = e.clientX; drag.lastT = e.timeStamp;
    target = lim(target + delta); rot = target;
    render();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    stage.classList.remove("dragging");
    if (!d.active) return;
    target = snap(target + Math.max(-step * 1.5, Math.min(step * 1.5, d.v * 0.22)));
    run();
    setTimeout(function () { moved = false; }, 0);
  }
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  // Smellur á flöt sem er ekki fremst snýr honum fram; fremsti flöturinn opnar áfangann
  links.forEach(function (a, i) {
    a.draggable = false;
    a.addEventListener("click", function (e) {
      var front = downFront >= 0 ? downFront : indexOf(target);
      downFront = -1;
      if (moved) { e.preventDefault(); return; }
      if (i !== front) { e.preventDefault(); goTo(i); }
    });
    a.addEventListener("focus", function () { if (i !== indexOf(target)) goTo(i); });
  });

  var wheelTimer = 0;
  stage.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    target = lim(target - e.deltaX * 0.12);
    rot = target; render();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(function () { target = snap(target); run(); }, 110);
  }, { passive: false });

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowRight") { move(1); }
    else if (e.key === "ArrowLeft") { move(-1); }
    else if (e.key === "Home") { goTo(0); }
    else if (e.key === "End") { goTo(n - 1); }
    else return;
    e.preventDefault();
  });
  document.getElementById("prev").addEventListener("click", function () { move(-1); });
  document.getElementById("next").addEventListener("click", function () { move(1); });

  /* ---------- Byrjun ---------- */
  var start = 0;
  try { start = Math.min(n - 1, Math.max(0, parseInt(sessionStorage.getItem("tk-cyl"), 10) || 0)); } catch (e) {}
  target = -start * step;
  rot = reduce ? target : target + 55;   // snýst mjúklega á sinn stað
  layout();
  run();
  window.addEventListener("resize", layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
