/* Rafrásir (hefti, kaflar 6 og 9) */
(function () {
const { P, R, nf, co, sg, D, onnur, fyrsta } = TK, r = String.raw;

/* ---------- teikningar ---------- */
const Rv = D.vidnam, Cv = D.thettir, Lv = D.spola, V = D.lind, px = (x, y) => D.punktur(x, y, 4);
const l = (...a) => { let d = ""; for (let i = 0; i < a.length; i += 2) d += (i ? "L" : "M") + a[i] + "," + a[i + 1]; return D.leid(d); };
const tx = (x, y, s, c, a) => D.txt(x, y, s, { c, a });
/* Straumör á vír; s = merki. Lóðrétt ör fær merkið hægra megin nema dx sé gefið. */
const io = (x1, y1, x2, y2, s, dx) => D.or(x1, y1, x2, y2, s, { w: 2, dx: dx || 0 });
/* Úttaksskaut með + og − */
const ut = (x, y1, y2, s) => D.hringur(x, y1, 4, { fill: "var(--paper)" }) + D.hringur(x, y2, 4, { fill: "var(--paper)" }) + tx(x + 14, y1 + 22, "+") + tx(x + 14, (y1 + y2) / 2 + 5, s) + tx(x + 14, y2 - 12, "−");
/* Lykkjuör, réttsælis eða rangsælis */
const lykkja = (x, y, s, rang) => (rang ? D.bogaor(x, y, 24, 20, -230) : D.bogaor(x, y, 24, 160, 410)) + D.txt(x, y + 5, s, { c: "var(--acc)", b: 1 });
/* Straumur sem flæðir: punktar eftir lokaðri leið p, hliðraðir um off; bil = [x1,y1,x2,y2] sem punktar sjást ekki í */
function flaedi(p, off, bil, o) {
  const L = [], n = p.length; let T = 0; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]); L.push(d); T += d; }
  const N = Math.round(T / 27); let s = "";
  for (let k = 0; k < N; k++) { let d = ((k * T / N + off) % T + T) % T, i = 0; while (i < n - 1 && d > L[i]) d -= L[i++]; const a = p[i], b = p[(i + 1) % n], f = L[i] ? Math.min(1, d / L[i]) : 0, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; if ((bil || []).some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3])) continue; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="${(o && o.c) || "var(--acc)"}"/>`; }
  return s;
}
/* Súla sem sýnir spennu: f = hlutfall -1..1 */
const sula = (x, y, h, f, s) => { const v = Math.max(-1, Math.min(1, f)) * h; return `<rect x="${x}" y="${(v > 0 ? y - v : y).toFixed(1)}" width="26" height="${Math.abs(v).toFixed(1)}" rx="3" fill="color-mix(in srgb,var(--acc) 45%,transparent)"/>` + D.lina(x - 5, y, x + 31, y, { w: 1.5, c: "var(--mute)" }) + tx(x + 13, y + 20, s, "var(--mute)"); };

const mOhm = (a, b) => D.mynd(640, 220, l(200, 50, 440, 50) + l(200, 180, 440, 180) + V(200, 50, 200, 180, a || "v", { off: -34 }) + Rv(440, 50, 440, 180, b || "R") + io(290, 50, 340, 50, "i") + tx(420, 92, "+") + tx(420, 150, "−"), "Spennulind tengd við eitt viðnám");
const mRad = D.mynd(640, 220, l(150, 50, 200, 50) + l(150, 180, 490, 180) + V(150, 50, 150, 180, "v", { off: -34 }) + Rv(200, 50, 320, 50, "R_1") + Rv(320, 50, 440, 50, "R_2") + l(440, 50, 490, 50, 490, 180) + io(462, 90, 462, 140) + tx(446, 120, "i", "var(--acc)", "end") + tx(260, 84, "+ v_1 −", "var(--mute)") + tx(380, 84, "+ v_2 −", "var(--mute)"), "Tvö raðtengd viðnám við spennulind");
const mHlid = D.mynd(640, 220, l(150, 50, 490, 50) + l(150, 180, 490, 180) + V(150, 50, 150, 180, "v", { off: -34 }) + Rv(330, 50, 330, 180, "R_1") + Rv(490, 50, 490, 180, "R_2") + px(330, 50) + px(330, 180) + io(215, 50, 260, 50, "i") + io(312, 60, 312, 84) + tx(302, 78, "i_1", "var(--acc)", "end") + io(472, 60, 472, 84) + tx(462, 78, "i_2", "var(--acc)", "end"), "Tvö hliðtengd viðnám við spennulind");
const mDeilir = (a, b, c) => D.mynd(640, 230, l(150, 50, 200, 50) + l(150, 190, 500, 190) + V(150, 50, 150, 190, a || "v", { off: -34 }) + Rv(200, 50, 350, 50, b || "R_1") + l(350, 50, 500, 50) + Rv(400, 50, 400, 190, c || "R_2") + px(400, 50) + px(400, 190) + ut(500, 50, 190, "y") + io(156, 50, 190, 50) + tx(172, 40, "i", "var(--acc)"), "Spennudeilir: tvö raðtengd viðnám og úttakið yfir seinna viðnámið");
const m613 = (a) => { a = a || ["R_1", "R_2", "R_3", "R_4"]; return D.mynd(640, 230, l(130, 50, 170, 50) + l(130, 190, 510, 190) + V(130, 50, 130, 190, "v", { off: -34 }) + Rv(170, 50, 320, 50, a[0]) + Rv(320, 50, 320, 190, a[1]) + Rv(320, 50, 510, 50, a[2]) + Rv(510, 50, 510, 190, a[3]) + px(320, 50) + px(320, 190), "Viðnám R1 í röð við hliðtengingu R2 og R3+R4"); };
const m614 = D.mynd(640, 250, l(60, 90, 80, 90) + l(60, 210, 590, 210) + V(60, 90, 60, 210, "", {}) + tx(26, 155, "v") + Rv(80, 90, 170, 90, "R_1") + l(170, 90, 190, 90) + l(190, 55, 190, 125) + Rv(190, 55, 300, 55, "R_2") + Rv(190, 125, 300, 125, "R_3", { off: -26 }) + l(300, 55, 300, 125) + l(300, 90, 330, 90) + l(330, 55, 330, 125) + Lv(330, 55, 440, 55, "L_1") + Lv(330, 125, 440, 125, "L_2", { off: -26 }) + l(440, 55, 440, 125) + l(440, 90, 590, 90) + Cv(500, 90, 500, 210, "C_1", { off: -24 }) + Cv(590, 90, 590, 210, "C_2") + px(190, 90) + px(300, 90) + px(330, 90) + px(440, 90) + px(500, 90) + px(500, 210), "Rás með einu raðtengdu og tveimur hliðtengdum viðnámum, tveimur hliðtengdum spólum og tveimur hliðtengdum þéttum");

/* ---------- lexía 1 og 2 ---------- */
const lex1 = {
  id: "ohm", n: "Spenna og straumur", titill: "Spenna, straumur og viðnám", inn: "Rafmagn hegðar sér líkt og vatn í pípu. Með þá mynd í huga lærir þú fyrstu jöfnuna, lögmál Ohms.",
  blokkir: [
    { t: "txt", h: r`<h2>Þrjú orð sem allt byggist á</h2>
<p>Í vírum eru örsmáar hlaðnar agnir sem geta færst til. [[Hleðsla|Hleðsla q er magn rafmagns, mælt í coulomb (C). Hugsaðu um hana eins og lítra af vatni.]] sem færist til er rafmagn. Berðu það saman við vatn í pípu:</p>
<div class="tbl"><table><tr><th>Stærð</th><th>Tákn og eining</th><th>Hvað er það?</th><th>Í vatnspípu</th></tr>
<tr><td><b>Straumur</b></td><td>\(i\), amper (A)</td><td>Hversu mikil hleðsla fer fram hjá á hverri sekúndu: \(i = q'\)</td><td>Rennslið</td></tr>
<tr><td><b>Spenna</b></td><td>\(v\), volt (V)</td><td>Orkan sem hvert coulomb af hleðslu fær eða skilar á milli tveggja punkta</td><td>Þrýstingsmunurinn</td></tr>
<tr><td><b>Viðnám</b></td><td>\(R\), ohm (Ω)</td><td>Hversu erfitt er fyrir strauminn að komast í gegn</td><td>Þrenging í pípunni</td></tr></table></div>
<p>Taktu eftir orðalaginu. Straumur rennur <b>í gegnum</b> hlut. Spenna er <b>yfir</b> hlut, því hún er alltaf munur á milli tveggja punkta.</p>
<h3>Lögmál Ohms</h3>
\[ v = R\,i \]
<p>Meiri þrýstingur gefur meira rennsli. Þrengri pípa gefur minna rennsli. Ef þú vilt strauminn deilir þú með \(R\) báðum megin og færð \(i = \frac{v}{R}\).</p>
<h3>Stefna og formerki</h3>
<p>Í viðnámi, þétti og spólu teiknum við strauminn frá plús til mínus, það er frá hærri spennu til lægri. Í <b>spennulind</b> er þessu öfugt farið: hún dælir straumnum út um plúsinn, eins og dæla sem lyftir vatni.</p>
<h3>Afl</h3>
<p>[[Afl|Afl er orka á hverri sekúndu. 1 watt (W) er 1 joule á sekúndu.]] er spenna sinnum straumur. Í viðnámi verður það allt að hita:</p>
\[ P = v\,i = R\,i^2 = \frac{v^2}{R} \]
<div class="ath"><b>Einingar sem spara tíma</b>Volt deilt með kílóohmum gefur milliamper: \(\frac{12}{4} = 3\) þýðir að 12 V yfir 4 kΩ gefa 3 mA. Þetta virkar af því að þúsundin í kΩ og þúsundasti hlutinn í mA vega hvort upp á móti öðru.</div>` },
    { t: "syni", n: "Ein rafhlaða, eitt viðnám", s: r`Viðnám 4 kΩ er tengt við 12 V rafhlöðu. Finndu strauminn, aflið sem verður að hita og hleðsluna sem rennur á einni mínútu.`, mynd: mOhm("12 V", "4 kΩ"),
      skref: [
        { h: "Hvað er yfir viðnáminu?", e: r`Efri vírinn tengir plús rafhlöðunnar beint við efri enda viðnámsins. Neðri vírinn tengir mínusinn við neðri endann. Spennan yfir viðnáminu er því \(v = 12\) V.`, af: "Við reiknum með að vírar hafi ekkert viðnám. Þess vegna er sama spenna alls staðar á sama vír." },
        { h: "Einangraðu strauminn í lögmáli Ohms", e: r`Byrjaðu á \(v = R\,i\) og deildu báðum hliðum með \(R\): \[ i = \frac{v}{R} \]`, af: "Við þekkjum spennuna og viðnámið. Straumurinn er það óþekkta og á að standa einn." },
        { h: "Settu tölurnar inn", e: r`\[ i = \frac{12}{4000} = 0{,}003 \] Straumurinn er 0,003 A, sem er 3 mA.`, af: "4 kΩ eru 4000 Ω. Í grunneiningum kemur svarið alltaf út í amperum." },
        { h: "Reiknaðu aflið", e: r`\[ P = v\,i = 12 \cdot 0{,}003 = 0{,}036 \] Aflið er 0,036 W eða 36 mW.`, af: "Lindin gefur frá sér þetta afl og viðnámið breytir því öllu í hita. Ekkert annað er í rásinni." },
        { h: "Reiknaðu hleðsluna", e: r`Fastur straumur þýðir að hleðslan er straumur sinnum tími: \[ q = i\,t = 0{,}003 \cdot 60 = 0{,}18 \] Hleðslan er 0,18 C.`, af: "1 A er 1 C á sekúndu. Því eru 60 sekúndur margfaldaðar við strauminn." }
      ],
      svar: r`Straumurinn er 3 mA, aflið 36 mW og hleðslan 0,18 C á mínútu. Prófun: \(R\,i = 4000 \cdot 0{,}003 = 12\) V, eins og á að vera.` },
    { t: "spurn", q: "Þú heldur sömu rafhlöðu en skiptir viðnáminu út fyrir tvöfalt stærra viðnám. Hvað verður um aflið?", o: ["Það helmingast", "Það tvöfaldast", "Það helst óbreytt", "Það verður fjórðungur"], a: 0, ut: r`Spennan er óbreytt, svo \(P = \frac{v^2}{R}\) helmingast þegar \(R\) tvöfaldast.`, ov: { 1: r`Formúlan \(P = R\,i^2\) freistar hér, en straumurinn breytist líka. Notaðu þá formúlu þar sem fasta stærðin, spennan, kemur fyrir.`, 2: "Rafhlaðan heldur spennunni fastri, ekki aflinu. Hvað gerir straumurinn?", 3: r`Það gerist ef straumurinn helmingast og spennan líka. Hér er spennan föst, svo bara straumurinn helmingast.` } },
    { t: "herma", n: "Láttu strauminn renna", s: "Bláu punktarnir eru hleðsla á ferð. Fylgstu með hraða þeirra þegar þú breytir spennu og viðnámi.", w: 640, h: 220,
      breytur: [{ k: "v", n: r`Spenna \(v\)`, min: 1, max: 24, step: 1, v: 6, u: "V" }, { k: "R", n: r`Viðnám \(R\)`, min: 1, max: 12, step: 1, v: 6, u: "kΩ" }],
      tmax: 10, svorun: p => () => p.v / p.R,
      teikna: (p, t, i) => l(200, 50, 440, 50) + l(200, 180, 440, 180) + V(200, 50, 200, 180, nf(p.v) + " V", { off: -34 }) + Rv(440, 50, 440, 180, nf(p.R) + " kΩ", { w: 1.5 + p.R / 4 }) + flaedi([[200, 50], [440, 50], [440, 180], [200, 180]], 22 * i * t, [[180, 85, 220, 145], [425, 88, 455, 142]]) + tx(320, 120, "i = " + nf(i) + " mA", "var(--acc)"),
      jafna: p => r`\( i = \frac{v}{R} = \frac{${nf(p.v)}}{${nf(p.R)}} = ${nf(p.v / p.R)} \) mA`,
      graf: p => ({ yl: "i [mA]", ymin: 0, ymax: 24 }),
      maelar: p => [{ l: "Straumur", v: p.v / p.R, u: "mA" }, { l: "Afl", v: p.v * p.v / p.R, u: "mW" }],
      verkefni: [
        { q: "Stilltu á nákvæmlega 3 mA.", ok: p => Math.abs(p.v / p.R - 3) < 1e-9, ut: r`Það eru margar leiðir, til dæmis 12 V og 4 kΩ. Hlutfallið \(v/R\) ræður.` },
        { q: "Láttu aflið vera meira en 100 mW en strauminn minni en 8 mA.", ok: p => p.v * p.v / p.R > 100 && p.v / p.R < 8, ut: r`Þetta krefst hárrar spennu, því \(P = v\,i\). Þannig er rafmagn flutt langar leiðir: há spenna og lítill straumur.` }
      ] },
    { t: "leid", id: "ohm-l", n: "Hitaelement", make() {
      const v = P([12, 24, 230]), R0 = v === 230 ? P([46, 92, 115]) : P([4, 6, 8]), i = v / R0, m = P([5, 10, 20]);
      return { t: "Hitaelement í hönnun", s: `Hitaelement er viðnám sem er tengt við ${v} V spennu og á að draga ${nf(i)} A straum. Finndu viðnámið, aflið og orkuna sem það notar á ${m} mínútum.`, mynd: mOhm(v + " V", "R"),
        skref: [
          { q: "Hvað er gefið og hvað er óþekkt?", o: [r`\(v\) og \(i\) eru gefin, \(R\) er óþekkt`, r`\(v\) og \(R\) eru gefin, \(i\) er óþekktur`, r`\(R\) og \(i\) eru gefin, \(v\) er óþekkt`], a: 0, ov: { 1: "Viðnámið er einmitt það sem á að finna. Hvaða tvær tölur standa í dæminu?", 2: "Spennan er gefin í voltum. Leitaðu að því sem vantar." }, h: "Lestu einingarnar: V er spenna og A er straumur.", ut: "Þá vitum við líka hvernig á að umrita lögmál Ohms." },
          { q: r`Einangraðu \(R\) í \(v = R\,i\). Sláðu inn stæðuna.`, vars: ["v", "i"], uttr: "v/i", fyrir: r`\(R =\)`, h: r`Deildu báðum hliðum með \(i\).`, ut: r`\(R = \frac{v}{i}\). Einingin er volt á amper, sem heitir ohm.` },
          { q: "Reiknaðu viðnámið.", l: r`\(R\)`, a: R0, u: "Ω", h: `Deildu ${v} með ${nf(i)}.`, ut: r`\(R = \frac{${v}}{${nf(i)}} = ${nf(R0)}\) Ω.` },
          { q: "Reiknaðu aflið.", l: r`\(P\)`, a: v * i, u: "W", h: r`\(P = v\,i\)`, ut: r`\(P = ${v} \cdot ${nf(i)} = ${nf(v * i)}\) W.` },
          { q: `Hversu mikil orka er það á ${m} mínútum? Svaraðu í kJ.`, l: r`\(E\)`, a: v * i * m * 60 / 1000, u: "kJ", h: ["Afl er orka á sekúndu. Breyttu mínútunum í sekúndur.", r`\(E = P\,t\) kemur út í joulum. Deildu með 1000.`], ut: r`\(E = ${nf(v * i)} \cdot ${m * 60} = ${nf(v * i * m * 60)}\) J.` }
        ], lok: r`Viðnámið er ${nf(R0)} Ω. Prófun: \(\frac{v^2}{R} = \frac{${v * v}}{${nf(R0)}} = ${nf(v * v / R0)}\) W, sama afl og áður.` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ v = R\,i \]\[ P = v\,i = R\,i^2 = \frac{v^2}{R} \]<p>V, kΩ og mA passa saman beint. V og mA gefa mW.</p>`, gen: [
      { id: "ohm", n: "Lögmál Ohms", make() { const Rk = P([1, 2, 4, 5, 8, 10]), i = P([0.5, 1, 2, 3, 5]), v = Rk * i, g = R(0, 2);
        const s = [`Straumur ${nf(i)} mA rennur í gegnum ${nf(Rk)} kΩ viðnám. Hver er spennan yfir viðnáminu og hvaða afl verður að hita?`, `Spennan yfir ${nf(Rk)} kΩ viðnámi mælist ${nf(v)} V. Hver er straumurinn og aflið?`, `Spennan yfir viðnámi er ${nf(v)} V og straumurinn í gegnum það ${nf(i)} mA. Hvert er viðnámið og aflið?`][g];
        const f = [{ l: "Spenna", a: v, u: "V" }, { l: "Straumur", a: i, u: "mA" }, { l: "Viðnám", a: Rk, u: "kΩ" }][g];
        return { t: "Þríhyrningurinn v, R og i", s, mynd: mOhm(g ? nf(v) + " V" : "v", g === 2 ? "R" : nf(Rk) + " kΩ"), f: [f, { l: "Afl", a: v * i, u: "mW" }], h: [r`Notaðu \(v = R\,i\) og einangraðu það sem vantar.`, "kΩ sinnum mA gefa volt. Volt sinnum mA gefa mW."], sol: [[r`\(v = R\,i = ${nf(Rk)} \cdot ${nf(i)} = ${nf(v)}\) V.`, r`\(i = \frac{v}{R} = \frac{${nf(v)}}{${nf(Rk)}} = ${nf(i)}\) mA.`, r`\(R = \frac{v}{i} = \frac{${nf(v)}}{${nf(i)}} = ${nf(Rk)}\) kΩ.`][g], r`\(P = v\,i = ${nf(v)} \cdot ${nf(i)} = ${nf(v * i)}\) mW.`] }; } },
      { id: "hledsla", n: "Hleðsla og orka", make() { const i = P([0.2, 0.5, 1, 2, 4]), v = P([5, 9, 12, 24]), t = P([10, 20, 30, 60]), q = i * t; return { t: "Hversu mikið fór í gegn?", s: `Rafhlaða með ${v} V spennu gefur fastan straum ${nf(i)} A í ${t} s. Hversu mikil hleðsla rennur og hversu mikilli orku skilar rafhlaðan?`, f: [{ l: "Hleðsla", a: q, u: "C" }, { l: "Orka", a: q * v, u: "J" }], h: ["1 A er 1 C á hverri sekúndu.", "1 V er 1 J á hvert C. Margfaldaðu hleðsluna með spennunni."], sol: [r`\(q = i\,t = ${nf(i)} \cdot ${t} = ${nf(q)}\) C.`, r`\(E = v\,q = ${v} \cdot ${nf(q)} = ${nf(q * v)}\) J.`] }; } }
    ] }
  ]
};

const lex2 = {
  id: "rad-hlid", n: "Raðtengt og hliðtengt", titill: "Raðtenging, hliðtenging og spennudeilir", inn: "Flókinni viðnámsrás má pakka saman í eitt viðnám. Tvær reglur duga og þú leiðir þær út hér.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvær spurningar sem greina á milli</h2>
<ul><li><b>Raðtengt:</b> sami straumur fer í gegnum bæði viðnámin, því straumurinn kemst hvergi annað. Spennan skiptist.</li>
<li><b>Hliðtengt:</b> báðir endar viðnámanna eru á sömu tveimur vírunum. Þá er sama spenna yfir þeim. Straumurinn skiptist.</li></ul>
<p>Ekki láta blekkjast af því hvernig myndin snýr. Tvö viðnám geta legið hlið við hlið á teikningu og samt verið raðtengd. Fylgdu vírunum með fingrinum: ef þú kemst úr öðru viðnáminu í hitt án þess að mæta greiningu, þá eru þau raðtengd.</p>
<p>[[Jafngildisviðnám|Eitt viðnám sem dregur nákvæmlega sama straum frá lindinni og öll hin til samans. Táknað með R með lágvísinum eq (equivalent).]] \(R_{eq}\) er viðnámið sem lindin „finnur fyrir“.</p>` },
    { t: "syni", n: "Regla fyrir raðtengingu", s: r`Finndu eitt viðnám \(R_{eq}\) sem getur komið í stað \(R_1\) og \(R_2\). Þetta er fyrsta sýnidæmið um rafrásir úr viku 2.`, mynd: mRad,
      skref: [
        { h: "Spennan skiptist", e: r`Öll spenna lindarinnar fer í viðnámin tvö: \[ v = v_1 + v_2 \]`, af: "Hleðslan fær orku í lindinni og skilar henni allri á leiðinni til baka. Þetta er spennulögmál Kirchhoffs sem þú lærir betur í fjórðu lexíu." },
        { h: "Settu lögmál Ohms inn", e: r`Sami straumur \(i\) er í báðum, svo \(v_1 = R_1\,i\) og \(v_2 = R_2\,i\): \[ v = R_1\,i + R_2\,i \]`, af: "Við viljum losna við spennurnar tvær og fá bara straum og viðnám." },
        { h: "Taktu strauminn út fyrir sviga", e: r`\[ v = (R_1 + R_2)\,i \]`, af: r`Nú lítur jafnan út eins og \(v = R_{eq}\,i\).` },
        { h: "Berðu saman", e: r`\[ R_{eq} = R_1 + R_2 \]`, af: "Tvær þrengingar í röð eru erfiðari en ein, svo viðnámið vex." }
      ], svar: r`\[ R_{eq} = R_1 + R_2 \] Raðtengd viðnám leggjast saman. Heildin er stærri en hvort þeirra um sig.` },
    { t: "syni", n: "Regla fyrir hliðtengingu", s: r`Nú eru viðnámin hliðtengd. Finndu \(R_{eq}\).`, mynd: mHlid,
      skref: [
        { h: "Straumurinn skiptist", e: r`Í greiningunni skiptist straumurinn í tvennt: \[ i = i_1 + i_2 \]`, af: "Hleðsla safnast ekki fyrir í vír. Það sem kemur að greiningu verður að fara frá henni." },
        { h: "Settu lögmál Ohms inn", e: r`Sama spenna \(v\) er yfir báðum, svo \(i_1 = \frac{v}{R_1}\) og \(i_2 = \frac{v}{R_2}\): \[ i = \frac{v}{R_1} + \frac{v}{R_2} \]`, af: "Nú er spennan sameiginleg. Þess vegna skrifum við straumana með henni." },
        { h: "Taktu spennuna út fyrir sviga", e: r`\[ i = v\left(\frac{1}{R_1} + \frac{1}{R_2}\right) \]`, af: r`Berðu saman við \(i = v \cdot \frac{1}{R_{eq}}\).` },
        { h: "Settu á samnefnara", e: r`\[ \frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} = \frac{R_2}{R_1 R_2} + \frac{R_1}{R_1 R_2} = \frac{R_1 + R_2}{R_1 R_2} \]`, af: r`Fyrra brotið er lengt með \(R_2\) og það seinna með \(R_1\). Þá er nefnarinn sá sami.` },
        { h: "Snúðu brotinu við", e: r`\[ R_{eq} = \frac{R_1 R_2}{R_1 + R_2} \]`, af: "Við vorum með einn deilt með viðnáminu en viljum viðnámið sjálft." }
      ], svar: r`\[ R_{eq} = \frac{R_1 R_2}{R_1 + R_2} \] Heildin er <b>minni</b> en minna viðnámið, því straumurinn fær aukaleið.` },
    { t: "spurn", q: "Tvö jafn stór viðnám, 10 kΩ hvort, eru hliðtengd. Hvert er jafngildisviðnámið?", o: ["5 kΩ", "20 kΩ", "10 kΩ", "0,2 kΩ"], a: 0, ut: r`\(\frac{10 \cdot 10}{10 + 10} = 5\). Tvær jafn góðar leiðir helminga viðnámið.`, ov: { 1: "Þetta er svarið fyrir raðtengingu. Hér fær straumurinn tvær leiðir.", 2: "Önnur leið bætist við fyrir strauminn. Þá hlýtur viðnámið að breytast.", 3: r`Þú reiknaðir \(\frac{1}{10} + \frac{1}{10}\) en átt eftir að snúa brotinu við.` } },
    { t: "syni", n: "Spennudeilir", s: r`Úttakið \(y\) er spennan yfir \(R_2\). Finndu sambandið á milli \(y\) og \(v\). (Sýnidæmi úr viku 2.) Þessi rás kemur aftur og aftur, meðal annars í nemum.`, mynd: mDeilir(),
      skref: [
        { h: "Finndu strauminn", e: r`Ekkert er tengt við úttakið, svo sami straumur fer í gegnum bæði viðnámin. Þau eru raðtengd: \[ i = \frac{v}{R_1 + R_2} \]`, af: "Við notum regluna um raðtengingu og svo lögmál Ohms á heildina." },
        { h: "Finndu spennuna yfir öðru viðnáminu", e: r`\[ y = R_2\,i \]`, af: r`Lögmál Ohms gildir um hvern hlut fyrir sig. Hér er hluturinn \(R_2\).` },
        { h: "Settu strauminn inn", e: r`\[ y = R_2 \cdot \frac{v}{R_1 + R_2} = \frac{R_2}{R_1 + R_2}\,v \]`, af: r`Þá hverfur \(i\) og eftir stendur samband inntaks og úttaks.` }
      ], svar: r`\[ y = \frac{R_2}{R_1 + R_2}\,v \] Úttakið er alltaf hluti af inntakinu. Í teljaranum er viðnámið sem mælt er <b>yfir</b>.` },
    { t: "leid", id: "r613", n: "Dæmi 6.1.3", make() {
      const [a, b, c, d] = P([[2, 6, 1, 2], [1, 12, 2, 4], [3, 3, 2, 4], [2, 4, 3, 1], [5, 10, 4, 6], [4, 20, 2, 3]]), S = c + d, H = b * S / (b + S), Q = a + H, i = P([1, 2, 3]), v = Q * i;
      return { t: "Pakkaðu rásinni saman", s: `Þetta er rásin úr dæmi 6.1.3 í hefti. Hér er \\(R_1 = ${a}\\), \\(R_2 = ${b}\\), \\(R_3 = ${c}\\) og \\(R_4 = ${d}\\), allt í kΩ. Lindin er ${nf(v)} V. Finndu \\(R_{eq}\\) og strauminn frá lindinni.`, mynd: m613(),
        skref: [
          { q: "Hvaða tvö viðnám eru raðtengd og hægt að leggja saman strax?", o: [r`\(R_3\) og \(R_4\)`, r`\(R_1\) og \(R_2\)`, r`\(R_1\) og \(R_3\)`, r`\(R_2\) og \(R_4\)`], a: 0, ov: { 1: r`Á milli \(R_1\) og \(R_2\) er greining (punktur). Þar fer hluti straumsins í \(R_3\).`, 2: r`Þau liggja í beinni línu á myndinni en á milli þeirra er greining. Straumurinn er ekki sá sami.`, 3: r`Þau standa hlið við hlið en \(R_3\) er á milli efri endanna. Þau hafa ekki sömu tvo enda.` }, h: "Leitaðu að tveimur viðnámum þar sem straumurinn úr öðru kemst hvergi nema í hitt.", ut: r`Allt sem fer í gegnum \(R_3\) fer líka í gegnum \(R_4\).` },
          { q: r`Sláðu inn stæðu fyrir hliðtengingu \(R_2\) við \(R_3 + R_4\).`, vars: ["R2", "R3", "R4"], uttr: "R2*(R3+R4)/(R2+R3+R4)", fyrir: r`\(R =\)`, h: ["Margfeldi deilt með summu.", r`Settu \(R_3 + R_4\) í stað seinna viðnámsins í reglunni \(\frac{R_1 R_2}{R_1 + R_2}\). Mundu eftir svigum.`], ut: "Greinin með tveimur viðnámum telst sem eitt viðnám í hliðtengingunni." },
          { q: "Reiknaðu hliðtenginguna.", l: r`\(R\)`, a: H, u: "kΩ", h: `\\(R_3 + R_4 = ${S}\\) kΩ. Svo \\(\\frac{${b} \\cdot ${S}}{${b} + ${S}}\\).`, ut: r`\(R = \frac{${b} \cdot ${S}}{${b + S}} = ${nf(H)}\) kΩ. Það er minna en bæði ${b} og ${S}, eins og á að vera.` },
          { q: r`Bættu \(R_1\) við í röð.`, l: r`\(R_{eq}\)`, a: Q, u: "kΩ", h: "Raðtengd viðnám leggjast saman.", ut: r`\(R_{eq} = ${a} + ${nf(H)} = ${nf(Q)}\) kΩ.` },
          { q: "Hver er straumurinn frá lindinni?", l: r`\(i\)`, a: i, u: "mA", h: r`\(i = \frac{v}{R_{eq}}\). Volt deilt með kΩ gefa mA.`, ut: r`\(i = \frac{${nf(v)}}{${nf(Q)}} = ${nf(i)}\) mA.` },
          { q: r`Hver er spennan yfir \(R_2\)?`, l: r`\(v_2\)`, a: v - a * i, u: "V", h: [r`Hluti spennunnar fer í \(R_1\). Hvað er eftir?`, r`\(v_2 = v - R_1\,i\)`], ut: r`\(v_2 = ${nf(v)} - ${a} \cdot ${nf(i)} = ${nf(v - a * i)}\) V. Sama spenna er yfir greininni með \(R_3\) og \(R_4\).` }
        ], lok: r`\[ R_{eq} = R_1 + \frac{R_2(R_3 + R_4)}{R_2 + R_3 + R_4} = ${nf(Q)} \] í kΩ. Vinnulagið er alltaf eins: byrjaðu lengst frá lindinni og pakkaðu inn á við.` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Raðtengt: \[R_{eq} = R_1 + R_2\] Hliðtengt: \[R_{eq} = \frac{R_1 R_2}{R_1 + R_2}\] Spennudeilir: \[y = \frac{R_2}{R_1 + R_2}\,v\]</p>`, gen: [
      { id: "req", n: "Jafngildisviðnám", make() { const [a, b] = P([[3, 6], [4, 12], [6, 12], [10, 15], [20, 30], [5, 20], [8, 24]]), c = R(1, 9), H = a * b / (a + b); return { t: "Raðtengt og hliðtengt í bland", s: `Viðnám \\(R_1 = ${c}\\) kΩ er í röð við hliðtengingu \\(R_2 = ${a}\\) kΩ og \\(R_3 = ${b}\\) kΩ. Finndu hliðtenginguna fyrst og svo heildina.`, f: [{ l: r`\(R_2\) og \(R_3\) saman`, a: H, u: "kΩ" }, { l: r`\(R_{eq}\)`, a: H + c, u: "kΩ" }], h: ["Hliðtengt: margfeldi deilt með summu.", `\\(\\frac{${a} \\cdot ${b}}{${a} + ${b}}\\), svo bætir þú ${c} við.`], sol: [r`\(\frac{${a} \cdot ${b}}{${a} + ${b}} = \frac{${a * b}}{${a + b}} = ${nf(H)}\) kΩ.`, r`\(R_{eq} = ${c} + ${nf(H)} = ${nf(H + c)}\) kΩ.`] }; } },
      { id: "deilir", n: "Spennudeilir", make() { const v = P([5, 9, 10, 12, 24]), a = P([1, 2, 3, 4, 8]), b = P([1, 2, 6, 12]), y = v * b / (a + b); return { t: "Spennudeilir", s: `Spennan ${v} V er lögð yfir \\(R_1 = ${a}\\) kΩ og \\(R_2 = ${b}\\) kΩ í röð. Úttakið \\(y\\) er spennan yfir \\(R_2\\). Finndu úttakið og strauminn.`, mynd: mDeilir(v + " V", a + " kΩ", b + " kΩ"), f: [{ l: r`\(y\)`, a: y, u: "V" }, { l: r`\(i\)`, a: v / (a + b), u: "mA" }], h: [r`Straumurinn er \(\frac{v}{R_1 + R_2}\).`, r`Úttakið er \(R_2\) sinnum straumurinn.`], sol: [r`\(i = \frac{${v}}{${a} + ${b}} = ${nf(v / (a + b))}\) mA.`, r`\(y = ${b} \cdot ${nf(v / (a + b))} = ${nf(y)}\) V.`, r`Prófun: spennan yfir \(R_1\) er \(${nf(v - y)}\) V og summan er ${v} V.`] }; } },
      { id: "hanna", n: "Hannaðu deili", make() { const b = P([1, 2, 3, 5, 10]), k = P([1, 2, 3, 4]), v = P([10, 12, 20, 24]), y = v / (k + 1); return { t: "Finndu viðnámið sem vantar", s: `Tölva þolir ekki ${v} V og þú vilt lækka spennuna í ${nf(y)} V með spennudeili. \\(R_2 = ${b}\\) kΩ og úttakið er yfir \\(R_2\\). Hvert þarf \\(R_1\\) að vera?`, mynd: mDeilir(v + " V", "R_1", b + " kΩ"), f: [{ l: r`\(R_1\)`, a: b * k, u: "kΩ" }], h: [r`Straumurinn er \(\frac{y}{R_2}\) og hann er sá sami í báðum viðnámum.`, `Yfir \\(R_1\\) eru ${nf(v - y)} V.`], sol: [r`Straumurinn er \(i = \frac{${nf(y)}}{${b}} = ${nf(y / b)}\) mA.`, r`Yfir \(R_1\) eru \(${v} - ${nf(y)} = ${nf(v - y)}\) V.`, r`\(R_1 = \frac{${nf(v - y)}}{${nf(y / b)}} = ${nf(b * k)}\) kΩ.`] }; } }
    ] }
  ]
};

/* ---------- lexía 3 og 4 ---------- */
const mCL = D.mynd(640, 200, Cv(60, 80, 250, 80, "C", { off: 30 }) + io(80, 80, 120, 80, "i") + tx(125, 118, "+") + tx(185, 118, "−") + tx(155, 122, "v") + Lv(380, 80, 570, 80, "L", { off: 26 }) + io(395, 80, 435, 80, "i") + tx(440, 118, "+") + tx(510, 118, "−") + tx(475, 122, "v") + tx(155, 168, "i = C · v′", "var(--acc)") + tx(475, 168, "v = L · i′", "var(--acc)"), "Þéttir og spóla með straumstefnu og spennu");
const mJafn = (o) => D.mynd(640, 240, l(110, 55, 130, 55) + l(110, 200, 510, 200) + V(110, 55, 110, 200, o.v, { off: -34 }) + Rv(130, 55, 260, 55, o.R1) + (o.jv ? l(260, 55, 390, 55) : Lv(260, 55, 390, 55, o.L)) + l(390, 55, 510, 55) + Rv(390, 55, 390, 200, o.R2) + (o.jv ? l(510, 55, 510, 95) + l(510, 160, 510, 200) + D.hringur(510, 95, 4, { fill: "var(--paper)" }) + D.hringur(510, 160, 4, { fill: "var(--paper)" }) + tx(524, 133, "v_C", "var(--ink)", "start") : Cv(510, 55, 510, 200, o.C)) + px(390, 55) + px(390, 200) + (o.jv ? tx(325, 44, "bara vír", "var(--mute)") + tx(562, 178, "rofið", "var(--mute)") : ""), "Rás með viðnámi og spólu í röð við viðnám og þétti sem eru hliðtengd");

const lex3 = {
  id: "thettir", n: "Þéttir og spóla", titill: "Þéttir og spóla: hlutir með minni", inn: "Viðnám svarar samstundis. Þéttar og spólur geyma orku og þurfa tíma. Þess vegna verða jöfnurnar að diffurjöfnum.",
  blokkir: [
    { t: "txt", h: r`<h2>Þéttirinn er fata</h2>
<p>[[Þéttir|Tvær málmplötur með einangrun á milli. Hleðsla safnast á plöturnar en kemst ekki yfir bilið.]] safnar hleðslu, eins og fata safnar vatni. Spennan er vatnshæðin. [[Rýmdin|Rýmd C er mæld í farad (F). Algengar stærðir eru µF, sem er milljónasti hluti úr farad.]] \(C\) er botnflöturinn: breið fata fyllist hægt.</p>
\[ i = C\,v' \]
<p>\(v'\) er hversu hratt spennan breytist, í voltum á sekúndu. Straumurinn inn í þéttinn ræður því hversu <b>hratt</b> spennan hækkar, ekki hversu há hún er.</p>
<h2>Spólan er þung kerra</h2>
<p>[[Spóla|Vír sem er vafinn í hring eftir hring. Straumurinn myndar segulsvið sem streitist á móti breytingum á straumnum.]] er eins og hlaðin kerra. Spennan ýtir og straumurinn er hraðinn. Það þarf að ýta til að <b>breyta</b> hraðanum, en kerra á jöfnum hraða þarf engan kraft. [[Spanstuðullinn|Spanstuðull L er mældur í henry (H).]] \(L\) er þyngd kerrunnar.</p>
\[ v = L\,i' \]` },
    { t: "mynd", svg: mCL, l: r`Straumurinn fer inn um plúsinn. Þá gilda jöfnurnar með plúsmerki.` },
    { t: "txt", h: r`<h2>Tvær reglur sem leysa hálft prófdæmið</h2>
<div class="tbl"><table><tr><th></th><th>Þéttir, \(i = C\,v'\)</th><th>Spóla, \(v = L\,i'\)</th></tr>
<tr><td><b>Í jafnvægi</b> (allar afleiður núll)</td><td>\(v' = 0\), svo \(i = 0\). Þéttirinn er eins og <b>rof</b> í rásinni.</td><td>\(i' = 0\), svo \(v = 0\). Spólan er eins og <b>vír</b>.</td></tr>
<tr><td><b>Við skyndilega breytingu</b></td><td><b>Spennan</b> getur ekki stokkið.</td><td><b>Straumurinn</b> getur ekki stokkið.</td></tr>
<tr><td><b>Geymd orka</b></td><td>\(E = \frac{1}{2} C v^2\)</td><td>\(E = \frac{1}{2} L i^2\)</td></tr></table></div>
<p>Af hverju getur spennan yfir þétti ekki stokkið? Stökk þýðir endanleg breyting á engum tíma. Þá væri \(v'\) óendanlegt og straumurinn \(C\,v'\) líka. Engin lind ræður við það. Sama röksemd gildir um strauminn í spólu og spennuna \(L\,i'\).</p>
<div class="ath"><b>Athugaðu hvað má stökkva</b>Straumurinn <i>í þétti</i> má stökkva og spennan <i>yfir spólu</i> líka. Bara geymda stærðin er bundin.</div>` },
    { t: "syni", n: "Hleðsla á jöfnum hraða", s: r`Spennan yfir 100 µF þétti hækkar jafnt úr 0 V í 5 V á 10 ms og er svo föst. Hver er straumurinn á meðan spennan hækkar og hver er hann eftir það?`,
      skref: [
        { h: "Finndu hversu hratt spennan breytist", e: r`\[ v' = \frac{\Delta v}{\Delta t} = \frac{5}{0{,}010} = 500 \] Spennan hækkar um 500 V á sekúndu.`, af: "Breytingin er jöfn, svo afleiðan er halli beinnar línu. 10 ms eru 0,010 s." },
        { h: "Notaðu jöfnu þéttisins", e: r`\[ i = C\,v' = 100 \cdot 10^{-6} \cdot 500 = 0{,}05 \] Straumurinn er 0,05 A eða 50 mA.`, af: "Farad sinnum volt á sekúndu gefur amper. µF er milljónasti hluti, svo talan er margfölduð með 10⁻⁶." },
        { h: "Eftir að spennan er orðin föst", e: r`Þá er \(v' = 0\) og \(i = C \cdot 0 = 0\).`, af: "Fatan er full og vatnið stendur í stað. Ekkert rennur, þó að spennan sé 5 V." }
      ], svar: r`50 mA á meðan spennan hækkar, svo enginn straumur. Orkan sem situr eftir er \(\frac{1}{2} \cdot 100 \cdot 10^{-6} \cdot 5^2 = 0{,}00125\) J.` },
    { t: "spurn", q: "Rofi í rás er opnaður á augabragði. Hvaða stærð er örugglega sú sama rétt á undan og rétt á eftir?", o: ["Spennan yfir þéttinum", "Straumurinn í gegnum þéttinn", "Spennan yfir spólunni", "Straumurinn frá lindinni"], a: 0, ut: r`Spennan yfir þéttinum fylgir hleðslunni á plötunum og hún hverfur ekki á augabragði.`, ov: { 1: r`Straumurinn er \(C\,v'\). Halli spennunnar getur breyst snögglega, þó að spennan sjálf geri það ekki.`, 2: r`Spennan yfir spólu er \(L\,i'\) og má stökkva. Það er straumurinn í spólunni sem er bundinn.`, 3: "Hann getur dottið niður í núll um leið og rofinn opnast." } },
    { t: "leid", id: "jafnv", n: "Jafnvægi í blandaðri rás", make() {
      const R1 = P([1, 2, 3, 4]), R2 = P([2, 4, 6, 8]), i = P([1, 2, 3]), v = i * (R1 + R2), C = P([10, 50, 100, 200]), L = P([0.1, 0.2, 0.5]), o = { v: v + " V", R1: R1 + " kΩ", R2: R2 + " kΩ", L: "L", C: "C" };
      return { t: "Löngu eftir að kveikt var", s: `Kveikt var á ${v} V lindinni fyrir löngu og ekkert breytist lengur. \\(L = ${nf(L)}\\) H og \\(C = ${C}\\) µF. Finndu strauminn í spólunni, spennuna yfir þéttinum og orkuna í honum.`, mynd: mJafn(o),
        skref: [
          { q: "Hvað gildir um allar afleiður í jafnvægi?", o: ["Þær eru núll", "Þær eru óendanlega stórar", "Þær eru fastar en ekki núll"], a: 0, ov: { 1: "Það á við um stökk. Hér er allt orðið kyrrt.", 2: "Ef afleiðan væri föst tala væri stærðin enn að breytast. Í jafnvægi breytist ekkert." }, h: "Afleiða er breyting á tímaeiningu.", ut: r`Þá verða \(v = L\,i'\) og \(i = C\,v'\) bæði núll.` },
          { q: "Hvernig má teikna rásina í jafnvægi?", o: ["Spólan verður vír og þéttirinn rof", "Spólan verður rof og þéttirinn vír", "Bæði verða rof", "Bæði verða vír"], a: 0, ov: { 1: r`Þessu er öfugt farið. Spóla í jafnvægi hefur enga spennu, og hlutur án spennu er vír.`, 2: r`Spennan yfir spólunni er núll en straumur rennur. Það er ekki rof.`, 3: r`Straumurinn í þéttinum er núll en spenna er yfir honum. Það er ekki vír.` }, h: r`Spóla: \(v = 0\). Þéttir: \(i = 0\).`, ut: "Nú er bara viðnámsrás eftir, og hana kanntu að reikna." },
          { mynd: mJafn({ ...o, jv: 1 }), q: r`Hver er straumurinn í gegnum \(R_1\), spóluna og \(R_2\)? Sláðu inn stæðu.`, vars: ["v", "R1", "R2"], uttr: "v/(R1+R2)", fyrir: r`\(i =\)`, h: "Enginn straumur fer í þéttinn. Þá eru viðnámin tvö raðtengd.", ut: "Rásin er orðin að spennudeili." },
          { q: "Reiknaðu strauminn.", l: r`\(i\)`, a: i, u: "mA", h: `Deildu ${v} V með ${R1 + R2} kΩ.`, ut: r`\(i = \frac{${v}}{${R1} + ${R2}} = ${i}\) mA.` },
          { q: "Hver er spennan yfir þéttinum?", l: r`\(v_C\)`, a: i * R2, u: "V", h: r`Þéttirinn er hliðtengdur við \(R_2\), svo spennan er sú sama yfir þeim.`, ut: r`\(v_C = R_2\,i = ${R2} \cdot ${i} = ${i * R2}\) V.` },
          { q: "Hver er orkan í þéttinum í mJ?", l: r`\(E\)`, a: 0.5 * C * 1e-6 * (i * R2) ** 2 * 1000, u: "mJ", h: [r`\(E = \frac{1}{2} C v^2\)`, `Settu ${C}·10⁻⁶ inn fyrir C. Margfaldaðu joulin með 1000.`], ut: r`\(E = \frac{1}{2} \cdot ${C} \cdot 10^{-6} \cdot ${i * R2}^2 = ${nf(0.5 * C * 1e-6 * (i * R2) ** 2)}\) J.` }
        ], lok: r`Straumurinn er ${i} mA og þéttirinn heldur ${i * R2} V. Hvorki \(L\) né \(C\) hafði áhrif á þessi gildi. Þau ráða bara hversu <b>lengi</b> rásin er á leiðinni í jafnvægi.` };
    } },
    { t: "txt", h: r`<h2>Að pakka saman þéttum og spólum</h2>
<p>Sama aðferð og með viðnámin gefur reglur fyrir hina hlutina. Tökum hliðtengda þétta. Þá er spennan sameiginleg og straumarnir leggjast saman:</p>
\[ i = i_1 + i_2 = C_1 v' + C_2 v' = (C_1 + C_2)\,v' \]
<p>Tvær fötur hlið við hlið rúma meira. Fyrir raðtengda þétta er straumurinn sameiginlegur og spennurnar leggjast saman, svo \(v' = \frac{i}{C_1} + \frac{i}{C_2}\).</p>
<div class="tbl"><table><tr><th></th><th>Raðtengt</th><th>Hliðtengt</th></tr>
<tr><td><b>Viðnám</b></td><td>\(R_1 + R_2\)</td><td>\(\frac{R_1 R_2}{R_1 + R_2}\)</td></tr>
<tr><td><b>Spólur</b></td><td>\(L_1 + L_2\)</td><td>\(\frac{L_1 L_2}{L_1 + L_2}\)</td></tr>
<tr><td><b>Þéttar</b></td><td>\(\frac{C_1 C_2}{C_1 + C_2}\)</td><td>\(C_1 + C_2\)</td></tr></table></div>
<p>Spólur fylgja viðnámum. <b>Þéttar eru öfugir.</b></p>` },
    { t: "syni", n: "Dæmi 6.1.4 í hefti", s: r`Einfaldaðu rásina þannig að eftir standi eitt viðnám, ein spóla og einn þéttir. Notum tölurnar \(R_1 = 2\), \(R_2 = 3\), \(R_3 = 6\) (kΩ), \(L_1 = 4\), \(L_2 = 12\) (mH) og \(C_1 = 10\), \(C_2 = 5\) (µF).`, mynd: m614,
      skref: [
        { h: "Viðnámin", e: r`\(R_2\) og \(R_3\) eru hliðtengd og \(R_1\) er í röð við þau: \[ R_{eq} = R_1 + \frac{R_2 R_3}{R_2 + R_3} = 2 + \frac{3 \cdot 6}{3 + 6} = 2 + 2 = 4 \] Heildin er 4 kΩ.`, af: "Allur straumurinn fer fyrst í gegnum R₁ og skiptist svo." },
        { h: "Spólurnar", e: r`Þær eru hliðtengdar: \[ L_{eq} = \frac{L_1 L_2}{L_1 + L_2} = \frac{4 \cdot 12}{4 + 12} = \frac{48}{16} = 3 \] Heildin er 3 mH.`, af: "Spólur fylgja sömu reglu og viðnám." },
        { h: "Þéttarnir", e: r`Þeir eru hliðtengdir og leggjast því saman: \[ C_{eq} = C_1 + C_2 = 10 + 5 = 15 \] Heildin er 15 µF.`, af: "Efri plöturnar eru á sama vír og neðri plöturnar líka. Þetta er ein stærri fata." }
      ], svar: r`Rásin er jafngild einni lykkju með 4 kΩ, 3 mH og 15 µF í röð. Slíka RLC-rás leysir þú í síðustu lexíu kaflans.` },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ i = C\,v' \qquad v = L\,i' \]<p>Í jafnvægi: þéttir er rof, spóla er vír.</p><p>Getur ekki stokkið: spenna yfir þétti, straumur í spólu.</p>`, gen: [
      { id: "halli", n: "Straumur og halli", make() { const sp = R(0, 1); if (sp) { const L = P([0.1, 0.2, 0.5, 2]), di = P([1, 2, 3, 5]), ms = P([5, 10, 20, 50]), v = L * di / (ms / 1000); return { t: "Spenna yfir spólu", s: `Straumurinn í ${nf(L)} H spólu eykst jafnt úr 0 A í ${di} A á ${ms} ms og er svo fastur. Hver er spennan yfir spólunni á meðan og hver er hún eftir á?`, f: [{ l: "Á meðan", a: v, u: "V" }, { l: "Eftir á", a: 0, u: "V" }], h: [r`\(v = L\,i'\) og \(i'\) er halli línunnar.`, `\\(i' = \\frac{${di}}{${nf(ms / 1000)}}\\) A/s. Þegar straumurinn er fastur er hallinn núll.`], sol: [r`\(i' = \frac{${di}}{${nf(ms / 1000)}} = ${nf(di / ms * 1000)}\) A/s.`, r`\(v = ${nf(L)} \cdot ${nf(di / ms * 1000)} = ${nf(v)}\) V.`, "Eftir á breytist straumurinn ekki, svo spennan er 0 V."] }; }
        const C = P([10, 47, 100, 220]), dv = P([5, 10, 12]), ms = P([2, 5, 10, 20]), i = C * dv / ms; return { t: "Straumur í þétti", s: `Spennan yfir ${C} µF þétti hækkar jafnt úr 0 V í ${dv} V á ${ms} ms og er svo föst. Hver er straumurinn á meðan og hver er hann eftir á?`, f: [{ l: "Á meðan", a: i, u: "mA" }, { l: "Eftir á", a: 0, u: "mA" }], h: [r`\(i = C\,v'\) og \(v'\) er halli línunnar.`, `\\(v' = \\frac{${dv}}{${nf(ms / 1000)}}\\) V/s. Margfaldaðu með ${C}·10⁻⁶ og breyttu í mA.`], sol: [r`\(v' = \frac{${dv}}{${nf(ms / 1000)}} = ${nf(dv / ms * 1000)}\) V/s.`, r`\(i = ${C} \cdot 10^{-6} \cdot ${nf(dv / ms * 1000)} = ${nf(i / 1000)}\) A \(= ${nf(i)}\) mA.`, "Eftir á breytist spennan ekki, svo straumurinn er 0."] }; } },
      { id: "eq", n: "Pakkaðu saman", make() { const [a, b] = P([[10, 10], [4, 12], [3, 6], [20, 30], [6, 12], [10, 40]]), sp = R(0, 1), T = sp ? "spólur" : "þéttar", e = sp ? "mH" : "µF", S = a + b, H = a * b / S; return { t: `Tveir hlutir verða einn`, s: `Þú átt tvær einingar af sömu gerð (${T}), ${a} ${e} og ${b} ${e}. Hver verður heildin ef þær eru raðtengdar og hver ef þær eru hliðtengdar?`, f: [{ l: "Raðtengt", a: sp ? S : H, u: e }, { l: "Hliðtengt", a: sp ? H : S, u: e }], h: ["Spólur fylgja viðnámum. Þéttar eru öfugir.", `Önnur talan er summan ${S}. Hin er margfeldi deilt með summu.`], sol: [sp ? r`Raðtengdar spólur: \(${a} + ${b} = ${S}\) mH.` : r`Raðtengdir þéttar: \(\frac{${a} \cdot ${b}}{${a} + ${b}} = ${nf(H)}\) µF.`, sp ? r`Hliðtengdar spólur: \(\frac{${a} \cdot ${b}}{${a} + ${b}} = ${nf(H)}\) mH.` : r`Hliðtengdir þéttar: \(${a} + ${b} = ${S}\) µF.`] }; } },
      { id: "jafnv", n: "Jafnvægi", make() { const R1 = P([1, 2, 3, 6]), R2 = P([2, 3, 4, 9]), i = P([0.5, 1, 2]), v = i * (R1 + R2); return { t: "Rás í jafnvægi", s: `Rásin hefur verið tengd lengi. Hver er straumurinn í spólunni, spennan yfir spólunni og spennan yfir þéttinum?`, mynd: mJafn({ v: nf(v) + " V", R1: R1 + " kΩ", R2: R2 + " kΩ", L: "L", C: "C" }), f: [{ l: "Straumur í spólu", a: i, u: "mA" }, { l: "Spenna yfir spólu", a: 0, u: "V" }, { l: "Spenna yfir þétti", a: i * R2, u: "V" }], h: ["Teiknaðu rásina aftur með vír í stað spólu og rofi í stað þéttis.", "Þá eru viðnámin raðtengd."], sol: [r`\(i = \frac{${nf(v)}}{${R1} + ${R2}} = ${nf(i)}\) mA.`, r`Straumurinn er fastur, svo \(v_L = L\,i' = 0\) V.`, r`Þéttirinn er yfir \(R_2\): \(v_C = ${R2} \cdot ${nf(i)} = ${nf(i * R2)}\) V.`] }; } }
    ] }
  ]
};

/* tvær lykkjur með miðviðnámi. o.nid = seinni lindin snýr öfugt (dæmi 6.1.1) */
const m2l = o => D.mynd(640, 240, l(130, 55, 160, 55) + l(130, 200, 510, 200) + V(130, 55, 130, 200, o.v1, { off: -34 }) + Rv(160, 55, 320, 55, o.R1) + Rv(320, 55, 320, 200, o.R3) + Rv(320, 55, 480, 55, o.R2) + l(480, 55, 510, 55) + (o.nid ? V(510, 200, 510, 55, o.v2, { off: 34 }) : V(510, 55, 510, 200, o.v2, { off: 34 })) + px(320, 55) + px(320, 200) + (o.an ? "" : lykkja(225, 128, "i_1") + lykkja(425, 128, "i_2", !o.nid)), "Rás með tveimur lykkjum, tveimur spennulindum og sameiginlegu viðnámi í miðjunni");
const m612 = D.mynd(640, 300, l(110, 130, 110, 40, 200, 40) + l(440, 40, 550, 40, 550, 130) + Rv(200, 40, 440, 40, "R_1") + V(110, 130, 110, 270, "v_1", { off: -34 }) + V(110, 130, 215, 130, "v_3", { off: 33 }) + Rv(215, 130, 330, 130, "R_2") + Rv(330, 130, 550, 130, "R_3") + Rv(330, 130, 330, 270, "R_4") + V(550, 130, 550, 270, "v_2", { off: 34 }) + l(110, 270, 550, 270) + px(110, 130) + px(330, 130) + px(550, 130) + px(330, 270) + lykkja(222, 205, "i_1") + lykkja(445, 205, "i_2", 1) + lykkja(375, 84, "i_3"), "Rás með þremur lykkjum úr dæmi 6.1.2");
const mHnut = (a, b, c) => D.mynd(640, 200, l(90, 100, 320, 100) + l(320, 100, 550, 100) + l(320, 100, 320, 180) + px(320, 100) + io(150, 100, 210, 100, a) + io(420, 100, 480, 100, b) + io(320, 120, 320, 162, c), "Hnútpunktur þar sem einn straumur kemur að og tveir fara frá");

const lex4 = {
  id: "kirchhoff", n: "Lögmál Kirchhoffs", titill: "Lögmál Kirchhoffs, með réttum formerkjum", inn: "Tvö lögmál duga til að setja upp jöfnu fyrir hvaða rás sem er. Formerkin eru það eina sem þarf að passa.",
  blokkir: [
    { t: "txt", h: r`<h2>Straumlögmálið</h2>
<p>[[Hnútpunktur|Staður þar sem þrír vírar eða fleiri mætast. Teiknaður sem punktur.]] geymir enga hleðslu. Það sem rennur að honum rennur líka frá honum:</p>
\[ \text{summa strauma að} = \text{summa strauma frá} \]
<h2>Spennulögmálið</h2>
<p>Ef þú gengur heilan hring í rásinni og kemur aftur á sama stað ertu í sömu „hæð“. Allt sem þú klifraðir hlýtur að vera jafnt því sem þú fórst niður. Fyrir eina lykkju þýðir það:</p>
\[ \text{spenna linda} = \text{summa spennufalla} \]
<h3>Gönguregla sem gefur rétt formerki</h3>
<ol><li>Teiknaðu straum í hverja lykkju og veldu stefnu. Valið má vera „rangt“. Þá kemur straumurinn út með mínus.</li>
<li>Gakktu hringinn <b>í straumstefnu</b>. Skrifaðu niður hverja einingu sem þú ferð í gegnum.</li>
<li>Lind: út um plúsinn er \(+v\) (þú klifraðir). Út um mínusinn er \(-v\).</li>
<li>Viðnám: \(-R \cdot (\text{straumurinn í þína átt})\). Þú ferð niður í straumstefnu.</li>
<li>Summan er núll.</li></ol>
<p>Ef tveir lykkjustraumar fara í gegnum sama viðnám leggur þú þá saman ef þeir fara í sömu átt og dregur frá ef þeir mætast.</p>` },
    { t: "syni", n: "Tvær lykkjur, tvær lindir", s: r`Finndu jöfnur fyrir straumana \(i_1\) og \(i_2\). Báðar lindirnar snúa plúsnum upp og dæla straumi að miðjunni. (Sýnidæmi úr viku 2.) Leystu svo fyrir \(v_1 = 13\) V, \(v_2 = 14\) V, \(R_1 = 1\), \(R_2 = 2\) og \(R_3 = 4\) kΩ.`, mynd: m2l({ v1: "v_1", v2: "v_2", R1: "R_1", R2: "R_2", R3: "R_3" }),
      skref: [
        { h: "Finndu strauminn í sameiginlega viðnáminu", e: r`Báðir straumarnir fara <b>niður</b> í gegnum \(R_3\), svo þar er straumurinn \(i_1 + i_2\).`, af: "Þetta er straumlögmálið í efri hnútpunktinum: tveir straumar koma að og summan fer niður." },
        { h: "Gakktu vinstri lykkjuna í stefnu fyrsta straumsins", e: r`Upp í gegnum lindina, svo \(R_1\), svo niður \(R_3\): \[ v_1 - R_1 i_1 - R_3(i_1 + i_2) = 0 \]`, af: "Við förum út um plús lindarinnar, svo hún er jákvæð. Í viðnámunum fylgjum við straumnum, svo þau eru neikvæð." },
        { h: "Gakktu hægri lykkjuna í stefnu seinna straumsins", e: r`\[ v_2 - R_2 i_2 - R_3(i_1 + i_2) = 0 \]`, af: "Sama regla, sama sameiginlega viðnám." },
        { h: "Safnaðu liðum", e: r`Margfaldaðu upp úr svigunum og færðu straumana yfir: \[ v_1 = (R_1 + R_3)\,i_1 + R_3\,i_2 \] \[ v_2 = R_3\,i_1 + (R_2 + R_3)\,i_2 \]`, af: "Tvær jöfnur, tveir óþekktir. Þetta er það sem dæmin biðja um þegar þau segja „finnið jöfnur“." },
        { h: "Settu tölurnar inn", e: r`Með kΩ og mA: \[ 13 = 5\,i_1 + 4\,i_2 \] \[ 14 = 4\,i_1 + 6\,i_2 \]`, af: "V, kΩ og mA passa saman, svo engar tíuveldistölur þarf." },
        { h: "Losnaðu við annan strauminn", e: r`Margfaldaðu fyrri jöfnuna með 6 og þá seinni með 4: \[ 78 = 30\,i_1 + 24\,i_2 \] \[ 56 = 16\,i_1 + 24\,i_2 \] Dragðu þá seinni frá þeirri fyrri: \[ 22 = 14\,i_1 \quad\Rightarrow\quad i_1 = \frac{22}{14} = 1{,}571 \]`, af: r`Við völdum tölurnar þannig að \(i_2\) fengi sama stuðul í báðum og hyrfi við frádráttinn.` },
        { h: "Finndu hinn strauminn", e: r`Úr fyrri jöfnunni: \[ i_2 = \frac{13 - 5 \cdot 1{,}571}{4} = 1{,}286 \]`, af: "Þegar annar er þekktur er hin jafnan með einum óþekktum." }
      ], svar: r`\(i_1 = 1{,}571\) mA og \(i_2 = 1{,}286\) mA. Prófun í seinni jöfnunni: \(4 \cdot 1{,}571 + 6 \cdot 1{,}286 = 14\). Það stemmir.` },
    { t: "spurn", q: r`Í rás kemur \(i_2 = -3\) mA út úr reikningunum. Hvað þýðir mínusinn?`, o: ["Straumurinn rennur á móti örinni sem þú teiknaðir", "Þú hefur gert reiknivillu", "Enginn straumur rennur", "Lindin er biluð"], a: 0, ut: "Stærðin er rétt og stefnan er öfug við örina. Ekki breyta örinni eftir á, þá ruglast hinar jöfnurnar.", ov: { 1: "Mínus er ekki villa. Þú valdir stefnu áður en þú vissir svarið.", 2: "Straumurinn er 3 mA að stærð. Hvað segir formerkið um stefnuna?", 3: "Lind getur líka tekið við straumi, til dæmis þegar rafhlaða er hlaðin." } },
    { t: "leid", id: "k611", n: "Dæmi 6.1.1", make() {
      let a, b, c, i1, i2; do { a = R(1, 4); b = R(1, 4); c = R(1, 5); i1 = R(1, 6); i2 = R(1, 6); } while (i1 === i2 || (a + c) * i1 - c * i2 <= 0 || (b + c) * i2 - c * i1 <= 0);
      const v1 = (a + c) * i1 - c * i2, v2 = (b + c) * i2 - c * i1;
      return { t: "Lindirnar snúa hvor á móti annarri", s: `Dæmi 6.1.1 í hefti: nú snýr plús seinni lindarinnar <b>niður</b> og báðir lykkjustraumar fara réttsælis. \\(R_1 = ${a}\\), \\(R_2 = ${b}\\), \\(R = ${c}\\) kΩ, \\(v_1 = ${v1}\\) V og \\(v_2 = ${v2}\\) V. Settu upp jöfnurnar og finndu straumana.`, mynd: m2l({ v1: "v_1", v2: "v_2", R1: "R_1", R2: "R_2", R3: "R", nid: 1 }),
        skref: [
          { q: r`Hver er straumurinn <b>niður</b> í gegnum miðviðnámið \(R\)?`, o: [r`\(i_1 - i_2\)`, r`\(i_1 + i_2\)`, r`\(i_2 - i_1\)`, r`\(i_1\)`], a: 0, ov: { 1: r`Skoðaðu örvarnar. Í miðjunni fer \(i_1\) niður en \(i_2\) upp. Þeir mætast.`, 2: r`Þetta er straumurinn upp. Spurt er um strauminn niður.`, 3: r`Seinni lykkjan notar líka þetta viðnám.` }, h: r`Réttsælis í vinstri lykkju þýðir niður hægra megin í henni. Réttsælis í hægri lykkju þýðir upp vinstra megin í henni.`, ut: r`\(i_1\) er í þína átt og \(i_2\) á móti.` },
          { q: r`Gakktu vinstri lykkjuna í stefnu \(i_1\). Hvaða liðir koma fyrir í summunni sem er núll?`, o: [r`\(+v_1\)`, r`\(-R_1 i_1\)`, r`\(-R(i_1 - i_2)\)`, r`\(+R_1 i_1\)`, r`\(-R(i_1 + i_2)\)`], a: [0, 1, 2], h: ["Út um plús lindar er plús. Niður með straumi í viðnámi er mínus.", "Notaðu strauminn í miðjunni úr síðasta skrefi."], ut: r`\(v_1 - R_1 i_1 - R(i_1 - i_2) = 0\).` },
          { q: "Hvaða jafna lýsir hægri lykkjunni?", o: [r`\(v_2 - R(i_2 - i_1) - R_2 i_2 = 0\)`, r`\(v_2 - R(i_1 - i_2) - R_2 i_2 = 0\)`, r`\(-v_2 - R(i_2 - i_1) - R_2 i_2 = 0\)`, r`\(v_2 - R(i_2 - i_1) + R_2 i_2 = 0\)`], a: 0, ov: { 1: r`Þú gengur núna í stefnu \(i_2\), svo straumurinn í þína átt í miðjunni er \(i_2 - i_1\).`, 2: r`Plúsinn snýr niður og þú gengur niður í gegnum lindina. Þú ferð því út um plúsinn.`, 3: r`Þú gengur í straumstefnu í gegnum \(R_2\). Þar ferðu niður í spennu.` }, h: "Leiðin er: upp miðviðnámið, til hægri í gegnum R₂, niður í gegnum lindina.", ut: "Sama gönguregla og áður, með þína átt sem jákvæða." },
          { q: r`Safnaðu liðum í fyrri jöfnunni: \(v_1 = (\ldots)\,i_1 - R\,i_2\). Hvað á að vera í sviganum?`, vars: ["R1", "R2", "R"], uttr: "R1+R", fyrir: r`Stuðull \(i_1\)`, h: r`Margfaldaðu upp úr sviganum: \(-R(i_1 - i_2) = -R\,i_1 + R\,i_2\).`, ut: r`\[ v_1 = (R_1 + R)\,i_1 - R\,i_2 \] \[ v_2 = -R\,i_1 + (R_2 + R)\,i_2 \]` },
          { q: r`Settu tölur inn: \(${v1} = ${a + c}\,i_1 - ${co(c, "\\,i_2")}\) og \(${v2} = -${co(c, "\\,i_1")} + ${b + c}\,i_2\). Finndu \(i_1\).`, l: r`\(i_1\)`, a: i1, u: "mA", h: [`Margfaldaðu fyrri jöfnuna með ${b + c} og þá seinni með ${c}. Leggðu þær svo saman, þá hverfur \\(i_2\\).`, `\\(${v1} \\cdot ${b + c} + ${v2} \\cdot ${c} = (${a + c} \\cdot ${b + c} - ${c} \\cdot ${c})\\,i_1\\)`], ut: r`\(i_1 = \frac{${v1 * (b + c) + v2 * c}}{${(a + c) * (b + c) - c * c}} = ${i1}\) mA.` },
          { q: r`Finndu \(i_2\).`, l: r`\(i_2\)`, a: i2, u: "mA", h: r`Settu \(i_1\) inn í seinni jöfnuna.`, ut: r`\(i_2 = \frac{${v2} + ${c} \cdot ${i1}}{${b + c}} = ${i2}\) mA.` }
        ], lok: r`\(i_1 = ${i1}\) mA og \(i_2 = ${i2}\) mA. Í miðviðnáminu er straumurinn \(i_1 - i_2 = ${nf(i1 - i2)}\) mA niður${i1 < i2 ? ", það er að segja upp í raun" : ""}.` };
    } },
    { t: "syni", n: "Þrjár lykkjur: dæmi 6.1.2", s: r`Finndu jöfnur sem tengja \(v_1, v_2, v_3\) við straumana \(i_1, i_2, i_3\). Hér fara \(i_1\) og \(i_3\) réttsælis en \(i_2\) rangsælis, eins og lindirnar dæla.`, mynd: m612,
      skref: [
        { h: "Skoðaðu sameiginlegu viðnámin", e: r`<b>\(R_2\):</b> \(i_1\) fer til hægri, \(i_3\) til vinstri. Þeir mætast. <br><b>\(R_4\):</b> \(i_1\) og \(i_2\) fara báðir niður. <br><b>\(R_3\):</b> \(i_2\) og \(i_3\) fara báðir til vinstri.`, af: "Flest formerkjamistök verða hér. Taktu þér tíma í þetta skref áður en þú skrifar jöfnu." },
        { h: "Lykkja 1, réttsælis", e: r`Út um plús \(v_1\), inn um plús \(v_3\), svo \(R_2\) og \(R_4\): \[ v_1 - v_3 - R_2(i_1 - i_3) - R_4(i_1 + i_2) = 0 \]`, af: r`Við förum inn um plús \(v_3\) og út um mínus. Það er niður í spennu og fær mínus.` },
        { h: "Lykkja 2, rangsælis", e: r`Út um plús \(v_2\), til vinstri um \(R_3\), niður um \(R_4\): \[ v_2 - R_3(i_2 + i_3) - R_4(i_2 + i_1) = 0 \]`, af: "Í báðum viðnámunum er hinn straumurinn í sömu átt, svo það er plús í svigunum." },
        { h: "Lykkja 3, réttsælis", e: r`Til hægri um \(R_1\), til vinstri um \(R_3\) og \(R_2\), út um plús \(v_3\): \[ v_3 - R_1 i_3 - R_3(i_3 + i_2) - R_2(i_3 - i_1) = 0 \]`, af: r`Í \(R_2\) er \(i_1\) á móti, svo hann dregst frá.` },
        { h: "Safnaðu liðum", e: r`\[ v_1 - v_3 = (R_2 + R_4)\,i_1 + R_4\,i_2 - R_2\,i_3 \] \[ v_2 = R_4\,i_1 + (R_3 + R_4)\,i_2 + R_3\,i_3 \] \[ v_3 = -R_2\,i_1 + R_3\,i_2 + (R_1 + R_2 + R_3)\,i_3 \]`, af: "Hver straumur fær sinn dálk. Þá er auðvelt að lesa stuðlana eða setja þá í fylki." }
      ], svar: r`Þrjár jöfnur, þrír óþekktir. Gott próf: stuðull straums í <b>sinni eigin</b> lykkju er summa allra viðnáma í þeirri lykkju. Stuðlarnir eru líka samhverfir: \(i_2\) í jöfnu 3 og \(i_3\) í jöfnu 2 hafa sama stuðul, \(R_3\).<br>Ef þú berð þetta saman við handskrifuðu lausnina: þar stendur \(i_2 - i_1\) við \(R_4\) í lykkju 2. Þar á að vera plús.` },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p><b>Hnútpunktur:</b> straumur að = straumur frá.</p><p><b>Lykkja</b> í straumstefnu:</p><ul><li>út um plús lindar: \(+v\)</li><li>inn um plús lindar: \(-v\)</li><li>viðnám: \(-R\,i\)</li></ul><p>Summan er núll.</p>`, gen: [
      { id: "hnut", n: "Hnútpunktur", make() { const a = R(2, 12), b = R(1, 14), c = a - b; return { t: "Hvað fer niður?", s: `Straumurinn \\(i_1 = ${a}\\) mA kemur að hnútpunktinum frá vinstri og \\(i_2 = ${b}\\) mA fer til hægri. Finndu \\(i_3\\) með stefnu örvarinnar. Hann getur verið neikvæður.`, mynd: mHnut("i_1", "i_2", "i_3"), f: [{ l: r`\(i_3\)`, a: c, u: "mA", abs: 0.01 }], h: [r`Að: \(i_1\). Frá: \(i_2 + i_3\).`, r`\(i_3 = i_1 - i_2\)`], sol: [r`Straumlögmálið: \(i_1 = i_2 + i_3\).`, r`Dragðu \(i_2\) frá báðum hliðum: \(i_3 = ${a} - ${b} = ${nf(c)}\) mA.`, c < 0 ? "Mínusinn þýðir að straumurinn rennur í raun upp, á móti örinni." : c ? "Hann er jákvæður, svo örin sýnir rétta stefnu." : "Enginn straumur rennur niður."] }; } },
      { id: "ein", n: "Ein lykkja, tvær lindir", make() { const a = P([1, 2, 3, 4]), b = P([1, 2, 5, 6]), v2 = P([3, 5, 6, 9]), i = P([-2, -1, 1, 2, 3]), v1 = v2 + i * (a + b); if (v1 <= 0) return this.make(); return { t: "Lindir sem vinna hvor á móti annarri", s: `Ein lykkja er með tveimur lindum. Lindin \\(v_1 = ${v1}\\) V er til vinstri og \\(v_2 = ${v2}\\) V til hægri, báðar með plúsinn upp. Á milli þeirra eru \\(R_1 = ${a}\\) kΩ og \\(R_2 = ${b}\\) kΩ í röð. Finndu strauminn réttsælis.`, mynd: D.mynd(640, 220, l(150, 50, 200, 50) + l(440, 50, 490, 50) + l(150, 180, 490, 180) + V(150, 50, 150, 180, v1 + " V", { off: -34 }) + Rv(200, 50, 320, 50, a + " kΩ") + Rv(320, 50, 440, 50, b + " kΩ") + V(490, 50, 490, 180, v2 + " V") + lykkja(320, 122, "i")), f: [{ l: r`\(i\)`, a: i, u: "mA" }], h: ["Gakktu réttsælis. Þú ferð út um plús fyrri lindarinnar en inn um plús þeirrar seinni.", `\\(${v1} - ${co(a, "i")} - ${co(b, "i")} - ${v2} = 0\\)`], sol: [r`\(v_1 - R_1 i - R_2 i - v_2 = 0\).`, r`Færðu straumliðina yfir: \(v_1 - v_2 = (R_1 + R_2)\,i\).`, r`\(i = \frac{${v1} - ${v2}}{${a} + ${b}} = ${nf(i)}\) mA.`, i < 0 ? r`Neikvæður straumur: \(v_2\) er sterkari og hleður \(v_1\).` : r`\(v_1\) er sterkari, svo straumurinn fer réttsælis.`] }; } },
      { id: "tvaer", n: "Tvær lykkjur", make() { const a = R(1, 3), b = R(1, 3), c = R(1, 4), i1 = R(1, 4), i2 = R(1, 4), v1 = a * i1 + c * (i1 + i2), v2 = b * i2 + c * (i1 + i2), A = a + c, B = b + c, d = A * B - c * c; return { t: "Tveir straumar", s: `Báðar lindir snúa plúsnum upp. Finndu \\(i_1\\) og \\(i_2\\) með stefnu örvanna.`, mynd: m2l({ v1: v1 + " V", v2: v2 + " V", R1: a + " kΩ", R2: b + " kΩ", R3: c + " kΩ" }), f: [{ l: r`\(i_1\)`, a: i1, u: "mA" }, { l: r`\(i_2\)`, a: i2, u: "mA" }], h: [r`Í miðjunni er straumurinn \(i_1 + i_2\).`, `\\(${v1} = ${A}\\,i_1 + ${co(c, "\\,i_2")}\\) og \\(${v2} = ${co(c, "\\,i_1")} + ${B}\\,i_2\\).`], sol: [r`Vinstri lykkja: \(${v1} = ${co(a, "\\,i_1")} + ${c}(i_1 + i_2) = ${A}\,i_1 + ${co(c, "\\,i_2")}\).`, r`Hægri lykkja: \(${v2} = ${co(b, "\\,i_2")} + ${c}(i_1 + i_2) = ${co(c, "\\,i_1")} + ${B}\,i_2\).`, r`Margfaldaðu þá fyrri með ${B} og þá seinni með ${c} og dragðu frá: \(${v1 * B - v2 * c} = ${d}\,i_1\), svo \(i_1 = ${i1}\) mA.`, r`\(i_2 = \frac{${v2} - ${c} \cdot ${i1}}{${B}} = ${i2}\) mA.`] }; } }
    ] }
  ]
};

/* ---------- lexía 5 og 6 ---------- */
const mRC = (a, b, c) => D.mynd(640, 230, l(140, 50, 190, 50) + l(140, 190, 500, 190) + V(140, 50, 140, 190, a || "u", { off: -34 }) + Rv(190, 50, 360, 50, b || "R") + l(360, 50, 500, 50) + Cv(400, 50, 400, 190, c || "C") + px(400, 50) + px(400, 190) + ut(500, 50, 190, "y") + io(146, 50, 182, 50) + tx(166, 40, "i", "var(--acc)"), "RC-rás: spennulind, viðnám og þéttir í röð, úttakið yfir þéttinum");
const mRL = (a, b, c) => D.mynd(640, 230, l(170, 50, 210, 50) + l(170, 190, 460, 190) + V(170, 50, 170, 190, a || "u", { off: -34 }) + Rv(210, 50, 360, 50, b || "R") + l(360, 50, 460, 50) + Lv(460, 50, 460, 190, c || "L") + io(385, 50, 425, 50, "i"), "RL-rás: spennulind, viðnám og spóla í röð");

const lex5 = {
  id: "rc", n: "RC og RL", titill: "Frá mynd að diffurjöfnu: RC og RL", inn: "Nú kemur þéttirinn inn í lykkjuna. Þá verður jafnan að diffurjöfnu af fyrstu gerð og þú lest tímastuðulinn beint af henni.",
  blokkir: [
    { t: "txt", h: r`<h2>Uppskrift fyrir hverja rás</h2>
<ol><li><b>Inn og út.</b> Hvað er inntakið (\(u\)) og hvað viltu vita (\(y\))?</li>
<li><b>Lögmál.</b> Ein lykkja kallar á spennulögmálið. Greining kallar líka á straumlögmálið.</li>
<li><b>Einingar.</b> Skiptu spennunum út: \(R\,i\) fyrir viðnám og \(L\,i'\) fyrir spólu. Fyrir þétti er straumurinn \(C\,v'\).</li>
<li><b>Útilokaðu</b> allt nema \(u\) og \(y\).</li>
<li><b>Raðaðu</b> með \(y\) vinstra megin og \(u\) hægra megin.</li>
<li><b>Yfirfærslufall.</b> Í Laplace verður \(y'\) að \(s\,Y\) þegar upphafsgildið er núll.</li></ol>
<p>Fyrsta gerð hefur alltaf sama form. [[Tímastuðull|Tíminn sem það tekur kerfið að fara 63% af leiðinni. Eftir fjóra tímastuðla er það komið um 98% og telst í jafnvægi.]] er stuðullinn við \(y'\) þegar stuðullinn við \(y\) er orðinn 1:</p>
\[ \tau\,y' + y = K\,u \qquad\Leftrightarrow\qquad G(s) = \frac{K}{\tau s + 1} \]` },
    { t: "syni", n: "RC-rás: dæmi 6.1.5 í hefti", s: r`Finndu diffurjöfnuna sem tengir inntakið \(u\) við úttakið \(y\), sem er spennan yfir þéttinum. Finndu svo yfirfærslufallið.`, mynd: mRC(),
      skref: [
        { h: "Spennulögmálið", e: r`Ein lykkja. Lindin fæðir viðnámið og þéttinn: \[ u = R\,i + y \]`, af: r`Úttakið \(y\) er einmitt spennan yfir þéttinum. Við þurfum því ekkert nýtt tákn fyrir hana.` },
        { h: "Straumurinn í þéttinum", e: r`Sami straumur fer í gegnum viðnámið og inn í þéttinn: \[ i = C\,y' \]`, af: r`Straumurinn \(i\) er hvorki inntak né úttak. Hann þarf að hverfa og þetta er leiðin til þess.` },
        { h: "Settu strauminn inn", e: r`\[ u = R \cdot C\,y' + y \]`, af: r`Nú eru bara \(u\) og \(y\) eftir ásamt föstum stærðum.` },
        { h: "Raðaðu", e: r`Úttakið vinstra megin: \[ RC\,y' + y = u \] Ef þú deilir öllum liðum með \(RC\) færðu form heftisins: \[ y' + \frac{1}{RC}\,y = \frac{1}{RC}\,u \]`, af: r`Fyrra formið er þægilegt til að lesa \(\tau\). Það seinna er algengt í lausnum. Þetta er sama jafnan.` },
        { h: "Laplace", e: r`Með \(y(0) = 0\): \[ RC\,s\,Y + Y = U \] \[ (RC\,s + 1)\,Y = U \] Deildu með \(U\) og með sviganum: \[ G(s) = \frac{Y}{U} = \frac{1}{RC\,s + 1} \]`, af: r`Afleiða verður að margföldun með \(s\). Þess vegna má taka \(Y\) út fyrir sviga.` },
        { h: "Lestu út", e: r`\[ \tau = RC \qquad K = 1 \]`, af: r`Einingaathugun: Ω·F er \(\frac{V}{A} \cdot \frac{A\,s}{V} = s\). Tímastuðullinn er í sekúndum, eins og hann á að vera.` }
      ], svar: r`\[ RC\,y' + y = u, \qquad G(s) = \frac{1}{RC\,s + 1} \] \(K = 1\) þýðir að þéttirinn endar með alla spennu lindarinnar. Það passar við jafnvægisregluna: enginn straumur, engin spenna yfir viðnáminu.` },
    { t: "herma", n: "Hleðsla og afhleðsla", s: r`Rofinn tengir þéttinn við lindina (1) eða beint við jörð (0). Fylgstu með punktunum: straumurinn er mestur í byrjun og deyr svo út. Þykka súlan sýnir spennuna yfir þéttinum.`, w: 640, h: 250, te: "ms",
      breytur: [{ k: "u", n: r`Lind \(u\)`, min: 2, max: 12, step: 1, v: 10, u: "V" }, { k: "R", n: r`Viðnám \(R\)`, min: 1, max: 10, step: 1, v: 5, u: "kΩ" }, { k: "C", n: r`Rýmd \(C\)`, min: 1, max: 5, step: 0.5, v: 2, u: "µF" }, { k: "S", n: "Rofi (1 = hlaða, 0 = tæma)", min: 0, max: 1, step: 1, v: 1 }],
      tmax: 60, svorun: p => { const f = p.S ? fyrsta(0, p.u, p.R * p.C) : fyrsta(p.u, 0, p.R * p.C); return t => { const y = f(t); return [y, (p.S ? p.u : 0) - y]; }; }, ferlar: [{ l: "yfir þétti" }, { l: "yfir viðnámi" }],
      teikna: (p, t, v) => l(90, 60, 166, 60) + l(170, 96, 170, 200) + l(90, 200, 430, 200) + V(90, 60, 90, 200, nf(p.u) + " V", { off: -30 }) + D.hringur(170, 60, 4) + D.hringur(170, 92, 4) + D.leid(p.S ? "M212,60L174,60" : "M212,60L174,90", { w: 3 }) + px(212, 60) + Rv(212, 60, 380, 60, nf(p.R) + " kΩ") + l(380, 60, 430, 60) + Cv(430, 60, 430, 200, nf(p.C) + " µF") +
        (p.S ? flaedi([[90, 60], [430, 60], [430, 200], [90, 200]], 6 * p.C * v[0], [[69, 105, 111, 155], [271, 48, 321, 72], [410, 118, 450, 142]]) : flaedi([[430, 60], [212, 60], [170, 92], [170, 200], [430, 200]], 6 * p.C * (p.u - v[0]), [[271, 48, 321, 72], [410, 118, 450, 142]])) + sula(520, 190, 130, v[0] / 12, "þéttir") + sula(585, p.S ? 190 : 60, 130, v[1] / 12, p.S ? "viðnám" : "") + (p.S ? "" : tx(598, 50, "viðnám", "var(--mute)")),
      jafna: p => r`\( ${co(p.R * p.C, "y'")} + y = ${p.S ? nf(p.u) : 0} \) með \(t\) í ms`,
      graf: p => ({ yl: "V", ymin: p.S ? 0 : -12, ymax: 12, marks: [{ x: p.R * p.C, l: "τ" }, { x: 4 * p.R * p.C, l: "4τ" }] }),
      maelar: p => [{ l: r`Tímastuðull \(RC\)`, v: p.R * p.C, u: "ms" }, { l: "Jafnvægi eftir 4τ", v: 4 * p.R * p.C, u: "ms" }, { l: "Straumur í byrjun", v: (p.S ? 1 : -1) * p.u / p.R, u: "mA" }],
      verkefni: [
        { q: "Stilltu rásina þannig að tímastuðullinn sé nákvæmlega 6 ms.", ok: p => Math.abs(p.R * p.C - 6) < 1e-9, ut: r`Margfeldið \(RC\) ræður. Spenna lindarinnar breytir engu um hraðann.` },
        { q: "Láttu þéttinn ná jafnvægi á 12 ms eða minna, en haltu strauminum í byrjun í mesta lagi 2 mA. Rofinn á að vera á 1.", ok: p => p.S === 1 && 4 * p.R * p.C <= 12 + 1e-9 && p.u / p.R <= 2 + 1e-9, ut: r`Lítið \(R\) gefur hraða en mikinn straum. Minni þéttir gefur hraða án þess að auka strauminn.` },
        { q: "Tæmdu þéttinn. Hvernig snýr straumurinn núna?", ok: p => p.S === 0, ut: "Þéttirinn er orðinn lindin. Straumurinn rennur út af efri plötunni og í gegnum viðnámið í hina áttina, þess vegna er spennan yfir viðnáminu neikvæð." }
      ] },
    { t: "spurn", q: r`Í RC-rás sem byrjar tóm er lindin sett í gang við \(t = 0\). Hver er straumurinn allra fyrst?`, o: [r`\(\frac{u}{R}\)`, "Núll", r`\(C\,u\)`, "Óendanlegur"], a: 0, ut: r`Þéttirinn er tómur, svo \(y(0) = 0\). Öll spennan er þá yfir viðnáminu og það takmarkar strauminn.`, ov: { 1: "Straumurinn er núll í lokin, þegar þéttirinn er fullur. Hvað er yfir viðnáminu í byrjun?", 2: r`Einingin er hleðsla en ekki straumur. Notaðu lögmál Ohms á viðnámið.`, 3: "Það yrði ef ekkert viðnám væri í rásinni. Hér takmarkar R strauminn." } },
    { t: "syni", n: "RL-rás", s: r`Skiptu þéttinum út fyrir spólu. Nú er úttakið straumurinn \(i\). Finndu diffurjöfnuna, yfirfærslufallið og tímastuðulinn.`, mynd: mRL(),
      skref: [
        { h: "Spennulögmálið", e: r`\[ u = v_R + v_L \]`, af: "Ein lykkja með tveimur hlutum." },
        { h: "Settu einingarnar inn", e: r`\(v_R = R\,i\) og \(v_L = L\,i'\): \[ u = R\,i + L\,i' \]`, af: "Hér er úttakið straumurinn sjálfur. Þá þarf ekkert að útiloka." },
        { h: "Raðaðu", e: r`\[ L\,i' + R\,i = u \] Deildu öllum liðum með \(R\): \[ \frac{L}{R}\,i' + i = \frac{1}{R}\,u \]`, af: r`Stuðullinn við \(i\) þarf að vera 1 svo hægt sé að lesa \(\tau\).` },
        { h: "Laplace", e: r`\[ (L s + R)\,I = U \quad\Rightarrow\quad G(s) = \frac{I}{U} = \frac{1}{L s + R} = \frac{\frac{1}{R}}{\frac{L}{R}s + 1} \]`, af: r`Í síðasta skrefinu er deilt með \(R\) bæði í teljara og nefnara. Gildi brotsins breytist ekki.` }
      ], svar: r`\(\tau = \frac{L}{R}\) og \(K = \frac{1}{R}\). Taktu eftir muninum: meira viðnám gerir RC-rás <b>hægari</b> en RL-rás <b>hraðari</b>. Þú hittir þessa rás aftur inni í rafmagnshreyfli.` },
    { t: "leid", id: "rc-l", n: "RC frá grunni", make() {
      const Rk = P([1, 2, 5, 10, 20]), C = P([1, 2, 5, 10]), U = P([5, 9, 12, 24]), tau = Rk * C, k = P([1, 2, 3]), t = k * tau, y = U * (1 - Math.exp(-k));
      return { t: "Settu upp og reiknaðu", s: `Lind með ${U} V er tengd við ${Rk} kΩ viðnám og ${C} µF þétti í röð við \\(t = 0\\). Þéttirinn er tómur í byrjun. Úttakið er spennan yfir þéttinum.`, mynd: mRC(U + " V", Rk + " kΩ", C + " µF"),
        skref: [
          { q: "Hvaða lögmál gefur fyrstu jöfnuna?", o: [r`Spennulögmálið: \(u = R\,i + y\)`, r`Straumlögmálið: \(u = i_R + i_C\)`, r`Spennulögmálið: \(y = u + R\,i\)`], a: 0, ov: { 1: "Hér er engin greining og spenna er ekki summa strauma. Einingarnar passa ekki.", 2: "Þá væri úttakið hærra en inntakið. Straumurinn fer niður í spennu í viðnáminu." }, h: "Það er bara ein lykkja.", ut: "Lindin fæðir viðnámið og þéttinn." },
          { q: r`Hvernig losnar þú við \(i\)?`, o: [r`\(i = C\,y'\)`, r`\(i = \frac{y}{C}\)`, r`\(i = C\,u'\)`, r`\(i = L\,y'\)`], a: 0, ov: { 1: "Straumurinn í þétti fer eftir hraða spennunnar, ekki spennunni sjálfri.", 2: r`Yfir þéttinum er \(y\), ekki \(u\).`, 3: "L á við um spólur." }, h: "Sami straumur fer í gegnum þéttinn.", ut: r`Innsett: \(u = RC\,y' + y\).` },
          { q: "Hver er diffurjafnan með úttakið vinstra megin?", o: [r`\(RC\,y' + y = u\)`, r`\(y' + RC\,y = u\)`, r`\(RC\,y' - y = u\)`, r`\(\frac{1}{RC}\,y' + y = u\)`], a: 0, ov: { 1: r`Stuðullinn \(RC\) kom með afleiðunni.`, 2: "Formerkið: báðir liðir eru spennuföll sömu megin.", 3: r`Hér var ekki deilt með neinu. Afleiðan er margfölduð með \(RC\).` }, h: r`Settu \(i = C\,y'\) inn í \(u = R\,i + y\).`, ut: "Fyrsta gerð, því hæsta afleiðan er sú fyrsta." },
          { q: r`Finndu yfirfærslufallið \(G(s) = \frac{Y}{U}\).`, vars: ["R", "C", "s"], uttr: "1/(R*C*s+1)", fyrir: r`\(G(s) =\)`, h: [r`Afleiðan verður \(s\,Y\).`, r`\((RC\,s + 1)\,Y = U\)`], ut: r`Formið er \(\frac{K}{\tau s + 1}\) með \(K = 1\).` },
          { q: "Reiknaðu tímastuðulinn.", l: r`\(\tau\)`, a: tau, u: "ms", h: "kΩ sinnum µF gefa ms.", ut: r`\(\tau = ${Rk} \cdot 10^3 \cdot ${C} \cdot 10^{-6} = ${nf(tau / 1000)}\) s, eða ${tau} ms.` },
          { q: `Hver er spennan yfir þéttinum eftir ${t} ms?`, l: r`\(y\)`, a: y, u: "V", h: [r`Hleðsla frá núlli: \(y(t) = u\,(1 - e^{-t/\tau})\)`, `\\(t/\\tau = ${k}\\)`], ut: r`\(y = ${U}(1 - e^{-${k}}) = ${nf(y)}\) V.` },
          { q: "Hvenær telst rásin komin í jafnvægi?", l: r`\(4\tau\)`, a: 4 * tau, u: "ms", h: "Fjórir tímastuðlar.", ut: `Þá eru um 98% af ${U} V komin.` }
        ], lok: r`\[ ${nf(tau / 1000)}\,y' + y = u, \qquad G(s) = \frac{1}{${nf(tau / 1000)}\,s + 1} \] Lokagildið er ${U} V.`,
        pl: { f: fyrsta(0, U, tau), xmax: 6 * tau, yref: U, yl: "y [V]", xl: "t [ms]", marks: [{ x: tau, l: "τ" }, { x: 4 * tau, l: "4τ" }] } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>RC: \[\tau = RC,\quad G = \frac{1}{RCs+1}\] RL: \[\tau = \frac{L}{R},\quad G = \frac{1/R}{\frac{L}{R}s+1}\]</p><p>Frá \(y_0\) til \(y_\infty\): \[y = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau}\]</p>`, gen: [
      { id: "rc", n: "RC", make() { const Rk = P([1, 2, 4, 5, 10, 20, 50]), C = P([0.5, 1, 2, 5, 10]), U = P([5, 10, 12, 20]), tau = Rk * C, k = P([0.5, 1, 1.5, 2]), y = U * (1 - Math.exp(-k)); return { t: "Þéttir hleðst", s: `${U} V eru lögð yfir ${Rk} kΩ og tóman ${nf(C)} µF þétti í röð. Finndu tímastuðulinn, strauminn allra fyrst og spennuna yfir þéttinum eftir ${nf(k * tau)} ms.`, mynd: mRC(U + " V", Rk + " kΩ", nf(C) + " µF"), f: [{ l: r`\(\tau\)`, a: tau, u: "ms" }, { l: r`\(i(0)\)`, a: U / Rk, u: "mA" }, { l: `Spenna eftir ${nf(k * tau)} ms`, a: y, u: "V" }], h: [r`\(\tau = RC\). Í byrjun er þéttirinn tómur og öll spennan yfir viðnáminu.`, `\\(y = ${U}\\,(1 - e^{-t/\\tau})\\) með \\(t/\\tau = ${nf(k)}\\).`], sol: [r`\(\tau = ${Rk} \cdot ${nf(C)} = ${nf(tau)}\) ms.`, r`\(i(0) = \frac{${U}}{${Rk}} = ${nf(U / Rk)}\) mA.`, r`\(y = ${U}(1 - e^{-${nf(k)}}) = ${nf(y)}\) V.`], pl: { f: fyrsta(0, U, tau), xmax: 6 * tau, yref: U, yl: "y [V]", xl: "t [ms]", marks: [{ x: tau, l: "τ" }] } }; } },
      { id: "rl", n: "RL", make() { const Ro = P([2, 4, 5, 10, 20]), L = P([0.1, 0.2, 0.5, 1]), i = P([0.5, 1, 2, 3]), U = Ro * i, tau = L / Ro * 1000; return { t: "Straumur byggist upp", s: `${nf(U)} V lind er tengd við ${Ro} Ω viðnám og ${nf(L)} H spólu í röð. Straumurinn er núll í byrjun. Finndu tímastuðulinn, lokastrauminn og strauminn eftir einn tímastuðul.`, mynd: mRL(nf(U) + " V", Ro + " Ω", nf(L) + " H"), f: [{ l: r`\(\tau\)`, a: tau, u: "ms" }, { l: "Lokastraumur", a: i, u: "A" }, { l: r`\(i(\tau)\)`, a: i * (1 - Math.exp(-1)), u: "A" }], h: [r`\(\tau = \frac{L}{R}\) í sekúndum. Breyttu í ms.`, r`Í jafnvægi er spólan vír, svo \(i = \frac{u}{R}\). Eftir einn tímastuðul eru 63,2% komin.`], sol: [r`\(\tau = \frac{${nf(L)}}{${Ro}} = ${nf(tau / 1000)}\) s \(= ${nf(tau)}\) ms.`, r`\(i_\infty = \frac{${nf(U)}}{${Ro}} = ${nf(i)}\) A.`, r`\(i(\tau) = ${nf(i)}(1 - e^{-1}) = ${nf(i * (1 - Math.exp(-1)))}\) A.`] }; } },
      { id: "hanna", n: "Veldu viðnám", make() { const C = P([1, 2, 5, 10, 20]), T = P([8, 20, 40, 100, 200]), Rk = T / 4 / C; return { t: "Hannaðu hraðann", s: `RC-rás með ${C} µF þétti á að vera komin í jafnvægi (4τ) á nákvæmlega ${T} ms. Hver þarf tímastuðullinn að vera og hvaða viðnám þarf?`, f: [{ l: r`\(\tau\)`, a: T / 4, u: "ms" }, { l: r`\(R\)`, a: Rk, u: "kΩ" }], h: [r`Leystu \(4\tau = ${T}\).`, r`\(R = \frac{\tau}{C}\). ms deilt með µF gefa kΩ.`], sol: [`\\(\\tau = \\frac{${T}}{4} = ${nf(T / 4)}\\) ms.`, r`\(R = \frac{${nf(T / 4)}}{${C}} = ${nf(Rk)}\) kΩ.`] }; } }
    ] }
  ]
};

/* prófrás 2025 */
const pras = (o) => l(90, 60, 110, 60) + l(90, 200, 545, 200) + V(90, 60, 90, 200, o.V1, { off: -28 }) + Rv(110, 60, 250, 60, o.R1) + l(250, 60, 420, 60) + Rv(270, 60, 270, 200, o.R2) + Cv(400, 60, 400, 200, o.C, { off: -24 }) + tx(434, 88, "+") + tx(434, 135, "u") + tx(434, 182, "−") + D.rofi(420, 60, 510, 60, o.op, "S") + l(510, 60, 545, 60) + V(545, 60, 545, 200, o.V2, { off: 28 }) + px(270, 60) + px(400, 60) + px(270, 200) + px(400, 200);
const mP25 = o => D.mynd(640, 240, pras(o), "Rás með tveimur spennulindum, tveimur viðnámum, þétti og rofa");
const tak = { V1: "V_1", V2: "V_2", R1: "R_1", R2: "R_2", C: "C" };
const mRLs = (o) => D.mynd(640, 240, l(100, 60, 120, 60) + l(100, 200, 460, 200) + V(100, 60, 100, 200, "V", { off: -34 }) + D.rofi(120, 60, 220, 60, o, "S") + l(220, 60, 290, 60) + Rv(270, 60, 270, 200, "R_2") + Rv(290, 60, 420, 60, "R_1") + l(420, 60, 460, 60) + Lv(460, 60, 460, 200, "L") + px(270, 60) + px(270, 200) + io(425, 60, 455, 60) + tx(440, 50, "i", "var(--acc)"), "Rás með rofa, spólu og viðnámi sem straumurinn getur runnið um þegar rofinn opnast");

const lex6 = {
  id: "rofi", n: "Rásir með rofa", titill: "Rofi: fyrir, rétt eftir og löngu eftir", inn: "Rofadæmi líta flókin út en eru alltaf þrjár spurningar. Hér leysir þú dæmið úr lokaprófinu 2025 til enda.",
  blokkir: [
    { t: "txt", h: r`<h2>Þrjú augnablik</h2>
<div class="tbl"><table><tr><th>Augnablik</th><th>Hvað veistu?</th><th>Hvað reiknar þú?</th></tr>
<tr><td><b>Fyrir</b> (jafnvægi)</td><td>Allar afleiður núll. Þéttir er rof, spóla er vír.</td><td>Spennu yfir þétti eða straum í spólu</td></tr>
<tr><td><b>Rétt eftir</b></td><td>Spennan yfir þéttinum er enn sú sama. Straumurinn í spólunni líka.</td><td>Upphafsgildið \(y_0\)</td></tr>
<tr><td><b>Löngu eftir</b></td><td>Nýtt jafnvægi í <b>nýju</b> rásinni. Afleiður aftur núll.</td><td>Lokagildið \(y_\infty\)</td></tr></table></div>
<p>Á milli upphafs og enda ferðast kerfi af fyrstu gerð alltaf eftir sama ferli:</p>
\[ y(t) = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau} \]
<p>Prófaðu formúluna: við \(t = 0\) er \(e^0 = 1\) og þá stendur \(y_0\) eftir. Þegar \(t\) er mjög stórt hverfur seinni liðurinn og \(y_\infty\) stendur eftir. Þú þarft því bara þrjár tölur: \(y_0\), \(y_\infty\) og \(\tau\).</p>
<div class="ath"><b>Teiknaðu rásina tvisvar</b>Opinn rofi er rof: allt sem er bara tengt í gegnum hann dettur út. Lokaður rofi er vír. Gerðu eina mynd fyrir og aðra eftir.</div>` },
    { t: "syni", n: "Lokapróf 2025, spurning 2", s: r`Rofinn S er lokaður og rásin í jafnvægi. Við \(t = 0\) er hann opnaður. \(R_1 = 8\) kΩ, \(R_2 = 2\) kΩ, \(C = 1\) µF og \(V_1 = V_2 = 30\) V.<br>(a) Hver er spennan yfir þéttinum áður en rofinn er opnaður? (b) Settu upp diffurjöfnu fyrir \(u(t)\) eftir það. (c) Hvert er jafnvægisgildið eftir það?`, mynd: mP25(tak),
      skref: [
        { h: "(a) Fyrir: fylgdu vírunum", e: r`Lokaður rofi er vír. Þá er plús \(V_2\) tengdur beint við efri plötu þéttisins og mínusinn við þá neðri: \[ u = V_2 = 30 \] Spennan er 30 V.`, af: r`Tveir hlutir á sömu tveimur vírum hafa sömu spennu. \(R_1\), \(R_2\) og \(V_1\) skipta engu á meðan lindin \(V_2\) heldur spennunni fastri.` },
        { h: "Rétt eftir", e: r`\[ u(0) = 30 \]`, af: "Spennan yfir þétti getur ekki stokkið. Þetta er upphafsgildið okkar." },
        { h: "(b) Teiknaðu nýju rásina", mynd: mP25({ ...tak, op: 1 }), e: r`Rofinn er opinn, svo \(V_2\) er ekki lengur með. Eftir eru \(V_1\), \(R_1\), \(R_2\) og \(C\).`, af: "Straumur þarf lokaða leið. Í gegnum opinn rofa er engin leið." },
        { h: "Straumlögmálið í efri hnútpunktinum", e: r`Straumurinn kemur í gegnum \(R_1\) og skiptist á milli \(R_2\) og \(C\): \[ i_1 = i_2 + i_C \]`, af: r`Á efri vírnum er greining. \(R_2\) og \(C\) eru hliðtengd og hafa bæði spennuna \(u\).` },
        { h: "Skrifaðu hvern straum með u", e: r`Yfir \(R_1\) er spennan \(V_1 - u\): \[ i_1 = \frac{V_1 - u}{R_1}, \qquad i_2 = \frac{u}{R_2}, \qquad i_C = C\,u' \]`, af: r`Vinstri endi \(R_1\) er á spennunni \(V_1\) og sá hægri á \(u\). Munurinn knýr strauminn.` },
        { h: "Settu inn", e: r`\[ \frac{V_1 - u}{R_1} = \frac{u}{R_2} + C\,u' \]`, af: "Þetta er diffurjafnan, bara óröðuð." },
        { h: "Margfaldaðu alla liði með R₁", e: r`\[ V_1 - u = \frac{R_1}{R_2}\,u + R_1 C\,u' \]`, af: r`Þá hverfur brotið vinstra megin.` },
        { h: "Raðaðu", e: r`Leggðu \(u\) við báðum megin: \[ R_1 C\,u' + \left(1 + \frac{R_1}{R_2}\right)u = V_1 \]`, af: "Allt með óþekktu stærðinni vinstra megin, inntakið hægra megin." },
        { h: "Settu tölurnar inn", e: r`\(R_1 C = 8000 \cdot 10^{-6} = 0{,}008\) og \(1 + \frac{8}{2} = 5\): \[ 0{,}008\,u' + 5\,u = 30 \] Deildu með 5: \[ 0{,}0016\,u' + u = 6 \]`, af: r`Nú er stuðullinn við \(u\) orðinn 1 og við lesum \(\tau = 0{,}0016\) s, sem er 1,6 ms.` },
        { h: "(c) Nýja jafnvægið", e: r`Settu \(u' = 0\): \[ u_\infty = 6 \] Lokaspennan er 6 V.`, af: r`Þetta er spennudeilir: \(\frac{R_2}{R_1 + R_2}\,V_1 = \frac{2}{10} \cdot 30 = 6\). Þéttirinn er rof í jafnvægi, svo viðnámin tvö eru ein eftir. Tvær leiðir, sama svar.` }
      ], svar: r`(a) 30 V. (b) \(0{,}008\,u' + 5u = 30\). (c) 6 V. Öll lausnin er \[ u(t) = 6 + 24\,e^{-t/0{,}0016} \] og rásin er komin í jafnvægi eftir \(4\tau = 6{,}4\) ms.`,
      pl: { f: fyrsta(30, 6, 1.6), xmax: 10, yref: 6, yl: "u [V]", xl: "t [ms]", marks: [{ x: 1.6, l: "τ" }, { x: 6.4, l: "4τ" }] } },
    { t: "spurn", q: "Í prófdæminu, hversu mikill straumur rennur út úr þéttinum rétt eftir að rofinn opnast?", o: ["15 mA", "0 mA", "12 mA", "3 mA"], a: 0, ut: r`Spennan er enn 30 V, svo \(R_2\) dregur \(\frac{30}{2} = 15\) mA. Um \(R_1\) kemur \(\frac{30 - 30}{8} = 0\) mA. Þéttirinn verður því að útvega allt.`, ov: { 1: "Straumurinn var núll fyrir opnun, en straumur í þétti má stökkva. Hver fæðir viðnámið R₂ núna þegar V₂ er farin?", 2: r`Þú notaðir \(\frac{30 - 6}{2}\). Rétt eftir opnun er öll spennan \(u = 30\) V yfir \(R_2\).`, 3: r`Þetta er straumurinn í viðnámunum löngu eftir, \(\frac{30}{8 + 2}\). Þá er þéttirinn hættur að leggja til straum.` } },
    { t: "herma", n: "Opnaðu rofann", s: r`Rofinn opnast eftir 2 ms. Bláir punktar eru straumur frá \(V_1\), grænir frá \(V_2\) og appelsínugulir úr þéttinum. Fylgstu með hver tekur við af hverjum.`, w: 640, h: 240, te: "ms",
      breytur: [{ k: "V1", n: r`Lind \(V_1\)`, min: 10, max: 40, step: 5, v: 30, u: "V" }, { k: "V2", n: r`Lind \(V_2\)`, min: 0, max: 40, step: 5, v: 30, u: "V" }, { k: "R1", n: r`\(R_1\)`, min: 1, max: 12, step: 1, v: 8, u: "kΩ" }, { k: "R2", n: r`\(R_2\)`, min: 1, max: 12, step: 1, v: 2, u: "kΩ" }, { k: "C", n: r`\(C\)`, min: 0.5, max: 3, step: 0.5, v: 1, u: "µF" }],
      tmax: 20, svorun: p => { const e = p.V1 * p.R2 / (p.R1 + p.R2), T = p.C * p.R1 * p.R2 / (p.R1 + p.R2), f = fyrsta(p.V2, e, T); return t => t < 2 ? p.V2 : f(t - 2); },
      teikna: (p, t, u) => { const T = p.C * p.R1 * p.R2 / (p.R1 + p.R2), e = p.V1 * p.R2 / (p.R1 + p.R2), a = Math.min(t, 2), b = Math.max(0, t - 2), q1 = (p.V1 - p.V2) / p.R1 * a + (p.V1 - e) / p.R1 * b - (p.V2 - e) * T * (1 - Math.exp(-b / T)) / p.R1, q2 = (p.V2 / p.R2 - (p.V1 - p.V2) / p.R1) * a, qc = p.C * (p.V2 - u), op = t >= 2;
        return pras({ V1: "V_1", V2: "V_2", R1: nf(p.R1) + " kΩ", R2: nf(p.R2) + " kΩ", C: "C", op }) + flaedi([[90, 60], [270, 60], [270, 200], [90, 200]], 4 * q1, [[69, 105, 111, 155], [155, 48, 205, 72], [258, 105, 282, 155]]) + (op ? flaedi([[400, 60], [270, 60], [270, 200], [400, 200]], 4 * qc, [[380, 118, 420, 142], [258, 105, 282, 155]], { c: "var(--l2)" }) : flaedi([[545, 60], [270, 60], [270, 200], [545, 200]], 4 * q2, [[524, 105, 566, 155], [258, 105, 282, 155]], { c: "var(--l3)" })) + tx(486, 92, op ? "opinn" : "lokaður", "var(--mute)"); },
      jafna: p => r`Eftir opnun: \( ${nf(p.R1 * p.C)}\,u' ${sg(1 + p.R1 / p.R2, "\\,u")} = ${p.V1} \) með \(t\) í ms`,
      graf: p => ({ yl: "u [V]", ymin: 0, ymax: 42, yref: p.V1 * p.R2 / (p.R1 + p.R2), marks: [{ x: 2, l: "rofinn opnast" }] }),
      maelar: p => [{ l: r`Fyrir og rétt eftir`, v: p.V2, u: "V" }, { l: r`\(\tau\)`, v: p.C * p.R1 * p.R2 / (p.R1 + p.R2), u: "ms" }, { l: "Löngu eftir", v: p.V1 * p.R2 / (p.R1 + p.R2), u: "V" }],
      verkefni: [
        { q: "Láttu spennuna enda í nákvæmlega 10 V.", ok: p => Math.abs(p.V1 * p.R2 / (p.R1 + p.R2) - 10) < 1e-9, ut: r`Lokagildið er spennudeilir: \(\frac{R_2}{R_1 + R_2} V_1\). \(V_2\) og \(C\) koma þar hvergi nærri.` },
        { q: "Láttu spennuna hækka eftir að rofinn opnast.", ok: p => p.V1 * p.R2 / (p.R1 + p.R2) > p.V2 + 1e-9, ut: r`Þá þarf upphafsgildið \(V_2\) að vera lægra en lokagildið.` },
        { q: "Láttu spennuna haldast alveg óbreytta þegar rofinn opnast.", ok: p => p.V2 > 0 && Math.abs(p.V1 * p.R2 / (p.R1 + p.R2) - p.V2) < 1e-9, ut: r`Ef \(y_0 = y_\infty\) er rásin strax í jafnvægi og ekkert gerist.` }
      ] },
    { t: "leid", id: "p25", n: "Prófdæmið með nýjum tölum", make() {
      const [a, b] = P([[8, 2], [6, 3], [9, 1], [6, 2], [4, 4], [12, 4], [3, 6], [4, 1]]), C = P([1, 2, 5, 10]), V1 = P([12, 20, 24, 30, 40]), V2 = P([10, 15, 25, 36, 50]), e = V1 * b / (a + b), T = C * a * b / (a + b), o = { V1: V1 + " V", V2: V2 + " V", R1: a + " kΩ", R2: b + " kΩ", C: C + " µF" };
      if (Math.abs(e - V2) < 1) return this.make();
      return { t: "Rofinn opnast við t = 0", s: `Sama rás og á prófinu 2025 en með \\(V_1 = ${V1}\\) V, \\(V_2 = ${V2}\\) V, \\(R_1 = ${a}\\) kΩ, \\(R_2 = ${b}\\) kΩ og \\(C = ${C}\\) µF. Rofinn hefur verið lokaður lengi.`, mynd: mP25(o),
        skref: [
          { q: "Hver er spennan yfir þéttinum áður en rofinn er opnaður?", l: r`\(u(0)\)`, a: V2, u: "V", h: ["Lokaður rofi er vír. Hvað er þá tengt beint yfir þéttinn?"], ut: r`\(V_2\) er beint yfir þéttinum. Rétt eftir opnun er spennan enn ${V2} V.` },
          { mynd: mP25({ ...o, op: 1 }), q: "Hvaða straumjafna gildir í efri hnútpunktinum eftir opnun?", o: [r`\(\frac{V_1 - u}{R_1} = \frac{u}{R_2} + C\,u'\)`, r`\(\frac{V_1}{R_1} = \frac{u}{R_2} + C\,u'\)`, r`\(\frac{V_1 - u}{R_1} = \frac{V_2 - u}{R_2} + C\,u'\)`, r`\(\frac{V_1 - u}{R_1} + \frac{u}{R_2} = C\,u'\)`], a: 0, ov: { 1: r`Yfir \(R_1\) er ekki öll spennan \(V_1\). Hægri endinn er á spennunni \(u\).`, 2: r`\(V_2\) er dottin út. Neðri endi \(R_2\) er á neðri vírnum, svo yfir því er \(u\).`, 3: r`Straumurinn í \(R_2\) fer frá hnútpunktinum, ekki að honum.` }, h: "Straumur að er jafn straumi frá. Einn kemur og tveir fara.", ut: "Lögmál Ohms á viðnámin og þéttajafnan á C." },
          { q: r`Margfaldaðu með \(R_1\) og raðaðu í \(R_1 C\,u' + (\ldots)\,u = V_1\). Hvað er í sviganum?`, vars: ["R1", "R2"], uttr: "1+R1/R2", fyrir: "Sviginn", h: [r`\(V_1 - u = \frac{R_1}{R_2}\,u + R_1 C\,u'\)`, r`Leggðu \(u\) við báðum megin.`], ut: r`\[ R_1 C\,u' + \left(1 + \frac{R_1}{R_2}\right)u = V_1 \]` },
          { q: "Hvert er jafnvægisgildið eftir opnun?", l: r`\(u_\infty\)`, a: e, u: "V", h: [r`Settu \(u' = 0\).`, `\\(${nf(1 + a / b)}\\,u = ${V1}\\)`], ut: r`\(u_\infty = \frac{${V1}}{${nf(1 + a / b)}} = ${nf(e)}\) V. Spennudeilirinn gefur sama: \(\frac{${b}}{${a} + ${b}} \cdot ${V1}\).` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: T, u: "ms", h: ["Deildu jöfnunni með sviganum svo stuðullinn við u verði 1.", `\\(\\tau = \\frac{R_1 C}{${nf(1 + a / b)}}\\) og kΩ sinnum µF gefa ms.`], ut: r`\(\tau = \frac{${a} \cdot ${C}}{${nf(1 + a / b)}} = ${nf(T)}\) ms. Þetta er \(C\) sinnum hliðtenging \(R_1\) og \(R_2\).` },
          { q: "Hver er spennan einum tímastuðli eftir opnun?", l: r`\(u(\tau)\)`, a: e + (V2 - e) * Math.exp(-1), u: "V", h: [r`\(u(t) = u_\infty + (u_0 - u_\infty)\,e^{-t/\tau}\)`, r`\(e^{-1} = 0{,}368\)`], ut: r`\(u = ${nf(e)} + (${V2} - ${nf(e)}) \cdot 0{,}368 = ${nf(e + (V2 - e) * Math.exp(-1))}\) V.` }
        ], lok: r`\[ u(t) = ${nf(e)} ${sg(V2 - e)}\,e^{-t/${nf(T)}} \] með \(t\) í ms. Rásin er komin í jafnvægi eftir ${nf(4 * T)} ms.`, pl: { f: fyrsta(V2, e, T), xmax: 6 * T, yref: e, yl: "u [V]", xl: "t [ms]", marks: [{ x: T, l: "τ" }] } };
    } },
    { t: "syni", n: "Rofi og spóla", s: r`Rofinn hefur verið lokaður lengi: \(V = 12\) V, \(R_1 = 2\) Ω, \(R_2 = 10\) Ω, \(L = 0{,}1\) H. Svo opnast hann. Hvað verður um strauminn í spólunni og hvaða spenna kemur yfir \(R_2\)?`, mynd: mRLs(0),
      skref: [
        { h: "Fyrir", e: r`Spólan er vír í jafnvægi, svo öll spennan er yfir \(R_1\): \[ i = \frac{V}{R_1} = \frac{12}{2} = 6 \] Straumurinn er 6 A.`, af: r`\(R_1\) og spólan eru beint yfir lindinni, hliðtengd við \(R_2\).` },
        { h: "Rétt eftir", mynd: mRLs(1), e: r`Straumurinn í spólunni er enn 6 A. Eina lokaða leiðin er núna hringurinn \(L\), \(R_2\), \(R_1\). Þess vegna fer allur straumurinn <b>upp</b> í gegnum \(R_2\).`, af: "Straumurinn í spólu getur ekki stokkið. Hún þvingar hann áfram eins og þung kerra sem rennur áfram." },
        { h: "Spennan yfir seinna viðnáminu", e: r`\[ v_{R_2} = -R_2\,i = -10 \cdot 6 = -60 \] Efri endinn er 60 V <b>undir</b> þeim neðri.`, af: "Straumurinn fer upp, svo neðri endinn er plúsmegin. Spennan er fimmföld á við lindina. Þess vegna neistar þegar spólurás er rofin." },
        { h: "Diffurjafnan", e: r`Engin lind er í nýju lykkjunni: \[ L\,i' + (R_1 + R_2)\,i = 0 \] \[ \tau = \frac{L}{R_1 + R_2} = \frac{0{,}1}{12} = 0{,}0083 \] Tímastuðullinn er 8,3 ms.`, af: "Viðnámin tvö eru núna raðtengd í lykkjunni." }
      ], svar: r`\(i(t) = 6\,e^{-t/0{,}0083}\) A. Straumurinn deyr út á um 33 ms (\(4\tau\)).`, pl: { f: fyrsta(6, 0, 8.333), xmax: 50, yl: "i [A]", xl: "t [ms]", marks: [{ x: 8.333, l: "τ" }] } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Fyrir: jafnvægi í gömlu rásinni gefur \(y_0\).</li><li>Löngu eftir: jafnvægi í nýju rásinni gefur \(y_\infty\).</li><li>\(\tau\) úr diffurjöfnu nýju rásarinnar.</li></ol>\[ y = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau} \]`, gen: [
      { id: "p25", n: "Eins og á prófi", make() { const [a, b] = P([[8, 2], [6, 3], [6, 2], [4, 4], [12, 4], [3, 6], [4, 1], [2, 8]]), C = P([1, 2, 5]), V1 = P([10, 20, 30, 40]), V2 = P([5, 12, 25, 50]), e = V1 * b / (a + b), T = C * a * b / (a + b); if (Math.abs(e - V2) < 1) return this.make(); return { t: "Rofi opnast", s: `Rofinn S hefur verið lokaður lengi og opnast við \\(t = 0\\). Finndu upphafsgildi, lokagildi og tímastuðul spennunnar \\(u\\) yfir þéttinum.`, mynd: mP25({ V1: V1 + " V", V2: V2 + " V", R1: a + " kΩ", R2: b + " kΩ", C: C + " µF" }), f: [{ l: r`\(u(0)\)`, a: V2, u: "V" }, { l: r`\(u_\infty\)`, a: e, u: "V" }, { l: r`\(\tau\)`, a: T, u: "ms" }], h: ["Fyrir opnun er hægri lindin beint yfir þéttinum.", r`Eftir opnun: \(\frac{V_1 - u}{R_1} = \frac{u}{R_2} + C\,u'\).`, `\\(${nf(a * C)}\\,u' ${sg(1 + a / b, "\\,u")} = ${V1}\\) með tíma í ms.`], sol: [`Lokaður rofi er vír, svo \\(u(0) = ${V2}\\) V.`, r`Eftir opnun: \(\frac{V_1 - u}{R_1} = \frac{u}{R_2} + C\,u'\). Margfaldaðu með \(R_1\) og raðaðu: \(R_1 C\,u' + (1 + \frac{R_1}{R_2})\,u = V_1\).`, `Tölur: \\(${nf(a * C)}\\,u' + ${nf(1 + a / b)}\\,u = ${V1}\\).`, r`\(u' = 0\) gefur \(u_\infty = ${nf(e)}\) V.`, r`\(\tau = \frac{${nf(a * C)}}{${nf(1 + a / b)}} = ${nf(T)}\) ms.`], pl: { f: fyrsta(V2, e, T), xmax: 6 * T, yref: e, yl: "u [V]", xl: "t [ms]" } }; } },
      { id: "spola", n: "Spóla og rofi", make() { const a = P([1, 2, 4, 5]), i = P([1, 2, 3, 5]), v = a * i, b = P([5, 10, 15, 20]), L = P([0.05, 0.1, 0.2, 0.5]), T = L / (a + b) * 1000; return { t: "Straumurinn heldur áfram", s: `Rofinn hefur verið lokaður lengi og opnast við \\(t = 0\\). \\(V = ${v}\\) V, \\(R_1 = ${a}\\) Ω, \\(R_2 = ${b}\\) Ω og \\(L = ${nf(L)}\\) H. Finndu strauminn í spólunni rétt eftir opnun, stærð spennunnar yfir \\(R_2\\) rétt eftir opnun og tímastuðulinn eftir opnun.`, mynd: mRLs(0), f: [{ l: r`\(i(0)\)`, a: i, u: "A" }, { l: r`Stærð \(v_{R_2}\)`, a: b * i, u: "V" }, { l: r`\(\tau\)`, a: T, u: "ms" }], h: [r`Fyrir: spólan er vír, svo \(i = \frac{V}{R_1}\).`, r`Eftir: straumurinn fer hringinn \(L\), \(R_2\), \(R_1\). Þá eru viðnámin raðtengd.`], sol: [r`\(i(0) = \frac{${v}}{${a}} = ${i}\) A og straumurinn getur ekki stokkið.`, r`Sami straumur fer í gegnum \(R_2\): \(${b} \cdot ${i} = ${b * i}\) V.`, r`\(\tau = \frac{L}{R_1 + R_2} = \frac{${nf(L)}}{${a + b}} = ${nf(T / 1000)}\) s \(= ${nf(T)}\) ms.`] }; } },
      { id: "timi", n: "Hvenær?", make() { const y0 = P([10, 20, 24, 30, 50]), k = P([2, 4, 5, 10]), y = y0 / k, T = P([1, 2, 5, 8, 20]); return { t: "Hversu langan tíma tekur það?", s: `Þéttir með ${y0} V tæmist í gegnum viðnám með tímastuðul ${T} ms og endar í 0 V. Hvenær er spennan komin niður í ${nf(y)} V?`, f: [{ l: r`\(t\)`, a: T * Math.log(k), u: "ms" }], h: [`\\(${y0}\\,e^{-t/${T}} = ${nf(y)}\\)`, "Deildu og taktu lógaritma af báðum hliðum."], sol: [r`\(${y0}\,e^{-t/${T}} = ${nf(y)}\).`, r`Deildu með ${y0}: \(e^{-t/${T}} = ${nf(1 / k)}\).`, r`Taktu \(\ln\): \(-\frac{t}{${T}} = \ln ${nf(1 / k)} = ${nf(-Math.log(k))}\).`, r`\(t = ${T} \cdot ${nf(Math.log(k))} = ${nf(T * Math.log(k))}\) ms.`], pl: { f: fyrsta(y0, 0, T), xmax: 5 * T, yl: "v [V]", xl: "t [ms]", hmarks: [{ y, l: nf(y) + " V" }] } }; } }
    ] }
  ]
};

/* ---------- lexía 7 og 8 ---------- */
const m616 = (a, b, c, u) => D.mynd(640, 260, l(140, 50, 190, 50) + l(140, 220, 500, 220) + V(140, 50, 140, 220, u || "u", { off: -34 }) + Rv(190, 50, 360, 50, a || "R_1") + l(360, 50, 500, 50) + Rv(400, 50, 400, 140, b || "R_2") + Cv(400, 140, 400, 220, c || "C") + px(400, 50) + px(400, 220) + ut(500, 50, 220, "y") + io(146, 50, 182, 50) + tx(166, 40, "i", "var(--acc)"), "Viðnám R1 í röð við R2 og þétti, úttakið yfir R2 og þéttinum");
const m617 = (a, b, c, u) => D.mynd(640, 230, l(120, 50, 170, 50) + l(120, 190, 520, 190) + V(120, 50, 120, 190, u || "u", { off: -34 }) + Rv(170, 50, 310, 50, a || "R_1") + l(310, 50, 520, 50) + Rv(330, 50, 330, 190, b || "R_2") + Cv(440, 50, 440, 190, c || "C") + px(330, 50) + px(440, 50) + px(330, 190) + px(440, 190) + ut(520, 50, 190, "y") + io(126, 50, 162, 50) + tx(146, 40, "i", "var(--acc)") + io(330, 60, 330, 88) + tx(318, 82, "i_R", "var(--acc)", "end") + io(440, 60, 440, 88) + tx(428, 82, "i_C", "var(--acc)", "end"), "Viðnám R1 í röð við hliðtengingu R2 og þéttis, úttakið yfir hliðtengingunni");
const m618 = D.mynd(640, 240, l(80, 55, 210, 55) + l(80, 200, 560, 200) + D.hringur(80, 128, 19) + l(80, 55, 80, 109) + l(80, 147, 80, 200) + io(80, 140, 80, 114) + tx(48, 133, "u") + Cv(180, 55, 180, 200, "C") + Rv(210, 55, 350, 55, "R_1") + l(350, 55, 560, 55) + Lv(380, 55, 380, 200, "L") + Rv(480, 55, 480, 200, "R_2") + px(180, 55) + px(180, 200) + px(380, 55) + px(380, 200) + px(480, 55) + px(480, 200) + ut(560, 55, 200, "y") + tx(160, 100, "+") + tx(152, 133, "v_C") + tx(160, 166, "−"), "Straumlind, þéttir, R1, spóla og R2 úr dæmi 6.1.8");
const mRLC = (a, b, c, u) => D.mynd(640, 230, l(110, 50, 130, 50) + l(110, 190, 510, 190) + V(110, 50, 110, 190, u || "v", { off: -34 }) + Rv(130, 50, 260, 50, a || "R") + Lv(260, 50, 400, 50, b || "L") + l(400, 50, 510, 50) + Cv(430, 50, 430, 190, c || "C") + px(430, 50) + px(430, 190) + ut(510, 50, 190, "v_C") + io(250, 50, 280, 50, "i"), "RLC-rás: viðnám, spóla og þéttir í röð við spennulind");

const lex7 = {
  id: "utiloka", n: "Að útiloka straum", titill: "Greinar, hnútpunktar og að losna við strauminn", inn: "Dæmin í heftinu verða erfiðari þegar straumurinn skiptist eða þegar viðnám er á undan þéttinum. Tvær aðferðir duga á þau öll.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvær leiðir að sama marki</h2>
<p>Þú vilt jöfnu með bara \(u\) og \(y\). Straumurinn er milliliður sem þarf að hverfa.</p>
<ul><li><b>Leið A, í tíma.</b> Skrifaðu strauminn með \(y\) og settu inn. Ef heildi er í jöfnunni diffrar þú báðar hliðar.</li>
<li><b>Leið B, í s.</b> Varpaðu einingunum yfir í Laplace fyrst. Þá verður hver eining að „viðnámi“ og þú reiknar með spennudeili og hliðtengingu.</li></ul>
<div class="tbl"><table><tr><th>Eining</th><th>Í tíma</th><th>Í Laplace</th><th>[[Samviðnám|Hlutfall spennu og straums í Laplace, V(s)/I(s). Hagar sér eins og viðnám í reikningum en er háð s.]] \(\frac{V}{I}\)</th></tr>
<tr><td>Viðnám</td><td>\(v = R\,i\)</td><td>\(V = R\,I\)</td><td>\(R\)</td></tr>
<tr><td>Þéttir</td><td>\(i = C\,v'\)</td><td>\(I = C s\,V\)</td><td>\(\frac{1}{Cs}\)</td></tr>
<tr><td>Spóla</td><td>\(v = L\,i'\)</td><td>\(V = L s\,I\)</td><td>\(L s\)</td></tr></table></div>
<p>Leið B gildir þegar öll upphafsgildi eru núll, eins og alltaf með yfirfærsluföll.</p>` },
    { t: "syni", n: "Dæmi 6.1.7: viðnám hliðtengt þétti", s: r`Finndu diffurjöfnuna sem tengir \(u\) og \(y\). Leið A.`, mynd: m617(),
      skref: [
        { h: "Spennulögmálið", e: r`Frá lindinni um \(R_1\) að úttakinu: \[ u = R_1\,i + y \]`, af: r`\(R_2\) og \(C\) eru bæði beint yfir úttakinu, svo spennan yfir þeim er \(y\).` },
        { h: "Straumlögmálið", e: r`Straumurinn skiptist í efri hnútpunktinum: \[ i = i_R + i_C = \frac{y}{R_2} + C\,y' \]`, af: r`Báðir straumarnir eru skrifaðir með \(y\). Þá er \(i\) líka þekktur út frá \(y\).` },
        { h: "Settu strauminn inn", e: r`\[ u = R_1\left(\frac{y}{R_2} + C\,y'\right) + y \]`, af: r`Hér hverfur \(i\).` },
        { h: "Margfaldaðu upp úr sviganum", e: r`\[ u = \frac{R_1}{R_2}\,y + R_1 C\,y' + y \]`, af: r`\(R_1\) margfaldast við báða liðina í sviganum.` },
        { h: "Safnaðu y-liðunum", e: r`\[ R_1 C\,y' + \left(1 + \frac{R_1}{R_2}\right)y = u \] og \(1 + \frac{R_1}{R_2} = \frac{R_1 + R_2}{R_2}\)`, af: r`Talan 1 er skrifuð sem \(\frac{R_2}{R_2}\) til að fá sama nefnara.` },
        { h: "Deildu með stuðlinum við afleiðuna", e: r`\[ y' + \frac{R_1 + R_2}{R_1 R_2 C}\,y = \frac{1}{R_1 C}\,u \]`, af: "Þetta er formið í lausnum dæmanna." },
        { h: "Lestu tímastuðul og mögnun", e: r`Margfaldaðu í staðinn jöfnuna í næstsíðasta skrefi með \(\frac{R_2}{R_1 + R_2}\): \[ \frac{R_1 R_2}{R_1 + R_2}\,C\,y' + y = \frac{R_2}{R_1 + R_2}\,u \]`, af: r`Þá er stuðullinn við \(y\) orðinn 1.` }
      ], svar: r`\[ \tau = \frac{R_1 R_2}{R_1 + R_2}\,C, \qquad K = \frac{R_2}{R_1 + R_2} \] Mögnunin er spennudeilir og viðnámið í \(\tau\) er hliðtenging. Þetta er nákvæmlega rásin í prófinu 2025 eftir að rofinn opnaðist.` },
    { t: "syni", n: "Dæmi 6.1.6: viðnám á undan þétti", s: r`Nú er úttakið yfir \(R_2\) <b>og</b> þéttinum saman. Finndu diffurjöfnuna með leið A og staðfestu með leið B.`, mynd: m616(),
      skref: [
        { h: "Tvær jöfnur", e: r`\[ u = R_1 i + y \qquad (1) \] \[ y = R_2 i + \frac{1}{C}\int i\,dt \qquad (2) \]`, af: r`Spennan yfir þétti er uppsafnaður straumur: \(i = C v'\) lesið aftur á bak er \(v = \frac{1}{C}\int i\,dt\).` },
        { h: "Diffraðu jöfnu 2", e: r`\[ y' = R_2\,i' + \frac{1}{C}\,i \]`, af: "Heildið er til vandræða. Afleiða og heildi upphefja hvort annað." },
        { h: "Einangraðu straum og afleiðu úr jöfnu 1", e: r`\[ i = \frac{u - y}{R_1} \] Diffraðu báðar hliðar: \[ i' = \frac{u' - y'}{R_1} \]`, af: r`Jafna 1 er án heildis, svo \(i\) fæst beint úr henni.` },
        { h: "Settu bæði inn", e: r`\[ y' = \frac{R_2}{R_1}(u' - y') + \frac{1}{R_1 C}(u - y) \]`, af: r`Nú er \(i\) horfinn.` },
        { h: "Margfaldaðu alla liði með R₁C", e: r`\[ R_1 C\,y' = R_2 C\,u' - R_2 C\,y' + u - y \]`, af: "Þá hverfa öll brot." },
        { h: "Færðu y-liði til vinstri", e: r`\[ (R_1 + R_2)C\,y' + y = R_2 C\,u' + u \]`, af: r`Leggðu \(R_2 C\,y'\) og \(y\) við báðum megin.` },
        { h: "Staðfestu með leið B", e: r`Spennudeilir með \(R_2 + \frac{1}{Cs}\) í teljara: \[ G(s) = \frac{R_2 + \frac{1}{Cs}}{R_1 + R_2 + \frac{1}{Cs}} \] Margfaldaðu teljara og nefnara með \(Cs\): \[ G(s) = \frac{R_2 C\,s + 1}{(R_1 + R_2)C\,s + 1} \]`, af: "Sama svar í einu skrefi. Á prófi er leið B oft fljótlegri ef beðið er um yfirfærslufall." }
      ], svar: r`\[ (R_1 + R_2)C\,y' + y = R_2 C\,u' + u \] Afleiða inntaksins er líka með. Það þýðir að úttakið <b>stekkur</b> þegar inntakið stekkur: í fyrstu er þéttirinn tómur og viðnámin deila spennunni, svo \(y(0^+) = \frac{R_2}{R_1 + R_2}\,u\).` },
    { t: "spurn", q: r`Í dæmi 6.1.6 er inntakið sett í 10 V við \(t = 0\), með \(R_1 = 3\) kΩ og \(R_2 = 2\) kΩ. Hvert er lokagildi úttaksins?`, o: ["10 V", "4 V", "6 V", "0 V"], a: 0, ut: r`Í jafnvægi rennur enginn straumur í þéttinn. Þá er engin spenna yfir \(R_1\) og allt inntakið kemur fram í úttakinu.`, ov: { 1: r`4 V er gildið rétt eftir þrepið, þegar þéttirinn er enn tómur. Hvað gerist þegar hann fyllist?`, 2: r`Það er spennan yfir \(R_1\) í byrjun. Hún deyr út.`, 3: "Þéttirinn er rof í jafnvægi, ekki vír. Úttakið er tengt við inntakið í gegnum R₁." } },
    { t: "leid", id: "z617", n: "Yfirfærslufall með samviðnámi", make() {
      const [a, b] = P([[3, 6], [4, 4], [6, 3], [2, 8], [10, 10], [12, 4]]), C = P([1, 2, 5, 10]), H = a * b / (a + b), K = b / (a + b), U = P([10, 12, 20]);
      return { t: "Dæmi 6.1.7 með leið B", s: `Reiknaðu yfirfærslufallið \\(G(s) = \\frac{Y}{U}\\) beint í Laplace. Settu svo inn \\(R_1 = ${a}\\) kΩ, \\(R_2 = ${b}\\) kΩ, \\(C = ${C}\\) µF.`, mynd: m617(),
        skref: [
          { q: "Hvert er samviðnám þéttisins?", vars: ["C", "s"], uttr: "1/(C*s)", fyrir: r`\(Z_C =\)`, h: r`Úr \(I = C s\,V\). Hvað er \(\frac{V}{I}\)?`, ut: "Það er lítið fyrir hraðar breytingar (stórt s) og óendanlegt í jafnvægi (s = 0). Það er sama regla og áður: þéttir er rof í jafnvægi." },
          { q: r`Hver er hliðtenging \(R_2\) og þéttisins? Einfaldaðu þannig að ekkert brot sé inni í broti.`, vars: ["R2", "C", "s"], uttr: "R2/(R2*C*s+1)", fyrir: r`\(Z =\)`, h: [r`\(Z = \frac{R_2 \cdot \frac{1}{Cs}}{R_2 + \frac{1}{Cs}}\)`, r`Margfaldaðu teljara og nefnara með \(Cs\).`], ut: r`\[ Z = \frac{R_2 \cdot \frac{1}{Cs}}{R_2 + \frac{1}{Cs}} \cdot \frac{Cs}{Cs} = \frac{R_2}{R_2 C s + 1} \]` },
          { q: "Hvaða spennudeilir gefur úttakið?", o: [r`\(G = \frac{Z}{R_1 + Z}\)`, r`\(G = \frac{R_1}{R_1 + Z}\)`, r`\(G = \frac{Z}{R_1}\)`, r`\(G = R_1 + Z\)`], a: 0, ov: { 1: r`Í teljaranum á að vera það sem mælt er yfir. Úttakið er yfir \(Z\).`, 2: "Nefnarinn er allt sem straumurinn fer í gegnum.", 3: "Það er heildarsamviðnámið sem lindin sér, ekki hlutfall spennu." }, h: "Mælt er yfir hliðtengingunni.", ut: "Sama formúla og fyrir tvö venjuleg viðnám." },
          { q: r`Settu \(Z\) inn og einfaldaðu.`, vars: ["R1", "R2", "C", "s"], uttr: "R2/(R1*R2*C*s+R1+R2)", fyrir: r`\(G(s) =\)`, h: [r`\(\frac{\frac{R_2}{R_2Cs+1}}{R_1 + \frac{R_2}{R_2Cs+1}}\)`, r`Margfaldaðu teljara og nefnara með \((R_2 C s + 1)\).`], ut: r`\[ G(s) = \frac{R_2}{R_1(R_2 C s + 1) + R_2} = \frac{R_2}{R_1 R_2 C\,s + R_1 + R_2} \]` },
          { q: r`Hver er mögnunin \(K\) (gildi \(G\) þegar \(s = 0\))?`, l: r`\(K\)`, a: K, h: r`\(\frac{R_2}{R_1 + R_2}\)`, ut: r`\(K = \frac{${b}}{${a + b}} = ${nf(K)}\). Einingalaus, því bæði inn og út eru spennur.` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: H * C, u: "ms", h: [r`Deildu með \(R_1 + R_2\) uppi og niðri svo formið verði \(\frac{K}{\tau s + 1}\).`, r`\(\tau = \frac{R_1 R_2}{R_1 + R_2}\,C\)`], ut: r`\(\tau = \frac{${a} \cdot ${b}}{${a + b}} \cdot ${C} = ${nf(H * C)}\) ms.` },
          { q: `Inntakið er sett í ${U} V. Hvar endar úttakið?`, l: r`\(y_\infty\)`, a: K * U, u: "V", h: r`\(y_\infty = K\,u\)`, ut: r`\(${nf(K)} \cdot ${U} = ${nf(K * U)}\) V.` }
        ], lok: r`\[ G(s) = \frac{${nf(K)}}{${nf(H * C / 1000)}\,s + 1} \] með tíma í sekúndum. Leið A gaf sömu niðurstöðu.`, pl: { f: fyrsta(0, K * U, H * C), xmax: 6 * H * C, yref: K * U, yl: "y [V]", xl: "t [ms]" } };
    } },
    { t: "syni", n: "Dæmi 6.1.8: straumlind og ástandsform", s: r`Þetta er þyngsta dæmið í kaflanum. Lindin er <b>straumlind</b>, svo inntakið er straumur: \(u = i\). Finndu jöfnur á ástandsformi fyrir \(v_C\) og \(y\).`, mynd: m618,
      skref: [
        { h: "Hnútpunktur 1, vinstra megin", e: r`Straumur lindarinnar skiptist á milli \(C\) og \(R_1\). Yfir \(R_1\) er \(v_C - y\): \[ u = C\,v_C' + \frac{v_C - y}{R_1} \] Einangraðu afleiðuna: \[ v_C' = -\frac{1}{R_1 C}\,v_C + \frac{1}{R_1 C}\,y + \frac{1}{C}\,u \]`, af: "Ástandsform þýðir að afleiða hverrar breytu stendur ein vinstra megin. Fyrri jafnan er þá komin." },
        { h: "Hnútpunktur 2, hægra megin", e: r`Straumurinn úr \(R_1\) skiptist á milli \(L\) og \(R_2\): \[ \frac{v_C - y}{R_1} = i_L + \frac{y}{R_2} \]`, af: r`Bæði \(L\) og \(R_2\) eru beint yfir úttakinu.` },
        { h: "Diffraðu til að losna við strauminn í spólunni", e: r`\(y = L\,i_L'\), svo \(i_L' = \frac{y}{L}\): \[ \frac{v_C' - y'}{R_1} = \frac{y}{L} + \frac{y'}{R_2} \]`, af: r`Við þekkjum \(i_L'\) en ekki \(i_L\). Þess vegna er diffrað.` },
        { h: "Margfaldaðu með R₁ og safnaðu", e: r`\[ v_C' = \frac{R_1}{L}\,y + \left(1 + \frac{R_1}{R_2}\right)y' = \frac{R_1}{L}\,y + \frac{R_1 + R_2}{R_2}\,y' \]`, af: r`Liðirnir með \(y'\) eru teknir saman.` },
        { h: "Settu fyrri jöfnuna inn og einangraðu y′", e: r`\[ \frac{R_1 + R_2}{R_2}\,y' = -\frac{1}{R_1 C}\,v_C + \left(\frac{1}{R_1 C} - \frac{R_1}{L}\right)y + \frac{1}{C}\,u \] Margfaldaðu með \(\frac{R_2}{R_1 + R_2}\): \[ y' = -\frac{R_2}{R_1 C (R_1 + R_2)}\,v_C + \frac{R_2(L - R_1^2 C)}{R_1 C L (R_1 + R_2)}\,y + \frac{R_2}{C(R_1 + R_2)}\,u \]`, af: r`Í miðjunni er \(\frac{1}{R_1 C} - \frac{R_1}{L} = \frac{L - R_1^2 C}{R_1 C L}\), sett á samnefnara.` },
        { h: "Stilltu upp fylkjunum", e: r`Með \(x_1 = v_C\) og \(x_2 = y\): \[ x' = \begin{bmatrix} -\frac{1}{R_1 C} & \frac{1}{R_1 C} \\ -\frac{R_2}{R_1 C(R_1+R_2)} & \frac{R_2(L - R_1^2 C)}{R_1 C L(R_1+R_2)} \end{bmatrix} x + \begin{bmatrix} \frac{1}{C} \\ \frac{R_2}{C(R_1+R_2)} \end{bmatrix} u \] \[ y = \begin{bmatrix} 0 & 1 \end{bmatrix} x \]`, af: "Hver lína í fylkinu er ein jafna. Dálkarnir eru stuðlarnir við breyturnar." }
      ], svar: r`Yfirfærslufallið úr leið B er \[ G(s) = \frac{Y}{U} = \frac{R_2 L s}{(R_1 + R_2) L C\,s^2 + (R_1 R_2 C + L)\,s + R_2} \] Teljarinn er núll þegar \(s = 0\): í jafnvægi er spólan vír og skammhleypir úttakinu, svo \(y = 0\).` },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Í Laplace: \[R, \quad \frac{1}{Cs}, \quad Ls\] Svo gilda raðtenging, hliðtenging og spennudeilir eins og fyrir viðnám.</p><p>\(s = 0\) gefur jafnvægið.</p>`, gen: [
      { id: "k617", n: "Þéttir við viðnám", make() { const [a, b] = P([[3, 6], [4, 4], [6, 3], [2, 8], [10, 10], [12, 4], [5, 20]]), C = P([1, 2, 5, 10, 20]), U = P([5, 10, 15, 20]), K = b / (a + b), T = K * a * C; return { t: "Rásin úr dæmi 6.1.7", s: `Inntakið stekkur úr 0 V í ${U} V. Finndu mögnunina, tímastuðulinn og lokagildið.`, mynd: m617(a + " kΩ", b + " kΩ", C + " µF", U + " V"), f: [{ l: r`\(K\)`, a: K }, { l: r`\(\tau\)`, a: T, u: "ms" }, { l: r`\(y_\infty\)`, a: K * U, u: "V" }], h: ["Mögnunin er spennudeilir. Þéttirinn er rof í jafnvægi.", r`Viðnámið í \(\tau\) er hliðtenging \(R_1\) og \(R_2\).`], sol: [r`\(K = \frac{${b}}{${a} + ${b}} = ${nf(K)}\).`, r`\(\tau = \frac{${a} \cdot ${b}}{${a} + ${b}} \cdot ${C} = ${nf(T)}\) ms.`, r`\(y_\infty = ${nf(K)} \cdot ${U} = ${nf(K * U)}\) V.`], pl: { f: fyrsta(0, K * U, T), xmax: 6 * T, yref: K * U, yl: "y [V]", xl: "t [ms]" } }; } },
      { id: "k616", n: "Úttak sem stekkur", make() { const a = P([1, 2, 3, 6, 8]), b = P([1, 2, 4]), C = P([1, 2, 5, 10]), U = P([10, 12, 20]), y0 = U * b / (a + b), T = (a + b) * C; return { t: "Rásin úr dæmi 6.1.6", s: `Þéttirinn er tómur og inntakið stekkur í ${U} V við \\(t = 0\\). Finndu úttakið rétt eftir stökkið, lokagildið og tímastuðulinn.`, mynd: m616(a + " kΩ", b + " kΩ", C + " µF", U + " V"), f: [{ l: r`\(y(0^+)\)`, a: y0, u: "V" }, { l: r`\(y_\infty\)`, a: U, u: "V" }, { l: r`\(\tau\)`, a: T, u: "ms" }], h: ["Tómur þéttir hefur enga spennu og er eins og vír rétt eftir stökkið.", r`Viðnámin tvö eru í röð við þéttinn, svo \(\tau = (R_1 + R_2)\,C\).`], sol: [r`Rétt eftir: \(y = \frac{${b}}{${a} + ${b}} \cdot ${U} = ${nf(y0)}\) V.`, `Löngu eftir: enginn straumur, svo \\(y = ${U}\\) V.`, r`\(\tau = (${a} + ${b}) \cdot ${C} = ${nf(T)}\) ms.`], pl: { f: fyrsta(y0, U, T), xmax: 6 * T, yref: U, yl: "y [V]", xl: "t [ms]" } }; } },
      { id: "gs", n: "Skrifaðu G(s)", make() { const k = R(0, 3), V0 = [["R", "C", "s"], ["R", "L", "s"], ["R", "C", "s"], ["R", "L", "s"]][k], g = ["1/(R*C*s+1)", "R/(L*s+R)", "R*C*s/(R*C*s+1)", "L*s/(L*s+R)"][k], hl = [["viðnám R", "þéttir C", r`\frac{1}{Cs}`], ["spóla L", "viðnám R", "R"], ["þéttir C", "viðnám R", "R"], ["viðnám R", "spóla L", "Ls"]][k], z = [["R", r`\frac{1}{Cs}`], ["Ls", "R"], [r`\frac{1}{Cs}`, "R"], ["R", "Ls"]][k], v = P(["u", "v", "V"]);
        const e = [[Rv, "R", Cv, "C"], [Lv, "L", Rv, "R"], [Cv, "C", Rv, "R"], [Rv, "R", Lv, "L"]][k]; return { t: "Spennudeilir í Laplace", s: `Í röð við lindina \\(${v}\\) eru fyrst ${hl[0]} og svo ${hl[1]}. Úttakið \\(y\\) er spennan yfir seinni einingunni. Sláðu inn yfirfærslufallið og segðu hvað það er í jafnvægi, þegar \\(s = 0\\).`, mynd: D.mynd(640, 230, l(140, 50, 190, 50) + l(140, 190, 500, 190) + V(140, 50, 140, 190, v, { off: -34 }) + e[0](190, 50, 360, 50, e[1]) + l(360, 50, 500, 50) + e[2](400, 50, 400, 190, e[3]) + px(400, 50) + px(400, 190) + ut(500, 50, 190, "y")), f: [{ l: r`\(G(s) =\)`, uttr: g, vars: V0 }, { l: r`\(G(0)\)`, a: k < 2 ? 1 : 0 }], h: [`Spennudeilir: \\(\\frac{Z_2}{Z_1 + Z_2}\\) með \\(Z_2 = ${hl[2]}\\).`, "Margfaldaðu teljara og nefnara með Cs ef brot er inni í brotinu."], sol: [`\\(G(s) = \\frac{${z[1]}}{${z[0]} + ${z[1]}} = ${TK.stada(g, V0).tex}\\).`, k < 2 ? r`\(G(0) = 1\): hægar breytingar komast óskertar í gegn.` : r`\(G(0) = 0\): í jafnvægi kemst ekkert í gegn, bara breytingar.`] }; } }
    ] }
  ]
};

/* Hliðstæður: tafla 9.1 í hefti */
const KERFI = {
  "Rafrás": ["Spenna", "Straumur", "Spóla", "Þéttir", "Viðnám"],
  "Vél, hreyfing eftir línu": ["Kraftur", "Hraði", "Massi", "Fjöður", "Dempari"],
  "Vél, snúningur": ["Vægi", "Snúningshraði", "Hverfitregða", "Snúningsfjöður", "Snúningsdempari"],
  "Vökvakerfi": ["Þrýstingur", "Rúmmálsflæði", "Vökvatregða", "Vökvarýmd", "Vökvaviðnám"]
}, HLUTV = ["áreynsla", "flæði", "tregða", "rýmd", "viðnám"], AF = ["Áreynslan er það sem ýtir.", "Flæðið er það sem fer í gegn.", "Tregðan streitist á móti breytingu á flæðinu.", "Rýmdin safnar upp flæði og geymir orku.", "Viðnámið eyðir orku þegar eitthvað flæðir."];

const lex8 = {
  id: "rlc", n: "RLC og hliðstæður", titill: "RLC-rás og systkini hennar í öðrum kerfum", inn: "Með bæði þétti og spólu getur rásin sveiflast. Jafnan er sú sama og fyrir massa í gormi, og það er engin tilviljun.",
  blokkir: [
    { t: "syni", n: "RLC-rásin í heftinu", s: r`Viðnám, spóla og þéttir eru í röð við spennulind \(v\). Finndu diffurjöfnuna fyrir spennuna \(v_C\) yfir þéttinum (hefti, jöfnur 6.9 til 6.13).`, mynd: mRLC(),
      skref: [
        { h: "Spennulögmálið", e: r`\[ v = v_R + v_L + v_C \]`, af: "Ein lykkja, þrjú spennuföll." },
        { h: "Settu viðnám og spólu inn", e: r`\[ v = R\,i + L\,i' + v_C \]`, af: r`\(v_C\) er úttakið og fær að standa.` },
        { h: "Skrifaðu strauminn með úttakinu", e: r`\[ i = C\,v_C' \] Diffraðu báðar hliðar: \[ i' = C\,v_C'' \]`, af: r`Jafnan inniheldur bæði \(i\) og \(i'\), svo við þurfum hvort tveggja.` },
        { h: "Settu inn", e: r`\[ v = R C\,v_C' + L C\,v_C'' + v_C \]`, af: r`Straumurinn er horfinn.` },
        { h: "Raðaðu eftir hæstu afleiðu", e: r`\[ LC\,v_C'' + RC\,v_C' + v_C = v \] Deildu með \(LC\): \[ v_C'' + \frac{R}{L}\,v_C' + \frac{1}{LC}\,v_C = \frac{1}{LC}\,v \]`, af: "Seinna formið er jafna 6.13 í heftinu. Stuðullinn við hæstu afleiðuna er 1." },
        { h: "Yfirfærslufall", e: r`\[ \left(s^2 + \frac{R}{L}s + \frac{1}{LC}\right)V_C = \frac{1}{LC}\,V \] \[ G(s) = \frac{\frac{1}{LC}}{s^2 + \frac{R}{L}s + \frac{1}{LC}} \]`, af: r`\(v_C''\) verður \(s^2 V_C\) og \(v_C'\) verður \(s V_C\) þegar upphafsgildin eru núll.` },
        { h: "Berðu saman við staðalformið", e: r`\[ G(s) = \frac{K\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2} \] Fasti liðurinn gefur \(\omega_n^2 = \frac{1}{LC}\), svo \[ \omega_n = \frac{1}{\sqrt{LC}} \] Miðliðurinn gefur \(2\xi\omega_n = \frac{R}{L}\). Deildu með \(2\omega_n\): \[ \xi = \frac{R}{2L\,\omega_n} = \frac{R}{2}\sqrt{\frac{C}{L}} \]`, af: r`Í síðasta skrefinu er \(\frac{1}{\omega_n} = \sqrt{LC}\) og \(\frac{\sqrt{LC}}{L} = \sqrt{\frac{C}{L}}\).` }
      ], svar: r`Þéttir og spóla geyma orku hvort á sinn hátt og senda hana á milli sín. Viðnámið eyðir henni. Ef \(\xi < 1\) sveiflast rásin áður en hún sest á \(v_C = v\).` },
    { t: "txt", h: r`<h3>Ef spurt er um strauminn í staðinn</h3>
<p>Þá er spennan yfir þéttinum skrifuð með straumnum: \(v = R\,i + L\,i' + \frac{1}{C}\int i\,dt\). Diffraðu báðar hliðar og deildu með \(L\):</p>
\[ i'' + \frac{R}{L}\,i' + \frac{1}{LC}\,i = \frac{1}{L}\,v' \]
<p>Vinstri hliðin er sú sama. Það er alltaf þannig: \(\omega_n\) og \(\xi\) eru eiginleikar rásarinnar, sama hvaða stærð þú mælir. Hægra megin er afleiða, svo lokastraumurinn er núll þegar \(v\) er föst.</p>` },
    { t: "herma", n: "Láttu rásina sveiflast", s: r`Lindin er sett á við \(t = 0\). Horfðu á punktana: straumurinn snýr við í hvert sinn sem spennan fer yfir topp.`, w: 640, h: 230, te: "ms",
      breytur: [{ k: "R", n: r`Viðnám \(R\)`, min: 0, max: 200, step: 5, v: 20, u: "Ω" }, { k: "L", n: r`Spóla \(L\)`, min: 0.1, max: 2, step: 0.1, v: 0.5, u: "H" }, { k: "C", n: r`Þéttir \(C\)`, min: 10, max: 200, step: 10, v: 50, u: "µF" }, { k: "v", n: r`Lind \(v\)`, min: 2, max: 12, step: 1, v: 10, u: "V" }],
      tmax: 250, svorun: p => onnur(p.v, p.R / 2 * Math.sqrt(p.C * 1e-6 / p.L), 1 / Math.sqrt(p.L * p.C * 1e-6) / 1000),
      teikna: (p, t, y) => l(80, 50, 100, 50) + l(80, 190, 400, 190) + V(80, 50, 80, 190, nf(p.v) + " V", { off: -28 }) + (p.R ? Rv(100, 50, 230, 50, nf(p.R) + " Ω") : l(100, 50, 230, 50)) + Lv(230, 50, 370, 50, nf(p.L) + " H") + l(370, 50, 400, 50) + Cv(400, 50, 400, 190, nf(p.C) + " µF") + flaedi([[80, 50], [400, 50], [400, 190], [80, 190]], 0.16 * p.C * y / 1, [[59, 95, 101, 145], [140, 38, 190, 62], [270, 32, 330, 56], [380, 108, 420, 132]]) + sula(530, 190, 72, y / 12, "v yfir C") + D.lina(515, 190 - 72 * p.v / 12, 575, 190 - 72 * p.v / 12, { c: "var(--red)", dash: "4 4", w: 1.5 }) + tx(582, 194 - 72 * p.v / 12, "v", "var(--red)", "start"),
      jafna: p => r`\( v_C'' ${p.R ? sg(p.R / p.L, "\\,v_C'") : ""} ${sg(1 / (p.L * p.C * 1e-6), "\\,v_C")} = ${nf(p.v / (p.L * p.C * 1e-6))} \) með \(t\) í sekúndum`,
      graf: p => ({ yl: "v yfir C [V]", yref: p.v, ymin: 0, ymax: 2.05 * p.v }),
      maelar: p => [{ l: r`\(\omega_n = 1/\sqrt{LC}\)`, v: 1 / Math.sqrt(p.L * p.C * 1e-6), u: "rad/s" }, { l: r`\(\xi = \frac{R}{2}\sqrt{C/L}\)`, v: p.R / 2 * Math.sqrt(p.C * 1e-6 / p.L) }],
      verkefni: [
        { q: r`Fáðu náttúrulegu tíðnina í nákvæmlega 100 rad/s.`, ok: p => Math.abs(p.L * p.C * 1e-6 - 1e-4) < 1e-10, ut: r`\(LC\) þarf að vera \(\frac{1}{100^2} = 10^{-4}\), til dæmis 1 H og 100 µF. Viðnámið skiptir engu.` },
        { q: "Taktu alla dempun úr rásinni.", ok: p => p.R === 0, ut: r`Án viðnáms tapast engin orka og sveiflan deyr aldrei. Hún fer upp í tvöfalda spennu lindarinnar.` },
        { q: "Láttu rásina setjast án þess að fara nokkru sinni yfir spennu lindarinnar.", ok: p => p.R / 2 * Math.sqrt(p.C * 1e-6 / p.L) >= 1, ut: r`Það þarf \(\xi \ge 1\), það er \(R \ge 2\sqrt{\frac{L}{C}}\). Lítil spóla og stór þéttir hjálpa.` }
      ] },
    { t: "leid", id: "rlc-l", n: "RLC með tölum", make() {
      const [L, C, w] = P([[1, 100, 100], [0.5, 50, 200], [0.4, 10, 500], [0.25, 4, 1000], [2, 50, 100], [1, 1, 1000]]), z = P([0.1, 0.2, 0.25, 0.4, 0.5]), Ro = 2 * L * w * z, U = P([5, 10, 12]);
      return { t: "Frá rás að staðalformi", s: `\\(R = ${nf(Ro)}\\) Ω, \\(L = ${nf(L)}\\) H og \\(C = ${C}\\) µF eru í röð við ${U} V lind sem er sett á við \\(t = 0\\). Úttakið er spennan yfir þéttinum.`, mynd: mRLC(nf(Ro) + " Ω", nf(L) + " H", C + " µF", U + " V"),
        skref: [
          { q: "Hvaða þrír liðir eru hægra megin í spennulögmálinu \\(v = \\ldots\\)?", o: [r`\(R\,i\)`, r`\(L\,i'\)`, r`\(v_C\)`, r`\(C\,v_C'\)`, r`\(L\,i\)`], a: [0, 1, 2], h: "Þrír hlutir í röð, þrjú spennuföll. Liðirnir verða allir að vera í voltum.", ut: r`\(C\,v_C'\) er straumur, svo hann á ekki heima í spennujöfnu.` },
          { q: r`Með \(i = C\,v_C'\) og \(i' = C\,v_C''\), hver er jafnan?`, o: [r`\(LC\,v_C'' + RC\,v_C' + v_C = v\)`, r`\(RC\,v_C'' + LC\,v_C' + v_C = v\)`, r`\(L\,v_C'' + R\,v_C' + C\,v_C = v\)`, r`\(LC\,v_C'' + RC\,v_C' = v\)`], a: 0, ov: { 1: r`Spólan er með \(i'\) og fær því hæstu afleiðuna.`, 2: r`Einingarnar stemma ekki. \(v_C\) er spenna og stendur ein, án \(C\).`, 3: r`Spennan yfir þéttinum sjálfum gleymdist.` }, h: r`Settu inn í \(v = R\,i + L\,i' + v_C\).`, ut: "Önnur gerð, því tvær einingar geyma orku." },
          { q: r`Sláðu inn yfirfærslufallið \(G(s) = \frac{V_C}{V}\).`, vars: ["R", "L", "C", "s"], uttr: "1/(L*C*s^2+R*C*s+1)", fyrir: r`\(G(s) =\)`, h: r`\(v_C''\) verður \(s^2 V_C\). Taktu \(V_C\) út fyrir sviga.`, ut: r`Deildu uppi og niðri með \(LC\) til að fá staðalformið.` },
          { q: "Reiknaðu náttúrulegu tíðnina.", l: r`\(\omega_n\)`, a: w, u: "rad/s", h: [r`\(\omega_n = \frac{1}{\sqrt{LC}}\)`, `\\(LC = ${nf(L)} \\cdot ${C} \\cdot 10^{-6} = ${nf(L * C * 1e-6)}\\)`], ut: r`\(\omega_n = \frac{1}{\sqrt{${nf(L * C * 1e-6)}}} = ${w}\) rad/s.` },
          { q: "Reiknaðu dempunarhlutfallið.", l: r`\(\xi\)`, a: z, h: [r`\(2\xi\omega_n = \frac{R}{L}\)`, `\\(\\frac{R}{L} = ${nf(Ro / L)}\\)`], ut: r`\(\xi = \frac{${nf(Ro / L)}}{2 \cdot ${w}} = ${nf(z)}\).` },
          { q: "Hvernig hegðar rásin sér?", o: ["Hún sveiflast áður en hún sest", "Hún sest án þess að fara yfir lokagildið", "Hún sveiflast endalaust"], a: 0, ov: { 1: r`Til þess þyrfti \(\xi \ge 1\).`, 2: r`Til þess þyrfti \(\xi = 0\), það er ekkert viðnám.` }, h: r`Berðu \(\xi\) saman við 1.`, ut: `Lokagildið er ${U} V, því þéttirinn er rof í jafnvægi.` }
        ], lok: r`\[ G(s) = \frac{${nf(w * w)}}{s^2 + ${co(Ro / L, "\\,s")} + ${nf(w * w)}} \] með \(\omega_n = ${w}\) rad/s og \(\xi = ${nf(z)}\).`, pl: { f: t => onnur(U, z, w / 1000)(t), xmax: 5000 / (z * w), yref: U, yl: "v_C [V]", xl: "t [ms]" } };
    } },
    { t: "txt", h: r`<h2>Ein stærðfræði, mörg kerfi</h2>
<p>Berðu saman tvær jöfnur sem þú hefur leitt út:</p>
\[ m\,y'' + c\,y' + k\,y = f \]
\[ L\,q'' + R\,q' + \frac{1}{C}\,q = v \]
<p>Sú seinni er RLC-rásin skrifuð með hleðslunni \(q\), þar sem \(i = q'\) (hefti, jafna 6.16). Þær eru eins, bara með öðrum bókstöfum. Heftið (kafli 9) raðar einingum allra kerfa eftir hlutverki:</p>
<div class="tbl"><table><tr><th>Kerfi</th><th>Áreynsla</th><th>Flæði</th><th>Tregða</th><th>Rýmd</th><th>Viðnám</th></tr>
<tr><td><b>Vél, lína</b></td><td>Kraftur \(f\)</td><td>Hraði \(y'\)</td><td>Massi \(m\)</td><td>Fjöður (gormur), \(\frac{1}{k}\)</td><td>Dempari \(c\)</td></tr>
<tr><td><b>Vél, snúningur</b></td><td>Vægi \(\tau\)</td><td>Snúningshraði \(\omega\)</td><td>Hverfitregða \(I\)</td><td>Snúningsfjöður</td><td>Snúningsdempari \(c\)</td></tr>
<tr><td><b>Rafrás</b></td><td>Spenna \(v\)</td><td>Straumur \(i\)</td><td>Spóla \(L\)</td><td>Þéttir \(C\)</td><td>Viðnám \(R\)</td></tr>
<tr><td><b>Vökvi</b></td><td>Þrýstingur \(p\)</td><td>Rúmmálsflæði \(q\)</td><td>Vökvatregða</td><td>Vökvarýmd (tankur)</td><td>Vökvaviðnám (þrenging)</td></tr>
<tr><td><b>Varmi</b></td><td>Hitastig \(T\)</td><td>Varmaflæði</td><td>engin</td><td>Varmarýmd</td><td>Varmaviðnám</td></tr></table></div>
<h3>Hvernig þekkir þú hlutverkið?</h3>
<ul><li><b>Áreynsla</b> ýtir á. <b>Flæði</b> er það sem hreyfist í gegn.</li>
<li><b>Viðnám:</b> áreynsla = stuðull · flæði. Eyðir orku.</li>
<li><b>Rýmd:</b> flæði = stuðull · afleiða áreynslu. Safnar upp.</li>
<li><b>Tregða:</b> áreynsla = stuðull · afleiða flæðis. Heldur í horfinu.</li></ul>
<p>Varmakerfi hafa enga tregðu. Þess vegna sveiflast hiti í einföldu varmakerfi aldrei: til þess þarf bæði rýmd og tregðu.</p>
<div class="ex"><b>Sama jafna í tanki</b>Tankur með botnflöt \(A\), vatnshæð \(h\) og útflæði \(\frac{h}{R}\) fylgir \(A\,h' + \frac{h}{R} = q_{inn}\). Þéttir sem er hliðtengdur viðnámi og fæddur með straumi fylgir \(C\,v' + \frac{v}{R} = i\). Vatnshæðin er spennan, botnflöturinn er rýmdin og \(\tau = RA\) samsvarar \(\tau = RC\).</div>` },
    { t: "herma", n: "Tvíburakerfin", s: r`Sömu sleðar stjórna báðum kerfum: \(m\) og \(L\), \(c\) og \(R\), \(k\) og \(\frac{1}{C}\), kraftur og spenna. Færsla massans er hleðslan á þéttinum og hraði hans er straumurinn.`, w: 640, h: 330,
      breytur: [{ k: "m", n: r`Tregða \(m = L\)`, min: 0.5, max: 5, step: 0.5, v: 1 }, { k: "c", n: r`Viðnám \(c = R\)`, min: 0, max: 10, step: 0.5, v: 1 }, { k: "k", n: r`Stífni \(k = 1/C\)`, min: 1, max: 20, step: 1, v: 4 }, { k: "f", n: r`Áreynsla \(f = v\)`, min: 1, max: 10, step: 1, v: 4 }],
      tmax: 15, svorun: p => onnur(p.f / p.k, p.c / (2 * Math.sqrt(p.m * p.k)), Math.sqrt(p.k / p.m)),
      teikna: (p, t, y) => { const x = y * Math.min(60, 105 * p.k / p.f), X = 220 + x; return D.veggur(60, 20, 110, "v") + D.veggur(60, 130, 520, "n") + D.gormur(60, 52, X, 52) + (p.c ? D.dempari(60, 100, X, 100) : "") + D.massi(X, 34, 90, 88, "m") + D.or(X + 90, 78, X + 100 + 5 * p.f, 78, "f", { vid: "endi", dx: 14, dy: 14 }) + l(90, 190, 110, 190) + l(90, 310, 430, 310) + V(90, 190, 90, 310, "v", { off: -30 }) + (p.c ? Rv(110, 190, 240, 190, "R") : l(110, 190, 240, 190)) + Lv(240, 190, 380, 190, "L") + l(380, 190, 430, 190) + Cv(430, 190, 430, 310, "C") + flaedi([[90, 190], [430, 190], [430, 310], [90, 310]], x, [[69, 225, 111, 275], [150, 178, 200, 202], [280, 172, 340, 196], [410, 238, 450, 262]]) + sula(530, 300, 90, y * p.k / 20, "gormkraftur = v yfir C"); },
      jafna: p => r`\( ${co(p.m, "y''")} ${p.c ? sg(p.c, "y'") : ""} ${sg(p.k, "y")} = ${nf(p.f)} \qquad ${co(p.m, "q''")} ${p.c ? sg(p.c, "q'") : ""} ${sg(p.k, "q")} = ${nf(p.f)} \)`,
      graf: p => ({ yl: "y eða q", yref: p.f / p.k }),
      maelar: p => [{ l: r`\(\omega_n\)`, v: Math.sqrt(p.k / p.m), u: "rad/s" }, { l: r`\(\xi\)`, v: p.c / (2 * Math.sqrt(p.m * p.k)) }, { l: "Lokagildi", v: p.f / p.k }],
      verkefni: [
        { q: "Fáðu lokagildið 2.", ok: p => Math.abs(p.f / p.k - 2) < 1e-9, ut: r`Gormur: \(y_\infty = \frac{f}{k}\). Þéttir: \(q_\infty = C\,v\). Sama reikningsdæmi.` },
        { q: "Gerðu rásina hægari án þess að breyta lokagildinu eða dempuninni c. Náttúrulega tíðnin á að vera undir 1 rad/s og lokagildið áfram 2.", ok: p => Math.sqrt(p.k / p.m) < 1 - 1e-9 && Math.abs(p.f / p.k - 2) < 1e-9, ut: "Meiri massi eða stærri spóla. Tregðan hægir á án þess að færa lokastöðuna." }
      ] },
    { t: "spurn", q: "Í hvaða kerfi er hliðstæða spólunnar ekki til?", o: ["Varmakerfi", "Vökvakerfi", "Snúningskerfi", "Loftkerfi"], a: 0, ut: "Varmi hefur enga tregðu. Varmakerfi er bara byggt úr varmarýmd og varmaviðnámi.", ov: { 1: "Vatn í langri pípu er þungt og heldur áfram að renna. Það er vökvatregða.", 2: "Þar er hverfitregðan hliðstæða spólunnar.", 3: "Loft hefur massa og þar með lofttregðu." } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \omega_n = \frac{1}{\sqrt{LC}} \]\[ \xi = \frac{R}{2}\sqrt{\frac{C}{L}} \]<p>\(L \leftrightarrow m \leftrightarrow I\)<br>\(R \leftrightarrow c\)<br>\(\frac{1}{C} \leftrightarrow k\)<br>\(v \leftrightarrow f \leftrightarrow \tau\)<br>\(i \leftrightarrow y' \leftrightarrow \omega\)</p>`, gen: [
      { id: "rlc", n: "RLC", make() { const [L, C, w] = P([[1, 100, 100], [0.5, 50, 200], [0.4, 10, 500], [0.25, 4, 1000], [2, 50, 100], [1, 1, 1000], [0.1, 10, 1000]]), z = P([0.05, 0.1, 0.2, 0.5, 0.8, 1, 1.5]), Ro = 2 * L * w * z; return { t: "Hversu dempuð er rásin?", s: `\\(R = ${nf(Ro)}\\) Ω, \\(L = ${nf(L)}\\) H og \\(C = ${C}\\) µF eru í röð. Finndu náttúrulega tíðni og dempunarhlutfall og segðu til um hegðunina.`, mynd: mRLC(nf(Ro) + " Ω", nf(L) + " H", C + " µF"), f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: z }], mc: { q: "Fer úttakið yfir lokagildið við þrep?", o: ["Já", "Nei"], a: z < 1 ? 0 : 1 }, h: [r`\(\omega_n = \frac{1}{\sqrt{LC}}\). Mundu að µF er \(10^{-6}\) F.`, r`\(\xi = \frac{R}{2 L \omega_n}\). Yfirskot verður bara ef \(\xi < 1\).`], sol: [r`\(LC = ${nf(L * C * 1e-6)}\), svo \(\omega_n = ${w}\) rad/s.`, r`\(\xi = \frac{${nf(Ro)}}{2 \cdot ${nf(L)} \cdot ${w}} = ${nf(z)}\).`, z < 1 ? r`\(\xi < 1\), svo rásin fer yfir lokagildið og sveiflast.` : r`\(\xi \ge 1\), svo rásin fer aldrei yfir lokagildið.`], pl: { f: onnur(1, z, w / 1000), xmax: 1000 / w * 25, yref: 1, yl: "v_C / v", xl: "t [ms]" } }; } },
      { id: "hlid", n: "Hliðstæður", make() { const ks = Object.keys(KERFI), [a, b] = TK.stokka(ks), j = R(0, 4), o = KERFI[b]; return { t: "Hver er hliðstæðan?", s: `Í kerfinu „${a.toLowerCase()}“ gegnir <b>${KERFI[a][j].toLowerCase()}</b> ákveðnu hlutverki. Hvað gegnir sama hlutverki í kerfinu „${b.toLowerCase()}“?`, mc: { q: "Veldu hliðstæðuna.", o, a: j }, h: ["Hvort er þetta eitthvað sem ýtir, eitthvað sem flæðir eða eining í kerfinu?", `Hlutverkið er ${HLUTV[j]}. ${AF[j]}`], sol: [`${KERFI[a][j]} er ${HLUTV[j]}. ${AF[j]}`, `Í hinu kerfinu er það ${o[j].toLowerCase()}.`] }; } },
      { id: "thyda", n: "Þýddu jöfnuna", make() { const m = P([1, 2, 4, 5]), k = P([2, 5, 10, 20, 50]), c = P([1, 2, 3, 6]), F = k * P([0.5, 1, 2]); return { t: "Smíðaðu rafrás sem hermir eftir vél", s: `Massi í gormi fylgir \\(${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(F)}\\). Þú vilt RLC-rás í röð þar sem hleðslan \\(q\\) hegðar sér alveg eins og \\(y\\). Finndu \\(L\\), \\(R\\), \\(C\\) og spennu lindarinnar.`, f: [{ l: r`\(L\)`, a: m, u: "H" }, { l: r`\(R\)`, a: c, u: "Ω" }, { l: r`\(C\)`, a: 1 / k, u: "F" }, { l: r`\(v\)`, a: F, u: "V" }], h: [r`Berðu saman við \(L\,q'' + R\,q' + \frac{1}{C}\,q = v\).`, r`Fjöðurin samsvarar \(\frac{1}{C}\), ekki \(C\).`], sol: [r`\(L = m = ${m}\) H og \(R = c = ${c}\) Ω.`, r`\(\frac{1}{C} = ${k}\), svo \(C = \frac{1}{${k}} = ${nf(1 / k)}\) F. Stíf fjöður er lítill þéttir.`, r`\(v = f = ${nf(F)}\) V.`] }; } }
    ] }
  ]
};

TK.kafli({
  id: "rafrasir", hluti: "li", n: "Rafrásir", stutt: "Frá spennu og straumi að diffurjöfnum fyrir RC, RL og RLC. Lögmál Kirchhoffs, rofar og hliðstæður við önnur kerfi.",
  formulur: [
    { n: "Lögmál Ohms", tex: r`v = R\,i`, ut: "Spenna yfir viðnámi er viðnám sinnum straumur. V, kΩ og mA passa saman." },
    { n: "Afl í viðnámi", tex: r`P = v\,i = R\,i^2 = \frac{v^2}{R}`, ut: "Allt aflið verður að hita." },
    { n: "Raðtengd viðnám", tex: r`R_{eq} = R_1 + R_2`, ut: "Sami straumur í báðum. Gildir líka um raðtengdar spólur og hliðtengda þétta." },
    { n: "Hliðtengd viðnám", tex: r`R_{eq} = \frac{R_1 R_2}{R_1 + R_2}`, ut: "Sama spenna yfir báðum. Gildir líka um hliðtengdar spólur og raðtengda þétta." },
    { n: "Spennudeilir", tex: r`y = \frac{R_2}{R_1 + R_2}\,v`, ut: "Úttakið er yfir viðnáminu í teljaranum." },
    { n: "Þéttir", tex: r`i = C\,v', \quad E = \tfrac{1}{2}C v^2`, ut: "Rof í jafnvægi. Spennan yfir honum getur ekki stokkið." },
    { n: "Spóla", tex: r`v = L\,i', \quad E = \tfrac{1}{2}L i^2`, ut: "Vír í jafnvægi. Straumurinn í henni getur ekki stokkið." },
    { n: "Straumlögmál Kirchhoffs", tex: r`\sum i_{\text{að}} = \sum i_{\text{frá}}`, ut: "Gildir í hverjum hnútpunkti." },
    { n: "Spennulögmál Kirchhoffs", tex: r`v_{\text{lind}} = v_R + v_L + v_C`, ut: "Spenna linda í lykkju er summa spennufalla." },
    { n: "RC-rás", tex: r`G(s) = \frac{1}{RC\,s + 1}, \quad \tau = RC`, ut: "Úttakið er spennan yfir þéttinum." },
    { n: "RL-rás", tex: r`G(s) = \frac{I}{U} = \frac{1/R}{\frac{L}{R}s + 1}, \quad \tau = \frac{L}{R}`, ut: "Úttakið er straumurinn." },
    { n: "Rofi í rás af fyrstu gerð", tex: r`y(t) = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau}`, ut: "Upphafsgildi, lokagildi og tímastuðull duga." },
    { n: "Einingar í Laplace", tex: r`Z_R = R, \quad Z_C = \frac{1}{Cs}, \quad Z_L = Ls`, ut: "Reiknað með þeim eins og viðnámum þegar upphafsgildi eru núll." },
    { n: "RLC-rás", tex: r`v_C'' + \frac{R}{L}v_C' + \frac{1}{LC}v_C = \frac{1}{LC}v`, ut: "Viðnám, spóla og þéttir í röð." },
    { n: "Tíðni og dempun RLC", tex: r`\omega_n = \frac{1}{\sqrt{LC}}, \quad \xi = \frac{R}{2}\sqrt{\frac{C}{L}}`, ut: "Sveifla verður ef dempunarhlutfallið er undir 1." }
  ],
  lexiur: [lex1, lex2, lex3, lex4, lex5, lex6, lex7, lex8]
});
})();
