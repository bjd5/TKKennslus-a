/* Tímasvörun (hefti, kafli 12): pólar, fyrsta og önnur gerð, dempun, ráðandi pólar, lestur af grafi, prófspurningar */
(function () {
const { P, R, nf, co, sg, D, onnur, fyrsta } = TK, r = String.raw, PI = Math.PI;

/* ---------- hjálparföll ---------- */
const E = Math.exp, rot = Math.sqrt;
/* TeX fyrir as² + bs + c */
const pol2 = (a, b, c) => co(a, "s^2") + (b ? sg(b, "s") : "") + (c ? sg(c) : "");
const pol1 = (a, b) => co(a, "s") + (b ? sg(b) : "");
const mpAf = x => E(-x * PI / rot(1 - x * x)), tpAf = (x, w) => PI / (w * rot(1 - x * x)), xiAf = m => -Math.log(m) / rot(PI * PI + Math.log(m) ** 2);

/* Einfalt rit í svg: o = {w,h,x0,x1,y0,y1,f:[{f,c,dash,w}], xt:[[x,merki]], yt:[[y,merki]], lodr:[{x,y,c}], larett:[{y,x,c}], xl, yl, inni(X,Y)} */
function rit(o) {
  const w = o.w || 640, h = o.h || 270, L = o.L || 58, Rm = 24, T = 30, B = 40, x0 = o.x0 || 0, y0 = o.y0 || 0;
  const X = x => L + (w - L - Rm) * (x - x0) / (o.x1 - x0), Y = y => T + (h - T - B) * (1 - (y - y0) / (o.y1 - y0));
  let s = "";
  (o.yt || []).forEach(([v, m]) => { s += D.lina(L, Y(v), w - Rm, Y(v), { c: "var(--grid)", w: 1 }) + D.txt(L - 8, Y(v) + 5, m, { a: "end", s: 14, c: "var(--mute)" }); });
  (o.xt || []).forEach(([v, m]) => { s += D.lina(X(v), T, X(v), h - B, { c: "var(--grid)", w: 1 }) + D.txt(X(v), h - B + 18, m, { s: 14, c: "var(--mute)" }); });
  (o.larett || []).forEach(q => { s += D.lina(L, Y(q.y), q.x == null ? w - Rm : X(q.x), Y(q.y), { c: q.c || "var(--red)", dash: "5 5", w: 1.5 }); });
  (o.lodr || []).forEach(q => { s += D.lina(X(q.x), q.y == null ? T : Y(q.y), X(q.x), h - B, { c: q.c || "var(--mute)", dash: "4 4", w: 1.5 }); });
  s += D.lina(L, T - 8, L, h - B, { c: "var(--mute)", w: 1.5 }) + D.lina(L, y0 < 0 ? Y(0) : h - B, w - Rm, y0 < 0 ? Y(0) : h - B, { c: "var(--mute)", w: 1.5 });
  (o.f || []).forEach((q, k) => { let d = "", upp = 0; for (let i = 0; i <= 200; i++) { const x = x0 + (o.x1 - x0) * i / 200, y = q.f(x); if (!isFinite(y) || y > o.y1 || y < y0 - 1e-9) { upp = 0; continue; } d += (upp ? "L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); upp = 1; } if (d) s += D.leid(d, { c: q.c || ["var(--acc)", "var(--l2)", "var(--l3)"][k % 3], w: q.w || 2.8, dash: q.dash }); });
  return s + D.txt(6, 16, o.yl || "y", { a: "start", s: 14, c: "var(--mute)" }) + D.txt(w - Rm, h - 4, o.xl || "t [s]", { a: "end", s: 14, c: "var(--mute)" }) + (o.inni ? o.inni(X, Y) : "");
}
/* Merkimiði með bakgrunni svo línur sjáist ekki í gegn */
const midi = (x, y, s, o) => { o = o || {}; const b = (o.b || s.replace(/[_{}]/g, "").length * 8.2) + 8, a = o.a || "middle", x1 = a === "middle" ? x - b / 2 : a === "end" ? x - b + 4 : x - 4; return `<rect x="${x1.toFixed(1)}" y="${(y - 14).toFixed(1)}" width="${b.toFixed(1)}" height="20" rx="5" fill="var(--paper)"/>` + D.txt(x, y, s, { a, c: o.c, s: 14, b: 1 }); };
const HAKAR = (n, d) => Array.from({ length: n + 1 }, (_, i) => [+(i * d).toFixed(6), nf(i * d)]);

/* s-planið: pólar = [[σ, ω], …]; o = {x,y,st (stærð), max} */
function splan(polar, o) {
  o = o || {}; const x = o.x || 0, y = o.y || 0, S = o.st || 250, m = o.max || 4, u = S / 2 / (m * 1.12), cx = x + S / 2, cy = y + S / 2; let s = "";
  s += `<rect x="${x}" y="${y}" width="${S / 2}" height="${S}" rx="8" fill="var(--ok)"/><rect x="${cx}" y="${y}" width="${S / 2}" height="${S}" rx="8" fill="color-mix(in srgb,var(--red) 9%,transparent)"/>`;
  for (let i = -m; i <= m; i += o.d || 1) if (i) s += D.lina(cx + i * u, cy - 3, cx + i * u, cy + 3, { c: "var(--mute)", w: 1.5 }) + D.lina(cx - 3, cy - i * u, cx + 3, cy - i * u, { c: "var(--mute)", w: 1.5 });
  s += D.lina(x, cy, x + S, cy, { c: "var(--mute)", w: 1.5 }) + D.lina(cx, y, cx, y + S, { c: "var(--mute)", w: 1.5 }) + D.txt(x + S - 8, cy - 8, "σ", { c: "var(--mute)", s: 14 }) + D.txt(cx + 8, y + 15, "jω", { c: "var(--mute)", s: 14, a: "start" });
  s += D.txt(x + S / 4, y + S - 8, "stöðugt", { s: 13, c: "var(--acc)" }) + D.txt(x + 3 * S / 4, y + S - 8, "óstöðugt", { s: 13, c: "var(--red)" });
  polar.forEach(([a, b, l]) => { const q = cx + a * u, z = cy - b * u; s += D.lina(q - 6, z - 6, q + 6, z + 6, { w: 3 }) + D.lina(q - 6, z + 6, q + 6, z - 6, { w: 3 }) + (l ? D.txt(q + (o.mh ? 12 : -12), z - 9, l, { s: 14, a: o.mh ? "start" : "end", b: 1 }) : ""); });
  return s;
}
const splMynd = (polar, o, l) => D.mynd(640, 270, splan(polar, { x: 195, y: 10, ...o }), l || "s-planið með pólum merktum með krossi");

/* Merkt svörun annarrar gerðar */
function merkt(K, x, w, o) {
  o = o || {}; const f = onnur(K, x, w), Tp = tpAf(x, w), M = mpAf(x), tau = 1 / (x * w), xm = o.x1 || Math.max(4.6 * tau, 2.6 * Tp);
  return rit({ h: 290, x1: xm, y1: K * (1 + M) * 1.18, f: [{ f }], yt: o.yt || [[0, "0"]], larett: [{ y: K }, { y: K * (1 + M), x: Tp, c: "var(--l2)" }], lodr: [{ x: Tp, y: K * (1 + M), c: "var(--l2)" }].concat(4 * tau < xm ? [{ x: 4 * tau, y: K }] : []),
    inni: (X, Y) => midi(X(Tp), 290 - 22, "T_p", { c: "var(--l2)", b: 20 }) + (4 * tau < xm ? midi(X(4 * tau), 290 - 22, "4τ", { b: 20 }) + "" : "") + midi(50, Y(K) + 5, "K", { a: "end", b: 14, c: "var(--red)" }) + D.or(X(Tp) + 16, Y(K), X(Tp) + 16, Y(K * (1 + M)), "", { c: "var(--l2)" }) + midi(X(Tp) + 28, Y(K * (1 + M / 2)) + 5, "yfirskot", { a: "start", c: "var(--l2)" }) });
}

/* Hallandi línur sem sýna fyrstu gerð með 63% og 98% */
const mynd63 = D.mynd(640, 290, rit({ h: 290, x1: 5.4, y1: 1.15, f: [{ f: fyrsta(0, 1, 1) }], yt: [[0, "0"], [0.632, "0,63K"], [1, "K"]], xt: [[1, "τ"], [2, "2τ"], [3, "3τ"], [4, "4τ"], [5, "5τ"]], larett: [{ y: 1 }, { y: 0.632, x: 1, c: "var(--l2)" }], lodr: [{ x: 1, y: 0.632, c: "var(--l2)" }, { x: 4, y: 0.982 }], xl: "t", inni: (X, Y) => D.hringur(X(1), Y(0.632), 5, { c: "var(--l2)", fill: "var(--paper)" }) + D.hringur(X(4), Y(0.982), 5, { fill: "var(--paper)" }) + midi(X(1) + 14, Y(0.632) + 18, "63% af leiðinni", { a: "start", c: "var(--l2)" }) + midi(X(4), Y(0.982) + 28, "98% af leiðinni") }), "Þrepasvörun fyrstu gerðar: 63% eftir einn tímastuðul og 98% eftir fjóra");

/* ---------- lexía 1: pólar ---------- */
const lPolar = {
  id: "polar", n: "Pólar og stöðugleiki", titill: "Pólarnir segja hvernig kerfið hagar sér", inn: "Þú þarft ekki að leysa diffurjöfnuna til að vita hvort kerfi róast, sveiflast eða springur. Nóg er að finna hvar nefnarinn verður núll.",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er tímasvörun?</h2>
<p>Þú breytir inntakinu \(u(t)\) og fylgist með úttakinu \(y(t)\) á eftir. Ferillinn sem þú sérð heitir tímasvörun kerfisins. Heftið (kafli 12) notar tvö prófinntök:</p>
<ul><li><b>Kippfall</b> \(\delta(t)\): eitt snöggt högg við \(t = 0\) og svo ekkert. \(U(s) = 1\).</li>
<li><b>Einingaþrepafall</b>: inntakið hoppar úr 0 í 1 við \(t = 0\) og er þar áfram. \(U(s) = \frac{1}{s}\).</li></ul>
<p>Svörunin skiptist í tvo hluta. [[Svipula svörunin|Svipult merkir hverfult. Þetta er sá hluti svörunarinnar sem deyr út í stöðugu kerfi: skriðið eða sveiflan á leiðinni í jafnvægi.]] er það sem gerist á leiðinni. [[Sístæða svörunin|Sístætt merkir varanlegt. Þetta er það sem stendur eftir þegar kerfið er komið í jafnvægi.]] er það sem stendur eftir.</p>
<h2>Hvað er póll?</h2>
<p>Yfirfærslufall er brot. <b>Pólar</b> eru þau gildi á \(s\) sem gera <i>nefnarann</i> að núlli. Þeir kallast líka rætur nefnarans.</p>
<p>Pólarnir skipta öllu af því að hver póll \(p\) gefur einn lið í svörunina:</p>
\[ \frac{1}{s - p} \quad\longleftrightarrow\quad e^{p\,t} \]
<div class="tbl"><table><tr><th>Póll</th><th>Liður í svörun</th><th>Hvað gerist?</th></tr>
<tr><td>\(p = -2\)</td><td>\(e^{-2t}\)</td><td>Deyr út. Stöðugt.</td></tr>
<tr><td>\(p = 0\)</td><td>\(e^{0} = 1\)</td><td>Deyr ekki út. Áhrif höggsins sitja eftir.</td></tr>
<tr><td>\(p = +2\)</td><td>\(e^{2t}\)</td><td>Vex endalaust. Óstöðugt.</td></tr>
<tr><td>\(p = -1 \pm 3j\)</td><td>\(e^{-t}\cos 3t\) og \(e^{-t}\sin 3t\)</td><td>Sveifla sem deyr út. Stöðugt.</td></tr></table></div>
<p>Skrifaðu pól sem \(p = \sigma \pm j\omega\). Raunhlutinn \(\sigma\) ræður hvort og hversu hratt svörunin deyr. Þverhlutinn \(\omega\) ræður hversu hratt hún sveiflast.</p>
<div class="ath"><b>Stöðugleikareglan</b>Kerfi er stöðugt ef <b>allir</b> pólarnir hafa neikvæðan raunhluta, það er liggja vinstra megin við \(j\omega\)-ásinn. Einn póll hægra megin dugar til að gera kerfið óstöðugt. Lausnirnar á dæmum heftisins telja kerfi með pól á sjálfum ásnum líka til óstöðugra kerfa, því svörunin deyr aldrei út.</div>` },
    { t: "syni", n: "Finndu pólana", s: r`Kerfið í lokaprófi 2024 (sp. 1) hefur yfirfærslufallið \[ G(s) = \frac{1}{s^2 + 2s + 2} \] Hvar eru pólarnir og er kerfið stöðugt?`, mynd: splMynd([], {}, "Tómt s-plan"),
      skref: [
        { h: "Settu nefnarann jafnan núlli", e: r`\[ s^2 + 2s + 2 = 0 \]`, af: "Póll er gildi á s sem gerir nefnarann að núlli. Teljarinn kemur pólunum ekkert við." },
        { h: "Lestu stuðlana", e: r`Berðu saman við \(a\,s^2 + b\,s + c = 0\): \(a = 1\), \(b = 2\), \(c = 2\).`, af: "Rótarformúlan notar þessa þrjá stuðla." },
        { h: "Settu inn í rótarformúluna", e: r`\[ s = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-2 \pm \sqrt{2^2 - 4\cdot 1\cdot 2}}{2\cdot 1} = \frac{-2 \pm \sqrt{-4}}{2} \]`, af: "Reiknaðu það sem er undir rótinni fyrst: 4 − 8 = −4." },
        { h: "Mínustala undir rótinni gefur tvinntölur", e: r`\(\sqrt{-4} = \sqrt{4}\cdot\sqrt{-1} = 2j\), svo \[ s = \frac{-2 \pm 2j}{2} = -1 \pm j \]`, af: "j er talan sem hefur j² = −1. Deildu með 2 í báða liðina í teljaranum." , mynd: splMynd([[-1, 1, "−1+j"], [-1, -1, "−1−j"]], { max: 3 }) },
        { h: "Lestu úr", e: r`Raunhlutinn er \(\sigma = -1\), sem er neikvæður. Þverhlutinn er \(\omega = 1\).`, af: "Neikvæður raunhluti þýðir að e^(−t) margfaldar sveifluna og kæfir hana." }
      ],
      svar: r`Pólarnir eru \(-1 \pm j\). Báðir eru vinstra megin, svo kerfið er <b>stöðugt</b>. Þverhlutinn er ekki núll, svo svörunin er dempuð sveifla.` },
    { t: "spurn", q: r`Kerfi hefur pólana \(-5\), \(-3\) og \(+0{,}1\). Hvað gildir?`, o: ["Það er óstöðugt", "Það er stöðugt því flestir pólarnir eru vinstra megin", "Það er stöðugt því 0,1 er svo lítil tala"], a: 0, ut: r`Liðurinn \(e^{0{,}1t}\) vex endalaust. Hinir deyja út en það breytir engu.`, ov: { 1: r`Hér er ekki kosið. Liðirnir leggjast saman og sá sem vex tekur yfir að lokum.`, 2: r`Lítil jákvæð tala þýðir að vöxturinn er hægur, en hann hættir aldrei. Eftir 100 s er \(e^{0{,}1\cdot 100} = e^{10} \approx 22\,000\).` } },
    { t: "herma", n: "Færðu pólana", s: r`Pólarnir eru \(\sigma \pm j\omega\). Fylgstu með hvað höggið (kippfallið) gerir við kerfið þegar þú færir þá um s-planið.`, w: 640, h: 270,
      breytur: [{ k: "a", n: r`Raunhluti \(\sigma\)`, min: -3, max: 1, step: 0.25, v: 0.25 }, { k: "b", n: r`Þverhluti \(\omega\)`, min: 0, max: 6, step: 0.5, v: 3, u: "rad/s" }],
      tmax: 8, svorun: p => t => E(p.a * t) * Math.cos(p.b * t),
      teikna: (p, t, y) => { const z = Math.max(-1.7, Math.min(1.7, y)); return splan(p.b ? [[p.a, p.b], [p.a, -p.b]] : [[p.a, 0]], { x: 20, y: 10, max: 6 }) + D.veggur(340, 30, 250, "u") + D.gormur(465, 30, 465, 125 + z * 45, { n: 8 }) + D.massi(432, 125 + z * 45, 66, 44, "m") + D.lina(350, 147, 425, 147, { c: "var(--mute)", dash: "4 4", w: 1.5 }) + D.txt(345, 135, "hvíld", { s: 13, a: "start", c: "var(--mute)" }) + (Math.abs(y) > 1.7 ? D.txt(465, 262, "utan við myndina", { s: 13, c: "var(--red)" }) : ""); },
      graf: () => ({ ymin: -2, ymax: 2, yl: "y" }),
      jafna: p => r`Svörunin er \(${p.a ? `e^{${co(p.a, "t")}}` : p.b ? "" : "1"}${p.b ? r`\cos(${co(p.b, "t")})` : ""}\)`,
      maelar: p => [{ l: "Staða", v: p.a < 0 ? "stöðugt" : p.a > 0 ? "óstöðugt" : "á mörkunum" }, { l: "Sveifla", v: p.b ? "já" : "nei" }],
      verkefni: [
        { q: "Gerðu kerfið stöðugt en láttu það halda áfram að sveiflast.", ok: p => p.a < 0 && p.b > 0, ut: r`\(\sigma < 0\) kæfir sveifluna. \(\omega\) heldur henni gangandi á meðan.` },
        { q: "Láttu sveifluna hvorki vaxa né deyja.", ok: p => p.a === 0 && p.b > 0, ut: r`Pólarnir eru á \(j\omega\)-ásnum. Þá er \(e^{0\cdot t} = 1\) og engin dempun.` },
        { q: "Fjarlægðu sveifluna alveg og láttu svörunina deyja eins hratt og sleðinn leyfir.", ok: p => p.b === 0 && p.a === -3, ut: r`Póllinn er á \(\sigma\)-ásnum, eins langt til vinstri og hægt er. Því lengra frá \(j\omega\)-ásnum, því hraðar róast kerfið.` }
      ] },
    { t: "leid", id: "polar", n: "Finndu pólana", make() {
      const tv = P([true, false]); let a, b, c;
      if (tv) { const u = R(1, 4), w = R(1, 5); b = 2 * u; c = u * u + w * w; const DD = b * b - 4 * c;
        return { t: "Hvernig hagar þetta kerfi sér?", s: r`Kerfi hefur yfirfærslufallið \[ G(s) = \frac{${nf(c)}}{${pol2(1, b, c)}} \] Finndu pólana og segðu hvernig svörunin lítur út.`, mynd: splMynd([], { max: 6 }),
          skref: [
            { q: "Hvaða jöfnu leysirðu til að finna pólana?", o: [r`\(${pol2(1, b, c)} = 0\)`, r`\(${nf(c)} = 0\)`, r`\(G(s) = 0\)`], a: 0, h: "Póll gerir nefnarann að núlli.", ut: "Nefnarinn á að vera núll.", ov: { 1: "Þetta er teljarinn. Hann hefur ekkert með pólana að gera.", 2: "Brot er núll þegar teljarinn er núll. Við viljum nefnarann." } },
            { q: r`Reiknaðu það sem er undir rótinni, \(b^2 - 4ac\).`, l: r`\(b^2 - 4ac\)`, a: DD, h: [r`\(a = 1\), \(b = ${b}\), \(c = ${c}\).`, r`\(${b}^2 - 4\cdot 1\cdot ${c}\)`], ut: r`\(${b * b} - ${4 * c} = ${nf(DD)}\). Talan er neikvæð, svo pólarnir verða tvinntölur.` },
            { q: "Hver er raunhluti pólanna?", l: r`\(\sigma\)`, a: -u, h: r`Raunhlutinn er \(\frac{-b}{2a}\).`, ut: r`\(\frac{-${b}}{2} = ${nf(-u)}\).` },
            { q: "Hver er þverhluti pólanna? Sláðu inn jákvæða gildið.", l: r`\(\omega\)`, a: w, h: r`\(\sqrt{${nf(DD)}} = ${nf(2 * w)}j\). Deildu svo með \(2a\).`, ut: r`\(\frac{${nf(2 * w)}}{2} = ${w}\). Pólarnir eru \(${nf(-u)} \pm ${co(w, "j")}\).`, mynd: splMynd([[-u, w], [-u, -w]], { max: 6 }) },
            { q: "Hvernig er svörunin við höggi?", o: ["Dempuð sveifla sem deyr út", "Sveifla sem vex", "Deyr út án sveiflu", "Jöfn sveifla sem deyr aldrei"], a: 0, h: r`Skoðaðu formerkið á \(\sigma\) og hvort \(\omega\) er núll.`, ut: "Raunhlutinn er neikvæður og þverhlutinn ekki núll." }
          ], lok: r`Pólar: \(${nf(-u)} \pm ${co(w, "j")}\). Kerfið er stöðugt og sveiflast með tíðninni ${w} rad/s á meðan það róast.`, pl: { f: t => E(-u * t) * Math.sin(w * t), xmax: 5 / u, yl: "kippsvörun" } }; }
      const p1 = R(1, 4), p2 = p1 + R(1, 4), ost = P([false, true]), q1 = ost ? -p1 : p1; b = q1 + p2; c = q1 * p2; const DD = b * b - 4 * c;
      return { t: "Hvernig hagar þetta kerfi sér?", s: r`Kerfi hefur yfirfærslufallið \[ G(s) = \frac{1}{${pol2(1, b, c)}} \] Finndu pólana og segðu hvort kerfið er stöðugt.`, mynd: splMynd([], { max: 8, d: 2 }),
        skref: [
          { q: r`Settu nefnarann jafnan núlli. Reiknaðu \(b^2 - 4ac\).`, l: r`\(b^2 - 4ac\)`, a: DD, h: [r`\(a = 1\), \(b = ${b}\), \(c = ${nf(c)}\).`, r`\(${b}^2 - 4\cdot(${nf(c)})\)`], ut: r`\(${b * b} ${c < 0 ? "+" : "-"} ${Math.abs(4 * c)} = ${nf(DD)}\). Talan er jákvæð, svo pólarnir eru tvær rauntölur.` },
          { q: "Hver er rótin af þeirri tölu?", l: r`\(\sqrt{b^2 - 4ac}\)`, a: rot(DD), h: "Notaðu √-takkann.", ut: r`\(\sqrt{${DD}} = ${nf(rot(DD))}\).` },
          { q: "Reiknaðu pólinn með plúsmerkinu.", l: r`\(p_1\)`, a: -q1, h: r`\(\frac{-${b} + ${nf(rot(DD))}}{2}\)`, ut: r`\(p_1 = ${nf(-q1)}\).` },
          { q: "Reiknaðu pólinn með mínusmerkinu.", l: r`\(p_2\)`, a: -p2, h: r`\(\frac{-${b} - ${nf(rot(DD))}}{2}\)`, ut: r`\(p_2 = ${nf(-p2)}\).`, mynd: splMynd([[-q1, 0], [-p2, 0]], { max: 8, d: 2 }) },
          { q: "Er kerfið stöðugt?", o: ["Já, báðir pólarnir eru vinstra megin", "Nei, annar póllinn er hægra megin"], a: ost ? 1 : 0, h: "Skoðaðu formerki beggja pólanna.", ut: ost ? r`Liðurinn \(e^{${p1 === 1 ? "" : p1}t}\) vex endalaust.` : "Báðir liðirnir deyja út.", ov: { 0: "Skoðaðu formerkin aftur. Er einhver póll jákvæður?", 1: "Báðir pólarnir eru neikvæðir. Hvorum megin eru þeir þá?" } }
        ], lok: r`Nefnarinn þáttast í \((${pol1(1, q1)})(${pol1(1, p2)})\). Kerfið er <b>${ost ? "óstöðugt" : "stöðugt"}</b>.` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Pólar: settu <b>nefnarann</b> = 0.</p>\[ s = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \]<ul><li>Undir rót &gt; 0: tveir rauntölupólar, engin sveifla.</li><li>Undir rót = 0: tvöfaldur póll.</li><li>Undir rót &lt; 0: \(\sigma \pm j\omega\), sveifla.</li></ul><p>Stöðugt ef allir pólar hafa neikvæðan raunhluta.</p>`, gen: [
      { id: "rauntolu", n: "Rauntölupólar", make() { const p1 = R(1, 5), p2 = p1 + R(1, 5), A = P([1, 1, 2]), b = A * (p1 + p2), c = A * p1 * p2, K = R(1, 9), d = b * b - 4 * A * c; return { t: "Finndu báða pólana", s: r`\[ G(s) = \frac{${K}}{${pol2(A, b, c)}} \]`, f: [{ l: "Póllinn nær núlli", a: -p1 }, { l: "Póllinn fjær núlli", a: -p2 }], h: ["Settu nefnarann jafnan núlli og notaðu rótarformúluna.", r`\(a = ${A}\), \(b = ${b}\), \(c = ${c}\). Undir rótinni: \(${b}^2 - 4\cdot ${A}\cdot ${c} = ${d}\).`], sol: [r`\(${pol2(A, b, c)} = 0\)`, r`\(s = \frac{-${b} \pm \sqrt{${d}}}{${2 * A}} = \frac{-${b} \pm ${nf(rot(d))}}{${2 * A}}\)`, r`Plús gefur \(${-p1}\), mínus gefur \(${-p2}\). Báðir eru neikvæðir, svo kerfið er stöðugt.`] }; } },
      { id: "tvinn", n: "Tvinntölupólar", make() { const u = R(1, 5), w = R(1, 6), A = P([1, 1, 2]), b = 2 * u * A, c = A * (u * u + w * w), d = b * b - 4 * A * c; return { t: "Finndu raunhluta og þverhluta", s: r`Pólarnir eru \(\sigma \pm j\omega\). \[ G(s) = \frac{${R(1, 9)}}{${pol2(A, b, c)}} \]`, f: [{ l: r`\(\sigma\)`, a: -u }, { l: r`\(\omega\) (jákvæð tala)`, a: w, u: "rad/s" }], h: [r`\(\sigma = \frac{-b}{2a}\)`, r`Undir rótinni: \(${b}^2 - 4\cdot ${A}\cdot ${c} = ${nf(d)}\). Rótin er \(${nf(rot(-d))}j\).`], sol: [r`\(s = \frac{-${b} \pm \sqrt{${nf(d)}}}{${2 * A}}\)`, r`\(\sqrt{${nf(d)}} = ${nf(rot(-d))}\,j\)`, r`\(s = ${-u} \pm ${co(w, "j")}\)`] }; } },
      { id: "stodugt", n: "Stöðugt eða ekki?", make() { const V = P([[r`\frac{1}{2s^2 - 4s + 13}`, 1, "Dæmi 12.5.1 (f). Miðstuðullinn er neikvæður, svo raunhluti pólanna er \\(\\frac{+4}{2\\cdot 2} = +1\\)."], [r`\frac{3}{s}`, 2, "Dæmi 12.5.1 (g). Eini póllinn er \\(s = 0\\)."], [r`\frac{1}{s(s+1)}`, 2, "Dæmi 12.5.1 (h). Pólarnir eru \\(0\\) og \\(-1\\). Sá í núllpunktinum deyr ekki út."], [r`\frac{4}{s^3 + 4s}`, 2, "Dæmi 12.5.1 (i). Nefnarinn er \\(s(s^2 + 4)\\), svo pólarnir eru \\(0\\) og \\(\\pm 2j\\)."], [r`\frac{1}{2s + 5}`, 0, "Dæmi 12.5.1 (b). \\(2s + 5 = 0\\) gefur \\(s = -2{,}5\\)."], [r`\frac{3}{s^2 + 9s + 14}`, 0, "Dæmi 12.5.1 (j). Pólarnir eru \\(-2\\) og \\(-7\\)."], [r`\frac{s - 4}{s^2 + 4s + 4}`, 0, "Pólarnir eru báðir \\(-2\\). Mínusinn í teljaranum breytir engu um stöðugleika."], [r`\frac{5}{(s+3)(s-2)}`, 1, "Pólarnir eru \\(-3\\) og \\(+2\\)."]]); return { t: "Er kerfið stöðugt?", s: r`\[ G(s) = ${V[0]} \]`, mc: { q: "Hvar eru pólarnir?", o: ["Allir vinstra megin: stöðugt", "Að minnsta kosti einn hægra megin: óstöðugt", r`Enginn hægra megin, en að minnsta kosti einn á \(j\omega\)-ásnum: deyr ekki út`], a: V[1], fast: 1 }, h: ["Horfðu bara á nefnarann. Þáttaðu hann ef þú getur.", "Finndu raunhluta hvers póls og skoðaðu formerkið."], sol: ["Settu nefnarann jafnan núlli og finndu ræturnar.", V[2], ["Allir pólar hafa neikvæðan raunhluta. Stöðugt.", "Póll með jákvæðan raunhluta gefur lið sem vex. Óstöðugt.", "Póll á ásnum gefur lið sem deyr aldrei út. Kerfið nær ekki aftur í fyrra jafnvægi."][V[1]]] }; } }
    ] }
  ]
};

/* ---------- lexía 2: fyrsta gerð ---------- */
const bolli = (p, t, y) => { const h = Math.min(1, Math.max(0, y) / 12); return D.tankur(250, 40, 150, 170, h) + D.lina(250, 210 - 170 * Math.min(1, p.K * p.h / 12), 420, 210 - 170 * Math.min(1, p.K * p.h / 12), { c: "var(--red)", dash: "5 5" }) + D.txt(426, 215 - 170 * Math.min(1, p.K * p.h / 12), "jafnvægi", { a: "start", s: 14, c: "var(--red)" }) + D.leid("M120,30H290V44", { w: 8, c: "var(--grid)" }) + (t > 0 ? D.lina(290, 46, 290, 210 - 170 * h, { c: "var(--acc)", w: 1.5 + p.h }) : "") + D.txt(120, 62, "u = " + nf(p.h), { a: "start", c: "var(--acc)" }) + D.leid("M400,200H520V222", { w: 8, c: "var(--grid)" }) + (h > 0.01 ? D.lina(520, 224, 520, 246, { c: "var(--acc)", w: 1 + 6 * h }) : "") + D.txt(325, 234, "y = " + nf(+y.toFixed(2))); };
const lFyrsta = {
  id: "fyrsta-gerd", n: "Fyrsta gerð", titill: "Fyrsta gerð: K og τ", inn: "Tankur, heitur bolli og rafþéttir haga sér eins. Tvær tölur segja allt: hvar það endar og hversu hratt það kemst þangað.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvær tölur sem lýsa öllu</h2>
<p>Kerfi er af <b>fyrstu gerð</b> ef hæsta veldi af \(s\) í nefnaranum er 1. Við skrifum það alltaf á sama formi:</p>
\[ G(s) = \frac{K}{\tau s + 1} \]
<ul><li>\(K\) er [[jafnvægisgildið|Gildið sem úttakið endar í þegar inntakið er einingaþrep. Glærurnar kalla K líka mögnun.]]: hvar úttakið endar þegar inntakið hoppar úr 0 í 1.</li><li>\(\tau\) er [[tímastuðullinn|Grískur stafur, borinn fram „tá“. Eining hans er sekúndur.]]: hversu lengi kerfið er á leiðinni.</li></ul>
<div class="ath"><b>Gildran</b>Þú mátt aðeins lesa \(K\) og \(\tau\) af forminu þegar talan aftast í nefnaranum er nákvæmlega <b>1</b>. Ef hún er önnur deilirðu fyrst með henni uppi og niðri.</div>` },
    { t: "syni", n: "Hvaðan kemur þrepasvörunin?", s: r`Leiddu út \(y(t)\) fyrir \(y' + a\,y = b\,u\) þegar \(u\) er einingaþrep og \(y(0) = 0\). (Hefti, jöfnur 12.1 til 12.9.)`,
      skref: [
        { h: "Laplace-varpaðu báðum hliðum", e: r`\(y'\) verður \(sY(s)\) af því að \(y(0) = 0\): \[ sY(s) + aY(s) = bU(s) \]`, af: "Afleiða í tíma verður margföldun með s. Þá verður diffurjafnan að venjulegri algebru." },
        { h: "Taktu Y út fyrir sviga og deildu", e: r`\[ (s + a)\,Y(s) = b\,U(s) \quad\Rightarrow\quad G(s) = \frac{Y(s)}{U(s)} = \frac{b}{s + a} \]`, af: "Við deilum báðum hliðum með (s + a) og með U(s). Úttak deilt með inntaki er yfirfærslufallið." },
        { h: "Komdu því á staðalform", e: r`Deildu með \(a\) uppi og niðri: \[ G(s) = \frac{b/a}{\frac{1}{a}s + 1} \quad\Rightarrow\quad K = \frac{b}{a},\quad \tau = \frac{1}{a} \]`, af: "Brot breytist ekki þótt deilt sé með sömu tölu uppi og niðri. Nú stendur 1 aftast í nefnaranum." },
        { h: "Settu inn einingaþrepið", e: r`\(U(s) = \frac{1}{s}\), svo \[ Y(s) = G(s)\,U(s) = \frac{b}{s\,(s + a)} \]`, af: "Þrepafallið hefur vörpunina 1/s." },
        { h: "Skiptu í stofnbrot", e: r`Skrifaðu \(\frac{b}{s(s+a)} = \frac{A}{s} + \frac{B}{s+a}\). Hyldu \(s\) og settu \(s = 0\): \(A = \frac{b}{a}\). Hyldu \((s+a)\) og settu \(s = -a\): \(B = \frac{b}{-a} = -\frac{b}{a}\). \[ Y(s) = \frac{b/a}{s} - \frac{b/a}{s + a} \]`, af: "Hvort brotið um sig er í Laplace-töflunni. Upphaflega brotið er það ekki svona beint." },
        { h: "Varpaðu til baka", e: r`\(\frac{1}{s} \to 1\) og \(\frac{1}{s+a} \to e^{-at}\): \[ y(t) = \frac{b}{a}\left(1 - e^{-at}\right) = K\left(1 - e^{-t/\tau}\right) \]`, af: "a er það sama og 1/τ, svo −at er −t/τ." }
      ],
      svar: r`\[ y(t) = K\left(1 - e^{-t/\tau}\right) \] Fyrri liðurinn, \(K\), er sístæða svörunin. Seinni liðurinn, \(-K e^{-t/\tau}\), er svipula svörunin og hann deyr út.`, pl: { f: fyrsta(0, 1, 1), xmax: 6, yref: 1, yrefl: "K =", marks: [{ x: 1, l: "τ" }, { x: 4, l: "4τ" }], yl: "y/K", xl: "t/τ" } },
    { t: "txt", h: r`<h2>63% og 4τ</h2><p>Settu \(t = \tau\) í svarið. Þá er veldisvísirinn \(-\frac{\tau}{\tau} = -1\):</p>
\[ y(\tau) = K\left(1 - e^{-1}\right) = K(1 - 0{,}368) = 0{,}632\,K \]
<p>Eftir einn tímastuðul er kerfið alltaf komið 63% af leiðinni, sama hvert \(K\) er.</p>
<div class="ex"><b>Svona slærðu þetta inn á vasareikni</b>Fyrir \(1 - e^{-1}\): ýttu á <b>1</b> <b>−</b> <b>SHIFT</b> <b>ln</b> (það er \(e^x\)) <b>(</b> <b>(−)</b> <b>1</b> <b>)</b> <b>=</b>. Þú átt að fá 0,632. Notaðu mínustakkann fyrir neikvæðar tölur, \((-)\), í veldinu og hafðu allt veldið í sviga.</div>` },
    { t: "mynd", svg: mynd63, l: r`Eftir \(\tau, 2\tau, 3\tau, 4\tau, 5\tau\) er svörunin komin 63%, 86%, 95%, 98% og 99% af leiðinni (tafla 12.1 í hefti). Í reynd segjum við að jafnvægi sé náð eftir \(4\tau\).` },
    { t: "syni", n: "Lesa K og τ úr yfirfærslufalli", s: r`Dæmi 12.5.1 (b) í hefti, og líka lokapróf 2025. Finndu jafnvægisgildi, tímastuðul og hvenær áhrif svipulu svörunarinnar eru orðin hverfandi. \[ G(s) = \frac{1}{2s + 5} \]`,
      skref: [
        { h: "Hvaða gerð er þetta?", e: r`Hæsta veldi af \(s\) er 1, svo kerfið er af fyrstu gerð.`, af: "Þá vitum við að það eru engin ωₙ, ξ eða yfirskot. Bara K og τ." },
        { h: "Deildu með tölunni aftast", e: r`Talan aftast er 5. Deildu með 5 uppi og niðri: \[ G(s) = \frac{1/5}{\frac{2s}{5} + \frac{5}{5}} = \frac{0{,}2}{0{,}4s + 1} \]`, af: "Við þurfum 1 aftast til að geta borið saman við K/(τs + 1)." },
        { h: "Berðu saman lið fyrir lið", e: r`\[ \frac{0{,}2}{0{,}4s + 1} \quad\text{og}\quad \frac{K}{\tau s + 1} \] Uppi: \(K = 0{,}2\). Fyrir framan \(s\): \(\tau = 0{,}4\) s.`, af: "Tvö brot á sama formi eru eins ef samsvarandi tölur eru eins." },
        { h: "Finndu 4τ", e: r`\(4\tau = 4 \cdot 0{,}4 = 1{,}6\) s.`, af: "Þá eru 98% leiðarinnar búin og svipula svörunin orðin hverfandi." },
        { h: "Prófaðu K með s = 0", e: r`\(G(0) = \frac{1}{2\cdot 0 + 5} = \frac{1}{5} = 0{,}2\)`, af: r`Lokagildisreglan (Laplace-regla 9) segir að jafnvægisgildið við einingaþrepi sé \(G(0)\). Þetta er ókeypis prófun á svarinu.` }
      ], svar: r`\(K = 0{,}2\), \(\tau = 0{,}4\) s, jafnvægi eftir um 1,6 s. \[ y(t) = 0{,}2\left(1 - e^{-t/0{,}4}\right) \]`, pl: { f: fyrsta(0, 0.2, 0.4), xmax: 2.4, yref: 0.2, marks: [{ x: 0.4, l: "τ" }, { x: 1.6, l: "4τ" }], yl: "y" } },
    { t: "spurn", q: r`Hver er tímastuðull \(G(s) = \frac{6}{2s + 3}\)?`, o: [r`\(\tau = \frac{2}{3}\) s`, r`\(\tau = 2\) s`, r`\(\tau = \frac{3}{2}\) s`, r`\(\tau = \frac{1}{3}\) s`], a: 0, ut: r`Deilt með 3: \(\frac{2}{\frac{2}{3}s + 1}\). Þá er \(\tau = \frac{2}{3}\) s og \(K = 2\).`, ov: { 1: "Talan aftast í nefnaranum er 3 en ekki 1. Deildu fyrst með henni.", 2: r`Þú snerir brotinu við. \(\tau\) er talan fyrir framan \(s\) <i>eftir</i> að deilt er með 3.`, 3: r`Þú deildir 1 með 3, en það stendur 2 fyrir framan \(s\).` } },
    { t: "herma", n: "Stilltu K og τ", s: r`Tankurinn er kerfi af fyrstu gerð. Inntakið \(u\) hoppar úr 0 í \(h\) við \(t = 0\) og hæðin \(y\) fylgir á eftir.`, w: 640, h: 260,
      breytur: [{ k: "K", n: r`Mögnun \(K\)`, min: 0.5, max: 4, step: 0.5, v: 2 }, { k: "tau", n: r`Tímastuðull \(\tau\)`, min: 0.5, max: 5, step: 0.5, v: 2, u: "s" }, { k: "h", n: r`Hæð þreps \(h\)`, min: 1, max: 3, step: 0.5, v: 1 }],
      tmax: 20, svorun: p => fyrsta(0, p.K * p.h, p.tau), teikna: bolli,
      jafna: p => r`\( G(s) = \frac{${nf(p.K)}}{${co(p.tau, "s")} + 1}, \qquad y(t) = ${nf(p.K * p.h)}\left(1 - e^{-t/${nf(p.tau)}}\right) \)`,
      graf: p => ({ yl: "y", yref: p.K * p.h, ymin: 0, ymax: 13, marks: [{ x: p.tau, l: "τ" }, { x: 4 * p.tau, l: "4τ" }] }),
      maelar: p => [{ l: r`Jafnvægisgildi \(K\,h\)`, v: p.K * p.h }, { l: r`Gildi eftir \(\tau\)`, v: 0.6321 * p.K * p.h }, { l: r`Jafnvægi eftir \(4\tau\)`, v: 4 * p.tau, u: "s" }],
      verkefni: [
        { q: "Láttu kerfið ná jafnvægi á nákvæmlega 4 s.", ok: p => p.tau === 1, ut: r`\(4\tau = 4\) gefur \(\tau = 1\) s. Hvorki \(K\) né \(h\) hefur áhrif á tímann.` },
        { q: r`Láttu hæðina enda í 6 með þrep af hæð \(h = 1{,}5\).`, ok: p => p.h === 1.5 && p.K === 4, ut: r`Lokagildið er \(K\,h\), svo \(K = \frac{6}{1{,}5} = 4\).` },
        { q: r`Láttu \(y\) vera um það bil 2,5 nákvæmlega 3 s eftir þrepið.`, ok: p => Math.abs(p.K * p.h * (1 - E(-3 / p.tau)) - 2.5) < 0.08, ut: r`Ein leið er \(\tau = 3\) s og \(K h = 4\), því \(0{,}632 \cdot 4 = 2{,}53\). Það eru fleiri lausnir.` }
      ] },
    { t: "leid", id: "f1", n: "Frá diffurjöfnu að svörun", make() {
      const c = P([2, 4, 5, 8, 10]), tau = P([0.5, 1.5, 2, 2.5, 3]), K = P([0.5, 2, 3, 4]), a = c * tau, b = K * c, t1 = P([1, 2, 3]) * tau / 2;
      return { t: "Gerðu grein fyrir svörun við einingaþrepi", s: r`Eins og lokapróf 2025, sp. 1, með öðrum tölum. Kerfi er lýst með \[ ${co(a, "y'")} ${sg(c, "y")} = ${co(b, "u")}, \qquad y(0) = 0 \]`,
        skref: [
          { q: r`Laplace-varpaðu jöfnunni og finndu \(G(s) = \frac{Y(s)}{U(s)}\).`, vars: ["s"], uttr: `${b}/(${a}*s+${c})`, tex: r`\frac{${nf(b)}}{${pol1(a, c)}}`, fyrir: r`\(G(s) =\)`, h: [r`\(y'\) verður \(sY\), \(y\) verður \(Y\) og \(u\) verður \(U\).`, r`\((${pol1(a, c)})\,Y = ${co(b, "U")}\). Deildu báðum hliðum með sviganum og með \(U\).`], ut: r`\(G(s) = \frac{${nf(b)}}{${pol1(a, c)}}\).` },
          { q: "Með hvaða tölu deilirðu uppi og niðri til að fá 1 aftast í nefnarann?", l: "Talan", a: c, h: "Skoðaðu fastaliðinn í nefnaranum.", ut: r`\(\frac{${nf(c)}}{${nf(c)}} = 1\).` },
          { q: "Hvert er jafnvægisgildið?", l: r`\(K\)`, a: K, h: r`Teljarinn verður \(\frac{${nf(b)}}{${nf(c)}}\).`, ut: r`\(K = \frac{${nf(b)}}{${nf(c)}} = ${nf(K)}\). Prófun: \(G(0)\) gefur sömu tölu.` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: tau, u: "s", h: r`Talan fyrir framan \(s\) eftir deilinguna: \(\frac{${nf(a)}}{${nf(c)}}\).`, ut: r`\(\tau = \frac{${nf(a)}}{${nf(c)}} = ${nf(tau)}\) s.` },
          { q: r`Hvert er úttakið við \(t = ${nf(t1)}\) s?`, l: r`\(y(${nf(t1)})\)`, a: K * (1 - E(-t1 / tau)), h: [r`Notaðu \(y(t) = K(1 - e^{-t/\tau})\).`, r`Veldisvísirinn er \(-\frac{${nf(t1)}}{${nf(tau)}} = ${nf(-t1 / tau)}\).`, r`\(e^{${nf(-t1 / tau)}} = ${nf(E(-t1 / tau))}\).`], ut: r`\(${nf(K)}\cdot(1 - ${nf(E(-t1 / tau))}) = ${nf(K * (1 - E(-t1 / tau)))}\).` },
          { q: "Hvenær telst jafnvægi náð?", l: r`\(4\tau\)`, a: 4 * tau, u: "s", h: r`\(4 \cdot ${nf(tau)}\)`, ut: "Þá eru 98% leiðarinnar búin." },
          { q: "Prófið spyr líka um dempunarhlutfall, náttúrulega tíðni og yfirskot „ef við á“. Hvað skrifarðu?", o: ["Á ekki við: kerfið er af fyrstu gerð og hefur ekkert yfirskot", "Dempunarhlutfallið er 0", "Dempunarhlutfallið er 1"], a: 0, ut: "Þessar stærðir eru aðeins skilgreindar fyrir aðra gerð. Skrifaðu setninguna á prófinu, þá sést að þú vissir það.", ov: { 1: r`\(\xi = 0\) lýsir annarrar gerðar kerfi sem sveiflast endalaust.`, 2: r`\(\xi = 1\) lýsir annarrar gerðar kerfi með tvöfaldan pól. Hér er bara einn póll.` } }
        ], lok: r`\[ y(t) = ${nf(K)}\left(1 - e^{-t/${nf(tau)}}\right) \]`, pl: { f: fyrsta(0, K, tau), xmax: 6 * tau, yref: K, marks: [{ x: tau, l: "τ" }, { x: 4 * tau, l: "4τ" }], yl: "y" } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ G(s) = \frac{K}{\tau s + 1} \]\[ y(t) = K\left(1 - e^{-t/\tau}\right) \]<p>\(y(\tau) = 0{,}63K\) og \(y(4\tau) = 0{,}98K\).</p><p>Prófaðu alltaf: \(K = G(0)\).</p><p>Til að losna við \(e\) tekurðu \(\ln\) af báðum hliðum: \(\ln(e^{x}) = x\).</p>`, gen: [
      { id: "ktau", n: "K og τ", make() { const c = P([2, 4, 5, 10, 20]), tau = P([0.1, 0.2, 0.4, 0.5, 1.5, 2.5, 3]), K = P([0.2, 0.5, 1.5, 2, 3, 5]); return { t: "Lestu K og τ", s: r`\[ G(s) = \frac{${nf(K * c)}}{${pol1(+(tau * c).toFixed(6), c)}} \] Finndu jafnvægisgildi við einingaþrepi, tímastuðul og tímann þar til jafnvægi er náð.`, f: [{ l: r`\(K\)`, a: K }, { l: r`\(\tau\)`, a: tau, u: "s" }, { l: r`\(4\tau\)`, a: 4 * tau, u: "s" }], h: [`Talan aftast í nefnaranum er ${nf(c)}. Hún þarf að verða 1.`, r`Deildu öllu með ${nf(c)}: teljaranum, stuðlinum við \(s\) og fastanum.`], sol: [r`Deilt með ${nf(c)}: \(G(s) = \frac{${nf(K)}}{${co(tau, "s")} + 1}\)`, r`\(K = ${nf(K)}\) og \(\tau = ${nf(tau)}\) s`, r`\(4\tau = ${nf(4 * tau)}\) s. Prófun: \(G(0) = \frac{${nf(K * c)}}{${nf(c)}} = ${nf(K)}\).`], pl: { f: fyrsta(0, K, tau), xmax: 6 * tau, yref: K, marks: [{ x: tau, l: "τ" }], yl: "y" } }; } },
      { id: "gildi", n: "Gildi á tíma t", make() { const K = P([2, 4, 5, 10, 20]), tau = P([0.5, 2, 4, 5, 10]), q = P([0.5, 1.5, 2, 2.5, 3]), t = q * tau; return { t: "Hvar er úttakið statt?", s: r`Kerfið \(G(s) = \frac{${K}}{${co(tau, "s")} + 1}\) fær einingaþrep við \(t = 0\). Hvert er úttakið við \(t = ${nf(t)}\) s og hversu mörg prósent af leiðinni er það komið?`, f: [{ l: r`\(y(${nf(t)})\)`, a: K * (1 - E(-q)) }, { l: "Hlutfall af jafnvægisgildi", a: 100 * (1 - E(-q)), u: "%" }], h: [r`\(y(t) = K(1 - e^{-t/\tau})\) með \(K = ${K}\) og \(\tau = ${nf(tau)}\) s.`, r`\(\frac{t}{\tau} = \frac{${nf(t)}}{${nf(tau)}} = ${nf(q)}\)`], sol: [r`Veldisvísir: \(-\frac{${nf(t)}}{${nf(tau)}} = ${nf(-q)}\)`, r`\(e^{${nf(-q)}} = ${nf(E(-q))}\)`, r`\(1 - ${nf(E(-q))} = ${nf(1 - E(-q))}\), það er ${nf(100 * (1 - E(-q)))}%`, r`\(y = ${K}\cdot ${nf(1 - E(-q))} = ${nf(K * (1 - E(-q)))}\)`], pl: { f: fyrsta(0, K, tau), xmax: 6 * tau, yref: K, marks: [{ x: t, l: "t = " + nf(t) }], yl: "y" } }; } },
      { id: "timi", n: "Hvenær nær y gildi?", make() { const K = P([2, 4, 5, 10]), tau = P([0.5, 2, 3, 5, 20]), q = P([0.25, 0.5, 0.75, 0.8, 0.9]), t = -tau * Math.log(1 - q); return { t: "Hvenær kemst úttakið þangað?", s: r`Kerfið \(G(s) = \frac{${K}}{${co(tau, "s")} + 1}\) fær einingaþrep. Hvenær er \(y = ${nf(K * q)}\)?`, f: [{ l: r`\(t\)`, a: t, u: "s" }], h: [r`Settu \(${nf(K * q)} = ${K}(1 - e^{-t/${nf(tau)}})\) og einangraðu \(e\)-liðinn.`, r`\(e^{-t/${nf(tau)}} = 1 - ${nf(q)} = ${nf(1 - q)}\)`, r`Taktu \(\ln\) af báðum hliðum.`], sol: [r`Deildu með \(${K}\): \(${nf(q)} = 1 - e^{-t/${nf(tau)}}\)`, r`Færðu yfir: \(e^{-t/${nf(tau)}} = ${nf(1 - q)}\)`, r`Taktu \(\ln\): \(-\frac{t}{${nf(tau)}} = \ln(${nf(1 - q)}) = ${nf(Math.log(1 - q))}\)`, r`Margfaldaðu með \(-${nf(tau)}\): \(t = ${nf(t)}\) s`], pl: { f: fyrsta(0, K, tau), xmax: 6 * tau, yref: K, marks: [{ x: t, l: "t = " + nf(t) }], hmarks: [{ y: K * q, l: nf(K * q) }], yl: "y" } }; } }
    ] }
  ]
};

/* ---------- lexía 3: stærra þrep og flái ---------- */
const bill = (x, y, c, s) => `<rect x="${x.toFixed(1)}" y="${y}" width="58" height="20" rx="6" fill="${c}"/><path d="M${(x + 11).toFixed(1)},${y}L${(x + 19).toFixed(1)},${y - 13}H${(x + 38).toFixed(1)}L${(x + 47).toFixed(1)},${y}Z" fill="${c}"/>` + D.hringur(x + 14, y + 21, 6, { fill: "var(--paper)" }) + D.hringur(x + 44, y + 21, 6, { fill: "var(--paper)" }) + (s ? D.txt(x + 29, y - 20, s, { c, b: 1, s: 14 }) : "");
const lThrep = {
  id: "threp-og-flai", n: "Stærra þrep og flái", titill: "Þegar inntakið er ekki einingaþrep", inn: "Raunveruleg kerfi byrja sjaldnast í núlli og inntakið hoppar sjaldnast um nákvæmlega einn. Það þarf bara eina margföldun og eina samlagningu í viðbót.",
  blokkir: [
    { t: "txt", h: r`<h2>Þrep af hæð h</h2>
<p>Kerfin okkar eru [[línuleg|Línulegt kerfi: ef þú tvöfaldar inntakið tvöfaldast úttakið. Tímarnir breytast ekki.]]. Ef inntakið hoppar um \(h\) í staðinn fyrir 1 margfaldast allt úttakið með \(h\):</p>
\[ y(t) = K\,h\left(1 - e^{-t/\tau}\right) \]
<p>Lokagildið verður \(K\,h\). Tímastuðullinn er óbreyttur. Yfirskot í <b>prósentum</b> er líka óbreytt.</p>
<h2>Þegar kerfið byrjar ekki í núlli</h2>
<p>Hugsaðu um <b>breytinguna</b>. Kerfið var í jafnvægi í \(y_0\). Inntakið breytist um \(\Delta u\). Þá breytist úttakið að lokum um \(\Delta y = K\,\Delta u\) og ferillinn er</p>
\[ y(t) = y_0 + \Delta y\left(1 - e^{-t/\tau}\right) \]
<p>Glærurnar orða þetta svona: ef \(K > 1\) er breytingin á úttakinu stærri en breytingin á inntakinu, og minni ef \(K < 1\).</p>` },
    { t: "syni", n: "Tankur í jafnvægi fær meira vatn", s: r`Lokapróf 2024, sp. 2 (B). Tankur með botnflöt \(A = 30\) m² og viðnám \(R = 15\) s/m² er í jafnvægi í \(h_0 = 3\) m. Innflæðið er skyndilega aukið um \(0{,}05\) m³/s. Hver verður nýja jafnvægishæðin og hvenær er henni náð? Jafnan er \(A\,h' + \frac{1}{R}h = q_1\).`, mynd: D.mynd(640, 230, D.tankur(230, 40, 170, 150, 0.6) + D.or(150, 30, 255, 30, "q_1", {}) + D.lina(230, 100, 150, 100, { c: "var(--mute)", dash: "4 4", w: 1.5 }) + D.txt(142, 105, "h_0 = 3 m", { a: "end" }) + D.or(400, 180, 500, 180, "q_2") + D.txt(315, 215, "A = 30 m²", { s: 14 }) + D.txt(450, 205, "R", { s: 14 }), "Tankur með innflæði q1 og útflæði q2 um þrengingu"),
      skref: [
        { h: "Finndu yfirfærslufallið", e: r`Laplace: \(A s H + \frac{1}{R} H = Q_1\). Margfaldaðu allt með \(R\): \((ARs + 1)H = R\,Q_1\). \[ G(s) = \frac{H(s)}{Q_1(s)} = \frac{R}{ARs + 1} \]`, af: "Með því að margfalda með R fæst 1 aftast í nefnaranum. Þá má lesa K og τ beint." },
        { h: "Lestu K og τ", e: r`\(K = R = 15\) s/m² og \(\tau = AR = 30 \cdot 15 = 450\) s.`, af: "Eining τ: m² · s/m² = s. Það stemmir." },
        { h: "Finndu breytinguna á hæðinni", e: r`\(\Delta h = K\,\Delta q = 15 \cdot 0{,}05 = 0{,}75\) m`, af: "Þrepið er 0,05 en ekki 1, svo við margföldum með því." },
        { h: "Leggðu við upphafsstöðuna", e: r`\(h_\infty = h_0 + \Delta h = 3 + 0{,}75 = 3{,}75\) m`, af: "Jafnan lýsir breytingum út frá jafnvæginu í 3 m. Tankurinn var ekki tómur." },
        { h: "Finndu tímann", e: r`\(4\tau = 4 \cdot 450 = 1800\) s, það er \(\frac{1800}{60} = 30\) mínútur.`, af: "4τ gildir óháð því hve stórt þrepið er." }
      ], svar: r`Ný jafnvægishæð er 3,75 m og henni er náð eftir um 1800 s (30 mín). \[ h(t) = 3 + 0{,}75\left(1 - e^{-t/450}\right) \]`, pl: { f: fyrsta(3, 3.75, 450), xmax: 2700, ymin: 2.8, ymax: 3.9, yref: 3.75, marks: [{ x: 450, l: "τ" }, { x: 1800, l: "4τ" }], yl: "h [m]" } },
    { t: "spurn", q: r`Þú tvöfaldar hæð þrepsins. Hvað gerist við tímann sem tekur að ná jafnvægi?`, o: ["Hann breytist ekki", "Hann tvöfaldast", "Hann helmingast"], a: 0, ut: r`Úttakið fer tvöfalt lengra en líka tvöfalt hraðar. Tíminn er \(4\tau\) og \(\tau\) er eiginleiki kerfisins, ekki inntaksins.`, ov: { 1: "Vegalengdin tvöfaldast, en hraðinn á leiðinni tvöfaldast líka. Hvað segir formúlan um τ?", 2: r`Skoðaðu \(y(t) = Kh(1 - e^{-t/\tau})\). Er \(h\) í veldisvísinum?` } },
    { t: "leid", id: "threp", n: "Breyting úr jafnvægi", make() {
      const T0 = P([10, 15, 20]), dT = P([5, 10, 20]), K = 1, V = P([2, 4, 5]), Q = P([0.002, 0.004, 0.005]), tau = V / Q, T1 = T0 + dT, tt = tau * P([0.5, 1.5, 2]);
      return { t: "Heitara vatn rennur í tank", s: r`Byggt á sp. 3 í könnun 2020. Einangraður tankur er fullur af vatni, rúmmál \(Ah = ${V}\) m³, og vatnið er \(${T0}\) °C. Rennslið er \(Q = ${nf(Q)}\) m³/s inn og út. Við \(t = 0\) hækkar hitinn á innstreyminu úr \(${T0}\) í \(${T1}\) °C. \[ T_2' + \frac{Q}{Ah}T_2 = \frac{Q}{Ah}T_1 \]`, mynd: D.mynd(640, 220, D.tankur(230, 40, 180, 140, 0.8) + D.or(130, 30, 260, 30, "Q, T_1") + D.or(410, 165, 520, 165, "Q, T_2") + D.txt(320, 130, "Ah = " + V + " m³") + D.txt(320, 155, "T_2(0) = " + T0 + " °C"), "Tankur með innstreymi og útstreymi"),
        skref: [
          { q: r`Hvert er \(\frac{Q}{Ah}\)?`, l: r`\(\frac{Q}{Ah}\)`, a: Q / V, u: "1/s", h: `Deildu ${nf(Q)} með ${V}.`, ut: r`\(\frac{${nf(Q)}}{${V}} = ${nf(Q / V)}\) 1/s. Þetta er \(a\) í \(y' + ay = bu\).` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: tau, u: "s", h: r`\(\tau = \frac{1}{a} = \frac{Ah}{Q}\)`, ut: r`\(\tau = \frac{${V}}{${nf(Q)}} = ${nf(tau)}\) s.` },
          { q: r`Hver er mögnunin \(K = \frac{b}{a}\)?`, l: r`\(K\)`, a: K, h: r`Hér er \(b = a = \frac{Q}{Ah}\).`, ut: r`\(K = 1\). Ef innstreymið hitnar um 1 gráðu hitnar tankurinn að lokum um 1 gráðu.` },
          { q: r`Hversu mikið breytist inntakið, \(\Delta u\)?`, l: r`\(\Delta T_1\)`, a: dT, u: "°C", h: `Úr ${T0} í ${T1}.`, ut: "Við notum breytinguna, ekki gildið sjálft." },
          { q: "Hvert er nýja jafnvægisgildið?", l: r`\(T_2\)`, a: T1, u: "°C", h: r`\(T_2(0) + K\,\Delta T_1\)`, ut: r`\(${T0} + 1\cdot ${dT} = ${T1}\) °C. Vatnið verður að lokum jafnheitt og það sem rennur inn.` },
          { q: r`Hver er hitinn við \(t = ${nf(tt)}\) s?`, l: r`\(T_2(${nf(tt)})\)`, a: T0 + dT * (1 - E(-tt / tau)), tol: 0.01, u: "°C", h: [r`\(T_2(t) = ${T0} + ${dT}(1 - e^{-t/${nf(tau)}})\)`, r`\(e^{${nf(-tt / tau)}} = ${nf(E(-tt / tau))}\)`], ut: r`\(${T0} + ${dT}\cdot ${nf(1 - E(-tt / tau))} = ${nf(T0 + dT * (1 - E(-tt / tau)))}\) °C.` }
        ], lok: r`\[ T_2(t) = ${T0} + ${dT}\left(1 - e^{-t/${nf(tau)}}\right) \]`, pl: { f: fyrsta(T0, T1, tau), xmax: 6 * tau, ymin: T0 - 1, ymax: T1 + dT * 0.15, yref: T1, marks: [{ x: tau, l: "τ" }, { x: 4 * tau, l: "4τ" }], yl: "T₂ [°C]" } };
    } },
    { t: "txt", h: r`<h2>Fláafall: inntak sem vex jafnt og þétt</h2><p>[[Fláafall|Á ensku ramp. Bein lína sem byrjar í núlli og hækkar með fastri hallatölu.]] er \(u(t) = a\,t\), þar sem \(a\) er hallatalan. Laplace-vörpunin er \(U(s) = \frac{a}{s^2}\). Hugsaðu um bíl sem á að elta annan bíl á jöfnum hraða \(a\).</p>` },
    { t: "syni", n: "Fyrsta gerð eltir flá", s: r`Finndu \(y(t)\) þegar \(G(s) = \frac{K}{\tau s + 1}\) fær inntakið \(u(t) = a\,t\).`,
      skref: [
        { h: "Margfaldaðu", e: r`\[ Y(s) = \frac{K}{\tau s + 1}\cdot\frac{a}{s^2} \]`, af: "Úttak er yfirfærslufall sinnum inntak." },
        { h: "Settu upp stofnbrot", e: r`\[ \frac{1}{s^2(\tau s + 1)} = \frac{A}{s^2} + \frac{B}{s} + \frac{C}{\tau s + 1} \] Margfaldaðu með \(s^2(\tau s + 1)\): \[ 1 = A(\tau s + 1) + B s(\tau s + 1) + C s^2 \]`, af: "Tvöfaldur póll í s = 0 þarf bæði 1/s² og 1/s. Við geymum Ka fyrir utan á meðan." },
        { h: "Finndu A, B og C", e: r`Fastaliður: \(1 = A\). <br>Stuðull við \(s\): \(0 = A\tau + B\), svo \(B = -\tau\). <br>Stuðull við \(s^2\): \(0 = B\tau + C\), svo \(C = \tau^2\).`, af: "Vinstri hliðin er bara talan 1, svo stuðlarnir við s og s² verða að vera núll hægra megin líka." },
        { h: "Varpaðu til baka", e: r`\(\frac{1}{s^2} \to t\), \(\frac{1}{s} \to 1\) og \(\frac{\tau^2}{\tau s + 1} = \frac{\tau}{s + 1/\tau} \to \tau e^{-t/\tau}\): \[ y(t) = K a\left(t - \tau + \tau e^{-t/\tau}\right) \]`, af: "Í síðasta liðnum deildum við með τ uppi og niðri til að fá töfluformið 1/(s + a)." },
        { h: "Skoðaðu hvað gerist eftir langan tíma", e: r`\(e^{-t/\tau} \to 0\), svo \(y(t) \to K a\,(t - \tau)\).`, af: "Það er sama línan og K·u(t), en færð um τ til hægri." }
      ], svar: r`Úttakið eltir inntakið með fastri <b>tímatöf</b> \(\tau\). Ef \(K = 1\) er bilið milli inntaks og úttaks \(a\,\tau\) þegar jafnvægi er náð.`, pl: { ferlar: [{ f: t => t, l: "inntak" }, { f: t => t - 1 + E(-t), l: "úttak" }], xmax: 5, yl: "K = 1, τ = 1 s, a = 1" } },
    { t: "herma", n: "Eltingarleikur", s: r`Fremri bíllinn (inntakið) ekur á jöfnum hraða \(a\). Aftari bíllinn (úttakið) er fyrstu gerðar kerfi með \(K = 1\). Hversu langt á eftir endar hann?`, w: 640, h: 150,
      breytur: [{ k: "a", n: r`Hraði \(a\)`, min: 1, max: 6, step: 0.5, v: 4, u: "m/s" }, { k: "tau", n: r`Tímastuðull \(\tau\)`, min: 0.25, max: 3, step: 0.25, v: 2, u: "s" }],
      tmax: 10, ferlar: [{ l: "inntak" }, { l: "úttak" }], svorun: p => t => [p.a * t, p.a * (t - p.tau + p.tau * E(-t / p.tau))],
      teikna: (p, t, v) => { const k = 470 / 60, x1 = 80 + v[0] * k, x2 = 15 + v[1] * k; return D.lina(0, 97, 640, 97, { c: "var(--mute)" }) + bill(x1, 70, "var(--acc)", "") + bill(x2, 70, "var(--l2)", "") + D.txt(x1 + 29, 46, "inntak", { s: 13, c: "var(--acc)" }) + D.txt(x2 + 29, 135, "úttak", { s: 13, c: "var(--l2)" }) + D.txt(320, 22, "bil: " + nf(+(v[0] - v[1]).toFixed(2)) + " m", { b: 1 }); },
      graf: () => ({ yl: "vegalengd [m]" }),
      maelar: p => [{ l: r`Bil í jafnvægi \(a\,\tau\)`, v: p.a * p.tau, u: "m" }, { l: r`Tímatöf`, v: p.tau, u: "s" }],
      verkefni: [
        { q: "Láttu bilið enda í nákvæmlega 3 m.", ok: p => Math.abs(p.a * p.tau - 3) < 1e-9, ut: r`Bilið er \(a\,\tau\). Til dæmis \(a = 3\) m/s og \(\tau = 1\) s.` },
        { q: "Hafðu hraðann 6 m/s en láttu bilið vera minna en 2 m.", ok: p => p.a === 6 && p.a * p.tau < 2, ut: r`\(\tau < \frac{2}{6} = 0{,}33\) s. Hraðara kerfi (minna \(\tau\)) eltir betur.` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Þrep af hæð \(h\): \(\Delta y = K\,h\).</p>\[ y(t) = y_0 + \Delta y\left(1 - e^{-t/\tau}\right) \]<p>Flái \(u = a t\):</p>\[ y(t) = K a\left(t - \tau + \tau e^{-t/\tau}\right) \]<p>\(\tau\) er sá sami í öllum tilvikum.</p>`, gen: [
      { id: "threph", n: "Þrep úr jafnvægi", make() { const A = P([2, 4, 10, 20, 30]), Rv = P([5, 10, 15, 20, 50]), dh = P([0.2, 0.25, 0.4, 0.5, 0.6]), h0 = P([1, 1.5, 2, 3]), dq = dh / Rv; return { t: "Ný vatnshæð", s: r`Tankur, \(A = ${A}\) m² og \(R = ${Rv}\) s/m², er í jafnvægi í \(${nf(h0)}\) m. Yfirfærslufallið frá innflæði til hæðar er \(\frac{R}{ARs + 1}\). Innflæðið er aukið um \(${nf(dq)}\) m³/s.`, f: [{ l: "Tímastuðull", a: A * Rv, u: "s" }, { l: "Ný jafnvægishæð", a: h0 + dh, u: "m", tol: 0.01 }, { l: "Jafnvægi náð eftir", a: 4 * A * Rv, u: "s" }], h: [r`\(\tau = AR\) og \(K = R\).`, r`Breytingin er \(\Delta h = R\,\Delta q = ${Rv}\cdot ${nf(dq)}\). Hún leggst við upphafshæðina.`], sol: [r`\(\tau = ${A}\cdot ${Rv} = ${nf(A * Rv)}\) s`, r`\(\Delta h = ${Rv}\cdot ${nf(dq)} = ${nf(dh)}\) m`, r`\(h_\infty = ${nf(h0)} + ${nf(dh)} = ${nf(h0 + dh)}\) m`, r`\(4\tau = ${nf(4 * A * Rv)}\) s`], pl: { f: fyrsta(h0, h0 + dh, A * Rv), xmax: 6 * A * Rv, ymin: h0 - 0.1, ymax: h0 + dh * 1.2, yref: h0 + dh, marks: [{ x: A * Rv, l: "τ" }], yl: "h [m]" } }; } },
      { id: "hthrep", n: "Hæð þreps", make() { const K = P([0.5, 2, 3, 4]), h = P([2, 3, 5, 10]), tau = P([0.5, 2, 4]), q = P([1, 2, 3]); return { t: "Þrep af annarri hæð en 1", s: r`Inntakið í \(G(s) = \frac{${nf(K)}}{${co(tau, "s")} + 1}\) hoppar úr 0 í ${h}. Hvar endar úttakið og hvar er það statt við \(t = ${nf(q * tau)}\) s?`, f: [{ l: "Lokagildi", a: K * h }, { l: r`\(y(${nf(q * tau)})\)`, a: K * h * (1 - E(-q)) }], h: [r`Lokagildið er \(K\,h\).`, r`Tíminn er \(${q === 1 ? "" : q}\tau\), svo svipuli liðurinn er \(e^{-${q}}\).`], sol: [r`\(K\,h = ${nf(K)}\cdot ${h} = ${nf(K * h)}\)`, r`\(1 - e^{-${q}} = ${nf(1 - E(-q))}\)`, r`\(y = ${nf(K * h)}\cdot ${nf(1 - E(-q))} = ${nf(K * h * (1 - E(-q)))}\)`] }; } },
      { id: "flai", n: "Flái", make() { const a = P([0.5, 2, 3, 5]), tau = P([0.5, 2, 4]), q = P([1, 2, 3]), t = q * tau; return { t: "Úttak sem eltir flá", s: r`Hitanemi er fyrstu gerðar kerfi með \(K = 1\) og \(\tau = ${nf(tau)}\) s. Hitinn hækkar um \(${nf(a)}\) °C á sekúndu frá \(t = 0\). Hvað sýnir neminn (sem breytingu frá byrjun) við \(t = ${nf(t)}\) s, og hversu mikið of lágt sýnir hann að lokum?`, f: [{ l: r`Breyting á nema við \(t = ${nf(t)}\) s`, a: a * (t - tau + tau * E(-q)), u: "°C" }, { l: "Skekkja eftir langan tíma", a: a * tau, u: "°C" }], h: [r`\(y(t) = a(t - \tau + \tau e^{-t/\tau})\)`, r`Eftir langan tíma er neminn \(\tau\) sekúndum á eftir. Á þeim tíma hækkar hitinn um \(a\,\tau\).`], sol: [r`\(e^{-${q}} = ${nf(E(-q))}\)`, r`\(y = ${nf(a)}\,(${nf(t)} - ${nf(tau)} + ${nf(tau)}\cdot ${nf(E(-q))}) = ${nf(a * (t - tau + tau * E(-q)))}\) °C`, r`Skekkja: \(a\,\tau = ${nf(a)}\cdot ${nf(tau)} = ${nf(a * tau)}\) °C`], pl: { ferlar: [{ f: x => a * x, l: "hiti" }, { f: x => a * (x - tau + tau * E(-x / tau)), l: "nemi" }], xmax: 5 * tau, yl: "breyting [°C]" } }; } }
    ] }
  ]
};

/* ---------- lexía 4: önnur gerð ---------- */
const lOnnur = {
  id: "onnur-gerd", n: "Önnur gerð: ωₙ og ξ", titill: "Önnur gerð: berðu saman lið fyrir lið", inn: "Nefnari með s² virðist flóknari, en þú þarft bara að bera hann saman við staðalformið. Þrír samanburðir gefa þrjár tölur.",
  blokkir: [
    { t: "txt", h: r`<h2>Staðalformið</h2><p>Kerfi er af <b>annarri gerð</b> ef hæsta veldi af \(s\) í nefnaranum er 2. Heftið skrifar það alltaf svona (jafna 12.13):</p>
\[ G(s) = \frac{K\,\omega_n^2}{s^2 + 2\xi\omega_n\,s + \omega_n^2} \]
<div class="tbl"><table><tr><th>Tákn</th><th>Heiti</th><th>Hvað segir það?</th><th>Eining</th></tr>
<tr><td>\(\omega_n\)</td><td>náttúruleg tíðni</td><td>Hversu hratt kerfið vill sveiflast ef ekkert dempar það.</td><td>rad/s</td></tr>
<tr><td>\(\xi\)</td><td>dempunarhlutfall</td><td>Hversu fljótt sveiflan er kæfð. Borið fram „ksí“.</td><td>engin</td></tr>
<tr><td>\(K\)</td><td>jafnvægisgildi</td><td>Hvar úttakið endar við einingaþrepi.</td><td>úttak/inntak</td></tr>
<tr><td>\(\tau = \frac{1}{\xi\omega_n}\)</td><td>tímastuðull</td><td>Hversu hratt sveiflan minnkar.</td><td>s</td></tr></table></div>
<p>Könnunin 2026 og sumar bækur skrifa \(\zeta\) (zeta) í staðinn fyrir \(\xi\). Það er sama stærðin.</p>
<h2>Uppskriftin</h2><ol>
<li>Gerðu stuðulinn við \(s^2\) að 1. Deildu uppi og niðri ef þarf.</li>
<li><b>Fastinn</b> í nefnaranum er \(\omega_n^2\). Taktu kvaðratrót: \(\omega_n = \sqrt{\text{fastinn}}\).</li>
<li><b>Stuðullinn við \(s\)</b> er \(2\xi\omega_n\). Deildu með \(2\omega_n\): \(\xi = \frac{\text{stuðullinn}}{2\omega_n}\).</li>
<li><b>Teljarinn</b> er \(K\omega_n^2\). Deildu með \(\omega_n^2\): \(K = \frac{\text{teljarinn}}{\omega_n^2}\).</li>
<li>\(\tau = \frac{1}{\xi\omega_n}\). Þetta er líka 2 deilt með stuðlinum við \(s\).</li></ol>` },
    { t: "syni", n: "Samanburður lið fyrir lið", s: r`Sýnidæmi úr viku 5 (tímasvörun): \[ G(s) = \frac{2}{s^2 + 0{,}96s + 2} \] Finndu \(\omega_n\), \(\xi\), \(K\), \(\tau\) og hvenær jafnvægi er náð.`,
      skref: [
        { h: "Athugaðu stuðulinn við s²", e: r`Hann er 1. Við þurfum ekki að deila.`, af: "Staðalformið hefur 1 fyrir framan s². Annars stemmir samanburðurinn ekki." },
        { h: "Skrifaðu formin hvort undir annað", e: r`\[ \begin{aligned} s^2 &+ 0{,}96\,s &&+ 2 \\ s^2 &+ 2\xi\omega_n\,s &&+ \omega_n^2 \end{aligned} \]`, af: "Tvær margliður eru eins aðeins ef stuðlarnir við hvert veldi eru eins." },
        { h: "Fastaliðurinn gefur ωₙ", e: r`\(\omega_n^2 = 2\), svo \(\omega_n = \sqrt{2} = 1{,}414\) rad/s.`, af: "Byrjaðu alltaf hér. Næsta skref þarf ωₙ." },
        { h: "Stuðullinn við s gefur ξ", e: r`\(2\xi\omega_n = 0{,}96\). Deildu báðum hliðum með \(2\omega_n = 2{,}828\): \[ \xi = \frac{0{,}96}{2\cdot 1{,}414} = 0{,}339 \]`, af: "Á vasareikni: 0,96 ÷ ( 2 × √2 ) =. Gleymdu ekki svigunum um nefnarann." },
        { h: "Teljarinn gefur K", e: r`\(K\omega_n^2 = 2\), svo \(K = \frac{2}{2} = 1\). Prófun: \(G(0) = \frac{2}{2} = 1\).`, af: "Teljarinn á staðalforminu er K sinnum ωₙ², ekki bara K." },
        { h: "Tímastuðull og jafnvægi", e: r`\[ \tau = \frac{1}{\xi\omega_n} = \frac{1}{0{,}48} = 2{,}08\ \text{s}, \qquad 4\tau = 8{,}33\ \text{s} \]`, af: r`\(\xi\omega_n\) er helmingurinn af 0,96, það er 0,48. Þá þarf ekki að nota námundaðar tölur.` }
      ], svar: r`\(\omega_n = 1{,}41\) rad/s, \(\xi = 0{,}34\), \(K = 1\), \(\tau = 2{,}08\) s. Þar sem \(0 < \xi < 1\) sveiflast kerfið og hefur yfirskot. Það reiknum við í næstu lexíu.`, pl: { f: onnur(1, 0.96 / 2 / Math.SQRT2, Math.SQRT2), xmax: 12, yref: 1, marks: [{ x: 2.083, l: "τ" }, { x: 8.33, l: "4τ" }], yl: "y" } },
    { t: "txt", h: r`<h2>Hvað þýðir þetta í s-planinu?</h2><p>Settu staðalnefnarann jafnan núlli og leystu. Þá fæst jafna 12.14:</p>\[ p_{1,2} = -\xi\omega_n \pm j\,\omega_n\sqrt{1 - \xi^2} \]
<p>Raunhlutinn er \(-\xi\omega_n = -\frac{1}{\tau}\). Þverhlutinn, \(\omega_n\sqrt{1 - \xi^2}\), er tíðnin sem þú sérð sveifluna gerast á. Fjarlægðin frá núllpunkti að pólnum er nákvæmlega \(\omega_n\) (Pýþagóras).</p>` },
    { t: "mynd", svg: D.mynd(640, 300, (() => { const cx = 430, cy = 215, x = 220, y = 70; return D.lina(110, cy, 540, cy, { c: "var(--mute)", w: 1.5 }) + D.lina(cx, 20, cx, 270, { c: "var(--mute)", w: 1.5 }) + D.txt(535, cy - 9, "σ", { c: "var(--mute)" }) + D.txt(cx + 10, 32, "jω", { a: "start", c: "var(--mute)" }) + D.lina(cx, cy, x, y, { c: "var(--acc)", w: 3 }) + D.lina(x, y, x, cy, { c: "var(--l2)", dash: "5 5" }) + D.lina(x, y, cx, y, { c: "var(--l3)", dash: "5 5" }) + D.lina(x - 8, y - 8, x + 8, y + 8, { w: 3.5 }) + D.lina(x - 8, y + 8, x + 8, y - 8, { w: 3.5 }) + D.txt(x - 14, y - 10, "póll", { a: "end" }) + D.txt(345, 128, "ω_n", { c: "var(--acc)", b: 1, a: "start" }) + D.lina(x, cy + 18, cx, cy + 18, { c: "var(--l2)" }) + D.txt((x + cx) / 2, cy + 40, "ξω_n = 1/τ", { c: "var(--l2)", b: 1 }) + D.lina(cx + 16, y, cx + 16, cy, { c: "var(--l3)" }) + D.txt(cx + 26, 148, "ω_n√(1 − ξ²)", { c: "var(--l3)", b: 1, a: "start" }); })(), "Póll í s-planinu, fjarlægð hans frá núllpunkti er náttúrulega tíðnin"), l: r`Lárétta fjarlægðin ræður hraðanum. Lóðrétta fjarlægðin ræður sveiflutíðninni. (Eins og á glæru 19 í viku 5.)` },
    { t: "spurn", q: r`Hvert er \(\omega_n\) fyrir \(G(s) = \frac{9}{s^2 + 3s + 9}\)?`, o: ["3 rad/s", "9 rad/s", "1,5 rad/s"], a: 0, ut: r`\(\omega_n^2 = 9\), svo \(\omega_n = \sqrt{9} = 3\) rad/s. Þá er \(\xi = \frac{3}{2\cdot 3} = 0{,}5\).`, ov: { 1: r`9 er \(\omega_n^2\). Þú átt eftir að taka kvaðratrótina.`, 2: r`1,5 er helmingurinn af stuðlinum við \(s\). Það er \(\xi\omega_n\), ekki \(\omega_n\).` } },
    { t: "leid", id: "o1", n: "Berðu saman við staðalformið", make() {
      const A = P([2, 4, 5]), w = P([2, 3, 4, 5]), x = P([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), K = P([0.5, 2, 3]), b = +(2 * x * w * A).toFixed(6), c = w * w * A, T = K * c;
      return { t: "Þrír samanburðir, fimm tölur", s: r`\[ G(s) = \frac{${nf(T)}}{${pol2(A, b, c)}} \] Finndu allar stærðirnar sem lýsa svöruninni við einingaþrepi.`,
        skref: [
          { q: "Hvað gerirðu fyrst?", o: [`Deili með ${A} uppi og niðri`, `Set ωₙ² = ${nf(c)}`, "Finn yfirskotið"], a: 0, h: r`Hvaða stuðull er við \(s^2\) á staðalforminu?`, ut: r`\(G(s) = \frac{${nf(T / A)}}{${pol2(1, b / A, c / A)}}\).`, ov: { 1: r`Stuðullinn við \(s^2\) er ${A}, ekki 1. Þá er fastinn ekki \(\omega_n^2\) ennþá.`, 2: r`Til þess þarftu \(\xi\) fyrst.` } },
          { q: r`Hvert er \(\omega_n\)?`, l: r`\(\omega_n\)`, a: w, u: "rad/s", h: [r`Fastinn er núna \(${nf(c / A)}\).`, r`\(\omega_n = \sqrt{${nf(c / A)}}\)`], ut: r`\(\omega_n^2 = ${nf(c / A)}\) gefur \(\omega_n = ${w}\) rad/s.` },
          { q: r`Hvert er \(\xi\)?`, l: r`\(\xi\)`, a: x, h: [r`Stuðullinn við \(s\) er \(${nf(b / A)}\) og hann er \(2\xi\omega_n\).`, r`\(\xi = \frac{${nf(b / A)}}{2\cdot ${w}}\)`], ut: r`\(\xi = \frac{${nf(b / A)}}{${2 * w}} = ${nf(x)}\).` },
          { q: r`Hvert er \(K\)?`, l: r`\(K\)`, a: K, h: [r`Teljarinn eftir deilinguna, \(${nf(T / A)}\), er \(K\omega_n^2\).`, r`Eða reiknaðu \(G(0)\) með upphaflegu tölunum.`], ut: r`\(K = \frac{${nf(T / A)}}{${nf(c / A)}} = ${nf(K)}\).` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: 1 / (x * w), u: "s", h: r`\(\tau = \frac{1}{\xi\omega_n} = \frac{1}{${nf(x)}\cdot ${w}}\)`, ut: r`\(\tau = \frac{1}{${nf(x * w)}} = ${nf(1 / (x * w))}\) s.` },
          { q: "Hvernig er svörunin?", o: ["Sveifla með yfirskoti sem deyr út", "Ekkert yfirskot", "Óstöðug"], a: 0, h: r`Er \(\xi\) minna en 0, milli 0 og 1, eða stærra en 1?`, ut: r`\(0 < ${nf(x)} < 1\).` }
        ], lok: r`\(\omega_n = ${w}\) rad/s, \(\xi = ${nf(x)}\), \(K = ${nf(K)}\), \(\tau = ${nf(1 / (x * w))}\) s, jafnvægi eftir \(4\tau = ${nf(4 / (x * w))}\) s.`, pl: { f: onnur(K, x, w), xmax: 5 / (x * w), yref: K, marks: [{ x: 1 / (x * w), l: "τ" }, { x: 4 / (x * w), l: "4τ" }], yl: "y" } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \frac{K\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2} \]<p>Fyrst: 1 fyrir framan \(s^2\).</p><p>\(\omega_n = \sqrt{\text{fasti}}\)</p><p>\(\xi = \frac{\text{stuðull við } s}{2\omega_n}\)</p><p>\(K = \frac{\text{teljari}}{\omega_n^2} = G(0)\)</p><p>\(\tau = \frac{1}{\xi\omega_n}\)</p>`, gen: [
      { id: "stadal", n: "Staðalform", make() { const A = P([1, 1, 2, 5]), w = P([2, 3, 4, 5, 10]), x = P([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), K = P([0.5, 1, 2, 4]), b = +(2 * x * w * A).toFixed(6), c = w * w * A; return { t: "Finndu ωₙ, ξ, K og τ", s: r`\[ G(s) = \frac{${nf(K * c)}}{${pol2(A, b, c)}} \]`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(K\)`, a: K }, { l: r`\(\tau\)`, a: 1 / (x * w), u: "s" }], h: [A > 1 ? `Deildu fyrst með ${A} uppi og niðri.` : "Stuðullinn við s² er 1, svo þú getur borið beint saman.", r`Fastinn er \(\omega_n^2 = ${nf(c / A)}\). Stuðullinn við \(s\) er \(2\xi\omega_n = ${nf(b / A)}\).`], sol: [...(A > 1 ? [r`Deilt með ${A}: \(\frac{${nf(K * c / A)}}{${pol2(1, b / A, c / A)}}\)`] : []), r`\(\omega_n = \sqrt{${nf(c / A)}} = ${w}\) rad/s`, r`\(\xi = \frac{${nf(b / A)}}{2\cdot ${w}} = ${nf(x)}\)`, r`\(K = \frac{${nf(K * c / A)}}{${nf(c / A)}} = ${nf(K)}\)`, r`\(\tau = \frac{1}{${nf(x)}\cdot ${w}} = ${nf(1 / (x * w))}\) s`], pl: { f: onnur(K, x, w), xmax: 5 / (x * w), yref: K, yl: "y" } }; } },
      { id: "rot", n: "Ekki heilar rætur", make() { const c = P([2, 3, 5, 6, 7, 8, 10]), w = rot(c), b = P([0.5, 0.8, 1, 1.2, 1.5, 2]), B = P([1, 3, 4, 6]), x = b / 2 / w; return { t: "Vasareiknirinn á loft", s: r`\[ G(s) = \frac{${B}}{${pol2(1, b, c)}} \] Haltu þremur markverðum stöfum.`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(K\)`, a: B / c }, { l: r`\(\tau\)`, a: 2 / b, u: "s" }], h: [r`\(\omega_n = \sqrt{${c}}\)`, r`\(\xi = ${nf(b)} \div (2 \times \sqrt{${c}})\). Mundu svigana.`], sol: [r`\(\omega_n = \sqrt{${c}} = ${nf(w)}\) rad/s`, r`\(\xi = \frac{${nf(b)}}{2\cdot ${nf(w)}} = ${nf(x)}\)`, r`\(K = \frac{${B}}{${c}} = ${nf(B / c)}\)`, r`\(\xi\omega_n = \frac{${nf(b)}}{2} = ${nf(b / 2)}\), svo \(\tau = \frac{1}{${nf(b / 2)}} = ${nf(2 / b)}\) s`], pl: { f: onnur(B / c, x, w), xmax: 10 / b, yref: B / c, yl: "y" } }; } },
      { id: "gormur", n: "Massi og gormur", make() { const m = P([1, 2, 4, 5]), w = P([2, 3, 5, 10]), x = P([0.1, 0.2, 0.25, 0.5]), k = m * w * w, c = +(2 * x * w * m).toFixed(6); return { t: "Úr vélrænu kerfi", s: r`Massi \(m = ${m}\) kg, dempari \(c = ${nf(c)}\) N·s/m og gormur \(k = ${nf(k)}\) N/m. Krafturinn \(f\) er inntak og staðan \(y\) úttak: \[ ${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = f \]`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(K\)`, a: 1 / k, u: "m/N" }], h: [r`\(G(s) = \frac{1}{${pol2(m, c, k)}}\)${m > 1 ? `. Deildu svo með ${m} uppi og niðri` : ""}.`, r`Almennt er \(\omega_n = \sqrt{\frac{k}{m}}\) og \(\xi = \frac{c}{2\sqrt{mk}}\).`], sol: [r`\(G(s) = \frac{1}{${pol2(m, c, k)}}${m > 1 ? r` = \frac{${nf(1 / m)}}{${pol2(1, c / m, w * w)}}` : ""}\)`, r`\(\omega_n = \sqrt{${w * w}} = ${w}\) rad/s`, r`\(\xi = \frac{${nf(c / m)}}{2\cdot ${w}} = ${nf(x)}\)`, r`\(K = G(0) = \frac{1}{${nf(k)}} = ${nf(1 / k)}\) m/N`] }; } }
    ] }
  ]
};

/* ---------- lexía 5: Tp og Mp ---------- */
const lYfirskot = {
  id: "yfirskot", n: "Tₚ og yfirskot", titill: "Hvenær er toppurinn og hversu hár?", inn: "Kerfi með litla dempun skýst fram úr jafnvæginu. Tvær formúlur segja hvenær og hversu mikið, og þú sérð hér hvaðan þær koma.",
  blokkir: [
    { t: "mynd", svg: D.mynd(640, 290, merkt(1, 0.3, 1), "Þrepasvörun annarrar gerðar með merktum topptíma og yfirskoti"), l: r`\(T_p\) er tíminn þegar úttakið er hæst. Yfirskotið er hversu langt toppurinn fer <b>upp fyrir</b> jafnvægisgildið \(K\).` },
    { t: "txt", h: r`<h2>Formúlurnar</h2><p>Þær gilda aðeins þegar \(0 < \xi < 1\) og enginn \(s\)-liður er í teljaranum (jöfnur 12.16 og 12.17 í hefti):</p>
\[ T_p = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}} \qquad\qquad M_{p\%} = e^{-\frac{\xi\pi}{\sqrt{1 - \xi^2}}}\cdot 100 \]
<p>\(M_p\) er <b>hlutfall af jafnvægisgildinu</b>. Hæsta gildið sjálft er \(y_{max} = K\,(1 + M_p)\).</p>
<p>Taktu eftir að \(M_p\) fer <b>bara</b> eftir \(\xi\). Hraðinn \(\omega_n\) skiptir engu um hæð toppsins.</p>` },
    { t: "syni", n: "Hvaðan koma formúlurnar?", s: r`Leiddu út \(T_p\) og \(M_p\). Þú þarft ekki að kunna þetta utan að, en eftir þetta skilurðu formúlurnar. Skrifum \(\omega_d = \omega_n\sqrt{1 - \xi^2}\) fyrir tíðnina sem sést.`,
      skref: [
        { h: "Byrjaðu á hraðanum", e: r`Toppur er þar sem \(y'(t) = 0\). Þrepið er \(\frac{1}{s}\) og afleiða er margföldun með \(s\), svo \[ s\,Y(s) = s\,G(s)\,\frac{1}{s} = G(s) \]`, af: "Afleiða þrepasvörunarinnar er kippsvörunin. Þess vegna er heftið svona hrifið af kippfallinu." },
        { h: "Skrifaðu nefnarann með fylltum ferningi", e: r`\[ s^2 + 2\xi\omega_n s + \omega_n^2 = (s + \xi\omega_n)^2 + \omega_d^2 \]`, af: r`Margfaldaðu upp svigann: \(s^2 + 2\xi\omega_n s + \xi^2\omega_n^2 + \omega_n^2(1 - \xi^2)\). Liðirnir með \(\xi^2\omega_n^2\) styttast út.` },
        { h: "Flettu upp í töflunni", e: r`\(\frac{b}{(s+a)^2 + b^2} \to e^{-at}\sin bt\), svo \[ y'(t) = \frac{K\omega_n^2}{\omega_d}\,e^{-\xi\omega_n t}\,\sin(\omega_d t) \]`, af: "Hér er a = ξωₙ og b = ω_d. Við deildum og margfölduðum með b til að fá töfluformið." },
        { h: "Hvenær er hraðinn núll?", e: r`\(e\)-liðurinn verður aldrei núll, svo \(\sin(\omega_d t) = 0\). Fyrsta skiptið eftir \(t = 0\) er \(\omega_d t = \pi\): \[ T_p = \frac{\pi}{\omega_d} = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}} \]`, af: "Sínus er núll í 0, π, 2π og svo framvegis. π gefur fyrsta og hæsta toppinn." },
        { h: "Settu Tₚ inn í y(t)", e: r`Þrepasvörunin er \(y(t) = K\left[1 - e^{-\xi\omega_n t}\left(\cos\omega_d t + \frac{\xi\omega_n}{\omega_d}\sin\omega_d t\right)\right]\). Í \(\omega_d t = \pi\) er \(\cos\pi = -1\) og \(\sin\pi = 0\): \[ y(T_p) = K\left[1 + e^{-\xi\omega_n T_p}\right] \]`, af: "Mínus sinnum mínus gefur plús. Það sem er umfram K er yfirskotið." },
        { h: "Einfaldaðu veldið", e: r`\[ \xi\omega_n T_p = \xi\omega_n\cdot\frac{\pi}{\omega_n\sqrt{1 - \xi^2}} = \frac{\xi\pi}{\sqrt{1 - \xi^2}} \]`, af: "ωₙ styttist út. Þess vegna fer yfirskotið ekki eftir ωₙ." }
      ], svar: r`\[ T_p = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}}, \qquad M_p = e^{-\xi\pi/\sqrt{1 - \xi^2}} \]` },
    { t: "syni", n: "Á vasareikni, takka fyrir takka", s: r`Haltu áfram með sýnidæmið úr viku 5: \(\omega_n = \sqrt{2}\) rad/s, \(\xi = 0{,}3394\) og \(K = 1\). Finndu \(T_p\) og \(M_p\).`,
      skref: [
        { h: "Reiknaðu rótina einu sinni", e: r`\(\xi^2 = 0{,}3394^2 = 0{,}1152\) <br>\(1 - 0{,}1152 = 0{,}8848\) <br>\(\sqrt{0{,}8848} = 0{,}9406\)`, af: "Röðin skiptir máli: fyrst í öðru veldi, svo draga frá 1, svo rótin. Rótin kemur fyrir í báðum formúlunum, svo geymdu hana." },
        { h: "Topptíminn", e: r`\[ T_p = \frac{3{,}1416}{1{,}4142\cdot 0{,}9406} = \frac{3{,}1416}{1{,}3302} = 2{,}36\ \text{s} \]`, af: "Á reikni: π ÷ ( √2 × 0,9406 ) =. Án svigans deilirðu með √2 og margfaldar svo með 0,9406, sem er rangt." },
        { h: "Veldisvísirinn", e: r`\[ -\frac{\xi\pi}{\sqrt{1 - \xi^2}} = -\frac{0{,}3394\cdot 3{,}1416}{0{,}9406} = -1{,}134 \]`, af: "Reiknaðu veldið sér áður en þú notar e. Það er alltaf neikvætt." },
        { h: "Yfirskotið", e: r`\[ M_p = e^{-1{,}134} = 0{,}322 = 32{,}2\,\% \]`, af: "Takkar: SHIFT ln ( (−) 1,134 ) =. Ef þú færð tölu stærri en 1 gleymdirðu mínusnum." },
        { h: "Hæsta gildi", e: r`\(y_{max} = K(1 + M_p) = 1\cdot 1{,}322 = 1{,}322\)`, af: "Yfirskotið er mælt frá jafnvægisgildinu og upp." }
      ], svar: r`\(T_p = 2{,}36\) s og \(M_p = 32\,\%\). Jafnvægi er náð eftir um \(4\tau = 8{,}33\) s.`, pl: { f: onnur(1, 0.96 / 2 / Math.SQRT2, Math.SQRT2), xmax: 12, yref: 1, marks: [{ x: 2.3616, l: "Tₚ" }, { x: 8.33, l: "4τ" }], hmarks: [{ y: 1.322, l: "1,32" }], yl: "y" } },
    { t: "spurn", q: r`Kerfi endar í \(K = 4\) og hefur 25% yfirskot. Hvert er hæsta gildi úttaksins?`, o: ["5", "4,25", "1", "0,25"], a: 0, ut: r`\(4\cdot(1 + 0{,}25) = 5\).`, ov: { 1: "Yfirskotið er 25% <i>af 4</i>, ekki 0,25 í sjálfu sér.", 2: r`1 er yfirskotið sjálft, \(0{,}25\cdot 4\). Leggðu það við jafnvægisgildið.`, 3: "Þetta er hlutfallið. Margfaldaðu með K og leggðu við K." } },
    { t: "herma", n: "Dempun og hraði", s: r`Massi á gormi fær þrep. Stilltu \(\xi\), \(\omega_n\) og \(K\) og sjáðu hvernig \(T_p\) og yfirskotið breytast.`, w: 640, h: 170,
      breytur: [{ k: "x", n: r`Dempunarhlutfall \(\xi\)`, min: 0.05, max: 2, step: 0.05, v: 0.2 }, { k: "w", n: r`Náttúruleg tíðni \(\omega_n\)`, min: 1, max: 8, step: 0.5, v: 2, u: "rad/s" }, { k: "K", n: r`Jafnvægisgildi \(K\)`, min: 0.5, max: 2, step: 0.25, v: 1 }],
      tmax: 10, svorun: p => onnur(p.K, p.x, p.w),
      teikna: (p, t, y) => { const u = 85, x = 180 + y * u, m = 180 + p.K * u; return D.veggur(40, 25, 110, "v") + D.veggur(40, 135, 570, "n") + D.gormur(40, 58, x, 58) + D.dempari(40, 105, x, 105) + D.massi(x, 35, 80, 100, "m") + D.lina(m, 14, m, 135, { c: "var(--red)", dash: "5 5", w: 1.5 }) + D.txt(m + 6, 18, "jafnvægi", { a: "start", s: 13, c: "var(--red)" }) + D.lina(180, 135, 180, 146, { w: 1.5 }) + D.txt(180, 161, "0", { s: 13, c: "var(--mute)" }); },
      jafna: p => r`\( G(s) = \frac{${nf(p.K * p.w * p.w)}}{s^2 ${sg(2 * p.x * p.w, "s")} ${sg(p.w * p.w)}} \)`,
      graf: p => ({ yl: "y", yref: p.K, ymin: 0, ymax: p.K * 2, marks: p.x < 1 ? [{ x: tpAf(p.x, p.w), l: "Tₚ" }, { x: 4 / (p.x * p.w), l: "4τ" }] : [], hmarks: p.x < 0.9 ? [{ y: p.K * (1 + mpAf(p.x)), l: "toppur" }] : [] }),
      maelar: p => [{ l: r`Topptími \(T_p\)`, v: p.x < 1 ? tpAf(p.x, p.w) : "enginn", u: p.x < 1 ? "s" : "" }, { l: r`Yfirskot \(M_p\)`, v: p.x < 1 ? 100 * mpAf(p.x) : 0, u: "%" }, { l: "Jafnvægi (hægasti póll)", v: 4 / (p.x < 1 ? p.x * p.w : p.w * (p.x - rot(p.x * p.x - 1))), u: "s" }],
      verkefni: [
        { q: "Láttu yfirskotið vera milli 9% og 11%.", ok: p => p.x < 1 && mpAf(p.x) > 0.09 && mpAf(p.x) < 0.11, ut: r`\(\xi = 0{,}6\) gefur 9,5%. Prófaðu að hreyfa \(\omega_n\): yfirskotið haggast ekki.` },
        { q: "Haltu yfirskotinu undir 11% og fáðu toppinn áður en 0,6 s eru liðnar.", ok: p => p.x < 1 && mpAf(p.x) < 0.11 && tpAf(p.x, p.w) < 0.6, ut: r`Nú þarf hærra \(\omega_n\). \(T_p\) er í öfugu hlutfalli við \(\omega_n\).` },
        { q: "Losaðu þig alveg við yfirskotið og náðu jafnvægi á undir 1,2 s.", ok: p => p.x >= 1 && 4 / (p.w * (p.x - rot(Math.max(0, p.x * p.x - 1)))) < 1.2, ut: r`\(\xi = 1\) er hraðasta svörunin án yfirskots. Meiri dempun gerir kerfið bara hægara.` }
      ] },
    { t: "leid", id: "mp", n: "Tp og Mp skref fyrir skref", make() {
      const w = P([2, 3, 4, 5]), x = P([0.2, 0.3, 0.4, 0.5, 0.6]), K = P([0.5, 2, 3, 5]), b = +(2 * x * w).toFixed(6), q = rot(1 - x * x), M = mpAf(x);
      return { t: "Finndu toppinn", s: r`\[ G(s) = \frac{${nf(K * w * w)}}{${pol2(1, b, w * w)}} \] Inntakið er einingaþrep. Hvenær er úttakið hæst og hversu hátt fer það?`,
        skref: [
          { q: r`Byrjaðu á \(\omega_n\).`, l: r`\(\omega_n\)`, a: w, u: "rad/s", h: r`\(\sqrt{${w * w}}\)`, ut: r`\(\omega_n = ${w}\) rad/s.` },
          { q: r`Svo \(\xi\).`, l: r`\(\xi\)`, a: x, h: r`\(\frac{${nf(b)}}{2\cdot ${w}}\)`, ut: r`\(\xi = ${nf(x)}\). Hún er milli 0 og 1, svo kerfið hefur yfirskot.` },
          { q: r`Reiknaðu \(\sqrt{1 - \xi^2}\) og geymdu töluna.`, l: r`\(\sqrt{1 - \xi^2}\)`, a: q, tol: 0.01, h: [r`\(\xi^2 = ${nf(x * x)}\)`, r`\(\sqrt{1 - ${nf(x * x)}} = \sqrt{${nf(1 - x * x)}}\)`], ut: r`\(\sqrt{${nf(1 - x * x)}} = ${nf(q)}\).` },
          { q: "Hvenær er toppurinn?", l: r`\(T_p\)`, a: tpAf(x, w), u: "s", h: r`\(\pi \div (${w} \times ${nf(q)})\)`, ut: r`\(T_p = \frac{3{,}1416}{${nf(w * q)}} = ${nf(tpAf(x, w))}\) s.` },
          { q: r`Reiknaðu veldisvísinn \(-\frac{\xi\pi}{\sqrt{1 - \xi^2}}\).`, l: "Veldisvísir", a: Math.log(M), h: [r`\(-(${nf(x)} \times \pi) \div ${nf(q)}\)`, "Mundu mínusinn."], ut: r`\(${nf(Math.log(M))}\).` },
          { q: "Hvert er yfirskotið í prósentum?", l: r`\(M_p\)`, a: 100 * M, u: "%", tol: 0.03, h: r`\(e^{${nf(Math.log(M))}}\cdot 100\)`, ut: r`\(e^{${nf(Math.log(M))}} = ${nf(M)}\), það er ${nf(100 * M)}%.` },
          { q: "Hvert er hæsta gildi úttaksins?", l: r`\(y_{max}\)`, a: K * (1 + M), h: [r`Fyrst \(K = G(0) = ${nf(K)}\).`, r`\(K(1 + M_p)\)`], ut: r`\(${nf(K)}\cdot ${nf(1 + M)} = ${nf(K * (1 + M))}\).` }
        ], lok: r`Úttakið nær hámarkinu ${nf(K * (1 + M))} eftir ${nf(tpAf(x, w))} s og endar í ${nf(K)}.`, pl: { f: onnur(K, x, w), xmax: 5 / (x * w), yref: K, marks: [{ x: tpAf(x, w), l: "Tₚ" }], hmarks: [{ y: K * (1 + M), l: "toppur " + nf(K * (1 + M)) }], yl: "y" } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ T_p = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}} \]\[ M_p = e^{-\xi\pi/\sqrt{1 - \xi^2}} \]\[ y_{max} = K(1 + M_p) \]<p>Viðmið til að muna: \(\xi = 0{,}5\) gefur 16%, \(\xi = 0{,}6\) gefur 9,5% og \(\xi = 0{,}707\) gefur 4,3%.</p>`, gen: [
      { id: "tpmp", n: "Tₚ og Mₚ", make() { const w = P([1.5, 2, 3, 4, 6, 10]), x = P([0.1, 0.15, 0.25, 0.35, 0.45, 0.5, 0.65, 0.7]), q = rot(1 - x * x); return { t: "Topptími og yfirskot", s: r`Kerfi af annarri gerð hefur \(\omega_n = ${nf(w)}\) rad/s og \(\xi = ${nf(x)}\).`, f: [{ l: r`\(T_p\)`, a: tpAf(x, w), u: "s" }, { l: r`\(M_p\)`, a: 100 * mpAf(x), u: "%", tol: 0.03 }], h: [r`Reiknaðu fyrst \(\sqrt{1 - ${nf(x)}^2} = ${nf(q)}\).`, r`Veldisvísirinn í \(M_p\) er \(-\frac{${nf(x)}\pi}{${nf(q)}}\).`], sol: [r`\(\sqrt{1 - \xi^2} = ${nf(q)}\)`, r`\(T_p = \frac{\pi}{${nf(w)}\cdot ${nf(q)}} = ${nf(tpAf(x, w))}\) s`, r`Veldisvísir: \(${nf(Math.log(mpAf(x)))}\)`, r`\(M_p = e^{${nf(Math.log(mpAf(x)))}} = ${nf(mpAf(x))}\), það er ${nf(100 * mpAf(x))}%`], pl: { f: onnur(1, x, w), xmax: 5 / (x * w), yref: 1, marks: [{ x: tpAf(x, w), l: "Tₚ" }], yl: "y/K" } }; } },
      { id: "allt", n: "Frá G(s) að toppi", make() { const c = P([4, 9, 10, 16, 20, 25]), w = rot(c), b = P([1, 1.5, 2, 3]), K = P([0.5, 1, 2, 4]), x = b / 2 / w, M = mpAf(x); return { t: "Öll leiðin", s: r`\[ G(s) = \frac{${nf(K * c)}}{${pol2(1, b, c)}} \] Inntakið er einingaþrep.`, f: [{ l: r`\(\xi\)`, a: x }, { l: r`\(T_p\)`, a: tpAf(x, w), u: "s" }, { l: r`\(M_p\)`, a: 100 * M, u: "%", tol: 0.03 }, { l: r`\(y_{max}\)`, a: K * (1 + M) }], h: [r`\(\omega_n = \sqrt{${c}} = ${nf(w)}\)`, r`\(\xi = \frac{${nf(b)}}{2\cdot ${nf(w)}}\) og \(\sqrt{1 - \xi^2} = ${nf(rot(1 - x * x))}\)`, r`\(K = G(0) = ${nf(K)}\)`], sol: [r`\(\omega_n = ${nf(w)}\) rad/s, \(\xi = ${nf(x)}\), \(K = ${nf(K)}\)`, r`\(T_p = \frac{\pi}{${nf(w)}\cdot ${nf(rot(1 - x * x))}} = ${nf(tpAf(x, w))}\) s`, r`\(M_p = e^{${nf(Math.log(M))}} = ${nf(M)}\)`, r`\(y_{max} = ${nf(K)}\cdot(1 + ${nf(M)}) = ${nf(K * (1 + M))}\)`], pl: { f: onnur(K, x, w), xmax: 10 / b, yref: K, marks: [{ x: tpAf(x, w), l: "Tₚ" }], yl: "y" } }; } }
    ] }
  ]
};

/* ---------- lexía 6: dempunartilvik og ráðandi pólar ---------- */
const tveir = (K, a, b) => t => K * (1 - (b * E(-a * t) - a * E(-b * t)) / (b - a));
const lDempun = {
  id: "dempun-og-pollar", n: "Dempun, ráðandi póll", titill: "Dempunartilvikin og ráðandi pólar", inn: "Þegar dempunin er mikil hverfur sveiflan og kerfið brotnar í tvö fyrstu gerðar kerfi. Þá ræður það hægara. Sama hugsun dugar á þriðju gerð og hærri.",
  blokkir: [
    { t: "mynd", svg: D.mynd(640, 290, rit({ h: 290, x1: 15, y1: 1.75, f: [{ f: onnur(1, 0.2, 1) }, { f: onnur(1, 1, 1) }, { f: onnur(1, 2.5, 1) }], yt: [[0, "0"], [1, "K"]], xt: [[5, "5"], [10, "10"], [15, "15"]], larett: [{ y: 1 }], xl: "ωₙt", inni: (X, Y) => midi(X(4.1), Y(1.55), "ξ = 0,2 undirdempað", { a: "start", c: "var(--acc)" }) + midi(X(4.6), Y(0.3), "ξ = 1 markdempað", { a: "start", c: "var(--l2)" }) + midi(X(8.3), Y(0.62), "ξ = 2,5 yfirdempað", { a: "start", c: "var(--l3)" }) }), "Þrjár þrepasvaranir með mismikilli dempun"), l: r`Sama \(K\) og sama \(\omega_n\), en mismunandi \(\xi\).` },
    { t: "txt", h: r`<h2>Fimm tilvik</h2><p>Heftið (kafli 12.3) flokkar kerfi af annarri gerð eftir \(\xi\):</p>
<div class="tbl"><table><tr><th>\(\xi\)</th><th>Pólar</th><th>Svörun</th></tr>
<tr><td>\(\xi < 0\)</td><td>hægra megin</td><td>óstöðug</td></tr>
<tr><td>\(\xi = 0\)</td><td>\(\pm j\omega_n\)</td><td>sveifla sem deyr aldrei</td></tr>
<tr><td>\(0 < \xi < 1\)</td><td>\(-\xi\omega_n \pm j\omega_n\sqrt{1-\xi^2}\)</td><td>undirdempuð: sveifla og yfirskot</td></tr>
<tr><td>\(\xi = 1\)</td><td>tvöfaldur í \(-\omega_n\)</td><td>markdempuð: hröðust án yfirskots</td></tr>
<tr><td>\(\xi > 1\)</td><td>tvær neikvæðar rauntölur</td><td>yfirdempuð: ekkert yfirskot, hæg</td></tr></table></div>
<h2>Hvaða tímastuðull gildir þegar ξ &gt; 1?</h2>
<p>Þá eru tveir ólíkir pólar, \(-a\) og \(-b\), og hvor hefur sinn tímastuðul: \(\tau_1 = \frac{1}{a}\) og \(\tau_2 = \frac{1}{b}\). Liðurinn með <b>stærri</b> tímastuðulinn deyr síðast. Hann ræður hvenær jafnvægi er náð. Póllinn sem á hann er næst \(j\omega\)-ásnum og kallast <b>ráðandi póll</b>.</p>
<div class="ath"><b>Athugaðu muninn</b>Lausnirnar á dæmum 12.5.1 (c), (j) og (l) nota \(\tau = \frac{1}{\xi\omega_n}\) líka þegar \(\xi > 1\). Sú tala er ekki tímastuðull neins liðar í svöruninni og gefur of stuttan tíma. Hér reiknum við með hægasta pólnum. Á prófi er öruggast að sýna báðar tölurnar og segja hvora þú notar og af hverju.</div>` },
    { t: "syni", n: "Yfirdempað kerfi", s: r`Dæmi 12.5.1 (c) í hefti: \[ G(s) = \frac{2}{2s^2 + 3s + 1} \] Finndu \(\omega_n\), \(\xi\), \(K\) og hvenær jafnvægi er náð.`,
      skref: [
        { h: "Fáðu 1 fyrir framan s²", e: r`Deildu með 2: \[ G(s) = \frac{1}{s^2 + 1{,}5s + 0{,}5} \]`, af: "Allir þrír liðir nefnarans og teljarinn eru deildir með 2." },
        { h: "Berðu saman", e: r`\(\omega_n^2 = 0{,}5\), svo \(\omega_n = \sqrt{0{,}5} = 0{,}707\) rad/s. <br>\(\xi = \frac{1{,}5}{2\cdot 0{,}707} = 1{,}06\). <br>\(K = \frac{1}{0{,}5} = 2\).`, af: "Handskrifaða lausnin segir ωₙ = 1/4 og ξ = 3. Þar gleymdist að √0,5 er 0,707 en ekki 0,25." },
        { h: "ξ > 1, svo finndu pólana", e: r`\[ s = \frac{-1{,}5 \pm \sqrt{1{,}5^2 - 4\cdot 0{,}5}}{2} = \frac{-1{,}5 \pm 0{,}5}{2} \] Pólarnir eru \(-0{,}5\) og \(-1\).`, af: "Yfirdempað kerfi er tvö fyrstu gerðar kerfi í röð. Við þurfum að vita hvort er hægara." },
        { h: "Finndu tímastuðlana", e: r`\(\tau_1 = \frac{1}{0{,}5} = 2\) s og \(\tau_2 = \frac{1}{1} = 1\) s.`, af: "Tímastuðull póls er 1 deilt með fjarlægð hans frá jω-ásnum." },
        { h: "Sá hægari ræður", e: r`Jafnvægi eftir um \(4\tau_1 = 4\cdot 2 = 8\) s. <br>Til samanburðar gefur \(\frac{4}{\xi\omega_n} = \frac{4}{0{,}75} = 5{,}3\) s.`, af: r`Svörunin er \(y(t) = 2 - 4e^{-0{,}5t} + 2e^{-t}\). Við 5,3 s er hún komin í 87% og við 8 s í 96%. Átta sekúndur eru því mun nær lagi.` }
      ], svar: r`\(K = 2\), \(\omega_n = 0{,}707\) rad/s, \(\xi = 1{,}06\). Ekkert yfirskot. Ráðandi tímastuðull er 2 s og jafnvægi næst eftir um 8 s.`, pl: { f: tveir(2, 0.5, 1), xmax: 14, yref: 2, marks: [{ x: 5.33, l: "4/(ξωₙ)" }, { x: 8, l: "4τ₁" }], yl: "y" } },
    { t: "spurn", q: r`Kerfi hefur pólana \(-1\) og \(-20\). Hvor ræður hversu lengi svörunin er á leiðinni?`, o: [r`\(-1\)`, r`\(-20\)`, "Báðir jafnt"], a: 0, ut: r`\(e^{-20t}\) er horfinn eftir 0,2 s. Eftir það sést bara \(e^{-t}\), svo kerfið hagar sér nánast eins og fyrsta gerð með \(\tau = 1\) s.`, ov: { 1: r`\(e^{-20t}\) deyr út á augabragði. Sá sem er lengst að deyja ræður.`, 2: r`Berðu saman \(4\tau\): 4 s fyrir annan og 0,2 s fyrir hinn.` } },
    { t: "herma", n: "Hvenær má gleyma hraða pólnum?", s: r`Blái ferillinn er allt kerfið, \(\frac{1}{(\tau_1 s + 1)(\tau_2 s + 1)}\). Sá appelsínuguli er nálgunin \(\frac{1}{\tau_1 s + 1}\) þar sem hraða pólnum er sleppt.`, w: 640, h: 270,
      breytur: [{ k: "a", n: r`Hægi tímastuðullinn \(\tau_1\)`, min: 1, max: 3, step: 0.5, v: 2, u: "s" }, { k: "b", n: r`Hraði tímastuðullinn \(\tau_2\)`, min: 0.1, max: 1, step: 0.1, v: 1, u: "s" }],
      tmax: 12, ferlar: [{ l: "allt kerfið" }, { l: "nálgun" }], svorun: p => { const f = Math.abs(p.a - p.b) < 1e-9 ? onnur(1, 1, 1 / p.a) : tveir(1, 1 / p.a, 1 / p.b); return t => [f(t), 1 - E(-t / p.a)]; },
      teikna: (p, t, v) => splan([[-1 / p.a, 0], [-1 / p.b, 0]], { x: 20, y: 10, max: 10, d: 2 }) + [0, 1].map(i => D.tankur(360 + i * 130, 60, 90, 160, v[i]) + D.txt(405 + i * 130, 48, i ? "nálgun" : "kerfið", { s: 14, c: i ? "var(--l2)" : "var(--acc)", b: 1 }) + D.txt(405 + i * 130, 244, nf(+(100 * v[i]).toFixed(0)) + "%", { s: 14 })).join(""),
      graf: () => ({ yl: "y", yref: 1 }),
      maelar: p => [{ l: "Pólar", v: r`\(${nf(-1 / p.a)}\) og \(${nf(-1 / p.b)}\)` }, { l: "Hlutfall tímastuðla", v: p.a / p.b }, { l: r`\(4\tau_1\)`, v: 4 * p.a, u: "s" }],
      verkefni: [
        { q: "Láttu hægi póllinn vera að minnsta kosti 10 sinnum nær ásnum en sá hraði.", ok: p => p.a / p.b >= 10 - 1e-9, ut: "Nú liggja ferlarnir nánast saman. Þá má sleppa hraða pólnum í reikningum." },
        { q: r`Láttu \(\tau_1 = \tau_2\). Hvernig er byrjunin á bláa ferlinum?`, ok: p => Math.abs(p.a - p.b) < 1e-9, ut: r`Nú er \(\xi = 1\). Blái ferillinn fer löturhægt af stað, því hallinn er núll í byrjun. Það er einkenni annarrar gerðar.` }
      ] },
    { t: "syni", n: "Þriðja gerð", s: r`Dæmi 12.5.1 (k) í hefti: \[ G(s) = \frac{s + 4}{s^3 + 6s^2 + 11s + 6} \]`,
      skref: [
        { h: "Finndu eina rót með því að prófa", e: r`Prófaðu \(s = -1\): \(-1 + 6 - 11 + 6 = 0\). Hún passar.`, af: "Heiltölurætur ganga alltaf upp í fastann, hér 6. Prófaðu −1, −2, −3 og −6." },
        { h: "Deildu (s + 1) út", e: r`\[ s^3 + 6s^2 + 11s + 6 = (s + 1)(s^2 + 5s + 6) \]`, af: "Athugaðu með margföldun: 1·s³, svo 5 + 1 = 6, svo 6 + 5 = 11 og 6·1 = 6." },
        { h: "Þáttaðu afganginn", e: r`\(s^2 + 5s + 6 = (s + 2)(s + 3)\), svo pólarnir eru \(-1\), \(-2\) og \(-3\).`, af: "Tvær tölur með summuna 5 og margfeldið 6." },
        { h: "Jafnvægisgildið", e: r`\(K = G(0) = \frac{4}{6} = 0{,}667\)`, af: "Lokagildisreglan virkar á öll stöðug kerfi, sama hver gerðin er." },
        { h: "Ráðandi póllinn", e: r`Tímastuðlarnir eru \(1\), \(\frac{1}{2}\) og \(\frac{1}{3}\) s. Sá stærsti er 1 s, svo jafnvægi næst eftir um \(4\cdot 1 = 4\) s.`, af: "Það er hægasti liðurinn sem leiðir svörunina." },
        { h: "Prófun með stofnbrotum", e: r`\[ y(t) = \tfrac{2}{3} - \tfrac{3}{2}e^{-t} + e^{-2t} - \tfrac{1}{6}e^{-3t} \] Við \(t = 0\): \(\frac{2}{3} - \frac{3}{2} + 1 - \frac{1}{6} = 0\).`, af: "Svörunin á að byrja í núlli. Summan er núll, svo stofnbrotin stemma." }
      ], svar: r`\(K = \frac{2}{3}\), allir pólar rauntölur og neikvæðir, ekkert yfirskot, jafnvægi eftir um 4 s.`, pl: { f: t => 2 / 3 - 1.5 * E(-t) + E(-2 * t) - E(-3 * t) / 6, xmax: 8, yref: 2 / 3, marks: [{ x: 4, l: "4τ" }], yl: "y" } },
    { t: "syni", n: "s í teljaranum getur gefið yfirskot", s: r`Dæmi 12.5.1 (l) í hefti: \[ G(s) = \frac{5s + 1}{s^2 + 4s + 3} \]`,
      skref: [
        { h: "Staðalstærðirnar", e: r`\(\omega_n = \sqrt{3} = 1{,}73\) rad/s, \(\xi = \frac{4}{2\sqrt{3}} = 1{,}15\) og \(K = G(0) = \frac{1}{3}\).`, af: "Nefnarinn er borinn saman eins og áður. K er best að finna með s = 0." },
        { h: "Pólarnir", e: r`\((s + 1)(s + 3) = 0\), svo pólarnir eru \(-1\) og \(-3\). Ráðandi tímastuðull er 1 s.`, af: "ξ > 1, svo pólarnir eru rauntölur." },
        { h: "Er yfirskot?", e: r`Stofnbrotin gefa \[ y(t) = \tfrac{1}{3} + 2e^{-t} - \tfrac{7}{3}e^{-3t} \] Miðliðurinn er <b>jákvæður</b>, svo ferillinn fer fyrst upp fyrir \(\frac{1}{3}\) og kemur svo niður.`, af: r`Liðurinn \(5s\) í teljaranum bætir við afleiðunni af þrepinu, það er snöggu höggi. Reglan „\(\xi > 1\) þýðir ekkert yfirskot“ gildir bara þegar teljarinn er fasti.` },
        { h: "Hvar er toppurinn?", e: r`\(y' = -2e^{-t} + 7e^{-3t} = 0\). Deildu með \(e^{-3t}\): \(e^{2t} = 3{,}5\), svo \(t = \frac{\ln 3{,}5}{2} = 0{,}63\) s. Þar er \(y = 1{,}05\).`, af: "Toppurinn er þrefalt hærri en jafnvægisgildið. Lausnin á dæminu segir ekkert yfirskot, en þessi reikningur sýnir annað." }
      ], svar: r`\(K = \frac{1}{3}\), pólar \(-1\) og \(-3\), jafnvægi eftir um það bil 4 til 6 s, og stór toppur í 1,05 eftir 0,63 s vegna \(s\)-liðarins í teljaranum.`, pl: { f: t => 1 / 3 + 2 * E(-t) - 7 / 3 * E(-3 * t), xmax: 8, yref: 1 / 3, marks: [{ x: 0.626, l: "toppur" }], yl: "y" } },
    { t: "leid", id: "yfird", n: "Yfirdempað kerfi", make() {
      const a = P([0.5, 1, 2]), b = a * P([3, 4, 5, 10]), K = P([0.5, 2, 4]), S = a + b, F = a * b, w = rot(F), x = S / 2 / w;
      return { t: "Hver ræður hraðanum?", s: r`\[ G(s) = \frac{${nf(K * F)}}{${pol2(1, S, F)}} \] Hvenær er jafnvægi náð eftir einingaþrep?`,
        skref: [
          { q: r`Finndu \(\omega_n\).`, l: r`\(\omega_n\)`, a: w, u: "rad/s", h: r`\(\sqrt{${nf(F)}}\)`, ut: r`\(\omega_n = ${nf(w)}\) rad/s.` },
          { q: r`Finndu \(\xi\).`, l: r`\(\xi\)`, a: x, h: r`\(\frac{${nf(S)}}{2\cdot ${nf(w)}}\)`, ut: r`\(\xi = ${nf(x)}\).` },
          { q: "Hvað segir þetta þér?", o: ["Yfirdempað: tveir rauntölupólar og ekkert yfirskot", "Undirdempað: reikna Tₚ og Mₚ", "Óstöðugt"], a: 0, h: r`Berðu \(\xi\) saman við 1.`, ut: r`\(\xi > 1\). Þá er \(\sqrt{1 - \xi^2}\) ekki til sem rauntala, svo \(T_p\) og \(M_p\) eiga ekki við.`, ov: { 1: r`Prófaðu að reikna \(1 - \xi^2\). Hvað gerist þegar þú tekur rótina?`, 2: r`Óstöðugt er þegar \(\xi < 0\).` } },
          { q: "Finndu pólinn sem er nær núlli.", l: r`\(p_1\)`, a: -a, h: [r`\(s = \frac{-${nf(S)} \pm \sqrt{${nf(S)}^2 - 4\cdot ${nf(F)}}}{2}\)`, r`Rótin er \(${nf(b - a)}\). Notaðu plúsmerkið.`], ut: r`\(\frac{-${nf(S)} + ${nf(b - a)}}{2} = ${nf(-a)}\). Hinn póllinn er \(${nf(-b)}\).` },
          { q: "Hver er ráðandi tímastuðullinn?", l: r`\(\tau_1\)`, a: 1 / a, u: "s", h: r`\(\tau = \frac{1}{|p|}\) fyrir pólinn nær ásnum.`, ut: r`\(\frac{1}{${nf(a)}} = ${nf(1 / a)}\) s. Hinn er aðeins \(${nf(1 / b)}\) s.` },
          { q: "Hvenær er jafnvægi náð?", l: r`\(4\tau_1\)`, a: 4 / a, u: "s", h: "Fjórir ráðandi tímastuðlar.", ut: r`Til samanburðar er \(\frac{4}{\xi\omega_n} = ${nf(8 / S)}\) s, sem er of stutt.` }
        ], lok: r`Svörunin fer í \(K = ${nf(K)}\) án yfirskots á um það bil ${nf(4 / a)} s.`, pl: { f: tveir(K, a, b), xmax: 7 / a, yref: K, marks: [{ x: 4 / a, l: "4τ₁" }], yl: "y" } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><ul><li>\(0 < \xi < 1\): \(T_p\), \(M_p\) og \(\tau = \frac{1}{\xi\omega_n}\)</li><li>\(\xi = 1\): \(\tau = \frac{1}{\omega_n}\), ekkert yfirskot</li><li>\(\xi > 1\): finndu pólana. Sá sem er <b>næst</b> \(j\omega\)-ásnum ræður.</li></ul><p>Jafnvægisgildi: alltaf \(G(0)\) ef kerfið er stöðugt.</p>`, gen: [
      { id: "tilvik", n: "Hvaða tilvik?", make() { const i = R(0, 4), w = P([2, 3, 4, 5]), x = [P([-0.5, -0.25]), 0, P([0.25, 0.5, 0.75]), 1, P([1.25, 1.5, 2])][i], b = 2 * x * w; return { t: "Flokkaðu kerfið", s: r`\[ G(s) = \frac{${w * w}}{${pol2(1, b, w * w)}} \]`, f: [{ l: r`\(\xi\)`, a: x }], mc: { q: "Hvernig er svörunin við einingaþrepi?", o: ["Óstöðug", "Sveifla sem deyr aldrei", "Undirdempuð með yfirskoti", "Markdempuð", "Yfirdempuð"], a: i, fast: 1 }, h: [r`\(\omega_n = ${w}\) og stuðullinn við \(s\) er \(${nf(b)}\).`, r`\(\xi = \frac{${nf(b)}}{2\cdot ${w}}\)`], sol: [r`\(\omega_n = \sqrt{${w * w}} = ${w}\)`, r`\(\xi = \frac{${nf(b)}}{${2 * w}} = ${nf(x)}\)`, [r`\(\xi < 0\): pólarnir eru hægra megin.`, r`\(\xi = 0\): pólarnir eru \(\pm ${w}j\) og ekkert dempar.`, r`\(0 < \xi < 1\): tvinntölupólar vinstra megin.`, r`\(\xi = 1\): tvöfaldur póll í \(-${w}\).`, r`\(\xi > 1\): tveir ólíkir rauntölupólar.`][i]] }; } },
      { id: "radandi", n: "Ráðandi póll", make() { const p = TK.stokka([1, 2, 3, 4, 5, 8, 10]).slice(0, 3).sort((a, b) => a - b).map(v => v / 2), T = R(2, 9), m = p[0] * p[1] * p[2]; return { t: "Kerfi af þriðju gerð", s: r`\[ G(s) = \frac{${T}}{(s ${sg(p[1])})(s ${sg(p[0])})(s ${sg(p[2])})} \]`, f: [{ l: "Jafnvægisgildi", a: T / m }, { l: "Ráðandi póll", a: -p[0] }, { l: "Jafnvægi náð eftir um", a: 4 / p[0], u: "s" }], h: [r`Settu \(s = 0\) til að fá jafnvægisgildið.`, r`Póllinn næst \(j\omega\)-ásnum hefur stærsta tímastuðulinn.`], sol: [r`\(G(0) = \frac{${T}}{${nf(p[1])}\cdot ${nf(p[0])}\cdot ${nf(p[2])}} = ${nf(T / m)}\)`, r`Pólar: \(${nf(-p[0])}\), \(${nf(-p[1])}\) og \(${nf(-p[2])}\). Sá fyrsti er næstur ásnum.`, r`\(\tau = \frac{1}{${nf(p[0])}} = ${nf(1 / p[0])}\) s og \(4\tau = ${nf(4 / p[0])}\) s`] }; } }
    ] }
  ]
};

/* ---------- lexía 7: lesa af grafi ---------- */
const KERFI = [null, { Ks: 5, f: fyrsta(0, 5, 2), tau: 2 }, { Ks: 3, f: fyrsta(0, 3, 0.8), tau: 0.8 }, { Ks: 4, f: onnur(4, xiAf(0.25), PI / (1.5 * rot(1 - xiAf(0.25) ** 2))) }];
const profRit = D.mynd(640, 320, rit({ h: 320, x1: 9.5, y1: 1.25, f: [{ f: onnur(1, xiAf(0.12), PI / (3 * rot(1 - xiAf(0.12) ** 2))) }], xt: HAKAR(9, 1), yt: HAKAR(6, 0.2), xl: "sek", yl: "útslag" }), "Þrepasvörun sem nær hámarki 1,12 eftir 3 sekúndur og endar í 1");
const lLesa = {
  id: "lesa-af-grafi", n: "Lesa af grafi", titill: "Frá mældum ferli að yfirfærslufalli", inn: "Oft veistu ekki jöfnuna. Þú gefur kerfinu þrep, mælir úttakið og lest yfirfærslufallið af grafinu. Það er sama leiðin, farin afturábak.",
  blokkir: [
    { t: "txt", h: r`<h2>Fyrst: hvernig lítur ferillinn út?</h2>
<div class="tbl"><table><tr><th>Það sem þú sérð</th><th>Líkanið sem þú prófar</th></tr>
<tr><td>Fer strax af stað með mestum halla, ekkert yfirskot</td><td>Fyrsta gerð \(\frac{K}{\tau s + 1}\)</td></tr>
<tr><td>Ekkert gerist í \(L\) sekúndur, svo eins og fyrsta gerð</td><td>Fyrsta gerð með seinkun \(\frac{K e^{-Ls}}{\tau s + 1}\)</td></tr>
<tr><td>Fer hægt af stað (S-laga), ekkert yfirskot</td><td>Tveir tímastuðlar \(\frac{K}{(1 + Ts)(1 + aTs)}\)</td></tr>
<tr><td>Yfirskot og sveifla</td><td>Önnur gerð með \(\xi < 1\)</td></tr>
<tr><td>Vex endalaust eins og bein lína</td><td>Tegrari \(\frac{K}{s}\)</td></tr></table></div>
<h2>Svo: mögnunin</h2><p>Lestu lokagildið \(K_s\) og deildu með hæð þrepsins \(h\): \[ K = \frac{K_s}{h} \]</p>
<h2>Fyrsta gerð: finndu τ</h2><p>Reiknaðu \(0{,}63\cdot K_s\). Farðu lárétt frá þeirri hæð að ferlinum og svo beint niður á tímaásinn. Þar er \(\tau\).</p>` },
    { t: "herma", n: "Mældu með strikunum", s: "Þrjú óþekkt kerfi. Færðu strikin yfir ferilinn eins og þú myndir gera með reglustiku á prófi.", w: 640, h: 320, kyrr: true,
      breytur: [{ k: "nr", n: "Kerfi", min: 1, max: 3, step: 1, v: 1 }, { k: "y", n: "Lárétta strikið", min: 0, max: 6, step: 0.1, v: 1 }, { k: "t", n: "Lóðrétta strikið", min: 0, max: 8, step: 0.1, v: 6, u: "s" }],
      teikna: p => rit({ h: 320, x1: 8, y1: 6, f: [{ f: KERFI[p.nr].f }], xt: HAKAR(8, 1), yt: HAKAR(6, 1), inni: (X, Y) => D.lina(X(0), Y(p.y), X(8), Y(p.y), { c: "var(--l2)" }) + D.lina(X(p.t), Y(0), X(p.t), Y(6), { c: "var(--l3)" }) + D.hringur(X(p.t), Y(KERFI[p.nr].f(p.t)), 6, { c: "var(--l3)", fill: "var(--paper)" }) }),
      maelar: p => [{ l: "Hæð lárétta striksins", v: p.y }, { l: "Tími lóðrétta striksins", v: p.t, u: "s" }, { l: "Ferillinn þar", v: +KERFI[p.nr].f(p.t).toFixed(2) }],
      verkefni: [
        { q: "Kerfi 1: settu lárétta strikið á lokagildið.", ok: p => p.nr === 1 && Math.abs(p.y - 5) < 0.06, ut: r`\(K_s = 5\).` },
        { q: r`Kerfi 1: settu lárétta strikið í \(0{,}63 K_s\) og lóðrétta strikið þar sem ferillinn sker það.`, ok: p => p.nr === 1 && Math.abs(p.y - 3.16) < 0.11 && Math.abs(p.t - 2) < 0.11, ut: r`\(0{,}63\cdot 5 = 3{,}15\) og \(\tau = 2\) s. Ef þrepið var 1 er \(G(s) = \frac{5}{2s + 1}\).` },
        { q: r`Kerfi 2: finndu \(\tau\) á sama hátt.`, ok: p => p.nr === 2 && Math.abs(p.y - 1.9) < 0.11 && Math.abs(p.t - 0.8) < 0.06, ut: r`\(K_s = 3\), \(0{,}63\cdot 3 = 1{,}9\) og \(\tau = 0{,}8\) s.` },
        { q: "Kerfi 3: settu bæði strikin á toppinn.", ok: p => p.nr === 3 && Math.abs(p.y - 5) < 0.11 && Math.abs(p.t - 1.5) < 0.11, ut: r`Toppurinn er 5 við \(T_p = 1{,}5\) s. Lokagildið er 4, svo \(M_p = \frac{5 - 4}{4} = 25\,\%\). Nú kanntu að lesa allt sem þarf í næsta dæmi.` }
      ] },
    { t: "syni", n: "Frá yfirskoti að ξ og ωₙ", s: r`Ferillinn er teiknaður eftir grafinu í lokaprófi 2025, sp. 6 (þar var spurt um stýringu). Inntakið er einingaþrep. Hvaða annarrar gerðar kerfi passar við hann?`, mynd: profRit,
      skref: [
        { h: "Lestu þrjár tölur", e: r`Lokagildi \(K_s = 1{,}0\). Toppur \(1{,}12\). Topptími \(T_p = 3\) s.`, af: "Þetta er allt sem þarf. Lestu eins nákvæmlega og rúðurnar leyfa." },
        { h: "Mögnun og yfirskot", e: r`\(K = \frac{1{,}0}{1} = 1\) og \(M_p = \frac{1{,}12 - 1{,}0}{1{,}0} = 0{,}12\)`, af: "Yfirskotið er mælt frá lokagildinu, ekki frá núlli. Deildu með lokagildinu." },
        { h: "Losnaðu við e", e: r`\(M_p = e^{-\xi\pi/\sqrt{1-\xi^2}}\). Taktu \(\ln\) af báðum hliðum: \[ \ln 0{,}12 = -2{,}120 = -\frac{\xi\pi}{\sqrt{1 - \xi^2}} \]`, af: "ln er öfugt við e í veldi. Þannig náum við ξ niður úr veldinu." },
        { h: "Einangraðu ξ", e: r`Köllum \(A = -\ln M_p = 2{,}120\). Settu í annað veldi: \[ A^2 = \frac{\xi^2\pi^2}{1 - \xi^2} \;\Rightarrow\; A^2 - A^2\xi^2 = \xi^2\pi^2 \;\Rightarrow\; \xi = \frac{A}{\sqrt{\pi^2 + A^2}} \]`, af: "Margfaldaðu upp úr nefnaranum, safnaðu ξ² öðrum megin, deildu með (π² + A²) og taktu rót." },
        { h: "Settu tölurnar inn", e: r`\[ \xi = \frac{2{,}120}{\sqrt{9{,}870 + 4{,}496}} = \frac{2{,}120}{3{,}790} = 0{,}559 \]`, af: "π² = 9,870 og 2,120² = 4,496. Leggðu saman áður en þú tekur rótina." },
        { h: "Notaðu Tₚ til að fá ωₙ", e: r`Úr \(T_p = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}}\) fæst \[ \omega_n = \frac{\pi}{T_p\sqrt{1 - \xi^2}} = \frac{3{,}1416}{3\cdot 0{,}829} = 1{,}26\ \text{rad/s} \]`, af: "Margfaldaðu báðar hliðar með ωₙ og deildu með Tₚ. ωₙ og Tₚ skipta um sæti." },
        { h: "Skrifaðu G(s)", e: r`\(\omega_n^2 = 1{,}60\) og \(2\xi\omega_n = 1{,}41\): \[ G(s) = \frac{1{,}60}{s^2 + 1{,}41s + 1{,}60} \]`, af: "Settu tölurnar inn í staðalformið. Teljarinn er K·ωₙ²." }
      ], svar: r`\(K = 1\), \(\xi \approx 0{,}56\), \(\omega_n \approx 1{,}26\) rad/s. Yfirskotið er 12%, svo kröfunni um minna en 10% í prófinu er ekki náð án stýringar. Upphaflegi ferillinn fer aðeins hægar af stað en þetta líkan, sem bendir til þess að raunverulega kerfið sé af þriðju gerð.` },
    { t: "txt", h: r`<h2>Ristími</h2><p>[[Ristími|Á ensku rise time, táknaður tr í heftinu.]] er skilgreindur í kafla 17 í heftinu sem tíminn sem úttakið er að fara <b>úr 10% í 90%</b> af jafnvægisgildinu. Fyrir fyrstu gerð geturðu reiknað hann: \(t_{10} = -\tau\ln 0{,}9 = 0{,}105\tau\) og \(t_{90} = -\tau\ln 0{,}1 = 2{,}303\tau\), svo \(t_r = 2{,}2\,\tau\).</p>
<h2>Sama upplýsing úr tveimur toppum</h2><p>Glærurnar um þrepasvörun nota tvo toppa í staðinn. Mældu hæð fyrsta topps yfir jafnvægi (\(a\)), hæð næsta topps (\(b\)) og tímann á milli þeirra, \(T_0\). Settu \(d = \frac{b}{a}\):</p>
\[ \xi = \frac{1}{\sqrt{\left(\frac{2\pi}{\ln d}\right)^2 + 1}}, \qquad \omega_n = \frac{2\pi}{T_0\sqrt{1 - \xi^2}} \]
<p>Þetta er sama reiknireglan. Frá fyrsta toppi að þeim næsta líður heil sveifla, \(2\pi\), en frá byrjun að fyrsta toppi hálf, \(\pi\).</p>
<h2>S-laga ferill án yfirskots</h2><p>Mældu tímann þegar ferillinn er í \(\frac{1}{3}\) og \(\frac{2}{3}\) af lokagildinu, \(t_{1/3}\) og \(t_{2/3}\). Reiknaðu \(Q = \frac{t_{2/3}}{t_{1/3}}\), finndu \(a\) og \(P\) í töflunni og reiknaðu \(T = \frac{t_{2/3}}{P(1 + a)}\). Þá er \(G(s) = \frac{K}{(1 + Ts)(1 + aTs)}\).</p>
<div class="tbl"><table><tr><th>\(Q\)</th><td>1,93</td><td>1,97</td><td>2,00</td><td>2,06</td><td>2,16</td><td>2,36</td><td>2,71</td></tr><tr><th>\(a\)</th><td>1</td><td>0,5</td><td>0,4</td><td>0,3</td><td>0,2</td><td>0,1</td><td>0</td></tr><tr><th>\(P\)</th><td>1,145</td><td>1,130</td><td>1,122</td><td>1,112</td><td>1,101</td><td>1,095</td><td>1,099</td></tr></table></div>
<p>Taflan er reiknuð út frá sjálfum ferlunum og kemur í stað línuritsins á glærunni. \(Q = 2{,}71\) þýðir hrein fyrsta gerð.</p>` },
    { t: "spurn", q: r`Þrepið var af hæð 4 og úttakið endaði í 10. Hvert er \(K\)?`, o: ["2,5", "10", "40", "0,4"], a: 0, ut: r`\(K = \frac{K_s}{h} = \frac{10}{4} = 2{,}5\).`, ov: { 1: r`10 er lokagildið \(K_s\). Það er \(K\) aðeins ef þrepið var 1.`, 2: "Deildu með hæð þrepsins, ekki margfalda.", 3: "Þú snerir brotinu við. K er úttak deilt með inntaki." } },
    { t: "leid", id: "lesa", n: "Lestu önnur gerð af grafi", make() {
      const Tp = P([1, 2, 4]), M = P([0.1, 0.2, 0.25, 0.3, 0.4]), Ks = P([2, 4, 5, 10]), h = P([1, 2, 5]), x = xiAf(M), w = PI / (Tp * rot(1 - x * x)), K = Ks / h, A = -Math.log(M);
      const m = D.mynd(640, 320, rit({ h: 320, x1: 5 * Tp, y1: Ks * 1.6, f: [{ f: onnur(Ks, x, w) }], xt: HAKAR(5, Tp), yt: HAKAR(8, Ks / 5) }), "Mæld þrepasvörun með yfirskoti");
      return { t: "Hvaða kerfi er þetta?", s: r`Inntakið hoppaði úr 0 í ${h} við \(t = 0\) og úttakið var mælt.`, mynd: m,
        skref: [
          { q: r`Lestu lokagildið \(K_s\).`, l: r`\(K_s\)`, a: Ks, tol: 0.04, h: "Horfðu lengst til hægri, þar sem ferillinn er orðinn láréttur.", ut: `Ferillinn sest í ${Ks}.` },
          { q: r`Hvert er \(K\)?`, l: r`\(K\)`, a: K, tol: 0.04, h: `Deildu með hæð þrepsins, ${h}.`, ut: r`\(K = \frac{${Ks}}{${h}} = ${nf(K)}\).` },
          { q: "Lestu hæsta gildið.", l: r`\(y_{max}\)`, a: Ks * (1 + M), tol: 0.04, h: `Hver rúða er ${nf(Ks / 5)} á hæð.`, ut: r`Toppurinn er í \(${nf(Ks * (1 + M))}\).` },
          { q: "Hvert er yfirskotið í prósentum?", l: r`\(M_p\)`, a: 100 * M, u: "%", tol: 0.12, h: r`\(\frac{${nf(Ks * (1 + M))} - ${Ks}}{${Ks}}\cdot 100\)`, ut: r`\(${nf(100 * M)}\,\%\).` },
          { q: "Lestu topptímann.", l: r`\(T_p\)`, a: Tp, u: "s", tol: 0.05, h: "Beint niður af toppnum.", ut: r`\(T_p = ${Tp}\) s.` },
          { q: r`Reiknaðu \(\xi\) úr yfirskotinu.`, l: r`\(\xi\)`, a: x, tol: 0.04, h: [r`\(A = -\ln ${nf(M)} = ${nf(A)}\)`, r`\(\xi = \frac{A}{\sqrt{\pi^2 + A^2}} = \frac{${nf(A)}}{\sqrt{9{,}870 + ${nf(A * A)}}}\)`], ut: r`\(\xi = \frac{${nf(A)}}{${nf(rot(PI * PI + A * A))}} = ${nf(x)}\).` },
          { q: r`Reiknaðu \(\omega_n\).`, l: r`\(\omega_n\)`, a: w, u: "rad/s", tol: 0.04, h: [r`\(\omega_n = \frac{\pi}{T_p\sqrt{1 - \xi^2}}\)`, r`\(\sqrt{1 - ${nf(x)}^2} = ${nf(rot(1 - x * x))}\)`], ut: r`\(\omega_n = \frac{3{,}1416}{${Tp}\cdot ${nf(rot(1 - x * x))}} = ${nf(w)}\) rad/s.` }
        ], lok: r`\[ G(s) = \frac{${nf(K * w * w)}}{s^2 + ${nf(2 * x * w)}s + ${nf(w * w)}} \]` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>\(K = \frac{K_s}{h}\)</p><p>Fyrsta gerð: \(\tau\) er tíminn upp í \(0{,}63K_s\).</p><p>Önnur gerð: \(A = -\ln M_p\)</p>\[ \xi = \frac{A}{\sqrt{\pi^2 + A^2}} \]\[ \omega_n = \frac{\pi}{T_p\sqrt{1 - \xi^2}} \]`, gen: [
      { id: "graf1", n: "Fyrsta gerð", make() { const Ks = P([2, 4, 5, 10]), tau = P([1, 2, 3]), h = P([1, 2, 4, 5]), L = P([0, 0, tau]); return { t: "Lestu K og τ af mælingunni", s: `Inntakið hoppaði úr 0 í ${h} við t = 0. ${L ? `Úttakið hreyfist ekki fyrr en eftir seinkunina L.` : ""}`, input: { f: t => t < L ? 0 : Ks * (1 - E(-(t - L) / tau)), xmax: 8 * tau, ymin: 0, ymax: Ks * 1.2, yl: "y" }, f: [{ l: r`\(K\)`, a: Ks / h, tol: 0.05 }, { l: r`\(\tau\)`, a: tau, u: "s", tol: 0.12 }, ...(L ? [{ l: r`Seinkun \(L\)`, a: L, u: "s", tol: 0.12 }] : [])], h: [r`Lokagildið er \(K_s = ${Ks}\). Deildu með hæð þrepsins.`, r`Finndu hvenær ferillinn er í \(0{,}63\cdot ${Ks} = ${nf(0.632 * Ks)}\).${L ? " Mundu að draga seinkunina frá." : ""}`], sol: [r`\(K = \frac{${Ks}}{${h}} = ${nf(Ks / h)}\)`, ...(L ? [r`Ferillinn fer af stað við \(L = ${L}\) s`] : []), r`Ferillinn er í \(${nf(0.632 * Ks)}\) við \(t = ${L + tau}\) s, svo \(\tau = ${L ? `${L + tau} - ${L} = ` : ""}${tau}\) s`, r`\(G(s) = \frac{${L ? co(Ks / h, `e^{-${co(L, "s")}}`) : nf(Ks / h)}}{${co(tau, "s")} + 1}\)`] }; } },
      { id: "graf2", n: "Yfirskot gefið", make() { const M = P([5, 8, 10, 15, 20, 30, 35, 45]), Tp = P([0.2, 0.5, 1, 1.5, 2, 4]), x = xiAf(M / 100), w = PI / (Tp * rot(1 - x * x)), A = -Math.log(M / 100); return { t: "Reiknaðu til baka", s: `Mæling á þrepasvörun sýnir ${M}% yfirskot og topp eftir ${nf(Tp)} s.`, f: [{ l: r`\(\xi\)`, a: x }, { l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\tau\)`, a: 1 / (x * w), u: "s" }], h: [r`\(A = -\ln ${nf(M / 100)} = ${nf(A)}\)`, r`\(\xi = \frac{${nf(A)}}{\sqrt{\pi^2 + ${nf(A)}^2}}\)`], sol: [r`\(A = -\ln ${nf(M / 100)} = ${nf(A)}\)`, r`\(\xi = \frac{${nf(A)}}{\sqrt{9{,}870 + ${nf(A * A)}}} = ${nf(x)}\)`, r`\(\omega_n = \frac{\pi}{${nf(Tp)}\cdot ${nf(rot(1 - x * x))}} = ${nf(w)}\) rad/s`, r`\(\tau = \frac{1}{${nf(x)}\cdot ${nf(w)}} = ${nf(1 / (x * w))}\) s`], pl: { f: onnur(1, x, w), xmax: 5 * Tp, yref: 1, marks: [{ x: Tp, l: "Tₚ" }], yl: "y/K" } }; } },
      { id: "toppar", n: "Tveir toppar", make() { const d = P([0.1, 0.2, 0.25, 0.4, 0.5]), T0 = P([0.5, 1, 2, 4]), x = 1 / rot((2 * PI / Math.log(d)) ** 2 + 1), w = 2 * PI / T0 / rot(1 - x * x), a = P([2, 4, 10]); return { t: "Úr tveimur toppum", s: r`Fyrsti toppurinn er \(${a}\) yfir jafnvægi og sá næsti \(${nf(a * d)}\) yfir jafnvægi. Á milli þeirra líða \(${nf(T0)}\) s.`, f: [{ l: r`\(\xi\)`, a: x }, { l: r`\(\omega_n\)`, a: w, u: "rad/s" }], h: [r`\(d = \frac{${nf(a * d)}}{${a}} = ${nf(d)}\) og \(\ln d = ${nf(Math.log(d))}\)`, r`\(\frac{2\pi}{\ln d} = ${nf(2 * PI / Math.log(d))}\). Settu í annað veldi, bættu við 1, taktu rót og snúðu við.`], sol: [r`\(d = ${nf(d)}\), \(\ln d = ${nf(Math.log(d))}\)`, r`\(\xi = \frac{1}{\sqrt{(${nf(2 * PI / Math.log(d))})^2 + 1}} = ${nf(x)}\)`, r`\(\omega_n = \frac{2\pi}{${nf(T0)}\cdot ${nf(rot(1 - x * x))}} = ${nf(w)}\) rad/s`] }; } },
      { id: "sferill", n: "S-laga ferill", make() { const V = P([[1, 1.1446], [0.5, 1.1303], [0.4, 1.122], [0.3, 1.1115], [0.2, 1.1006], [0.1, 1.0945]]), a = V[0], Q = { 1: 1.926, 0.5: 1.969, 0.4: 2.002, 0.3: 2.058, 0.2: 2.161, 0.1: 2.362 }[a], T = P([1, 2, 5, 10]), t2 = +(T * V[1] * (1 + a)).toFixed(3), t1 = +(t2 / Q).toFixed(3), Kv = P([2, 3, 5]); return { t: "Tveir tímastuðlar", s: r`Þrepasvörun við einingaþrepi endar í ${Kv}. Hún er í \(\frac{1}{3}\) af lokagildinu eftir ${nf(t1)} s og í \(\frac{2}{3}\) eftir ${nf(t2)} s. Notaðu töfluna í lexíunni.`, f: [{ l: r`\(Q\)`, a: Q }, { l: r`\(a\)`, a, tol: 0.08 }, { l: r`\(T\)`, a: T, u: "s", tol: 0.04 }], h: [r`\(Q = \frac{t_{2/3}}{t_{1/3}}\)`, r`Finndu \(Q = ${nf(Q)}\) í töflunni. Þá er \(P = ${nf(V[1])}\).`], sol: [r`\(Q = \frac{${nf(t2)}}{${nf(t1)}} = ${nf(Q)}\)`, r`Taflan gefur \(a = ${nf(a)}\) og \(P = ${nf(V[1])}\)`, r`\(T = \frac{${nf(t2)}}{${nf(V[1])}\cdot(1 + ${nf(a)})} = ${nf(T)}\) s`, r`\(G(s) = \frac{${Kv}}{(1 + ${co(T, "s")})(1 + ${co(a * T, "s")})}\)`] }; } }
    ] }
  ]
};

/* ---------- lexía 8: prófspurningar ---------- */
const lProf = {
  id: "profspurningar", n: "Prófspurningar", titill: "„Gerið grein fyrir svörun kerfisins“", inn: "Þetta var spurning 1 á lokaprófi bæði 2024 og 2025 (15%) og spurning 2 í könnuninni 2026. Hér leysirðu þær allar og lærir að skrifa svarið.",
  blokkir: [
    { t: "txt", h: r`<h2>Uppskrift sem virkar alltaf</h2><ol>
<li><b>Laplace</b> báðum megin, upphafsgildi núll. Einangraðu \(G(s) = \frac{Y(s)}{U(s)}\).</li>
<li><b>Hvaða gerð?</b> Hæsta veldi af \(s\) í nefnara.</li>
<li><b>Stöðugt?</b> Allir pólar vinstra megin. Ef ekki, segðu það og hættu þar.</li>
<li><b>Fyrsta gerð:</b> fáðu 1 aftast. Lestu \(K\) og \(\tau\). Skrifaðu að \(\xi\), \(\omega_n\), \(T_p\) og \(M_p\) eigi ekki við.</li>
<li><b>Önnur gerð:</b> fáðu 1 fyrir framan \(s^2\). Finndu \(\omega_n\), \(\xi\), \(K\), \(\tau\).</li>
<li>Ef \(0 < \xi < 1\): reiknaðu \(T_p\) og \(M_p\). Ef \(\xi \ge 1\): skrifaðu að ekkert yfirskot sé.</li>
<li>Skrifaðu \(4\tau\) og eina setningu um hvernig ferillinn lítur út. Rissaðu hann.</li></ol>` },
    { t: "leid", id: "p25", fast: 1, n: "Lokapróf 2025", make() { return { t: "Lokapróf 2025, spurning 1 (15%)", s: r`Kerfi er lýst með \(2y' + 5y = u\) og \(y(0) = 0\). (a) Finndu yfirfærslufallið. (b) Gerðu grein fyrir svöruninni við einingaþrepafalli.`,
      skref: [
        { q: r`(a) Hvert er \(G(s)\)?`, vars: ["s"], uttr: "1/(2*s+5)", fyrir: r`\(G(s) =\)`, h: [r`\(2sY + 5Y = U\)`, r`\((2s + 5)Y = U\)`], ut: r`\(2sY + 5Y = U\), svo \(Y(2s + 5) = U\) og \(G(s) = \frac{1}{2s + 5}\).` },
        { q: "(b) Hver er gerð kerfisins og er það stöðugt?", o: ["Fyrsta gerð, stöðugt", "Fyrsta gerð, óstöðugt", "Önnur gerð, stöðugt"], a: 0, h: r`Póllinn er lausnin á \(2s + 5 = 0\).`, ut: r`Póllinn er \(s = -2{,}5\), vinstra megin við \(j\omega\)-ásinn.`, ov: { 1: r`Póllinn er \(-2{,}5\). Hvorum megin er hann?`, 2: r`Hæsta veldi af \(s\) er 1. Stuðullinn 2 fyrir framan \(s\) breytir ekki gerðinni.` } },
        { q: "Hvert er jafnvægisgildið?", l: r`\(K\)`, a: 0.2, h: r`\(G(0)\)`, ut: r`\(K = \frac{1}{5} = 0{,}2\).` },
        { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: 0.4, u: "s", h: "Deildu með 5 uppi og niðri.", ut: r`\(G(s) = \frac{0{,}2}{0{,}4s + 1}\), svo \(\tau = 0{,}4\) s.` },
        { q: "Hvenær er jafnvægi náð?", l: r`\(4\tau\)`, a: 1.6, u: "s", h: r`\(4\cdot 0{,}4\)`, ut: "1,6 s." },
        { q: "Hvað af þessu á við um kerfið? Veldu allt sem er rétt.", o: ["Eftir 0,4 s er úttakið komið í um 0,126", "Ekkert yfirskot verður", r`\(\omega_n = 2{,}5\) rad/s`, r`\(\xi = 1\)`], a: [0, 1], h: r`\(0{,}632\cdot 0{,}2 = 0{,}126\)`, ut: r`Dempunarhlutfall, náttúruleg tíðni, \(T_p\) og \(M_p\) eiga aðeins við um aðra gerð.` }
      ], lok: r`<b>Svona má skrifa svarið:</b> Kerfið er af fyrstu gerð með pól í \(-2{,}5\) og er stöðugt. Á staðalformi er \(G(s) = \frac{0{,}2}{0{,}4s + 1}\). Jafnvægisgildið er \(K = 0{,}2\) og tímastuðullinn \(\tau = 0{,}4\) s. Úttakið vex sem \(y(t) = 0{,}2(1 - e^{-t/0{,}4})\) og nær jafnvægi eftir um \(4\tau = 1{,}6\) s. Kerfið er af fyrstu gerð, svo ekkert yfirskot verður og dempunarhlutfall, náttúruleg tíðni, \(T_p\) og \(M_p\) eiga ekki við.`, pl: { f: fyrsta(0, 0.2, 0.4), xmax: 2.4, yref: 0.2, marks: [{ x: 0.4, l: "τ" }, { x: 1.6, l: "4τ" }], yl: "y" } }; } },
    { t: "leid", id: "p24", fast: 1, n: "Lokapróf 2024", make() { return { t: "Lokapróf 2024, spurning 1 (15%)", s: r`Kerfi er lýst með \(y'' + 2y' + 2y = u\) og \(y(0) = y'(0) = 0\). (A) Finndu yfirfærslufallið. (B) Gerðu grein fyrir svöruninni við einingaþrepafalli. (Sama kerfi var í könnun 2020, í dæmi 12.5.1 (d) og í könnun 2026.)`,
      skref: [
        { q: r`(A) Hvert er \(G(s)\)?`, vars: ["s"], uttr: "1/(s^2+2*s+2)", fyrir: r`\(G(s) =\)`, h: r`\(y'' \to s^2Y\), \(y' \to sY\)`, ut: r`\((s^2 + 2s + 2)Y = U\), svo \(G(s) = \frac{1}{s^2 + 2s + 2}\).` },
        { q: "(B) Náttúrulega tíðnin?", l: r`\(\omega_n\)`, a: Math.SQRT2, u: "rad/s", h: r`\(\omega_n^2 = 2\)`, ut: r`\(\omega_n = \sqrt{2} = 1{,}414\) rad/s.` },
        { q: "Dempunarhlutfallið?", l: r`\(\xi\)`, a: Math.SQRT1_2, h: r`\(2\xi\omega_n = 2\), svo \(\xi = \frac{1}{\omega_n}\).`, ut: r`\(\xi = \frac{1}{\sqrt 2} = 0{,}707\). Hún er milli 0 og 1, svo kerfið er undirdempað.` },
        { q: "Jafnvægisgildið? Farðu varlega með teljarann.", l: r`\(K\)`, a: 0.5, h: [r`Teljarinn er 1 og hann er \(K\omega_n^2\).`, r`\(K = \frac{1}{2}\)`], ut: r`\(K\omega_n^2 = 1\) gefur \(K = 0{,}5\). \(G(0) = \frac{1}{2}\) staðfestir það.` },
        { q: "Tímastuðullinn?", l: r`\(\tau\)`, a: 1, u: "s", h: r`\(\xi\omega_n = \frac{2}{2} = 1\)`, ut: r`\(\tau = \frac{1}{0{,}707\cdot 1{,}414} = 1\) s. Jafnvægi eftir \(4\tau = 4\) s.` },
        { q: "Tími hæsta yfirskots?", l: r`\(T_p\)`, a: PI, u: "s", h: [r`\(\sqrt{1 - \xi^2} = \sqrt{1 - 0{,}5} = 0{,}707\)`, r`\(\frac{\pi}{1{,}414\cdot 0{,}707}\)`], ut: r`Nefnarinn er \(\sqrt 2\cdot\frac{1}{\sqrt 2} = 1\), svo \(T_p = \pi = 3{,}14\) s.` },
        { q: "Hæsta yfirskot sem hlutfall af jafnvægisgildi?", l: r`\(M_p\)`, a: 100 * E(-PI), u: "%", tol: 0.03, h: [r`Veldisvísirinn er \(-\frac{0{,}707\pi}{0{,}707} = -\pi\).`, r`\(e^{-3{,}1416}\cdot 100\)`], ut: r`\(e^{-\pi} = 0{,}0432\), það er 4,3%.` },
        { q: "Hvert er þá hæsta gildi úttaksins?", l: r`\(y_{max}\)`, a: 0.5 * (1 + E(-PI)), tol: 0.01, h: r`\(0{,}5\cdot 1{,}043\)`, ut: r`\(0{,}522\). Toppurinn sést varla á grafi.` }
      ], lok: r`<b>Svona má skrifa svarið:</b> Kerfið er af annarri gerð. Samanburður við staðalformið gefur \(\omega_n = \sqrt 2 = 1{,}41\) rad/s, \(\xi = 0{,}707\) og \(K = 0{,}5\). Þar sem \(0 < \xi < 1\) er kerfið stöðugt og undirdempað. Tímastuðullinn er \(\tau = 1\) s og jafnvægi næst eftir um 4 s. Hæsta yfirskot er 4,3% af jafnvægisgildi og verður eftir \(T_p = 3{,}14\) s.`, pl: { f: onnur(0.5, Math.SQRT1_2, Math.SQRT2), xmax: 7, yref: 0.5, marks: [{ x: PI, l: "Tₚ" }, { x: 4, l: "4τ" }], yl: "y" } }; } },
    { t: "syni", n: "Sama kerfi, leyst alla leið", s: r`Könnun 2020, sp. 2: Finndu \(y(t)\) fyrir \(y'' + 2y' + 2y = u\) með Laplace-vörpun þegar \(u\) er einingaþrep.`,
      skref: [
        { h: "Finndu Y(s)", e: r`\[ Y(s) = \frac{1}{s\,(s^2 + 2s + 2)} \]`, af: "G(s) sinnum 1/s." },
        { h: "Settu upp stofnbrot", e: r`\[ \frac{1}{s(s^2 + 2s + 2)} = \frac{A}{s} + \frac{Bs + C}{s^2 + 2s + 2} \] Margfaldaðu upp: \(1 = A(s^2 + 2s + 2) + Bs^2 + Cs\)`, af: "Nefnarinn s² + 2s + 2 hefur tvinntölurætur, svo hann fær línulegan teljara." },
        { h: "Berðu saman stuðla", e: r`Fasti: \(2A = 1\), svo \(A = \frac{1}{2}\). <br>\(s\): \(2A + C = 0\), svo \(C = -1\). <br>\(s^2\): \(A + B = 0\), svo \(B = -\frac{1}{2}\).`, af: "Hliðarnar eiga að vera eins fyrir öll s, svo hver stuðull um sig þarf að passa." },
        { h: "Fylltu upp í ferning", e: r`\(s^2 + 2s + 2 = (s + 1)^2 + 1^2\): \[ Y(s) = \frac{1}{2}\left[\frac{1}{s} - \frac{s + 2}{(s+1)^2 + 1}\right] = \frac{1}{2}\left[\frac{1}{s} - \frac{s + 1}{(s+1)^2 + 1} - \frac{1}{(s+1)^2 + 1}\right] \]`, af: "Við skiptum s + 2 í (s + 1) + 1 því taflan á liði með s + 1 og með 1 í teljara." },
        { h: "Varpaðu til baka", e: r`\(\frac{s+1}{(s+1)^2+1} \to e^{-t}\cos t\) og \(\frac{1}{(s+1)^2+1} \to e^{-t}\sin t\): \[ y(t) = \tfrac{1}{2}\left(1 - e^{-t}\cos t - e^{-t}\sin t\right) \]`, af: "Hér eru a = 1 og b = 1 í töflunni." },
        { h: "Berðu saman við fyrra svar", e: r`\(y(0) = \frac{1}{2}(1 - 1 - 0) = 0\). \(y(\infty) = \frac{1}{2}\). \(y(\pi) = \frac{1}{2}(1 + e^{-\pi}) = 0{,}522\).`, af: "Upphaf, endir og toppur stemma við K, Tₚ og Mₚ úr dæminu á undan." }
      ], svar: r`\[ y(t) = \tfrac{1}{2}\left(1 - e^{-t}\cos t - e^{-t}\sin t\right) \]` },
    { t: "spurn", q: r`Könnun 2026 bað um „stöðugleikatíma \(t_s\) miðað við 2%“ fyrir \(G(s) = \frac{1}{s^2 + 2s + 2}\). Hvað er það?`, o: [r`\(4\tau = 4\) s`, r`\(\tau = 1\) s`, r`\(T_p = 3{,}14\) s`], a: 0, ut: r`Stöðugleikatíminn er annað orð yfir \(4\tau = \frac{4}{\xi\omega_n}\). Þetta er nálgun. Nákvæmt gildi fyrir þetta kerfi er 4,22 s.`, ov: { 1: "Eftir einn tímastuðul eru enn 37% af svipulu svöruninni eftir, ekki 2%.", 2: r`\(T_p\) er tíminn að hæsta punkti, ekki þar til allt er orðið kyrrt.` } },
    { t: "aefing", minnis: r`<h3>Áður en þú skilar</h3><ul><li>Er 1 á réttum stað í staðalforminu?</li><li>Er \(K = G(0)\)?</li><li>Eru einingar á \(\tau\), \(T_p\) (s) og \(\omega_n\) (rad/s)?</li><li>Sagðirðu hvað á <b>ekki</b> við og af hverju?</li><li>Er ein setning um lögun ferilsins?</li></ul>`, gen: [
      { id: "eins24", n: "Eins og 2024", make() { const m = P([1, 2]), a = P([1, 2, 3]), v = P([1, 2, 3, 4]), b = 2 * a, c = a * a + v * v, B = P([1, c, 2 * c]), w = rot(c), x = a / w, M = mpAf(x); return { t: "Gerðu grein fyrir svöruninni", s: r`\[ ${co(m, "y''")} ${sg(m * b, "y'")} ${sg(m * c, "y")} = ${co(m * B, "u")}, \qquad y(0) = y'(0) = 0 \] Inntakið er einingaþrep.`, f: [{ l: r`\(K\)`, a: B / c }, { l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(\tau\)`, a: 1 / a, u: "s" }, { l: r`\(T_p\)`, a: PI / v, u: "s" }, { l: r`\(M_p\)`, a: 100 * M, u: "%", tol: 0.03 }], h: [r`\(G(s) = \frac{${nf(m * B)}}{${pol2(m, m * b, m * c)}}\)${m > 1 ? `. Deildu með ${m}` : ""}.`, r`\(\omega_n^2 = ${c}\) og \(2\xi\omega_n = ${b}\)`, r`\(\sqrt{1 - \xi^2} = ${nf(rot(1 - x * x))}\)`], sol: [r`\(G(s) = \frac{${nf(B)}}{${pol2(1, b, c)}}\)`, r`\(\omega_n = \sqrt{${c}} = ${nf(w)}\) rad/s, \(\xi = \frac{${b}}{2\cdot ${nf(w)}} = ${nf(x)}\)`, r`\(K = \frac{${B}}{${c}} = ${nf(B / c)}\), \(\tau = \frac{1}{${a}} = ${nf(1 / a)}\) s`, r`\(T_p = \frac{\pi}{${nf(w)}\cdot ${nf(rot(1 - x * x))}} = ${nf(PI / v)}\) s`, r`\(M_p = e^{${nf(Math.log(M))}} = ${nf(100 * M)}\,\%\)`, `Kerfið er stöðugt og undirdempað. Jafnvægi næst eftir um ${nf(4 / a)} s.`], pl: { f: onnur(B / c, x, w), xmax: 6 / a, yref: B / c, marks: [{ x: PI / v, l: "Tₚ" }], yl: "y" } }; } },
      { id: "eins25", n: "Eins og 2025", make() { const a = P([1, 2, 3, 4, 5]), c = P([2, 4, 5, 8, 10]), b = P([1, 2, 3, 6]); return { t: "Gerðu grein fyrir svöruninni", s: r`\[ ${co(a, "y'")} ${sg(c, "y")} = ${co(b, "u")}, \qquad y(0) = 0 \] Inntakið er einingaþrep.`, f: [{ l: r`\(K\)`, a: b / c }, { l: r`\(\tau\)`, a: a / c, u: "s" }, { l: "Jafnvægi náð eftir", a: 4 * a / c, u: "s" }], mc: { q: "Hvað skrifarðu um yfirskot?", o: ["Á ekki við, kerfið er af fyrstu gerð", "Það er 63%", "Það þarf að reikna með Mₚ-formúlunni"], a: 0 }, h: [r`\(G(s) = \frac{${b}}{${pol1(a, c)}}\)`, `Deildu með ${c} uppi og niðri.`], sol: [r`\(G(s) = \frac{${b}}{${pol1(a, c)}} = \frac{${nf(b / c)}}{${co(a / c, "s")} + 1}\)`, r`\(K = ${nf(b / c)}\) og \(\tau = ${nf(a / c)}\) s`, r`\(4\tau = ${nf(4 * a / c)}\) s`, "Fyrsta gerð hefur ekkert yfirskot, og ωₙ og ξ eiga ekki við."], pl: { f: fyrsta(0, b / c, a / c), xmax: 6 * a / c, yref: b / c, marks: [{ x: a / c, l: "τ" }], yl: "y" } }; } }
    ] },
    { t: "skrifa", id: "skrif1", q: r`Skrifaðu fullt prófsvar. Kerfi er lýst með \(y'' + 4y' + 4y = u\) og byrjar í hvíld. Gerðu grein fyrir svörun þess við einingaþrepafalli. (Dæmi 12.5.1 (e) í hefti.)`, gat: ["Ég fann G(s) og sýndi Laplace-skrefið", "Ég sagði hvaða gerð kerfið er og hvort það er stöðugt", "Ég bar saman við staðalformið og fékk ωₙ, ξ og K", "Ég reiknaði τ og 4τ með einingum", "Ég sagði hvort yfirskot verður og af hverju"],
      fyrirmynd: r`<p>Laplace-vörpun gefur \((s^2 + 4s + 4)Y = U\), svo \(G(s) = \frac{1}{s^2 + 4s + 4}\). Kerfið er af annarri gerð.</p><p>Samanburður við \(\frac{K\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2}\) gefur \(\omega_n^2 = 4\), svo \(\omega_n = 2\) rad/s. \(2\xi\omega_n = 4\) gefur \(\xi = 1\). \(K\omega_n^2 = 1\) gefur \(K = 0{,}25\).</p><p>\(\xi = 1\) þýðir að kerfið er markdempað með tvöfaldan pól í \(-2\). Póllinn er vinstra megin við \(j\omega\)-ásinn, svo kerfið er stöðugt.</p><p>Tímastuðullinn er \(\tau = \frac{1}{\xi\omega_n} = 0{,}5\) s og jafnvægi næst eftir um \(4\tau = 2\) s. Þar sem \(\xi \ge 1\) verður ekkert yfirskot og því eiga \(T_p\) og \(M_p\) ekki við. Úttakið skríður mjúklega upp í 0,25.</p><p>Athugasemd: vegna tvöfalda pólsins er ferillinn aðeins 91% kominn við 2 s, og 98% nást við 2,9 s. \(4\tau\) er nálgun.</p>` },
    { t: "txt", h: r`<h2>Öll dæmin í 12.5.1: svör til að bera saman við</h2><p>Reiknaðu fyrst, kíktu svo. Tíminn í aftasta dálki er fjórir tímastuðlar hægasta pólsins.</p>
<div class="tbl"><table><tr><th></th><th>\(G(s)\)</th><th>\(K\)</th><th>\(\omega_n\)</th><th>\(\xi\)</th><th>Pólar</th><th>Yfirskot</th><th>Jafnvægi</th></tr>
<tr><td>a</td><td>\(\frac{1}{s+1}\)</td><td>1</td><td></td><td></td><td>−1</td><td>nei</td><td>4 s</td></tr>
<tr><td>b</td><td>\(\frac{1}{2s+5}\)</td><td>0,2</td><td></td><td></td><td>−2,5</td><td>nei</td><td>1,6 s</td></tr>
<tr><td>c</td><td>\(\frac{2}{2s^2+3s+1}\)</td><td>2</td><td>0,707</td><td>1,06</td><td>−0,5 og −1</td><td>nei</td><td>8 s</td></tr>
<tr><td>d</td><td>\(\frac{1}{s^2+2s+2}\)</td><td>0,5</td><td>1,41</td><td>0,707</td><td>−1 ± j</td><td>4,3% við 3,14 s</td><td>4 s</td></tr>
<tr><td>e</td><td>\(\frac{1}{s^2+4s+4}\)</td><td>0,25</td><td>2</td><td>1</td><td>−2 tvöfaldur</td><td>nei</td><td>2 s</td></tr>
<tr><td>f</td><td>\(\frac{1}{2s^2-4s+13}\)</td><td colspan="3">á ekki við</td><td>1 ± 2,35j</td><td colspan="2">óstöðugt</td></tr>
<tr><td>g</td><td>\(\frac{3}{s}\)</td><td colspan="3">á ekki við</td><td>0</td><td colspan="2">vex sem \(3t\), fláafall</td></tr>
<tr><td>h</td><td>\(\frac{1}{s(s+1)}\)</td><td colspan="3">á ekki við</td><td>0 og −1</td><td colspan="2">vex endalaust</td></tr>
<tr><td>i</td><td>\(\frac{4}{s^3+4s}\)</td><td colspan="3">á ekki við</td><td>0 og ±2j</td><td colspan="2">vex og sveiflast</td></tr>
<tr><td>j</td><td>\(\frac{3}{s^2+9s+14}\)</td><td>0,214</td><td>3,74</td><td>1,20</td><td>−2 og −7</td><td>nei</td><td>2 s</td></tr>
<tr><td>k</td><td>\(\frac{s+4}{s^3+6s^2+11s+6}\)</td><td>0,667</td><td></td><td></td><td>−1, −2, −3</td><td>nei</td><td>4 s</td></tr>
<tr><td>l</td><td>\(\frac{5s+1}{s^2+4s+3}\)</td><td>0,333</td><td>1,73</td><td>1,15</td><td>−1 og −3</td><td>já, vegna \(5s\)</td><td>4 s</td></tr></table></div>
<p>Í (c), (j) og (l) gefa lausnirnar á dæmunum styttri tíma (5,3 s, 0,89 s og 2 s) því þar er notað \(\frac{4}{\xi\omega_n}\) þótt \(\xi > 1\).</p>` }
  ]
};

TK.kafli({
  id: "timasvorun", hluti: "sv", n: "Tímasvörun", stutt: "Hvernig úttakið bregst við þrepi: pólar, τ, ωₙ, ξ, topptími og yfirskot. Spurning 1 á lokaprófi.",
  formulur: [
    { n: "Pólar annars stigs nefnara", tex: r`s = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, ut: "Stöðugt ef allir pólar hafa neikvæðan raunhluta." },
    { n: "Fyrsta gerð", tex: r`G(s) = \frac{K}{\tau s + 1},\quad y(t) = K\left(1 - e^{-t/\tau}\right)`, ut: "Svörun við einingaþrepi. 63% eftir τ og 98% eftir 4τ." },
    { n: "Þrep úr jafnvægi", tex: r`y(t) = y_0 + K\,\Delta u\left(1 - e^{-t/\tau}\right)`, ut: "Inntakið breytist um Δu. Tímastuðullinn er óbreyttur." },
    { n: "Flái í fyrstu gerð", tex: r`y(t) = K a\left(t - \tau + \tau e^{-t/\tau}\right)`, ut: "Inntak u = at. Úttakið verður τ sekúndum á eftir." },
    { n: "Jafnvægisgildi", tex: r`y_\infty = \lim_{s\to 0} sY(s) = G(0)`, ut: "Við einingaþrepi, ef kerfið er stöðugt (Laplace-regla 9)." },
    { n: "Önnur gerð", tex: r`G(s) = \frac{K\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2}`, ut: "ξ er dempunarhlutfall og ωₙ náttúruleg tíðni. Hafðu 1 fyrir framan s²." },
    { n: "Tímastuðull annarrar gerðar", tex: r`\tau = \frac{1}{\xi\omega_n}`, ut: "Fyrir ξ ≤ 1. Ef ξ > 1 ræður hægasti póllinn: τ = 1/|p|." },
    { n: "Tími hæsta yfirskots", tex: r`T_p = \frac{\pi}{\omega_n\sqrt{1 - \xi^2}}`, ut: "Aðeins ef 0 < ξ < 1." },
    { n: "Hæsta yfirskot", tex: r`M_{p\%} = e^{-\frac{\xi\pi}{\sqrt{1 - \xi^2}}}\cdot 100`, ut: "Hlutfall af jafnvægisgildi. Fer aðeins eftir ξ." },
    { n: "ξ og ωₙ úr mælingu", tex: r`\xi = \frac{-\ln M_p}{\sqrt{\pi^2 + (\ln M_p)^2}},\quad \omega_n = \frac{\pi}{T_p\sqrt{1 - \xi^2}}`, ut: "Mₚ sem tugabrot, til dæmis 0,12." }
  ],
  lexiur: [lPolar, lFyrsta, lThrep, lOnnur, lYfirskot, lDempun, lLesa, lProf]
});
})();
