# Leiðbeiningar fyrir kaflahöfunda

Vefurinn kennir algjörum byrjanda að **reikna** í IÐN303G Tæknileg kerfi. Fyrirmynd að gæðum og rithætti: `js/kaflar/gormar.js` (lexían „Fyrsta jafnan“). Lestu hana, `js/grunnur.js` (öll `TK`-föll og teiknisafnið `D`) og blokkagerðirnar í `js/vidmot.js` áður en þú skrifar.

## Kennslan
- Nemandinn kann ekkert fyrir. Hvert hugtak er útskýrt á mannamáli áður en það er notað. Notaðu `[[orð|útskýring]]` fyrir smáskýringar.
- **Líkanagerð og útreikningar eru aðalatriðið.** Sýndu hvert einasta algebruskref. Aldrei „auðséð er“ eða „eftir einföldun fæst“. Segðu hvað er gert við báðar hliðar jöfnunnar.
- Hver lexía: stutt kennsla (`txt`) → sýnidæmi með „Af hverju?“ (`syni`) → spurning (`spurn`) → leitt dæmi þar sem nemandinn setur upp jöfnuna (`leid`) → æfingar (`aefing`) með nýjum tölum. Hreyfanlegt líkan (`herma`) minnst einu sinni í kafla þar sem það á við, alltaf með verkefnum (`verkefni`).
- Leitt dæmi í líkanagerð fylgir alltaf sömu uppskrift: hvað er inn/út → hvaða lögmál → liðirnir með formerkjum → jafnan → (Laplace, yfirfærslufall) → tölur → túlkun og einingaathugun.
- Notaðu dæmi úr námsefninu (sýnidæmi, dæmi í hefti, gömul próf) og segðu hvaðan þau eru, t.d. „Dæmi 5.3 í hefti“. Tákn eiga að vera eins og í heftinu. Endursegðu með eigin orðum, ekki afrita texta heftisins. Ekki nefna nöfn kennara.
- Reiknaðu allt sjálf/ur upp á nýtt (python með numpy/scipy/sympy: `/private/tmp/claude-501/s/230204035251/scratchpad/venv/bin/python -I`). Ef handskrifuð lausn er röng eða námunduð: notaðu rétt gildi og láttu verkefnastjóra vita.
- `ov` (svar við röngum kosti) á að leiðrétta misskilninginn, ekki bara segja „rangt“. `h` eru vísbendingar sem þrengjast. `ut` er alltaf til staðar.

## Ritháttur
- Eðlileg, rétt íslenska í 2. persónu, stuttar setningar. Kynhlutlaust þar sem hægt er. Engin þankastrik (—), engin hrós eða upphrópanir, ekkert „einfaldlega“. Tugabrotskomma. Hugtök úr heftinu.
- Stærðfræði í `\( \)` og `\[ \]`, aldrei `$`. Strengir með TeX eru `String.raw`. Í slembidæmum: `nf(x)` fyrir tölur, `co`/`sg` fyrir stuðla og formerki (skoðaðu að engin „1y“ eða „+ −3“ verði til). Einingar utan stærðfræðihams.
- Veldu slembitölur sem gefa þægilega útreikninga og raunhæfar stærðir.

- **Tákn heftisins (bindandi í öllum köflum):** dempunarhlutfall er `\xi` (ξ), aldrei ζ. Náttúruleg tíðni `\omega_n`. Önnur gerð: `G(s) = \frac{K\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2}`, τ = 1/(ξω_n), jafnvægi eftir 4τ, T_p og M_p. Í `stada`-reitum heitir breytan `xi`.

## Teikningar
- Notaðu `D` í hverju dæmi sem lýsir hlut. Texti má ekki skarast við línur eða fara út fyrir viewBox. Merktu með lágvísi: `"q_{inn}"`. Litir aðeins úr CSS-breytum (`--ink --mute --acc --l2 --l3 --red --paper --surf --grid --ok`), svo bæði ljóst og dökkt þema virki.
- Í hermi á `teikna(p, t, v)` að sýna það sem gerist (vatnið hækkar, massinn færist, straumurinn flæðir).

## Reglur
- Skrifaðu **aðeins þínar skrár** í `js/kaflar/`. Ekki breyta grunnur.js, vidmot.js, css eða index.html. Vanti þig eitthvað: leystu það í þinni skrá (t.d. `eigid`-blokk) og láttu vita.
- Id kafla er skráarnafnið. `hluti`: st, li, sv, ho eða pr. Kafli er `TK.kafli({id, hluti, n, stutt, formulur, lexiur})`. Heiti lexíu (`n`) mest 22 stafir, 4-8 lexíur í kafla.
- `TK.eins` ber saman stæður með tölum, svo öll jafngild form eru rétt. Afleiður er ekki hægt að slá inn; notaðu `velja`/`mc` fyrir diffurjöfnur og `stada` fyrir s-stæður.
- Ekki git, ekki commit. Bráðabirgðaskrár í `/private/tmp/claude-501/s/230204035251/scratchpad/verk/<kafli>/`.
- Lokapróf á hverri skrá: `node tools/check.js <kafli>` á að skila „Allt í lagi“. Skoðaðu líka teikningarnar þínar (t.d. skrifa svg í skrá og breyta í png með `qlmanage -t -s 900 -o <mappa> <skrá>.svg`; CSS-breytur þurfa þá að vera skilgreindar í svg-inu) og reiknaðu nokkur slembidæmi óháð í python.
