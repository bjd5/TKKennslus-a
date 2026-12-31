/* Keyrt í vafra á síðunni sjálfri: await import("./tools/vafraprof.js"); await vafraprof()
   Svarar öllum dæmum rétt og rangt, keyrir alla herma og leitar að útlitsgöllum. Skrifar í framvinduna í vafranum (lykill idn303g-reikna). */
window.vafraprof = async () => {
  const w = ms => new Promise(r => setTimeout(r, ms)), galli = new Set(), n = { daemi: 0, rong: 0, skref: 0, hermar: 0, lexiur: 0 };
  const sig = a => String(+(+a).toPrecision(3)).replace(".", ","), sla = (i, v) => { i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); };
  const oe = console.error; console.error = (...a) => { galli.add("console: " + a.join(" ").slice(0, 150)); };
  const vefja = o => { if (o.__w) return; o.__w = 1; const m = o.make; o.make = function () { return o.__p = m.apply(this, arguments); }; };
  TK.kaflar.forEach(k => k.lexiur.forEach(l => l.blokkir.forEach(b => { if (b.gen) b.gen.forEach(vefja); if (b.t === "leid") vefja(b); })));
  const utlit = id => {
    if (document.documentElement.scrollWidth > innerWidth + 1) galli.add("BREIÐ " + id); if (document.querySelector("#sida .katex-error")) galli.add("KATEX " + id); if (document.body.innerText.includes("hlóðst ekki")) galli.add("HRUN " + id);
    document.querySelectorAll("svg.mynd,.svid svg").forEach(s => { const R = s.getBoundingClientRect(); if (!R.width) return; const T = [...s.querySelectorAll("text")].map(t => [t.textContent, t.getBoundingClientRect()]).filter(x => x[1].width > 1); T.forEach(([t, b], i) => { if (b.left < R.left - 2 || b.right > R.right + 2 || b.top < R.top - 2 || b.bottom > R.bottom + 2) galli.add("ÚT FYRIR " + id + ": " + t); T.slice(i + 1).forEach(([u, c]) => { if (Math.min(b.right, c.right) - Math.max(b.left, c.left) > 2 && Math.min(b.bottom, c.bottom) - Math.max(b.top, c.top) > b.height * 0.4) galli.add("SKARAST " + id + ": " + t + " / " + u); }); }); });
  };
  for (const k of TK.kaflar) for (const l of k.lexiur) {
    const id = k.id + "/" + l.id; location.hash = "#" + id; await w(20); n.lexiur++; utlit(id); const D = [...document.querySelectorAll("#bl>div")];
    l.blokkir.forEach((b, bi) => {
      const d = D[bi], sm = s => d.querySelector(s).click();
      if (b.t === "syni") sm("[data-a=allt]");
      if (b.t === "aefing") b.gen.forEach((g, gi) => { const c = d.querySelectorAll("[data-g]")[gi]; if (c) c.click(); for (let q = 0; q < 4; q++) { const p = g.__p, velja = () => { if (p.mc) sm(`[data-o="${p.mc.a}"]`); }, fyll = f => d.querySelectorAll(".fld").forEach(x => sla(x.querySelector("input"), f(p.f[+x.dataset.i]))); velja(); if (p.f && p.f.length) { fyll(y => y.uttr ? "7777" : "-98765"); sm("[data-a=ath]"); n.rong++; if (d.querySelector(".fb").className === "fb good") galli.add("RANGT SAMÞYKKT " + id + " " + g.id); velja(); fyll(y => y.uttr ? [].concat(y.uttr)[0] : sig(y.a)); } sm("[data-a=ath]"); n.daemi++; if (d.querySelector(".fb").className !== "fb good") galli.add("RÉTTU HAFNAÐ " + id + " " + g.id); sm("[data-a=s]"); utlit(id + " " + g.id); sm("[data-a=n]"); } });
      if (b.t === "leid") b.__p.skref.forEach((s, si) => { const e = d.querySelector(".lsp:not(.buid)"); if (!e) return; const g = s.ger || (s.vars ? "stada" : Array.isArray(s.a) ? "velja" : s.o && s.a == null ? "rada" : s.o ? "mc" : "tala"), v = j => e.querySelector(`[data-i="${j}"]`).click(); if (g === "mc") v(s.a); else { if (g === "velja") s.a.forEach(v); else if (g === "rada") s.o.forEach((_, j) => v(j)); else sla(e.querySelector("input"), g === "stada" ? [].concat(s.uttr)[0] : sig(s.a)); e.querySelector("[data-a=ath]").click(); } n.skref++; if (!e.classList.contains("buid")) { galli.add("LEITT " + id + " skref " + (si + 1)); e.querySelector("[data-a=s]").click(); } });
      if (b.t === "herma") { n.hermar++; const ti = d.querySelector(".timi"); d.querySelectorAll("[data-k]").forEach(r => { for (const v of [r.min, r.max]) { sla(r, v); for (const z of ti ? [0, 300, 1000] : []) sla(ti, z); if (/NaN|Infinity|undefined/.test(d.innerHTML)) galli.add("HERMIR " + id + " " + r.dataset.k + "=" + v); } }); }
    }); utlit(id + " (leyst)");
  }
  console.error = oe; return { ...n, gallar: [...galli] };
};
