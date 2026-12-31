/* Jöfnur frá grunni: algebran, afleiðan, uppsöfnun og einingar (hefti, kaflar 4 og 10.1) */
(function () {
const { P, R, nf, co, sg, D, fyrsta } = TK, r = String.raw;
const M = "var(--mute)", I = "var(--ink)", L2 = "var(--l2)";
/* Margliða með stuðla c, hæsta veldi fyrst */
const pol = (c, x) => { let s = ""; const n = c.length - 1; c.forEach((k, i) => { const e = n - i; if (!k && !(e === 0 && !s)) return; const t = e === 0 ? "" : e === 1 ? x : x + "^{" + e + "}"; s += s ? sg(k, t) : e === 0 ? nf(k) : co(k, t); }); return s; };
/* Tala með sviga ef hún er neikvæð */
const sv = x => x < 0 ? "(" + nf(x) + ")" : nf(x);

/* Tankur: h = vatnshlutfall 0..1, b1 og b2 = breidd bunanna */
function tankur(o) {
  const h = o.h ?? 0.55, b1 = o.b1 ?? 4, b2 = o.b2 ?? 4, y = 200 - 140 * h;
  return (b1 > 0.2 ? D.lina(262, 34, 262, Math.max(36, y), { c: "var(--acc)", w: b1 }) : "") + D.leid("M150,26H270", { w: 3 }) + D.tankur(220, 60, 200, 140, h) +
    D.leid("M420,186H470", { w: 3 }) + (b2 > 0.2 ? D.leid("M470,190Q492,192 496,232", { c: "var(--acc)", w: b2 }) : "") +
    D.txt(135, 31, "q_1", { b: 1, c: "var(--acc)", a: "end" }) + D.txt(512, 214, "q_2", { b: 1, c: "var(--acc)", a: "start" }) +
    D.or(200, 200, 200, Math.min(y, 188), "", { c: M, w: 1.5 }) + D.txt(186, (200 + y) / 2 + 5, "h", { a: "end", c: M }) + D.txt(320, 222, "botnflötur A", { c: M, s: 13 });
}
const tankmynd = D.mynd(640, 240, tankur({}), "Tankur með innflæði q1 að ofan, útflæði q2 neðst og vatnshæð h");

/* Kassi með inn og út: rauði þráðurinn */
const kassi = (inn, ut, gildi) => D.or(90, 80, 220, 80, inn) + D.massi(220, 40, 200, 80, gildi) + D.or(420, 80, 550, 80, ut);

/* Tölulínuplan með rótum annars stigs jöfnu */
function plan(a1, a2) {
  const d = a1 * a1 - 4 * a2, X = v => 360 + v * 38, Y = v => 130 - v * 22; let s = "";
  for (let i = -8; i <= 6; i++) s += D.lina(X(i), 20, X(i), 240, { c: "var(--grid)", w: 1 }); for (let i = -4; i <= 4; i++) s += D.lina(X(-8), Y(i), X(6), Y(i), { c: "var(--grid)", w: 1 });
  s += D.lina(X(-8), 130, X(6), 130, { c: M, w: 1.5 }) + D.lina(X(0), 20, X(0), 240, { c: M, w: 1.5 }) + D.txt(X(6) - 4, 122, "raunhluti", { a: "end", c: M, s: 13 }) + D.txt(X(0) + 8, 32, "þverhluti (j)", { a: "start", c: M, s: 13 });
  [-6, -4, -2, 2, 4].forEach(i => s += D.txt(X(i), 147, nf(i), { c: M, s: 12 })); [-4, -2, 2, 4].forEach(i => s += D.txt(X(0) - 8, Y(i) + 4, nf(i) + "j", { c: M, s: 12, a: "end" }));
  const k = (x, y) => D.leid(`M${X(x) - 7},${Y(y) - 7}l14,14M${X(x) + 7},${Y(y) - 7}l-14,14`, { c: "var(--acc)", w: 3.5 });
  if (d >= 0) s += k((-a1 + Math.sqrt(d)) / 2, 0) + k((-a1 - Math.sqrt(d)) / 2, 0); else s += k(-a1 / 2, Math.sqrt(-d) / 2) + k(-a1 / 2, -Math.sqrt(-d) / 2);
  return s;
}

/* Kaffibolli sem kólnar; f = hversu heitur (0..1) */
function bolli(T, Ta, T0) {
  const f = Math.max(0, Math.min(1, (T - Ta) / Math.max(1, 95 - Ta))), y = 196 - 150 * Math.max(0, Math.min(100, T)) / 100; let g = "";
  for (let i = 0; i < 3; i++) if (f > 0.04) g += D.leid(`M${255 + i * 32},88q-9,-${10 + 12 * f} 0,-${20 + 20 * f}q9,-${8 + 10 * f} 0,-${14 + 14 * f}`, { c: M, w: 0.6 + 2.6 * f });
  return g + D.leid("M220,95H350V165Q350,195 320,195H250Q220,195 220,165Z", { fill: "var(--ok)", w: 2.5 }) + D.leid("M350,110q38,0 34,28q-4,26 -36,26", { w: 2.5 }) +
    D.lina(180, 200, 400, 200, { c: M }) + D.lina(470, 46, 470, 196, { c: M, w: 1.5 }) + D.lina(470, y, 470, 196, { c: "var(--red)", w: 9 }) + D.txt(490, y + 5, nf(+T.toFixed(1)) + " °C", { a: "start", b: 1 }) + D.lina(456, 196 - 1.5 * Ta, 484, 196 - 1.5 * Ta, { c: M, w: 1.5, dash: "3 3" }) + D.txt(450, 201 - 1.5 * Ta, "umhverfi", { a: "end", c: M, s: 13 });
}

/* Bíll á braut; y í metrum, v = hraði */
function bill(y, v) {
  const x = 320 + y * 4, X = Math.max(-60, Math.min(660, x)); let s = D.veggur(20, 150, 600, "n");
  for (let i = -60; i <= 60; i += 20) s += D.lina(320 + i * 4, 150, 320 + i * 4, 142, { c: M, w: 1.5 }) + D.txt(320 + i * 4, 182, nf(i), { c: M, s: 12 });
  s += D.txt(600, 200, "y [m]", { c: M, s: 12 });
  s += D.massi(X - 32, 108, 64, 26, "") + D.leid(`M${X - 20},108l8,-16h24l10,16`, { fill: "var(--paper)" }) + D.hringur(X - 18, 138, 9, { fill: "var(--paper)" }) + D.hringur(X + 18, 138, 9, { fill: "var(--paper)" });
  if (Math.abs(v) > 0.05) s += D.or(X, 72, X + v * 7, 72, "") + D.txt(Math.min(Math.max(X, 90), 550), 56, "hraði y′ = " + nf(+v.toFixed(1)) + " m/s", { c: "var(--acc)", b: 1 }); else s += D.txt(X, 72, "kyrr, y′ = 0", { c: M });
  return s;
}

/* Halli milli tveggja mælipunkta */
function hallamynd(t1, y1, t2, y2, ey, et) {
  const d = Math.max(Math.abs(y2 - y1), 1e-9), up = y2 >= y1, A = [170, up ? 170 : 70], B = [430, up ? 70 : 170];
  return D.mynd(640, 240, D.leid("M80,20V205H600", { c: M }) + D.txt(600, 226, "t [" + et + "]", { c: M, a: "end" }) + D.txt(92, 28, "y [" + ey + "]", { c: M, a: "start" }) + D.lina(A[0] - 45, A[1] + (up ? 17.3 : -17.3), B[0] + 45, B[1] + (up ? -17.3 : 17.3), { c: "var(--acc)", w: 3 }) +
    D.lina(A[0], A[1], B[0], A[1], { c: M, dash: "4 4", w: 1.5 }) + D.lina(B[0], A[1], B[0], B[1], { c: M, dash: "4 4", w: 1.5 }) + D.punktur(A[0], A[1], 5) + D.punktur(B[0], B[1], 5) +
    D.txt((A[0] + B[0]) / 2, A[1] + (up ? 22 : -12), "Δt", { b: 1 }) + D.txt(B[0] + 12, 125, "Δy", { b: 1, a: "start" }) +
    D.txt(A[0] - 10, A[1] + (up ? -12 : 26), "(" + nf(t1) + "; " + nf(y1) + ")", { s: 14 }) + D.txt(B[0] + 14, B[1] + (up ? 24 : -12), "(" + nf(t2) + "; " + nf(y2) + ")", { s: 14, a: "start" }), "Beina gegnum tvo mælipunkta með merktum Δt og Δy");
}

TK.kafli({
  id: "grunnur", hluti: "st", n: "Jöfnur frá grunni", stutt: "Algebran, afleiðan og einingarnar sem allir hinir kaflarnir byggja á.",
  formulur: [
    { n: "Brot í broti", tex: r`\frac{\;\frac{a}{b}\;}{\;\frac{c}{d}\;} = \frac{a\,d}{b\,c}`, ut: "Að deila með broti er að margfalda með því á hvolfi." },
    { n: "Lygri og veldisfall", tex: r`e^{x} = c \iff x = \ln c`, ut: "ln losar x úr veldinu." },
    { n: "Annars stigs jafna", tex: r`r^2 + a_1 r + a_2 = 0 \;\Rightarrow\; r = \frac{-a_1 \pm \sqrt{a_1^2 - 4a_2}}{2}`, ut: "Ef talan undir rótinni er neikvæð eru ræturnar tvinntölur, σ ± jω." },
    { n: "Afleiða veldisfalls", tex: r`\left(e^{-at}\right)' = -a\,e^{-at}`, ut: "Stuðullinn við t kemur niður fyrir framan." },
    { n: "Uppsöfnun", tex: r`\text{breytingarhraði} = \text{inn} - \text{út}`, ut: "Tankur, þéttir, varmi og massi fylgja öll þessari reglu." },
    { n: "Fyrsta raðar jafna við þrep", tex: r`y' + a\,y = b,\; y(0)=0 \;\Rightarrow\; y(t) = \frac{b}{a}\left(1 - e^{-at}\right)`, ut: "Jafnvægisgildið er b/a og tímastuðullinn τ = 1/a." },
    { n: "Snúningshraði", tex: r`\omega = n \cdot \frac{2\pi}{60}`, ut: "n í snúningum á mínútu (RPM), ω í rad/s." }
  ],
  lexiur: [
    /* ---------------------------------------------------------------- 1 */
    {
      id: "einangra", n: "Að einangra stærð", titill: "Að einangra stærð", inn: "Næstum öll dæmi enda á því að þú þarft að fá eina stærð eina og sér. Hér lærir þú aðferðina sem virkar alltaf.",
      blokkir: [
        { t: "txt", h: r`<h2>Jafna er vog í jafnvægi</h2>
<p>Jafnaðarmerkið segir að báðar hliðar séu jafn þungar. Þú mátt gera hvað sem er við aðra hliðina ef þú gerir nákvæmlega það sama við hina.</p>
<p>Að [[einangra|Að einangra x þýðir að umrita jöfnuna þannig að x standi eitt öðrum megin við jafnaðarmerkið og komi hvergi fyrir hinum megin.]] stærð er að afklæða hana, eitt lag í einu. Hver aðgerð er fjarlægð með andstæðu sinni.</p>
<div class="tbl"><table><tr><th>Það sem er gert við x</th><th>Svona losnar þú við það</th><th>Dæmi</th></tr>
<tr><td>\(+\,b\)</td><td>dragðu \(b\) frá báðum megin</td><td>\(x + 3 = 7 \Rightarrow x = 4\)</td></tr>
<tr><td>\(\cdot\,a\)</td><td>deildu með \(a\) báðum megin</td><td>\(5x = 20 \Rightarrow x = 4\)</td></tr>
<tr><td>\(/\,a\)</td><td>margfaldaðu með \(a\) báðum megin</td><td>\(\frac{x}{2} = 6 \Rightarrow x = 12\)</td></tr>
<tr><td>\(\sqrt{x}\)</td><td>settu báðar hliðar í annað veldi</td><td>\(\sqrt{x} = 3 \Rightarrow x = 9\)</td></tr></table></div>
<h3>Í hvaða röð?</h3>
<p>Byrjaðu yst og vinndu þig inn. Fyrst fara plús og mínus, svo margföldun og deiling, síðast rætur og veldi. Það er öfug röð við þá sem þú notar til að reikna.</p>
<h3>Svigar</h3>
<p>Talan fyrir framan sviga margfaldast við <b>alla</b> liði inni í honum: \(3(x - 2) = 3x - 6\). Mínus fyrir framan sviga snýr öllum formerkjum: \(-(x - 2) = -x + 2\).</p>` },
        { t: "syni", n: "Einangra strauminn", s: r`Spennujafna jafnstraumshreyfils er \(v = R\,i + K\,\omega\). Finndu strauminn \(i\).`,
          skref: [
            { h: "Finndu hvað er límt við i", e: r`Straumurinn er margfaldaður með \(R\) og síðan er \(K\,\omega\) lagt við.`, af: "Þá veistu hvaða lög þarf að fjarlægja og í hvaða röð. Það sem var gert síðast fer fyrst." },
            { h: "Dragðu Kω frá báðum megin", e: r`\[ v - K\,\omega = R\,i + K\,\omega - K\,\omega \] \[ v - K\,\omega = R\,i \]`, af: r`Hægra megin styttist \(K\,\omega\) út. Vinstra megin stendur það eftir með mínus. Þetta er það sem margir kalla að færa yfir og skipta um formerki.` },
            { h: "Deildu með R báðum megin", e: r`\[ \frac{v - K\,\omega}{R} = \frac{R\,i}{R} = i \]`, af: r`Deila þarf í <b>alla</b> vinstri hliðina. Þess vegna fer allt \(v - K\,\omega\) upp á brotastrikið.` }
          ],
          svar: r`\[ i = \frac{v - K\,\omega}{R} \] Prófaðu með tölum: \(R = 2\), \(i = 3\), \(K\,\omega = 4\) gefur \(v = 10\). Til baka: \(\frac{10 - 4}{2} = 3\). Stemmir.` },
        { t: "syni", n: "Stærð inni í rót", s: r`Vatn rennur út um gat á tanki samkvæmt jöfnu Bernoullis, \(q = a\sqrt{2\,g\,h}\) (jafna 4.6 í hefti). Í jafnvægi er \(q = v_0\). Finndu vatnshæðina \(h\).`,
          skref: [
            { h: "Settu gildið inn", e: r`\[ a\sqrt{2\,g\,h} = v_0 \]`, af: "Í jafnvægi rennur jafn mikið út og inn." },
            { h: "Deildu með a", e: r`\[ \sqrt{2\,g\,h} = \frac{v_0}{a} \]`, af: r`Rótin þarf að standa ein áður en hún er fjarlægð.` },
            { h: "Settu báðar hliðar í annað veldi", e: r`\[ 2\,g\,h = \left(\frac{v_0}{a}\right)^2 \]`, af: "Annað veldi er andstæða kvaðratrótar. Mundu að setja alla vinstri og alla hægri hliðina í veldið." },
            { h: "Deildu með 2g", e: r`\[ h = \frac{1}{2\,g}\left(\frac{v_0}{a}\right)^2 \]`, af: r`Nú stendur \(h\) eitt. Þetta er jafna 4.8 í hefti.` }
          ],
          svar: r`\[ h = \frac{v_0^2}{2\,g\,a^2} \] Tvöfalt innflæði gefur fjórfalda hæð, því \(v_0\) er í öðru veldi.` },
        { t: "spurn", q: r`Hvað er \(x\) ef \(\frac{x - 4}{3} = 2\)?`, o: [r`\(x = 10\)`, r`\(x = 2\)`, r`\(x = 18\)`, r`\(x = \frac{14}{3}\)`], a: 0, ut: r`Margfaldaðu fyrst með 3: \(x - 4 = 6\). Leggðu svo 4 við: \(x = 10\).`, ov: { 1: r`Hér var 4 dregið frá í stað þess að leggja við. Til að losna við \(-4\) þarf \(+4\) báðum megin.`, 2: r`Hér var 4 lagt við áður en margfaldað var með 3. Brotið liggur yst, svo það fer fyrst.`, 3: r`Hér var 2 deilt með 3 í stað þess að margfalda. Til að losna við deilingu með 3 þarf að margfalda báðar hliðar með 3: \(x - 4 = 6\).` } },
        { t: "leid", id: "g1", n: "Sviginn", make() {
          const x = P([2, 3, 4, 5, 6, -2, -3]), a = P([3, 4, 5, 6]), c = P([1, 2]), b = P([1, 2, 3, 4]), d = a * (x - b) - c * x, V = a * x - c * x;
          return { t: "Leystu jöfnu með sviga", s: r`Finndu \(x\) í jöfnunni \[ ${nf(a)}\,(x - ${nf(b)}) = ${co(c, "x")}${d ? sg(d) : ""} \]`, skref: [
            { q: "Hvað verður vinstri hliðin þegar þú margfaldar upp úr sviganum?", o: [r`\(${nf(a)}x - ${nf(a * b)}\)`, r`\(${nf(a)}x - ${nf(b)}\)`, r`\(${nf(a)}x + ${nf(a * b)}\)`], a: 0, ov: { 1: `Talan ${nf(a)} margfaldast við báða liðina í sviganum, líka við ${nf(b)}.`, 2: "Mínusinn í sviganum helst." }, h: r`\(a(x - b) = a\,x - a\,b\)`, ut: r`Báðir liðirnir margfaldast með ${nf(a)}.` },
            { q: r`Dragðu \(${co(c, "x")}\) frá báðum megin og leggðu \(${nf(a * b)}\) við báðum megin. Hvaða tala stendur þá fyrir framan \(x\) vinstra megin?`, l: "Stuðull við x", a: a - c, h: r`\(${nf(a)}x - ${co(c, "x")}\)`, ut: r`\(${nf(a)}x - ${co(c, "x")} = ${co(a - c, "x")}\).` },
            { q: "Hvaða tala stendur hægra megin?", l: "Hægri hlið", a: d + a * b, h: r`Hægra megin var \(${nf(d)}\) og þú lagðir \(${nf(a * b)}\) við.`, ut: r`\(${nf(d)} + ${nf(a * b)} = ${nf(V)}\), svo jafnan er \(${co(a - c, "x")} = ${nf(V)}\).` },
            { q: r`Deildu með \(${nf(a - c)}\). Hvað er \(x\)?`, l: r`\(x\)`, a: x, h: r`\(\frac{${nf(V)}}{${nf(a - c)}}\)`, ut: r`\(x = ${nf(x)}\).` },
            { q: r`Settu \(x = ${nf(x)}\) inn í upphaflegu vinstri hliðina \(${nf(a)}(x - ${nf(b)})\). Hvað færðu?`, l: "Vinstri hlið", a: a * (x - b), h: "Reiknaðu svigann fyrst.", ut: r`Hægri hliðin gefur \(${nf(c)}\cdot ${sv(x)}${d ? sg(d) : ""} = ${nf(c * x + d)}\). Báðar hliðar eru eins, svo svarið er rétt.` }
          ], lok: r`\(x = ${nf(x)}\). Prófunin í lokin tekur tíu sekúndur og grípur flestar villur.` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Margfaldaðu upp úr svigum og losaðu brot.</li><li>Safnaðu öllu með óþekktu stærðinni öðrum megin.</li><li>Taktu hana út fyrir sviga ef hún kemur oftar en einu sinni fyrir.</li><li>Deildu með því sem er við hana.</li><li>Settu svarið aftur inn.</li></ol>`, gen: [
          { id: "takn", n: "Með táknum", make() {
            const F = [
              { f: r`F = k\,y + c\,v`, x: "v", u: "(F-k*y)/c", v: ["F", "k", "y", "c"], hvad: "Kraftur á gorm og dempara", s: [r`Dragðu \(k\,y\) frá: \(F - k\,y = c\,v\).`, r`Deildu með \(c\): \(v = \frac{F - k\,y}{c}\).`] },
              { f: r`q = \frac{p_1 - p_2}{R}`, x: "p_2", u: "p1-R*q", v: ["p1", "R", "q"], hvad: "Flæði gegnum viðnám", s: [r`Margfaldaðu með \(R\): \(R\,q = p_1 - p_2\).`, r`Leggðu \(p_2\) við: \(R\,q + p_2 = p_1\).`, r`Dragðu \(R\,q\) frá: \(p_2 = p_1 - R\,q\).`] },
              { f: r`v = R\,i + K\,\omega`, x: r`\omega`, u: "(v-R*i)/K", v: ["v", "R", "i", "K"], hvad: "Spennujafna hreyfils", s: [r`Dragðu \(R\,i\) frá: \(v - R\,i = K\,\omega\).`, r`Deildu með \(K\): \(\omega = \frac{v - R\,i}{K}\).`] },
              { f: r`q = a\sqrt{2\,g\,h}`, x: "h", u: "q^2/(2*g*a^2)", v: ["q", "a", "g"], hvad: "Útflæði um gat", s: [r`Deildu með \(a\): \(\frac{q}{a} = \sqrt{2\,g\,h}\).`, r`Settu í annað veldi: \(\frac{q^2}{a^2} = 2\,g\,h\).`, r`Deildu með \(2g\): \(h = \frac{q^2}{2\,g\,a^2}\).`] },
              { f: r`P = \frac{T_1 - T_2}{R}`, x: "T_1", u: "P*R+T2", v: ["P", "R", "T2"], hvad: "Varmaflæði gegnum vegg", s: [r`Margfaldaðu með \(R\): \(P\,R = T_1 - T_2\).`, r`Leggðu \(T_2\) við: \(T_1 = P\,R + T_2\).`] },
              { f: r`K = \frac{b}{a + b}`, x: "a", u: "b/K-b", v: ["b", "K"], hvad: "Spennudeilir", s: [r`Margfaldaðu með \((a+b)\): \(K(a + b) = b\).`, r`Deildu með \(K\): \(a + b = \frac{b}{K}\).`, r`Dragðu \(b\) frá: \(a = \frac{b}{K} - b\).`] }
            ], q = P(F);
            return { t: r`Einangraðu \(${q.x}\)`, s: r`${q.hvad}: \[ ${q.f} \]`, f: [{ l: r`\(${q.x} =\)`, uttr: q.u, vars: q.v }], h: [r`Hvað er gert við \(${q.x}\) og í hvaða röð? Fjarlægðu ysta lagið fyrst.`, q.s[0]], sol: q.s };
          } },
          { id: "tolur", n: "Með tölum", make() {
            const x = P([2, 3, 4, 5, 6, 8, -2, -4]), a = P([4, 5, 6, 7]), c = R(1, 3), b = R(1, 5), d = a * (x + b) - c * x;
            return { t: r`Finndu \(x\)`, s: r`\[ ${nf(a)}\,(x + ${nf(b)}) = ${co(c, "x")}${d ? sg(d) : ""} \]`, f: [{ l: r`\(x\)`, a: x }], h: ["Margfaldaðu fyrst upp úr sviganum.", r`\(${nf(a)}x + ${nf(a * b)} = ${co(c, "x")}${d ? sg(d) : ""}\). Safnaðu x vinstra megin og tölum hægra megin.`],
              sol: [r`Margfaldaðu upp úr sviganum: \(${nf(a)}x + ${nf(a * b)} = ${co(c, "x")}${d ? sg(d) : ""}\).`, r`Dragðu \(${co(c, "x")}\) frá báðum megin: \(${co(a - c, "x")} + ${nf(a * b)} = ${nf(d)}\).`, r`Dragðu \(${nf(a * b)}\) frá báðum megin: \(${co(a - c, "x")} = ${nf(d - a * b)}\).`, r`Deildu með \(${nf(a - c)}\): \(x = ${nf(x)}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 2 */
    {
      id: "brot", n: "Brot og samnefnarar", titill: "Brot og samnefnarar", inn: "Laplace og yfirfærsluföll eru full af brotum. Þrjár reglur duga fyrir þau öll.",
      blokkir: [
        { t: "txt", h: r`<h2>Þrjár reglur</h2>
<p><b>1. Lengja og stytta.</b> Þú mátt margfalda teljara og nefnara með sömu tölu. Gildi brotsins breytist ekki, því þú ert að margfalda með 1.</p>
\[ \frac{a}{b} = \frac{a\cdot c}{b\cdot c} \]
<p><b>2. Samnefnari.</b> Brot er bara hægt að leggja saman ef nefnararnir eru eins. Lengdu þau þangað til þeir eru það.</p>
\[ \frac{a}{b} + \frac{c}{d} = \frac{a\,d}{b\,d} + \frac{c\,b}{d\,b} = \frac{a\,d + c\,b}{b\,d} \]
<p><b>3. Deila með broti.</b> Að deila með broti er að margfalda með því á hvolfi.</p>
\[ \frac{a}{\;\frac{c}{d}\;} = a\cdot\frac{d}{c} \]
<div class="ath"><b>Algengasta villan</b>Þú mátt bara stytta þætti, það er stærðir sem eru <i>margfaldaðar</i> við allt. Í \(\frac{s + 2}{s}\) má ekki strika út \(s\), því \(s\) er lagt við 2 í teljaranum.</div>
<h3>Taka út fyrir sviga</h3>
<p>Þegar óþekkta stærðin kemur fyrir í tveimur liðum tekur þú hana út fyrir sviga: \(s\,Y + 5\,Y = (s + 5)\,Y\). Lestu þetta aftur á bak til að sannfærast: ef þú margfaldar upp úr sviganum færðu sömu liðina aftur.</p>` },
        { t: "syni", n: "Viðnám í hliðtengingu", s: r`Tvö viðnám í hliðtengingu fylgja reglunni \(\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}\). Finndu \(R\).`,
          skref: [
            { h: "Finndu samnefnara hægra megin", e: r`Samnefnarinn er \(R_1 R_2\). Lengdu fyrra brotið með \(R_2\) og það seinna með \(R_1\): \[ \frac{1}{R} = \frac{R_2}{R_1 R_2} + \frac{R_1}{R_1 R_2} \]`, af: "Margfeldi nefnaranna gengur alltaf sem samnefnari." },
            { h: "Leggðu teljarana saman", e: r`\[ \frac{1}{R} = \frac{R_1 + R_2}{R_1 R_2} \]`, af: "Nú eru nefnararnir eins, svo aðeins teljararnir leggjast saman." },
            { h: "Snúðu báðum hliðum við", e: r`\[ R = \frac{R_1 R_2}{R_1 + R_2} \]`, af: r`Við viljum \(R\), ekki \(\frac{1}{R}\). Ef tvær stærðir eru jafnar eru þær líka jafnar á hvolfi. Þetta má bara gera þegar hvor hlið er <b>eitt</b> brot.` }
          ],
          svar: r`\[ R = \frac{R_1 R_2}{R_1 + R_2} \] Með \(R_1 = R_2 = 10\) fæst \(R = \frac{100}{20} = 5\). Tvær jafnar leiðir hleypa tvöfalt meiri straumi í gegn.` },
        { t: "syni", n: "Einangra Y í jöfnu með broti", s: r`Þessi jafna kemur upp í sýnidæmi úr viku 4: \[ 5\,s\,Y - 15 + 2\,Y = \frac{4}{s} \] Finndu \(Y\). Taktu \(s\) sem venjulega tölu sem þú þekkir ekki.`,
          skref: [
            { h: "Færðu liðinn án Y yfir", e: r`Leggðu 15 við báðum megin: \[ 5\,s\,Y + 2\,Y = \frac{4}{s} + 15 \]`, af: "Allt með Y á að vera öðrum megin og allt hitt hinum megin." },
            { h: "Taktu Y út fyrir sviga", e: r`\[ (5s + 2)\,Y = \frac{4}{s} + 15 \]`, af: "Þá kemur Y bara einu sinni fyrir og hægt er að deila með sviganum." },
            { h: "Settu hægri hliðina á eitt brotastrik", e: r`Skrifaðu 15 sem \(\frac{15\,s}{s}\): \[ (5s + 2)\,Y = \frac{4}{s} + \frac{15\,s}{s} = \frac{4 + 15\,s}{s} \]`, af: r`Heil tala er brot með nefnarann 1. Hún er lengd með \(s\) eins og hvert annað brot.` },
            { h: "Deildu með sviganum", e: r`\[ Y = \frac{4 + 15\,s}{s\,(5s + 2)} \]`, af: "Að deila broti með stærð setur stærðina í nefnarann." }
          ],
          svar: r`\[ Y = \frac{15\,s + 4}{s\,(5s + 2)} \] Þessi fjögur skref koma fyrir í hverju einasta Laplace-dæmi.` },
        { t: "spurn", q: r`Hvert þessara er sama og \(\frac{3}{s} + 2\)?`, o: [r`\(\frac{3 + 2s}{s}\)`, r`\(\frac{5}{s}\)`, r`\(\frac{3 + 2}{s}\)`, r`\(\frac{6}{s}\)`], a: 0, ut: r`Lengdu 2 með \(s\): \(2 = \frac{2s}{s}\). Þá er summan \(\frac{3 + 2s}{s}\).`, ov: { 1: r`Prófaðu \(s = 1\): vinstri hliðin er 5 og þetta er líka 5. Prófaðu svo \(s = 3\): vinstri hliðin er 3 en \(\frac{5}{3}\) er ekki 3.`, 2: r`Talan 2 hefur nefnarann 1. Hana þarf að lengja með \(s\) áður en hún fer á sama brotastrik.`, 3: r`Hér var margfaldað í stað þess að leggja saman.` } },
        { t: "leid", id: "g2", n: "Einangra Y", make() {
          const a = R(2, 6), b = R(1, 9), c = P([2, 3, 4, 5]);
          return { t: r`Einangraðu \(Y\) skref fyrir skref`, s: r`\[ s\,Y - ${nf(c)} + ${nf(a)}\,Y = \frac{${nf(b)}}{s} \]`, skref: [
            { q: r`Hvað gerir þú fyrst við \(-${nf(c)}\)?`, o: [`Legg ${nf(c)} við báðum megin`, `Dreg ${nf(c)} frá báðum megin`, `Deili með ${nf(c)} báðum megin`], a: 0, ov: { 1: r`Þá stæði \(-${nf(2 * c)}\) vinstra megin. Þú þarft andstæðu mínussins.`, 2: r`Talan er ekki margfölduð við neitt, hún er dregin frá.` }, h: "Andstæða þess að draga frá er að leggja við.", ut: r`\(s\,Y + ${nf(a)}\,Y = \frac{${nf(b)}}{s} + ${nf(c)}\).` },
            { q: r`Taktu \(Y\) út fyrir sviga vinstra megin. Hvað stendur í sviganum?`, vars: ["s"], uttr: `s+${a}`, fyrir: r`Svigi`, h: r`\(s\,Y + ${nf(a)}\,Y = (\;?\;)\,Y\)`, ut: r`\((s + ${nf(a)})\,Y\).` },
            { q: r`Settu \(\frac{${nf(b)}}{s} + ${nf(c)}\) á eitt brotastrik með nefnarann \(s\). Hver verður teljarinn?`, vars: ["s"], uttr: `${c}*s+${b}`, fyrir: "Teljari", h: [r`Skrifaðu \(${nf(c)}\) sem \(\frac{${nf(c)}\,s}{s}\).`, "Leggðu teljarana saman."], ut: r`\(\frac{${nf(c)}s + ${nf(b)}}{s}\).` },
            { q: r`Deildu með sviganum. Hvað er \(Y\)?`, vars: ["s"], uttr: `(${c}*s+${b})/(s*(s+${a}))`, tex: r`\frac{${nf(c)}s + ${nf(b)}}{s\,(s + ${nf(a)})}`, fyrir: r`\(Y =\)`, h: "Sviginn fer í nefnarann með s. Settu sviga utan um allan nefnarann þegar þú slærð inn.", ut: r`Nefnarinn er \(s\,(s + ${nf(a)})\).` }
          ], lok: r`\[ Y = \frac{${nf(c)}s + ${nf(b)}}{s\,(s + ${nf(a)})} \]` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \frac{a}{b} + \frac{c}{d} = \frac{a\,d + c\,b}{b\,d} \]\[ \frac{G}{1 + G\,H}\text{: margfaldaðu ofan og neðan með nefnara } G \]<p>Ef þú ert í vafa um einföldun skaltu setja inn eina tölu, til dæmis \(s = 1\), í báðar útgáfur.</p>`, gen: [
          { id: "sam", n: "Á eitt brotastrik", make() {
            const A = R(1, 6), B = R(1, 6), a = R(1, 4), b = a + R(1, 4), m = P([1, -1]);
            const p = A + m * B, q = A * b + m * B * a;
            return { t: "Finndu teljarann", s: r`Settu á sameiginlegt brotastrik með nefnarann \((s + ${nf(a)})(s + ${nf(b)})\): \[ \frac{${nf(A)}}{s + ${nf(a)}} ${m > 0 ? "+" : "-"} \frac{${nf(B)}}{s + ${nf(b)}} \]`, f: [{ l: "Teljari", uttr: `${A}*(s+${b})+(${m * B})*(s+${a})`, vars: ["s"], tex: pol([p, q], "s") }],
              h: [r`Lengdu fyrra brotið með \((s + ${nf(b)})\) og það seinna með \((s + ${nf(a)})\).`, r`Teljarinn er \(${nf(A)}(s + ${nf(b)}) ${m > 0 ? "+" : "-"} ${nf(B)}(s + ${nf(a)})\).`],
              sol: [r`Lengdu hvort brot með nefnara hins: \(${nf(A)}(s + ${nf(b)}) ${m > 0 ? "+" : "-"} ${nf(B)}(s + ${nf(a)})\).`, r`Margfaldaðu upp úr svigunum: \(${co(A, "s")} + ${nf(A * b)}${sg(m * B, "s")}${sg(m * B * a)}\).`, r`Safnaðu saman: \(${pol([p, q], "s")}\).`] };
          } },
          { id: "ibrot", n: "Brot í broti", make() {
            const K = R(2, 12), a = R(1, 6), T = P([1, 1, 2, 3]);
            return { t: "Einfaldaðu brot í broti", s: r`Þetta form kemur upp í hverri afturvirkni: \[ \frac{\frac{${nf(K)}}{${co(T, "s")} + ${nf(a)}}}{1 + \frac{${nf(K)}}{${co(T, "s")} + ${nf(a)}}} = \frac{${nf(K)}}{\;?\;} \] Hver er nefnarinn?`, f: [{ l: "Nefnari", uttr: `${T}*s+${a + K}`, vars: ["s"], tex: pol([T, a + K], "s") }],
              h: [r`Margfaldaðu teljara og nefnara stóra brotsins með \((${co(T, "s")} + ${nf(a)})\).`, r`Í nefnaranum: \(1\cdot(${co(T, "s")} + ${nf(a)}) + ${nf(K)}\).`],
              sol: [r`Margfaldaðu ofan og neðan með \((${co(T, "s")} + ${nf(a)})\). Gildið breytist ekki.`, r`Teljarinn verður \(${nf(K)}\).`, r`Nefnarinn verður \((${co(T, "s")} + ${nf(a)}) + ${nf(K)} = ${pol([T, a + K], "s")}\).`] };
          } },
          { id: "vidnam", n: "Samnefnari með tölum", make() {
            const [a, b] = P([[3, 6], [4, 12], [6, 12], [10, 15], [20, 30], [5, 20], [10, 40], [12, 24], [30, 60]]), x = a * b / (a + b);
            return { t: "Viðnám í hliðtengingu", s: r`\[ \frac{1}{R} = \frac{1}{${nf(a)}} + \frac{1}{${nf(b)}} \] Öll viðnám eru í Ω. Finndu \(R\).`, f: [{ l: r`\(R\)`, a: x, u: "Ω" }], h: [r`Samnefnarinn getur verið \(${nf(a)}\cdot ${nf(b)} = ${nf(a * b)}\).`, r`\(\frac{1}{R} = \frac{${nf(a + b)}}{${nf(a * b)}}\). Mundu að snúa við í lokin.`],
              sol: [r`\(\frac{1}{R} = \frac{${nf(b)}}{${nf(a * b)}} + \frac{${nf(a)}}{${nf(a * b)}} = \frac{${nf(a + b)}}{${nf(a * b)}}\).`, r`Snúðu báðum hliðum við: \(R = \frac{${nf(a * b)}}{${nf(a + b)}} = ${nf(x)}\) Ω.`, "Athugaðu: svarið er minna en minna viðnámið. Það er alltaf þannig í hliðtengingu."] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 3 */
    {
      id: "veldi", n: "Veldi, e og ln", titill: "Veldi, e og ln", inn: "Kaffi sem kólnar, þéttir sem tæmist og tankur sem fyllist fylgja öll sama fallinu.",
      blokkir: [
        { t: "txt", h: r`<h2>Veldareglurnar</h2>
<div class="tbl"><table><tr><th>Regla</th><th>Dæmi</th></tr>
<tr><td>\(x^a\cdot x^b = x^{a+b}\)</td><td>\(10^3\cdot 10^{-6} = 10^{-3}\)</td></tr>
<tr><td>\(\left(x^a\right)^b = x^{a\,b}\)</td><td>\(\left(e^{-t}\right)^2 = e^{-2t}\)</td></tr>
<tr><td>\(x^{-a} = \frac{1}{x^a}\)</td><td>\(e^{-2} = \frac{1}{e^2}\)</td></tr>
<tr><td>\(x^0 = 1\)</td><td>\(e^{0} = 1\)</td></tr></table></div>
<h2>Talan e</h2>
<p>\(e \approx 2{,}718\) er tala eins og π. Fallið \(e^{-t/\tau}\) lýsir öllu sem dvínar hraðast fyrst og svo hægar og hægar. Hér er \(\tau\) (tá) [[tímastuðullinn|Tíminn sem það tekur fallið að minnka niður í 37% af upphafsgildinu. Hann er alltaf í tímaeiningu, til dæmis sekúndum.]].</p>
<div class="tbl"><table><tr><th>\(t\)</th><td>0</td><td>\(\tau\)</td><td>\(2\tau\)</td><td>\(3\tau\)</td><td>\(4\tau\)</td></tr><tr><th>\(e^{-t/\tau}\)</th><td>1</td><td>0,368</td><td>0,135</td><td>0,050</td><td>0,018</td></tr></table></div>
<p>Eftir \(4\tau\) eru minna en 2% eftir. Þess vegna er sagt að kerfi hafi náð jafnvægi eftir \(4\tau\).</p>
<h2>ln losar þig úr veldinu</h2>
<p>[[Náttúrulegi lygrinn|Skrifaður ln á reiknivélinni. ln(c) er svarið við spurningunni: í hvaða veldi þarf að setja e til að fá c?]] \(\ln\) er andstæða \(e\). Ef \(e^x = c\) þá er \(x = \ln c\). Tvennt sem er gott að muna: \(\ln 1 = 0\), og \(\ln\) af tölu milli 0 og 1 er neikvæð.</p>` },
        { t: "syni", n: "Hve lengi þar til 98% er náð?", s: r`Kerfi svarar þrepi með \(y(t) = K\left(1 - e^{-t/\tau}\right)\). Hvenær er \(y\) komið í 98% af lokagildinu \(K\)?`,
          skref: [
            { h: "Settu upp jöfnuna", e: r`\[ K\left(1 - e^{-t/\tau}\right) = 0{,}98\,K \]`, af: "98% af lokagildinu er 0,98 sinnum K." },
            { h: "Deildu með K", e: r`\[ 1 - e^{-t/\tau} = 0{,}98 \]`, af: "K er margfaldað við alla vinstri hliðina, svo það styttist út. Tíminn er óháður því hversu stórt þrepið er." },
            { h: "Láttu veldisfallið standa eitt", e: r`Dragðu 1 frá: \(-e^{-t/\tau} = -0{,}02\). Margfaldaðu með \(-1\): \[ e^{-t/\tau} = 0{,}02 \]`, af: r`Það má ekki taka \(\ln\) fyrr en \(e\)-liðurinn er einn. \(\ln(1 - e^{x})\) einfaldast ekki.` },
            { h: "Taktu ln báðum megin", e: r`\[ -\frac{t}{\tau} = \ln 0{,}02 = -3{,}912 \]`, af: r`\(\ln\) og \(e\) eyða hvort öðru og eftir stendur veldisvísirinn.` },
            { h: "Margfaldaðu með −τ", e: r`\[ t = 3{,}912\,\tau \approx 4\,\tau \]`, af: "Mínus sinnum mínus er plús, svo tíminn er jákvæður eins og hann á að vera." }
          ],
          svar: r`\(t = 3{,}91\,\tau\). Í heftinu og á prófum er þetta námundað í \(4\tau\).`, pl: { f: t => 1 - Math.exp(-t), xmax: 6, yref: 1, yrefl: "K =", xl: "t/τ", yl: "y/K", marks: [{ x: 1, l: "τ" }, { x: 4, l: "4τ" }] } },
        { t: "spurn", q: r`Hvað er \(t\) ef \(e^{-2t} = 0{,}5\)?`, o: [r`\(t = \frac{\ln 0{,}5}{-2} = 0{,}347\)`, r`\(t = \frac{\ln 0{,}5}{2} = -0{,}347\)`, r`\(t = \ln\frac{0{,}5}{-2}\)`], a: 0, ut: r`Taktu ln: \(-2t = \ln 0{,}5 = -0{,}693\). Deildu með \(-2\).`, ov: { 1: r`Það er \(-2\) við \(t\), svo deila þarf með \(-2\). Neikvæður tími er merki um að formerki hafi týnst.`, 2: "Taktu ln af 0,5 fyrst og deildu svo. Lygri af neikvæðri tölu er ekki til meðal rauntalna." } },
        { t: "leid", id: "g3", n: "Þéttir hleðst", make() {
          const V = P([5, 10, 12, 20]), tau = P([0.2, 0.5, 2, 4]), p = P([0.5, 0.6, 0.75, 0.8, 0.9]), u = V * p, t = -tau * Math.log(1 - p);
          return { t: "Hvenær nær spennan tilteknu gildi?", s: r`Spenna yfir þétti er \(u(t) = ${nf(V)}\left(1 - e^{-t/${nf(tau)}}\right)\) V. Hvenær er hún orðin ${nf(u)} V?`, skref: [
            { q: r`Settu \(u = ${nf(u)}\) og deildu með ${nf(V)} báðum megin. Hvaða tala stendur vinstra megin?`, l: r`\(1 - e^{-t/${nf(tau)}} =\)`, a: p, h: r`\(\frac{${nf(u)}}{${nf(V)}}\)`, ut: r`\(${nf(p)} = 1 - e^{-t/${nf(tau)}}\).` },
            { q: r`Einangraðu veldisfallið. Hvað er \(e^{-t/${nf(tau)}}\)?`, l: r`\(e^{-t/${nf(tau)}}\)`, a: 1 - p, h: r`Leggðu \(e^{-t/${nf(tau)}}\) við og dragðu ${nf(p)} frá.`, ut: r`\(e^{-t/${nf(tau)}} = 1 - ${nf(p)} = ${nf(1 - p)}\).` },
            { q: "Taktu ln báðum megin. Hvað er ln af hægri hliðinni?", l: r`\(\ln ${nf(1 - p)}\)`, a: Math.log(1 - p), h: ["Notaðu ln-takkann á reiknivélinni, ekki log.", "Svarið er neikvætt því talan er minni en 1."], ut: r`\(-\frac{t}{${nf(tau)}} = ${nf(Math.log(1 - p))}\).` },
            { q: r`Margfaldaðu með \(-${nf(tau)}\). Hvað er \(t\)?`, l: r`\(t\)`, a: t, u: "s", h: r`\(-${nf(tau)}\cdot (${nf(Math.log(1 - p))})\)`, ut: r`\(t = ${nf(t)}\) s, sem er ${nf(t / tau)} tímastuðlar.` }
          ], lok: r`Spennan er ${nf(u)} V eftir ${nf(t)} s.`, pl: { f: x => V * (1 - Math.exp(-x / tau)), xmax: 5 * tau, yref: V, yl: "u [V]", marks: [{ x: t, l: nf(t) + " s" }] } };
        } },
        { t: "herma", n: "Kaffi sem kólnar", s: "Hitinn nálgast umhverfishitann. Dragðu sleðana og skoðaðu hvað hver tala gerir við ferilinn.", w: 640, h: 220, te: "mín",
          breytur: [{ k: "T0", n: r`Upphafshiti \(T_0\)`, min: 40, max: 95, step: 5, v: 90, u: "°C" }, { k: "Ta", n: r`Umhverfishiti \(T_a\)`, min: 0, max: 30, step: 5, v: 20, u: "°C" }, { k: "tau", n: r`Tímastuðull \(\tau\)`, min: 5, max: 40, step: 5, v: 20, u: "mín" }],
          tmax: 100, svorun: p => fyrsta(p.T0, p.Ta, p.tau), teikna: (p, t, T) => bolli(T, p.Ta, p.T0),
          jafna: p => r`\(T(t) = ${nf(p.Ta)} + ${nf(p.T0 - p.Ta)}\,e^{-t/${nf(p.tau)}}\)`, graf: p => ({ yl: "T [°C]", yref: p.Ta, yrefl: "umhverfi", ymin: 0, ymax: 100, marks: [{ x: p.tau, l: "τ" }, { x: 4 * p.tau, l: "4τ" }] }),
          maelar: p => [{ l: r`Hiti eftir einn tímastuðul`, v: p.Ta + (p.T0 - p.Ta) * Math.exp(-1), u: "°C" }, { l: r`Komið í 60 °C eftir`, v: p.T0 > 60 ? p.tau * Math.log((p.T0 - p.Ta) / (60 - p.Ta)) : 0, u: "mín" }],
          verkefni: [
            { q: "Kaffið á að vera um það bil búið að ná umhverfishita eftir 40 mínútur. Hvaða tímastuðul þarf?", ok: p => p.tau === 10, ut: r`\(4\tau = 40\) mín gefur \(\tau = 10\) mín.` },
            { q: "Láttu kaffið byrja í 80 °C og stilltu þannig að 37% af hitamuninum við umhverfið séu eftir þegar 30 mínútur eru liðnar.", ok: p => p.tau === 30 && p.T0 === 80, ut: r`Eftir einn tímastuðul eru 37% af hitamuninum eftir. Þess vegna er \(\tau = 30\) mín.` }
          ] },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Láttu \(e\)-liðinn standa einan.</li><li>Taktu \(\ln\) báðum megin.</li><li>Einangraðu það sem þig vantar úr veldisvísinum.</li></ol>\[ e^{-t/\tau} = c \Rightarrow t = -\tau\ln c \]`, gen: [
          { id: "timi", n: "Finndu tímann", make() {
            const Ta = P([5, 10, 20]), D0 = P([40, 50, 60, 80]), tau = P([5, 10, 15, 25]), f = P([0.1, 0.2, 0.25, 0.4, 0.5]), T0 = Ta + D0, T = Ta + D0 * f, t = -tau * Math.log(f);
            return { t: "Hvenær hefur hlutur kólnað niður í gefinn hita?", s: r`Hiti hlutar er \(T(t) = ${nf(Ta)} + ${nf(D0)}\,e^{-t/${nf(tau)}}\) °C, þar sem \(t\) er í mínútum. Hvenær er hitinn ${nf(T)} °C?`, f: [{ l: r`\(e^{-t/${nf(tau)}}\)`, a: f }, { l: r`\(t\)`, a: t, u: "mín" }], h: [`Dragðu ${nf(Ta)} frá báðum megin og deildu með ${nf(D0)}.`, r`Taktu ln og margfaldaðu með \(-${nf(tau)}\).`],
              sol: [r`\(${nf(T)} = ${nf(Ta)} + ${nf(D0)}\,e^{-t/${nf(tau)}}\). Dragðu ${nf(Ta)} frá: \(${nf(T - Ta)} = ${nf(D0)}\,e^{-t/${nf(tau)}}\).`, r`Deildu með ${nf(D0)}: \(e^{-t/${nf(tau)}} = ${nf(f)}\).`, r`Taktu ln: \(-\frac{t}{${nf(tau)}} = ${nf(Math.log(f))}\).`, r`\(t = ${nf(t)}\) mín.`], pl: { f: x => Ta + D0 * Math.exp(-x / tau), xmax: 5 * tau, ymin: 0, yref: Ta, yl: "T [°C]", xl: "t [mín]", marks: [{ x: t, l: nf(t) + " mín" }] } };
          } },
          { id: "tau", n: "Finndu tímastuðulinn", make() {
            const K = P([2, 4, 5, 10, 50]), t1 = P([2, 3, 5, 10, 30]), p = P([0.2, 0.4, 0.5, 0.7, 0.8]), tau = -t1 / Math.log(1 - p);
            return { t: "Reiknaðu tímastuðul út frá einni mælingu", s: r`Kerfi svarar þrepi með \(y(t) = ${nf(K)}\left(1 - e^{-t/\tau}\right)\). Eftir ${nf(t1)} s mælist \(y = ${nf(K * p)}\). Hver er \(\tau\)?`, f: [{ l: r`\(\tau\)`, a: tau, u: "s" }], h: [r`Settu inn: \(${nf(K * p)} = ${nf(K)}\left(1 - e^{-${nf(t1)}/\tau}\right)\) og deildu með ${nf(K)}.`, r`\(e^{-${nf(t1)}/\tau} = ${nf(1 - p)}\). Taktu ln.`],
              sol: [r`Deildu með ${nf(K)}: \(1 - e^{-${nf(t1)}/\tau} = ${nf(p)}\).`, r`\(e^{-${nf(t1)}/\tau} = ${nf(1 - p)}\).`, r`Taktu ln: \(-\frac{${nf(t1)}}{\tau} = ${nf(Math.log(1 - p))}\).`, r`Margfaldaðu með \(\tau\) og deildu með \(${nf(Math.log(1 - p))}\): \(\tau = \frac{-${nf(t1)}}{${nf(Math.log(1 - p))}} = ${nf(tau)}\) s.`], pl: { f: x => K * (1 - Math.exp(-x / tau)), xmax: 5 * tau, yref: K, yl: "y", marks: [{ x: t1, l: nf(t1) + " s" }] } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 4 */
    {
      id: "annars", n: "Annars stigs jafnan", titill: "Annars stigs jafna og tvinntölur", inn: "Ræturnar segja til um hvort kerfi sveiflast eða ekki. Þess vegna leysir þú þessa jöfnu í nær hverju dæmi.",
      blokkir: [
        { t: "txt", h: r`<h2>Formúlan</h2>
<p>[[Rót|Rót jöfnu er tala sem gerir jöfnuna sanna. Hér er það tala r sem gerir vinstri hliðina núll.]] jöfnunnar \(r^2 + a_1 r + a_2 = 0\) finnur þú með</p>
\[ r = \frac{-a_1 \pm \sqrt{a_1^2 - 4\,a_2}}{2} \]
<p>Þetta er jafna 10.13 í hefti. Ef stuðull er við \(r^2\) skaltu deila með honum fyrst.</p>
<h3>Talan undir rótinni ræður öllu</h3>
<div class="tbl"><table><tr><th>\(D = a_1^2 - 4a_2\)</th><th>Rætur</th><th>Hvað gerir kerfið?</th></tr>
<tr><td>jákvæð</td><td>tvær ólíkar rauntölur</td><td>engin sveifla</td></tr>
<tr><td>núll</td><td>ein tvöföld rauntala</td><td>á mörkunum</td></tr>
<tr><td>neikvæð</td><td>tvær tvinntölur, \(\sigma \pm j\,\omega\)</td><td>sveiflast</td></tr></table></div>
<h2>Hvað er j?</h2>
<p>Engin venjuleg tala gefur \(-1\) í öðru veldi. Þess vegna var búin til ný tala, \(j\), með eina reglu:</p>
\[ j^2 = -1 \]
<p>Stærðfræðingar kalla hana \(i\) en í verkfræði er \(i\) frátekið fyrir straum. Rót af neikvæðri tölu verður þá \(\sqrt{-4} = \sqrt{4}\cdot\sqrt{-1} = 2j\).</p>
<p>[[Tvinntala|Tala með tvo hluta, raunhluta og þverhluta. Hún er teiknuð sem punktur í plani en ekki á línu.]] \(\sigma + j\,\omega\) er punktur í plani. Lárétta staðsetningin er \(\sigma\) (sigma) og sú lóðrétta er \(\omega\) (ómega). Tölurnar \(\sigma + j\omega\) og \(\sigma - j\omega\) eru speglun hvor af annarri og kallast samoka.</p>` },
        { t: "syni", n: "Tvær rauntölurætur", s: r`Finndu rætur \(r^2 + 5r + 6 = 0\) (kennijafna úr sýnidæmi í viku 4).`,
          skref: [
            { h: "Lestu stuðlana", e: r`\(a_1 = 5\) og \(a_2 = 6\).`, af: "Formerkin fylgja með. Ef liðurinn væri \(-5r\) væri \(a_1 = -5\)." },
            { h: "Reiknaðu töluna undir rótinni", e: r`\[ D = 5^2 - 4\cdot 6 = 25 - 24 = 1 \]`, af: "Hún er jákvæð, svo ræturnar verða tvær rauntölur." },
            { h: "Settu í formúluna", e: r`\[ r = \frac{-5 \pm \sqrt{1}}{2} \quad\Rightarrow\quad r_1 = \frac{-4}{2} = -2, \quad r_2 = \frac{-6}{2} = -3 \]`, af: "Plúsinn gefur aðra rótina og mínusinn hina." },
            { h: "Þáttaðu", e: r`\[ r^2 + 5r + 6 = (r + 2)(r + 3) \]`, af: r`Rótin \(-2\) gefur þáttinn \((r + 2)\), því hann er núll þegar \(r = -2\). Formerkið snýst alltaf við.` }
          ],
          svar: r`Ræturnar eru \(-2\) og \(-3\). Flýtileið: leitaðu að tveimur tölum sem hafa summuna 5 og margfeldið 6.` },
        { t: "syni", n: "Tvinntölurætur", s: r`Finndu rætur \(r^2 + 2r + 2 = 0\) (dæmi 10.4.1 e í hefti og spurning 1 á lokaprófi 2024).`,
          skref: [
            { h: "Talan undir rótinni", e: r`\[ D = 2^2 - 4\cdot 2 = 4 - 8 = -4 \]`, af: "Hún er neikvæð. Það er ekki villa, heldur merki um að kerfið sveiflist." },
            { h: "Skrifaðu rótina með j", e: r`\[ \sqrt{-4} = \sqrt{4}\cdot\sqrt{-1} = 2j \]`, af: "Taktu mínusinn út sem j og reiknaðu svo venjulega rót." },
            { h: "Settu í formúluna", e: r`\[ r = \frac{-2 \pm 2j}{2} = -1 \pm j \]`, af: "Deila þarf í báða liðina með 2." },
            { h: "Lestu σ og ω", e: r`\(\sigma = -1\) og \(\omega = 1\).`, af: r`\(\sigma\) er það sem stendur án \(j\) og \(\omega\) er talan við \(j\), alltaf skrifuð jákvæð.` }
          ],
          svar: r`\(r = -1 \pm j\). Prófaðu: \((-1 + j)^2 + 2(-1 + j) + 2 = (1 - 2j - 1) - 2 + 2j + 2 = 0\). Hér var notað að \(j^2 = -1\).` },
        { t: "spurn", q: r`Hvað er \(\sqrt{-9}\)?`, o: [r`\(3j\)`, r`\(-3\)`, r`\(-3j\cdot j\)`, "Það er ekki til og dæmið er óleysanlegt"], a: 0, ut: r`\((3j)^2 = 9\,j^2 = -9\).`, ov: { 1: r`\((-3)^2 = +9\), ekki \(-9\). Mínus sinnum mínus er plús.`, 2: r`\(-3j\cdot j = -3j^2 = 3\) og \(3^2 = 9\).`, 3: r`Engin rauntala gengur, en \(j\) er búin til fyrir nákvæmlega þetta.` } },
        { t: "leid", id: "g4", n: "Finndu ræturnar", make() {
          const tv = P([0, 1]), a = tv ? P([1, 2, 3]) : R(1, 4), w = tv ? P([1, 2, 3, 4]) : 0, b = tv ? a : a + R(1, 4), c = P([1, 2, 3]), a1 = a + b, a2 = tv ? a * a + w * w : a * b, dd = a1 * a1 - 4 * a2;
          return { t: "Finndu rætur kennijöfnunnar", s: r`\[ ${pol([c, c * a1, c * a2], "r")} = 0 \]`, skref: [
            ...(c > 1 ? [{ q: r`Deildu með ${nf(c)} svo \(r^2\) hafi stuðulinn 1. Hvað verður \(a_1\), stuðullinn við \(r\)?`, l: r`\(a_1\)`, a: a1, h: r`\(\frac{${nf(c * a1)}}{${nf(c)}}\)`, ut: r`Jafnan er nú \(${pol([1, a1, a2], "r")} = 0\).` }] : []),
            { q: r`Reiknaðu töluna undir rótinni, \(a_1^2 - 4a_2\).`, l: r`\(D\)`, a: dd, abs: 0.01, h: r`\(${nf(a1)}^2 - 4\cdot ${nf(a2)}\)`, ut: r`\(${nf(a1 * a1)} - ${nf(4 * a2)} = ${nf(dd)}\).` },
            { q: "Hvers konar rætur eru þetta?", o: ["Tvær ólíkar rauntölur", "Tvöföld rauntölurót", "Tvær samoka tvinntölur"], a: tv ? 2 : 0, ov: { 0: "Skoðaðu formerkið á tölunni sem þú varst að reikna. Rót af neikvæðri tölu er ekki rauntala.", 1: "Tvöföld rót fæst bara þegar talan undir rótinni er nákvæmlega núll.", 2: "Tvinntölur koma bara þegar talan undir rótinni er neikvæð." }, ut: tv ? "Talan er neikvæð, svo ræturnar eru tvinntölur og kerfið sveiflast." : "Talan er jákvæð, svo ræturnar eru tvær rauntölur." },
            ...(tv ? [{ q: r`Hver er raunhlutinn \(\sigma = \frac{-a_1}{2}\)?`, l: r`\(\sigma\)`, a: -a, h: r`\(\frac{-${nf(a1)}}{2}\)`, ut: r`\(\sigma = ${nf(-a)}\).` }, { q: r`Hver er þverhlutinn \(\omega = \frac{\sqrt{${nf(-dd)}}}{2}\)?`, l: r`\(\omega\)`, a: w, h: r`\(\sqrt{${nf(-dd)}} = ${nf(2 * w)}\)`, ut: r`Ræturnar eru \(${nf(-a)} \pm ${co(w, "j")}\).` }]
              : [{ q: "Hver er rótin sem er nær núlli (plúsinn)?", l: r`\(r_1\)`, a: -a, h: r`\(\frac{-${nf(a1)} + ${nf(Math.sqrt(dd))}}{2}\)`, ut: r`\(r_1 = ${nf(-a)}\).` }, { q: "Hver er hin rótin (mínusinn)?", l: r`\(r_2\)`, a: -b, h: r`\(\frac{-${nf(a1)} - ${nf(Math.sqrt(dd))}}{2}\)`, ut: r`\(r_2 = ${nf(-b)}\). Þáttunin er \((r + ${nf(a)})(r + ${nf(b)})\).` }])
          ], lok: tv ? r`\(r = ${nf(-a)} \pm ${co(w, "j")}\). Athugaðu: \(\sigma^2 + \omega^2 = ${nf(a * a)} + ${nf(w * w)} = ${nf(a2)} = a_2\).` : r`\(r = ${nf(-a)}\) og \(r = ${nf(-b)}\). Athugaðu: summan með öfugu formerki er \(${nf(a1)} = a_1\) og margfeldið er \(${nf(a2)} = a_2\).`, mynd: null };
        } },
        { t: "herma", n: "Hvar lenda ræturnar?", s: r`Krossarnir sýna rætur \(r^2 + a_1 r + a_2 = 0\) í tvinntöluplaninu. Dragðu stuðlana og fylgstu með.`, w: 640, h: 260, kyrr: true,
          breytur: [{ k: "a1", n: r`\(a_1\)`, min: -4, max: 8, step: 1, v: 6 }, { k: "a2", n: r`\(a_2\)`, min: 0, max: 16, step: 1, v: 5 }], teikna: p => plan(p.a1, p.a2),
          jafna: p => r`\(${pol([1, p.a1, p.a2], "r")} = 0\)`, maelar: p => { const d = p.a1 * p.a1 - 4 * p.a2, q = Math.sqrt(Math.abs(d)) / 2, s = -p.a1 / 2; return [{ l: r`\(a_1^2 - 4a_2\)`, v: d }, { l: "Rætur", v: d > 0 ? nf(s + q) + " og " + nf(s - q) : d === 0 ? nf(s) + " (tvöföld)" : (s ? nf(s) : "0") + " ± " + co(q, "j") }]; },
          verkefni: [
            { q: "Láttu ræturnar rekast saman í eina tvöfalda rót.", ok: p => p.a1 * p.a1 === 4 * p.a2, ut: r`Það gerist þegar \(a_1^2 = 4a_2\).` },
            { q: r`Settu ræturnar í \(-2 \pm 3j\).`, ok: p => p.a1 === 4 && p.a2 === 13, ut: r`\(a_1 = -2\sigma = 4\) og \(a_2 = \sigma^2 + \omega^2 = 4 + 9 = 13\).` },
            { q: r`Settu báðar ræturnar beint á lóðrétta ásinn, en ekki í núll.`, ok: p => p.a1 === 0 && p.a2 > 0, ut: r`\(a_1 = 0\) þýðir engin dempun. Slíkt kerfi sveiflast endalaust.` }
          ] },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ r = \frac{-a_1 \pm \sqrt{a_1^2 - 4a_2}}{2} \]\[ j^2 = -1 \]<p>Tvinntölurætur: \(\sigma = -\frac{a_1}{2}\) og \(\omega = \sqrt{a_2 - \sigma^2}\).</p>`, gen: [
          { id: "raun", n: "Rauntölurætur", make() {
            const p = P([-1, -2, -3, -4, -5, 1, 2]), q = p - R(1, 5), a1 = -(p + q), a2 = p * q;
            return { t: "Finndu báðar ræturnar", s: r`\[ ${pol([1, a1, a2], "r")} = 0 \]`, f: [{ l: "Stærri rótin", a: p }, { l: "Minni rótin", a: q }], h: [r`\(a_1 = ${nf(a1)}\) og \(a_2 = ${nf(a2)}\). Reiknaðu \(a_1^2 - 4a_2\).`, r`Rótin af \(${nf(a1 * a1 - 4 * a2)}\) er \(${nf(p - q)}\).`],
              sol: [r`\(D = ${sv(a1)}^2 - 4\cdot ${sv(a2)} = ${nf(a1 * a1 - 4 * a2)}\).`, r`\(r = \frac{${nf(-a1)} \pm ${nf(p - q)}}{2}\).`, r`Ræturnar eru \(${nf(p)}\) og \(${nf(q)}\).`, p > 0 || q > 0 ? "Jákvæð rót þýðir að lausnin vex endalaust. Slíkt kerfi er óstöðugt." : "Báðar rætur eru neikvæðar eða núll, svo lausnin vex ekki veldisvís."] };
          } },
          { id: "tvinn", n: "Tvinntölurætur", make() {
            const s = P([1, 2, 3, 4, 5]), w = P([1, 2, 3, 4, 6]), a1 = 2 * s, a2 = s * s + w * w;
            return { t: r`Finndu \(\sigma\) og \(\omega\)`, s: r`Rætur jöfnunnar eru \(\sigma \pm j\,\omega\). \[ ${pol([1, a1, a2], "r")} = 0 \]`, f: [{ l: r`\(\sigma\)`, a: -s }, { l: r`\(\omega\) (jákvæð)`, a: w }], h: [r`\(\sigma = \frac{-a_1}{2}\). Gleymdu ekki mínusnum.`, r`\(\sqrt{${nf(a1 * a1 - 4 * a2)}} = ${nf(2 * w)}j\)`],
              sol: [r`\(D = ${nf(a1 * a1)} - ${nf(4 * a2)} = ${nf(a1 * a1 - 4 * a2)}\).`, r`\(\sqrt{${nf(a1 * a1 - 4 * a2)}} = ${nf(2 * w)}j\).`, r`\(r = \frac{-${nf(a1)} \pm ${nf(2 * w)}j}{2} = ${nf(-s)} \pm ${co(w, "j")}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 5 */
    {
      id: "hradi", n: "Afleiða er hraði", titill: "Afleiða er hraði", inn: "Kommustrikið í y′ þýðir eitt: hversu hratt breytist y núna?",
      blokkir: [
        { t: "txt", h: r`<h2>Halli á ferli</h2>
<p>Ef þú ekur 120 km á 2 klst. er meðalhraðinn \(\frac{120}{2} = 60\) km/klst. Þú deildir breytingu í stað með breytingu í tíma. [[Afleiðan|Afleiða y er breytingarhraði y á einu augnabliki. Hún er hallinn á ferlinum í þeim punkti.]] \(y'\) er sami útreikningur en á örstuttum tíma:</p>
\[ y' = \frac{dy}{dt} \approx \frac{\Delta y}{\Delta t} \]
<div class="tbl"><table><tr><th>Ferillinn</th><th>\(y'\)</th><th>Í tanki þýðir það</th></tr>
<tr><td>fer upp</td><td>jákvæð</td><td>vatnið hækkar</td></tr><tr><td>er láréttur</td><td>núll</td><td>hæðin stendur í stað, jafnvægi</td></tr><tr><td>fer niður</td><td>neikvæð</td><td>vatnið lækkar</td></tr></table></div>
<h3>Einingin segir hvað afleiðan er</h3>
<p>Einingin á \(y'\) er einingin á \(y\) deilt með sekúndu. Ef \(y\) er í metrum er \(y'\) í m/s. Önnur afleiða, \(y''\), er hraði hraðans, í m/s². Hún heitir hröðun.</p>
<h3>Þrjár reglur sem duga í þessu námskeiði</h3>
<div class="tbl"><table><tr><th>\(y\)</th><th>\(y'\)</th><th>Af hverju?</th></tr>
<tr><td>fasti, t.d. 5</td><td>0</td><td>Fasti breytist ekki.</td></tr>
<tr><td>\(k\,t\)</td><td>\(k\)</td><td>Bein lína hefur sama halla alls staðar.</td></tr>
<tr><td>\(C\,e^{-at}\)</td><td>\(-a\,C\,e^{-at}\)</td><td>Veldisfall breytist í hlutfalli við sjálft sig.</td></tr></table></div>
<p>Síðasta línan er lykillinn. Veldisfallið er sitt eigið afrit eftir afleiðslu, margfaldað með fasta. Þess vegna leysir það diffurjöfnur.</p>` },
        { t: "syni", n: "Lesa hraða úr mælingu", s: r`Vatnshæð í tanki var 1,20 m klukkan 10:00 og 1,50 m klukkan 10:05. Hver var \(h'\) að meðaltali?`, mynd: hallamynd(0, 1.2, 300, 1.5, "m", "s"),
          skref: [
            { h: "Breytingin í hæð", e: r`\[ \Delta h = 1{,}50 - 1{,}20 = 0{,}30 \text{ m} \]`, af: "Alltaf seinna gildið mínus fyrra gildið. Þá verður formerkið rétt." },
            { h: "Breytingin í tíma", e: r`\[ \Delta t = 5\cdot 60 = 300 \text{ s} \]`, af: "Notaðu sekúndur, því allir stuðlar í námskeiðinu miða við þær." },
            { h: "Deildu", e: r`\[ h' \approx \frac{0{,}30}{300} = 0{,}001 \text{ m/s} \]`, af: "Hækkunin er einn millimetri á sekúndu. Jákvætt formerki segir að vatnið hækki." }
          ],
          svar: r`\(h' = 0{,}001\) m/s. Þá hlýtur meira að renna inn en út.` },
        { t: "syni", n: "Er þetta lausn?", s: r`Í sýnidæmi úr viku 4 er sagt að \(y = 5{,}6\left(1 - e^{-5t}\right)\) leysi jöfnuna \(y' + 5y = 28\). Sannreyndu það.`,
          skref: [
            { h: "Margfaldaðu upp úr sviganum", e: r`\[ y = 5{,}6 - 5{,}6\,e^{-5t} \]`, af: "Þá er hver liður á formi sem reglurnar í töflunni ná yfir." },
            { h: "Finndu afleiðuna lið fyrir lið", e: r`Fastinn 5,6 gefur 0. Seinni liðurinn gefur \(-5\cdot(-5{,}6)\,e^{-5t}\): \[ y' = 28\,e^{-5t} \]`, af: "Stuðullinn við t er −5. Hann kemur niður og mínus sinnum mínus er plús." },
            { h: "Settu y og y′ í vinstri hliðina", e: r`\[ y' + 5y = 28\,e^{-5t} + 5\left(5{,}6 - 5{,}6\,e^{-5t}\right) \]`, af: "Lausn er fall sem gerir jöfnuna sanna á öllum tímum. Það er hægt að prófa." },
            { h: "Einfaldaðu", e: r`\[ 28\,e^{-5t} + 28 - 28\,e^{-5t} = 28 \]`, af: "Veldisföllin styttast út og hægri hliðin 28 kemur út. Jafnan er sönn." }
          ],
          svar: r`Fallið leysir jöfnuna. Auk þess er \(y(0) = 5{,}6(1 - 1) = 0\), svo það byrjar á réttum stað. Þessa prófun getur þú gert á öllum svörum.`, pl: { f: t => 5.6 * (1 - Math.exp(-5 * t)), xmax: 1.2, yref: 5.6, yl: "y" } },
        { t: "spurn", q: r`Hiti í ofni er 180 °C og hefur verið það í klukkutíma. Hvað er \(T'\)?`, o: [r`\(0\) °C/s`, r`\(180\) °C/s`, r`\(180/3600\) °C/s`], a: 0, ut: "Hitinn breytist ekki. Þá er afleiðan núll, sama hversu hár hitinn er.", ov: { 1: "Það er hitinn sjálfur, ekki hversu hratt hann breytist.", 2: "Deila á breytingunni í hita með tímanum. Hver var breytingin á þessum klukkutíma?" } },
        { t: "leid", id: "g5", n: "Afleiða veldisfalls", make() {
          const a = P([0.5, 2, 4, 5]), K = P([2, 3, 6, 10]);
          return { t: "Afleiða og prófun", s: r`\[ y(t) = ${nf(K)}\left(1 - e^{-${co(a, "t")}}\right) \]`, skref: [
            { q: r`Hvað er \(y(0)\)?`, l: r`\(y(0)\)`, a: 0, h: r`\(e^0 = 1\)`, ut: r`\(${nf(K)}(1 - 1) = 0\).` },
            { q: r`Finndu \(y'(t)\). Sláðu veldisfallið inn sem e^(…) með sviga utan um veldisvísinn.`, vars: ["t"], uttr: `${a * K}*e^(-${a}*t)`, tex: r`${co(a * K, "\\,e^{-" + co(a, "t") + "}")}`, fyrir: r`\(y' =\)`, h: [r`Margfaldaðu upp úr sviganum: \(${nf(K)} - ${nf(K)}\,e^{-${co(a, "t")}}\).`, r`Fastinn hverfur. Hinn liðurinn margfaldast með \(-${nf(a)}\).`], ut: r`\(-${nf(a)}\cdot(-${nf(K)}) = ${nf(a * K)}\), svo \(y' = ${co(a * K, "\\,e^{-" + co(a, "t") + "}")}\).` },
            { q: r`Hver er hallinn alveg í byrjun, \(y'(0)\)?`, l: r`\(y'(0)\)`, a: a * K, h: r`Settu \(t = 0\) inn í \(y'\).`, ut: r`\(${nf(a * K)}\cdot 1\). Ferillinn er brattastur fyrst.` },
            { q: r`Hvað er \(y' + ${co(a, "y")}\) þegar þú setur föllin inn?`, l: "Vinstri hlið", a: a * K, h: r`\(${co(a * K, "\\,e^{-" + co(a, "t") + "}")} + ${nf(a)}\cdot ${nf(K)} - ${nf(a)}\cdot ${nf(K)}\,e^{-${co(a, "t")}}\)`, ut: r`Veldisföllin styttast út. Fallið leysir því jöfnuna \(y' + ${co(a, "y")} = ${nf(a * K)}\).` }
          ], lok: r`\(y = ${nf(K)}(1 - e^{-${co(a, "t")}})\) er lausn á \(y' + ${co(a, "y")} = ${nf(a * K)}\) með \(y(0) = 0\).`, pl: { f: t => K * (1 - Math.exp(-a * t)), xmax: 5 / a, yref: K, yl: "y" } };
        } },
        { t: "herma", n: "Bíll á braut", s: r`Bíllinn byrjar í \(y = 0\) með hraðann \(v_0\) og hefur fasta hröðun \(a\). Grafið sýnir staðinn \(y\) og hraðann \(y'\) á sama tíma. Berðu saman hallann á \(y\) og gildið á \(y'\).`, w: 640, h: 210, sek: 6,
          breytur: [{ k: "v", n: r`Upphafshraði \(v_0\)`, min: -10, max: 10, step: 1, v: 4, u: "m/s" }, { k: "a", n: r`Hröðun \(a\)`, min: -3, max: 3, step: 0.5, v: 1, u: "m/s²" }],
          tmax: 6, svorun: p => t => [p.v * t + p.a * t * t / 2, p.v + p.a * t], teikna: (p, t, y) => bill(y[0], y[1]), ferlar: [{ l: "y [m]" }, { l: "y′ [m/s]" }],
          jafna: p => r`\(y' = ${nf(p.v)}${p.a ? sg(p.a, "t") : ""}, \qquad y'' = ${nf(p.a)}\)`, graf: () => ({}),
          maelar: p => [{ l: "Staður eftir 6 s", v: 6 * p.v + 18 * p.a, u: "m" }, { l: "Hraði eftir 6 s", v: p.v + 6 * p.a, u: "m/s" }],
          verkefni: [
            { q: r`Láttu ferilinn \(y\) verða beina línu sem fer niður.`, ok: p => p.a === 0 && p.v < 0, ut: r`Bein lína þýðir fastur halli, svo \(y'\) er fast og \(y'' = 0\). Neikvæður hraði gefur línu niður á við.` },
            { q: "Láttu bílinn snúa við og enda nákvæmlega þar sem hann byrjaði eftir 6 s.", ok: p => p.a !== 0 && Math.abs(p.v + 3 * p.a) < 1e-9, ut: r`Bíllinn er lengst í burtu þegar \(y' = 0\). Það gerist eftir 3 s, á miðri leið.` }
          ] },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ y' \approx \frac{\Delta y}{\Delta t} \]\[ \left(C\,e^{-at}\right)' = -a\,C\,e^{-at} \]<p>Í jafnvægi er \(y' = 0\).</p>`, gen: [
          { id: "halli", n: "Halli úr mælingu", make() {
            const t1 = P([0, 10, 20, 60]), dt = P([10, 20, 50, 100]), y1 = P([1, 2, 3, 4]), dy = P([-1, 1]) * P([0.1, 0.2, 0.4, 0.5]), y2 = +(y1 + dy).toFixed(3);
            return { t: "Reiknaðu breytingarhraðann", s: `Vatnshæð mældist ${nf(y1)} m við t = ${nf(t1)} s og ${nf(y2)} m við t = ${nf(t1 + dt)} s.`, mynd: hallamynd(t1, y1, t1 + dt, y2, "m", "s"), f: [{ l: r`\(h'\)`, a: dy / dt, u: "m/s" }], mc: { q: "Hvað segir formerkið?", o: ["Meira rennur inn en út", "Meira rennur út en inn", "Inn og út er jafnt"], a: dy > 0 ? 0 : 1, fast: 1 }, h: ["Seinna gildið mínus fyrra gildið, deilt með tímanum á milli.", r`\(\frac{${nf(y2)} - ${nf(y1)}}{${nf(dt)}}\)`],
              sol: [r`\(\Delta h = ${nf(y2)} - ${nf(y1)} = ${nf(dy)}\) m.`, r`\(\Delta t = ${nf(t1 + dt)} - ${nf(t1)} = ${nf(dt)}\) s.`, r`\(h' = \frac{${nf(dy)}}{${nf(dt)}} = ${nf(dy / dt)}\) m/s.`, dy > 0 ? "Jákvætt: vatnið hækkar, svo meira rennur inn en út." : "Neikvætt: vatnið lækkar, svo meira rennur út en inn."] };
          } },
          { id: "e", n: "Afleiða veldisfalls", make() {
            const C = P([-1, 1]) * R(2, 8), a = R(2, 6), b = R(1, 9);
            return { t: "Finndu afleiðuna", s: r`\[ y(t) = ${nf(b)}${sg(C, "e^{-" + a + "t}")} \]`, f: [{ l: r`\(y'(t) =\)`, uttr: `${-a * C}*e^(-${a}*t)`, vars: ["t"], tex: r`${nf(-a * C)}\,e^{-${a}t}` }, { l: r`\(y'(0)\)`, a: -a * C }], h: ["Fastinn hverfur.", r`Margfaldaðu stuðulinn \(${nf(C)}\) með \(-${a}\).`],
              sol: [r`Fastinn \(${nf(b)}\) hefur afleiðuna 0.`, r`\(-${a}\cdot ${sv(C)} = ${nf(-a * C)}\), svo \(y' = ${co(-a * C, "\\,e^{-" + co(a, "t") + "}")}\).`, r`Við \(t = 0\) er \(e^0 = 1\) og \(y'(0) = ${nf(-a * C)}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 6 */
    {
      id: "inn-ut", n: "Inn mínus út", titill: "Inn mínus út: rauði þráðurinn", inn: "Öll líkön í námskeiðinu byrja á sömu setningu: það sem safnast upp er það sem kemur inn mínus það sem fer út.",
      blokkir: [
        { t: "txt", h: r`<h2>Ein regla fyrir öll kerfi</h2>
<p>Hugsaðu um bankareikning. Ef 300 þúsund koma inn á mánuði og 250 þúsund fara út hækkar staðan um 50 þúsund á mánuði.</p>
\[ \text{breytingarhraði} = \text{inn} - \text{út} \]
${D.mynd(640, 150, kassi("inn", "út", "það sem safnast"), "Kassi þar sem eitthvað safnast upp, ör inn vinstra megin og ör út hægra megin")}
<p>Breytingarhraði er afleiða. Þess vegna verður reglan alltaf að diffurjöfnu.</p>
<div class="tbl"><table><tr><th>Kerfi</th><th>Hvað safnast?</th><th>Inn mínus út</th></tr>
<tr><td>Tankur</td><td>vatn, \(A\,h\)</td><td>\(A\,h' = q_1 - q_2\)</td></tr>
<tr><td>Þéttir</td><td>hleðsla, \(C\,u\)</td><td>\(C\,u' = i_1 - i_2\)</td></tr>
<tr><td>Hitaður hlutur</td><td>varmi, \(C\,T\)</td><td>\(C\,T' = q_1 - q_2\)</td></tr>
<tr><td>Massi</td><td>skriðþungi, \(m\,v\)</td><td>\(m\,v' = F_1 - F_2\)</td></tr></table></div>
<p>Stuðullinn fyrir framan afleiðuna segir hversu mikið þarf til að breyta stærðinni. Stór botnflötur \(A\) þýðir að mikið vatn þarf til að hækka yfirborðið.</p>
<div class="ath"><b>Jafnvægi</b>Þegar jafn mikið fer inn og út breytist ekkert. Þá er afleiðan núll. Settu \(h' = 0\) og leystu það sem eftir er til að finna jafnvægisgildið.</div>` },
        { t: "syni", n: "Tankur með útrennsli", s: r`Vatn rennur inn í tank með \(q_1\) og út með \(q_2 = \frac{h}{R}\), þar sem \(R\) er rennslisviðnám. Botnflöturinn er \(A\). Finndu diffurjöfnu fyrir \(h\). Tölurnar eru úr spurningu 2 á lokaprófi 2024: \(A = 30\) m² og \(R = 15\) s/m².`, mynd: tankmynd,
          skref: [
            { h: "Hvað safnast?", e: r`Vatn. Rúmmálið í tankinum er \(V = A\,h\).`, af: "Rúmmál er flatarmál botns sinnum hæð." },
            { h: "Skrifaðu inn mínus út", e: r`\[ A\,h' = q_1 - q_2 \]`, af: r`\(A\) er fasti, svo breytingarhraði rúmmálsins er \(A\) sinnum breytingarhraði hæðarinnar. Allir liðir eru í m³/s.` },
            { h: "Settu inn regluna fyrir útflæðið", e: r`\[ A\,h' = q_1 - \frac{h}{R} \]`, af: r`Í jöfnunni á bara að vera ein óþekkt stærð, \(h\). Þess vegna þarf að skipta \(q_2\) út.` },
            { h: "Safnaðu öllu með h vinstra megin", e: r`Leggðu \(\frac{h}{R}\) við báðum megin: \[ A\,h' + \frac{h}{R} = q_1 \]`, af: "Úttakið vinstra megin og inntakið hægra megin." },
            { h: "Margfaldaðu með R og settu tölur inn", e: r`\[ R\,A\,h' + h = R\,q_1 \] \[ 450\,h' + h = 15\,q_1 \]`, af: r`Þegar \(h\) stendur eitt er talan við \(h'\) tímastuðullinn: \(\tau = R\,A = 450\) s.` }
          ],
          svar: r`\[ 450\,h' + h = 15\,q_1 \] Ef innflæðið eykst um 0,05 m³/s hækkar jafnvægið um \(15\cdot 0{,}05 = 0{,}75\) m, úr 3 m í 3,75 m. Það tekur um \(4\tau = 1800\) s, eða 30 mínútur.` },
        { t: "spurn", q: r`Innflæði í tank er 3 L/s og útflæðið 5 L/s. Hvað gildir?`, o: [r`\(h' < 0\), yfirborðið lækkar`, r`\(h' > 0\), yfirborðið hækkar`, r`\(h' = 0\), jafnvægi`, r`\(h < 0\)`], a: 0, ut: r`Inn mínus út er \(-2\) L/s. Það er minna í tankinum á hverri sekúndu.`, ov: { 1: "Meira fer út en inn. Getur þá safnast fyrir?", 2: "Jafnvægi verður bara þegar inn og út eru jafn stór.", 3: r`Hæðin sjálf getur ekki verið neikvæð. Það er breytingin á henni, \(h'\), sem er neikvæð.` } },
        { t: "leid", id: "g6", n: "Herbergi með ofni", make() {
          const C = P([50, 100, 200, 400]), R1 = P([0.01, 0.02, 0.05]), Ta = P([0, 5, -5]), Te = P([15, 20, 25]), q = (Te - Ta) / R1, CC = C * 1000, tau = CC * R1;
          return { t: "Settu upp jöfnu fyrir hita í herbergi", s: r`Ofn gefur herbergi varmaflæðið \(q_1 = ${nf(q)}\) W. Varmi lekur út um veggina, \(q_2 = \frac{T - T_a}{R}\), þar sem \(R = ${nf(R1)}\) K/W og útihitinn er \(T_a = ${nf(Ta)}\) °C. Varmarýmd herbergisins er \(C = ${nf(C)}\) kJ/K. Í byrjun er herbergið jafnkalt og úti.`, mynd: D.mynd(640, 150, kassi("q_1 frá ofni", "q_2 út", "varmi, C·T"), "Herbergi sem safnar varma, ofn gefur inn og veggir leka út"), skref: [
            { q: "Hvaða jafna lýsir uppsöfnuninni?", o: [r`\(C\,T' = q_1 - q_2\)`, r`\(C\,T' = q_1 + q_2\)`, r`\(C\,T = q_1 - q_2\)`, r`\(T' = C\,(q_1 - q_2)\)`], a: 0, ov: { 1: "Varminn um veggina fer út úr herberginu, svo hann á að fá mínus.", 2: "Vinstra megin á að standa hversu hratt varminn breytist. Það vantar afleiðuna.", 3: "Stór varmarýmd á að gera breytinguna hægari, ekki hraðari." }, h: "Breytingarhraði er inn mínus út.", ut: r`\(C\,T' = q_1 - q_2\).` },
            { q: r`Settu \(q_2 = \frac{T - T_a}{R}\) inn og margfaldaðu alla liði með \(R\). Hvað stendur þá?`, o: [r`\(R\,C\,T' = R\,q_1 - T + T_a\)`, r`\(R\,C\,T' = R\,q_1 - T - T_a\)`, r`\(R\,C\,T' = q_1 - T + T_a\)`], a: 0, ov: { 1: r`Mínus fyrir framan sviga snýr báðum formerkjum: \(-(T - T_a) = -T + T_a\).`, 2: r`Allir liðir margfaldast með \(R\), líka \(q_1\).` }, h: r`\(-R\cdot\frac{T - T_a}{R} = -(T - T_a)\)`, ut: r`Færðu \(T\) yfir: \(R\,C\,T' + T = R\,q_1 + T_a\).` },
            { q: r`Hver er tímastuðullinn \(\tau = R\,C\)? Breyttu kJ í J.`, l: r`\(\tau\)`, a: tau, u: "s", h: r`\(${nf(R1)}\cdot ${nf(C)}\cdot 1000\)`, ut: r`\(\tau = ${nf(tau)}\) s, eða ${nf(tau / 60)} mínútur.` },
            { q: r`Í jafnvægi er \(T' = 0\). Hver er hitinn þá?`, l: r`\(T_\infty\)`, a: Te, u: "°C", h: [r`\(T = R\,q_1 + T_a\)`, r`\(${nf(R1)}\cdot ${nf(q)}${sg(Ta)}\)`], ut: r`\(T_\infty = ${nf(R1 * q)}${sg(Ta)} = ${nf(Te)}\) °C.` },
            { q: "Hvað gerist við jafnvægishitann ef varmarýmdin C tvöfaldast?", o: ["Ekkert, það tekur bara lengri tíma", "Hann tvöfaldast", "Hann helmingast"], a: 0, ov: { 1: r`Skoðaðu jafnvægisjöfnuna \(T = R\,q_1 + T_a\). Er \(C\) þar?`, 2: r`Skoðaðu jafnvægisjöfnuna \(T = R\,q_1 + T_a\). Er \(C\) þar?` }, ut: r`\(C\) er bara við afleiðuna, og hún er núll í jafnvægi. Uppsöfnun hefur áhrif á tímann en ekki lokastöðuna.` }
          ], lok: r`\[ ${nf(tau)}\,T' + T = ${nf(R1 * q + Ta)} \] Herbergið endar í ${nf(Te)} °C.`, pl: { f: t => Te + (Ta - Te) * Math.exp(-t * 60 / tau), xmax: 5 * tau / 60, ymin: Ta - 2, yref: Te, yl: "T [°C]", xl: "t [mín]" } };
        } },
        { t: "herma", n: "Fylltu tankinn", s: r`Tankurinn er tómur í byrjun. Fylgstu með bununum: þegar þær eru jafn sverar hættir vatnið að hækka.`, w: 640, h: 240,
          breytur: [{ k: "q", n: r`Innflæði \(q_1\)`, min: 1, max: 10, step: 1, v: 5, u: "L/s" }, { k: "R", n: r`Viðnám \(R\)`, min: 50, max: 500, step: 50, v: 100, u: "s/m²" }, { k: "A", n: r`Botnflötur \(A\)`, min: 0.5, max: 4, step: 0.5, v: 1, u: "m²" }],
          tmax: 1500, svorun: p => fyrsta(0, p.R * p.q / 1000, p.R * p.A), teikna: (p, t, h) => tankur({ h: h / 5, b1: p.q * 1.4, b2: h / p.R * 1000 * 1.4 }),
          jafna: p => r`\(${co(p.A, "h'")} = ${nf(p.q / 1000)} - \frac{h}{${nf(p.R)}}\)`, graf: p => ({ yl: "h [m]", yref: p.R * p.q / 1000 }),
          maelar: p => [{ l: r`Jafnvægishæð \(R\,q_1\)`, v: p.R * p.q / 1000, u: "m" }, { l: r`Tímastuðull \(R\,A\)`, v: p.R * p.A, u: "s" }],
          verkefni: [
            { q: "Láttu vatnið stöðvast í nákvæmlega 2 m hæð.", ok: p => p.R * p.q === 2000, ut: r`Í jafnvægi er \(q_1 = \frac{h}{R}\), svo \(h = R\,q_1\).` },
            { q: "Haltu jafnvægishæðinni í 2 m og láttu tímastuðulinn um leið verða nákvæmlega 400 s.", ok: p => p.R * p.q === 2000 && p.R * p.A === 400, ut: r`Tímastuðullinn er \(R\,A\). Stærri botnflötur hægir á án þess að breyta jafnvæginu.` }
          ] },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Hvað safnast?</li><li>Skrifaðu inn mínus út.</li><li>Skiptu út öllum óþekktum nema einni.</li><li>Úttakið vinstra megin, inntakið hægra megin.</li></ol><p>Jafnvægi: settu afleiðuna núll.</p>`, gen: [
          { id: "nuna", n: "Hversu hratt núna?", make() {
            const A = P([0.5, 1, 2, 4]), q1 = R(2, 12), h = P([1, 2, 3]), R1 = P([200, 250, 500]), q2 = h / R1 * 1000, dh = (q1 - q2) / 1000 / A;
            return { t: "Breytingarhraði hæðar", s: r`Tankur hefur botnflöt \(A = ${nf(A)}\) m² og viðnám við útrennsli \(R = ${nf(R1)}\) s/m². Innflæðið er ${nf(q1)} L/s og vatnshæðin er ${nf(h)} m á þessu augnabliki.`, mynd: tankmynd, f: [{ l: r`Útflæði \(q_2 = h/R\)`, a: q2 / 1000, u: "m³/s" }, { l: r`\(h'\)`, a: dh, u: "m/s", abs: 1e-7 }], h: ["1 L/s er 0,001 m³/s.", r`\(A\,h' = q_1 - q_2\). Einangraðu \(h'\).`],
              sol: [r`\(q_2 = \frac{${nf(h)}}{${nf(R1)}} = ${nf(q2 / 1000)}\) m³/s.`, r`\(q_1 = ${nf(q1)}\) L/s \(= ${nf(q1 / 1000)}\) m³/s.`, r`\(h' = \frac{q_1 - q_2}{A} = \frac{${nf(q1 / 1000)} - ${nf(q2 / 1000)}}{${nf(A)}} = ${nf(dh)}\) m/s.`, Math.abs(dh) < 1e-9 ? "Inn og út eru jöfn, svo tankurinn er í jafnvægi." : dh > 0 ? "Jákvætt, svo vatnið hækkar." : "Neikvætt, svo vatnið lækkar."] };
          } },
          { id: "jafnv", n: "Jafnvægi", make() {
            const A = P([1, 2, 5, 10, 30]), R1 = P([10, 15, 20, 50, 100]), h = P([0.5, 1, 1.5, 2, 3]), q = h / R1;
            return { t: "Jafnvægishæð og tímastuðull", s: r`Tanki er lýst með \(A\,h' = q_1 - \frac{h}{R}\). Botnflöturinn er ${nf(A)} m², viðnámið ${nf(R1)} s/m² og innflæðið ${nf(q)} m³/s.`, mynd: tankmynd, f: [{ l: "Jafnvægishæð", a: h, u: "m" }, { l: "Tímastuðull", a: R1 * A, u: "s" }, { l: r`Tími að jafnvægi, \(4\tau\)`, a: 4 * R1 * A, u: "s" }], h: [r`Settu \(h' = 0\).`, r`Margfaldaðu jöfnuna með \(R\): þá er talan við \(h'\) tímastuðullinn.`],
              sol: [r`Jafnvægi: \(0 = q_1 - \frac{h}{R}\), svo \(h = R\,q_1 = ${nf(R1)}\cdot ${nf(q)} = ${nf(h)}\) m.`, r`Margfaldaðu með \(R\): \(R\,A\,h' + h = R\,q_1\).`, r`\(\tau = R\,A = ${nf(R1)}\cdot ${nf(A)} = ${nf(R1 * A)}\) s.`, r`\(4\tau = ${nf(4 * R1 * A)}\) s.`], pl: { f: fyrsta(0, h, R1 * A), xmax: 5 * R1 * A, yref: h, yl: "h [m]" } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 7 */
    {
      id: "diffur", n: "Diffurjafnan lesin", titill: "Að lesa diffurjöfnu", inn: "Diffurjafna er jafna þar sem óþekkta stærðin er heilt fall. Þú getur lesið mikið úr henni án þess að leysa hana.",
      blokkir: [
        { t: "txt", h: r`<h2>Hvað er óþekkt?</h2>
<p>Í \(3x = 12\) er óþekkta stærðin ein tala. Í \(2y' + 5y = 1\) er hún fallið \(y(t)\), heill ferill. [[Diffurjafna|Jafna sem tengir fall við sínar eigin afleiður. Lausnin er fall, ekki tala.]] segir hvernig ferillinn breytist á hverju augnabliki.</p>
<ul><li><b>Röð (gerð)</b> jöfnunnar er hæsta afleiðan. \(2y' + 5y = u\) er fyrstu raðar og \(y'' + 2y' + 2y = u\) er annarrar raðar.</li>
<li><b>Úttakið</b> \(y\) er það sem þú vilt finna. <b>Inntakið</b> \(u\) er það sem þú stýrir.</li>
<li><b>Upphafsgildi</b> segja hvar ferillinn byrjar, til dæmis \(y(0) = 0\).</li></ul>
<h2>Staðalform: hæsta afleiða fær stuðulinn 1</h2>
<p>Formúlur heftisins gera ráð fyrir að enginn stuðull sé við hæstu afleiðuna. Deildu því <b>alla</b> liði, líka hægri hliðina, með stuðlinum við hana.</p>
\[ c_1 y' + c_0 y = d\,u \quad\Rightarrow\quad y' + \underbrace{\tfrac{c_0}{c_1}}_{a}\,y = \underbrace{\tfrac{d}{c_1}}_{b}\,u \]
<h3>Það sem þú getur lesið strax</h3>
<div class="tbl"><table><tr><th>Spurning</th><th>Hvernig?</th><th>Fyrir \(y' + ay = b\)</th></tr>
<tr><td>Hvar endar \(y\)?</td><td>settu \(y' = 0\)</td><td>\(y_\infty = \frac{b}{a}\)</td></tr>
<tr><td>Hversu hratt?</td><td>stuðullinn við \(y\)</td><td>\(\tau = \frac{1}{a}\)</td></tr>
<tr><td>Hver er halli í byrjun?</td><td>settu \(y = y(0)\)</td><td>\(y'(0) = b\) ef \(y(0) = 0\)</td></tr></table></div>
<p>Lausnin er \(y(t) = \frac{b}{a}\left(1 - e^{-at}\right)\) þegar \(y(0) = 0\) (jafna 10.9 í hefti). Í Laplace-kaflanum leiðir þú hana út.</p>` },
        { t: "syni", n: "Lokapróf 2025, spurning 1", s: r`Kerfi er lýst með \(2y' + 5y = u\) þar sem \(u\) er einingaþrep og \(y(0) = 0\). Finndu jafnvægisgildi, tímastuðul og \(y(t)\). Þetta er líka dæmi 10.4.1 b í hefti.`,
          skref: [
            { h: "Deildu alla liði með 2", e: r`\[ y' + 2{,}5\,y = 0{,}5\,u \]`, af: "Þá passar jafnan við staðalformið og hægt er að lesa a og b beint." },
            { h: "Lestu stuðlana", e: r`\(a = 2{,}5\) og \(b = 0{,}5\).`, af: r`Einingaþrep þýðir \(u = 1\) eftir \(t = 0\), svo hægri hliðin er 0,5.` },
            { h: "Jafnvægisgildi", e: r`Settu \(y' = 0\): \[ y_\infty = \frac{b}{a} = \frac{0{,}5}{2{,}5} = 0{,}2 \]`, af: r`Sama svar fæst beint úr upphaflegu jöfnunni: \(5y = 1\) gefur \(y = 0{,}2\).` },
            { h: "Tímastuðull", e: r`\[ \tau = \frac{1}{a} = \frac{1}{2{,}5} = 0{,}4 \text{ s} \]`, af: r`Þá er \(e^{-at} = e^{-t/\tau}\).` },
            { h: "Lausnin", e: r`\[ y(t) = 0{,}2\left(1 - e^{-2{,}5t}\right) \]`, af: r`Dempunarhlutfall og yfirskot eiga ekki við. Kerfi fyrstu raðar sveiflast aldrei.` }
          ],
          svar: r`\(y_\infty = 0{,}2\) og \(\tau = 0{,}4\) s. Jafnvægi næst eftir um \(4\tau = 1{,}6\) s.`, pl: { f: t => 0.2 * (1 - Math.exp(-2.5 * t)), xmax: 2.4, yref: 0.2, yl: "y", marks: [{ x: 0.4, l: "τ" }, { x: 1.6, l: "4τ" }] } },
        { t: "spurn", q: r`Settu \(4y'' + 8y' + 12y = 20u\) á staðalform.`, o: [r`\(y'' + 2y' + 3y = 5u\)`, r`\(y'' + 2y' + 3y = 20u\)`, r`\(y'' + 8y' + 12y = 20u\)`, r`\(y'' + 4y' + 8y = 16u\)`], a: 0, ut: "Allir fjórir liðirnir deilast með 4.", ov: { 1: "Hægri hliðin gleymdist. Jafnan er vog, svo deila þarf báðum megin.", 2: "Bara fyrsti liðurinn var deildur. Allir liðir þurfa að fá sömu meðferð.", 3: "Hér var 4 dregið frá stuðlunum. Það þarf að deila með 4." } },
        { t: "leid", id: "g7", n: "Lestu jöfnuna", make() {
          const c1 = P([2, 4, 5, 10]), a = P([0.2, 0.5, 2, 2.5, 4]), K = P([0.5, 2, 3, 4]), c0 = +(c1 * a).toFixed(4), d = +(c0 * K).toFixed(4);
          return { t: "Frá diffurjöfnu að ferli", s: r`Kerfi er í hvíld, \(y(0) = 0\), og er lýst með \[ ${co(c1, "y'")}${sg(c0, "y")} = ${co(d, "u")} \] þar sem \(u\) er einingaþrep.`, skref: [
            { q: "Hvers raðar er kerfið?", o: ["Fyrstu raðar", "Annarrar raðar", "Þriðju raðar"], a: 0, ov: { 1: "Annarrar raðar jafna hefur y″.", 2: "Röðin er hæsta afleiðan, ekki fjöldi liða." }, ut: r`Hæsta afleiðan er \(y'\).` },
            { q: r`Deildu í gegn með ${nf(c1)}. Hvað verður \(a\), stuðullinn við \(y\)?`, l: r`\(a\)`, a: a, h: r`\(\frac{${nf(c0)}}{${nf(c1)}}\)`, ut: r`\(a = ${nf(a)}\).` },
            { q: r`Hvað verður \(b\), stuðullinn við \(u\)?`, l: r`\(b\)`, a: d / c1, h: r`\(\frac{${nf(d)}}{${nf(c1)}}\)`, ut: r`Staðalformið er \(y'${sg(a, "y")} = ${co(d / c1, "u")}\).` },
            { q: r`Settu \(y' = 0\) og \(u = 1\). Hvert er jafnvægisgildið?`, l: r`\(y_\infty\)`, a: K, h: r`\(\frac{b}{a} = \frac{${nf(d / c1)}}{${nf(a)}}\)`, ut: r`\(y_\infty = ${nf(K)}\).` },
            { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: 1 / a, u: "s", h: r`\(\frac{1}{a}\)`, ut: r`\(\tau = \frac{1}{${nf(a)}} = ${nf(1 / a)}\) s.` },
            { q: r`Skrifaðu lausnina \(y(t)\).`, vars: ["t"], uttr: `${K}*(1-e^(-${a}*t))`, tex: r`${nf(K)}\left(1 - e^{-${co(a, "t")}}\right)`, fyrir: r`\(y(t) =\)`, h: [r`Formið er \(\frac{b}{a}\left(1 - e^{-at}\right)\).`, `Sláðu inn með sviga: e^(-${nf(a)}*t)`], ut: r`Athugaðu endana: \(y(0) = 0\) og \(y\) stefnir á \(${nf(K)}\).` }
          ], lok: r`\[ y(t) = ${nf(K)}\left(1 - e^{-${co(a, "t")}}\right) \]`, pl: { f: t => K * (1 - Math.exp(-a * t)), xmax: 5 / a, yref: K, yl: "y", marks: [{ x: 1 / a, l: "τ" }, { x: 4 / a, l: "4τ" }] } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ y' + a\,y = b \]\[ y_\infty = \frac{b}{a}, \qquad \tau = \frac{1}{a} \]\[ y(t) = \frac{b}{a}\left(1 - e^{-at}\right) \]<p>Deildu alltaf fyrst með stuðlinum við hæstu afleiðuna.</p>`, gen: [
          { id: "stadal", n: "Staðalform", make() {
            const c = P([2, 3, 4, 5, 0.5]), a1 = R(1, 8), a2 = R(1, 12), b = R(1, 6);
            return { t: r`Finndu \(a_1\), \(a_2\) og \(b\)`, s: r`Settu jöfnuna á formið \(y'' + a_1 y' + a_2 y = b\,u\): \[ ${co(c, "y''")}${sg(c * a1, "y'")}${sg(c * a2, "y")} = ${co(c * b, "u")} \]`, f: [{ l: r`\(a_1\)`, a: a1 }, { l: r`\(a_2\)`, a: a2 }, { l: r`\(b\)`, a: b }], h: [r`Hvaða tala stendur við \(y''\)?`, `Deildu alla fjóra liðina með ${nf(c)}.`],
              sol: [r`Stuðullinn við \(y''\) er ${nf(c)}. Deildu alla liði með honum.`, r`\(\frac{${nf(c * a1)}}{${nf(c)}} = ${nf(a1)}\), \(\frac{${nf(c * a2)}}{${nf(c)}} = ${nf(a2)}\) og \(\frac{${nf(c * b)}}{${nf(c)}} = ${nf(b)}\).`, r`\(y''${sg(a1, "y'")}${sg(a2, "y")} = ${co(b, "u")}\).`] };
          } },
          { id: "lesa", n: "Lokagildi og τ", make() {
            const c1 = P([2, 3, 4, 6, 10]), c0 = P([2, 4, 5, 8]), F = P([1, 2, 5, 10, 20]);
            return { t: "Lestu úr jöfnunni", s: r`Kerfi er lýst með \(${co(c1, "y'")}${sg(c0, "y")} = ${co(F, "u")}\), þar sem \(u\) er einingaþrep og \(y(0) = 0\).`, f: [{ l: "Jafnvægisgildi", a: F / c0 }, { l: "Tímastuðull", a: c1 / c0, u: "s" }, { l: r`Halli í byrjun, \(y'(0)\)`, a: F / c1 }], h: [r`Jafnvægi: settu \(y' = 0\). Halli í byrjun: settu \(y = 0\).`, r`Tímastuðullinn er stuðullinn við \(y'\) deilt með stuðlinum við \(y\).`],
              sol: [r`Jafnvægi: \(${nf(c0)}\,y = ${nf(F)}\), svo \(y_\infty = ${nf(F / c0)}\).`, r`Deildu með ${nf(c0)}: \(${co(c1 / c0, "y'")} + y = ${nf(F / c0)}\), svo \(\tau = ${nf(c1 / c0)}\) s.`, r`Í byrjun er \(y = 0\): \(${nf(c1)}\,y'(0) = ${nf(F)}\), svo \(y'(0) = ${nf(F / c1)}\).`], pl: { f: fyrsta(0, F / c0, c1 / c0), xmax: 5 * c1 / c0, yref: F / c0, yl: "y" } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 8 */
    {
      id: "einingar", n: "Einingar", titill: "Einingar sem þarf að breyta", inn: "Rétt formúla með rangri einingu gefur rangt svar. Fáeinar umbreytingar koma aftur og aftur.",
      blokkir: [
        { t: "txt", h: r`<h2>Aðferðin: margfaldaðu með 1</h2>
<p>60 sekúndur eru ein mínúta. Þess vegna er brotið \(\frac{60 \text{ s}}{1 \text{ mín}}\) jafnt og 1, og þú mátt margfalda með því án þess að breyta stærðinni. Snúðu brotinu þannig að gamla einingin styttist út.</p>
\[ 5 \text{ mín}\cdot\frac{60 \text{ s}}{1 \text{ mín}} = 300 \text{ s} \]
<h3>Forskeytin</h3>
<div class="tbl"><table><tr><th>Forskeyti</th><th>Veldi</th><th>Dæmi</th></tr><tr><td>M (mega)</td><td>\(10^{6}\)</td><td>1 MΩ = 1 000 000 Ω</td></tr><tr><td>k (kíló)</td><td>\(10^{3}\)</td><td>1 kΩ = 1000 Ω</td></tr><tr><td>m (milli)</td><td>\(10^{-3}\)</td><td>1 ms = 0,001 s</td></tr><tr><td>µ (míkró)</td><td>\(10^{-6}\)</td><td>1 µF = 0,000 001 F</td></tr></table></div>
<h3>Þær sem koma oftast fyrir</h3>
<div class="tbl"><table><tr><th>Frá</th><th>Í</th><th>Margfaldaðu með</th></tr>
<tr><td>RPM (snúningar á mínútu)</td><td>rad/s</td><td>\(\frac{2\pi}{60} = 0{,}1047\)</td></tr>
<tr><td>rad/s</td><td>RPM</td><td>\(\frac{60}{2\pi} = 9{,}549\)</td></tr>
<tr><td>kΩ · µF</td><td>ms</td><td>1</td></tr>
<tr><td>L/mín</td><td>m³/s</td><td>\(\frac{0{,}001}{60}\)</td></tr></table></div>
<p>[[Radíani|Horn mælt í bogalengd á hring með geisla 1. Heill hringur er 2π radíanar, um 6,28.]] er sú horneining sem allar formúlur nota. Einn snúningur er \(2\pi\) rad.</p>` },
        { t: "syni", n: "Spennustuðull hreyfils", s: r`Á lokaprófum 2024 og 2025 er spennustuðull hreyfils gefinn sem \(K_f = 10\) V/1000 RPM. Breyttu honum í V·s/rad.`,
          skref: [
            { h: "Breyttu 1000 RPM í rad/s", e: r`\[ 1000\,\frac{\text{sn.}}{\text{mín}}\cdot\frac{2\pi \text{ rad}}{1 \text{ sn.}}\cdot\frac{1 \text{ mín}}{60 \text{ s}} = 104{,}7 \text{ rad/s} \]`, af: "Snúningarnir styttast út og mínúturnar líka. Eftir standa rad í teljara og s í nefnara." },
            { h: "Deildu spennunni með hraðanum", e: r`\[ K_f = \frac{10 \text{ V}}{104{,}7 \text{ rad/s}} = 0{,}0955\;\frac{\text{V}\cdot\text{s}}{\text{rad}} \]`, af: "Einingin rad/s er í nefnara. Þegar deilt er með broti snýst það við, svo sekúndan fer upp og radíaninn verður eftir niðri." }
          ],
          svar: r`\(K_f = 0{,}0955\) V·s/rad. Ef þú setur töluna 10 eða 0,01 beint í formúlu með \(\omega\) í rad/s verður svarið rangt.` },
        { t: "syni", n: "Er jafnan rétt sett upp?", s: r`Einhver segir að tankur fylgi jöfnunni \(A\,h' = q_1 - R\,h\), þar sem \(R\) er í s/m². Athugaðu einingarnar.`,
          skref: [
            { h: "Eining vinstri hliðar", e: r`\(A\,h'\): \(\text{m}^2\cdot\frac{\text{m}}{\text{s}} = \frac{\text{m}^3}{\text{s}}\)`, af: r`\(h'\) er metrar á sekúndu.` },
            { h: "Eining hvers liðar hægra megin", e: r`\(q_1\): \(\frac{\text{m}^3}{\text{s}}\). \(R\,h\): \(\frac{\text{s}}{\text{m}^2}\cdot\text{m} = \frac{\text{s}}{\text{m}}\)`, af: "Það má bara leggja saman eða draga frá stærðir með sömu einingu." },
            { h: "Finndu villuna", e: r`\(\frac{h}{R}\): \(\frac{\text{m}}{\text{s/m}^2} = \frac{\text{m}^3}{\text{s}}\). Þetta passar.`, af: "Einingin sýnir að það á að deila með R en ekki margfalda." }
          ],
          svar: r`Rétta jafnan er \(A\,h' = q_1 - \frac{h}{R}\). Einingaathugun finnur ekki allar villur, en hún tekur stutta stund og grípur margar.` },
        { t: "spurn", q: r`Viðnám er 8 kΩ og rýmd þéttis 1 µF. Hver er tímastuðullinn \(\tau = R\,C\)?`, o: ["8 ms", "8 s", "0,008 ms", "8 µs"], a: 0, ut: r`\(8\cdot 10^{3}\cdot 1\cdot 10^{-6} = 8\cdot 10^{-3}\) s. Kíló sinnum míkró er milli.`, ov: { 1: "Forskeytin gleymdust. Kíló er 10³ og míkró er 10⁻⁶.", 2: "Leggðu veldisvísana saman: 3 + (−6) = −3. Það er þegar komið í millisekúndur.", 3: "Míkró er 10⁻⁶, en kílóið í viðnáminu hækkar það um þrjú veldi." } },
        { t: "leid", id: "g8", n: "Hreyfill", make() {
          const V = P([5, 8, 10, 12]), n0 = P([500, 1000, 2000]), n = P([600, 900, 1200, 1500, 3000]), w0 = n0 * 2 * Math.PI / 60, w = n * 2 * Math.PI / 60, K = V / w0;
          return { t: "Umreiknaðu stuðul og hraða", s: r`Hreyfill hefur spennustuðulinn \(K_f = ${nf(V)}\) V/${nf(n0)} RPM og snýst með ${nf(n)} RPM. Finndu spanspennuna \(v_f = K_f\,\omega\).`, skref: [
            { q: `Hvað eru ${nf(n0)} RPM margir rad/s?`, l: r`\(\omega_0\)`, a: w0, u: "rad/s", h: [r`Margfaldaðu með \(\frac{2\pi}{60}\).`, r`\(${nf(n0)}\cdot 0{,}1047\)`], ut: r`\(${nf(n0)}\cdot\frac{2\pi}{60} = ${nf(w0)}\) rad/s.` },
            { q: r`Hver er \(K_f\) í V·s/rad?`, l: r`\(K_f\)`, a: K, u: "V·s/rad", h: r`\(\frac{${nf(V)}}{${nf(w0)}}\)`, ut: r`\(K_f = ${nf(K)}\) V·s/rad.` },
            { q: `Hvað eru ${nf(n)} RPM margir rad/s?`, l: r`\(\omega\)`, a: w, u: "rad/s", h: r`\(${nf(n)}\cdot\frac{2\pi}{60}\)`, ut: r`\(\omega = ${nf(w)}\) rad/s.` },
            { q: "Hver er spanspennan?", l: r`\(v_f\)`, a: K * w, u: "V", h: r`\(${nf(K)}\cdot ${nf(w)}\)`, ut: r`\(v_f = ${nf(K * w)}\) V.` },
            { q: "Hvernig getur þú athugað svarið án þess að breyta í rad/s?", o: [r`Reikna \(${nf(V)}\cdot\frac{${nf(n)}}{${nf(n0)}}\)`, r`Reikna \(${nf(V)}\cdot ${nf(n)}\)`, r`Reikna \(\frac{${nf(V)}}{${nf(n)}}\)`], a: 0, ov: { 1: `Stuðullinn er á hverja ${nf(n0)} RPM, ekki á hvern snúning.`, 2: "Spennan vex með hraðanum, svo hraðinn á að vera í teljara." }, h: "Hversu margfaldur er hraðinn miðað við viðmiðið í stuðlinum?", ut: r`Það gefur líka \(${nf(V * n / n0)}\) V. Umbreytingin styttist út, en í formúlum með vægi og öðrum SI-einingum þarftu V·s/rad.` }
          ], lok: r`\(K_f = ${nf(K)}\) V·s/rad og \(v_f = ${nf(K * w)}\) V.` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \omega = n\cdot\frac{2\pi}{60} \]\[ \text{k}\Omega\cdot\mu\text{F} = \text{ms} \]\[ 1 \text{ L/mín} = \frac{0{,}001}{60} \text{ m}^3/\text{s} \]`, gen: [
          { id: "rpm", n: "RPM og rad/s", make() {
            const til = P([0, 1]), n = P([300, 450, 600, 1200, 1500, 1800, 2400, 3000]), w = P([10, 25, 50, 100, 150, 200]);
            return til ? { t: "Breyttu í rad/s", s: `Öxull snýst ${nf(n)} snúninga á mínútu.`, f: [{ l: r`\(\omega\)`, a: n * Math.PI / 30, u: "rad/s" }], h: [r`Einn snúningur er \(2\pi\) rad og ein mínúta er 60 s.`, r`\(${nf(n)}\cdot\frac{2\pi}{60}\)`], sol: [r`\(\omega = ${nf(n)}\cdot\frac{2\pi}{60} = ${nf(n * Math.PI / 30)}\) rad/s.`, "Athugaðu stærðina: talan í rad/s er um tífalt minni en í RPM."] }
              : { t: "Breyttu í RPM", s: `Öxull snýst með hornhraðanum ${nf(w)} rad/s.`, f: [{ l: r`\(n\)`, a: w * 30 / Math.PI, u: "RPM" }], h: ["Snúðu umbreytingunni við.", r`\(${nf(w)}\cdot\frac{60}{2\pi}\)`], sol: [r`\(n = ${nf(w)}\cdot\frac{60}{2\pi} = ${nf(w * 30 / Math.PI)}\) RPM.`, "Athugaðu stærðina: talan í RPM er um tífalt stærri en í rad/s."] };
          } },
          { id: "rc", n: "kΩ og µF", make() {
            const R1 = P([1, 2, 4.7, 8, 10, 47, 100]), C = P([0.1, 1, 2.2, 10, 47, 100]), t = R1 * C;
            return { t: "Tímastuðull rásar", s: `Viðnám er ${nf(R1)} kΩ og rýmd þéttis ${nf(C)} µF.`, mynd: D.mynd(640, 200, D.lind(120, 40, 120, 170, "V", { off: -30 }) + D.vidnam(120, 40, 420, 40, "R") + D.thettir(420, 40, 420, 170, "C") + D.lina(120, 170, 420, 170), "Rás með spennulind, viðnámi og þétti"), f: [{ l: r`\(\tau = R\,C\)`, a: t / 1000, u: "s" }, { l: r`Tími að jafnvægi, \(4\tau\)`, a: 4 * t, u: "ms" }], h: ["Kíló er 10³ og míkró er 10⁻⁶.", "kΩ sinnum µF gefur beint ms."],
              sol: [r`\(\tau = ${nf(R1)}\cdot 10^{3}\cdot ${nf(C)}\cdot 10^{-6} = ${nf(t)}\cdot 10^{-3}\) s \(= ${nf(t / 1000)}\) s.`, r`Það eru ${nf(t)} ms. \(4\tau = ${nf(4 * t)}\) ms.`] };
          } },
          { id: "flaedi", n: "Flæði", make() {
            const q = P([6, 12, 30, 60, 90, 120, 180]), A = P([0.1, 0.2, 0.5, 2]), Q = q / 60000;
            return { t: "Dæla fyllir tank", s: `Dæla skilar ${nf(q)} L/mín í tóman tank með botnflöt ${nf(A)} m². Ekkert rennur út.`, f: [{ l: r`\(q_1\)`, a: Q, u: "m³/s" }, { l: r`\(h'\)`, a: Q / A, u: "m/s" }, { l: "Hækkun á einni mínútu", a: Q / A * 6000, u: "cm" }], h: ["1 L = 0,001 m³ og 1 mín = 60 s.", r`\(A\,h' = q_1\), því ekkert rennur út.`],
              sol: [r`\(q_1 = ${nf(q)}\cdot\frac{0{,}001}{60} = ${nf(Q)}\) m³/s.`, r`\(h' = \frac{q_1}{A} = \frac{${nf(Q)}}{${nf(A)}} = ${nf(Q / A)}\) m/s.`, r`Á 60 s hækkar vatnið um \(60\cdot ${nf(Q / A)} = ${nf(Q / A * 60)}\) m, eða ${nf(Q / A * 6000)} cm.`] };
          } }
        ] }
      ]
    }
  ]
});
})();
