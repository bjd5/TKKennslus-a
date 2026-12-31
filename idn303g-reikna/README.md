# Tæknileg kerfi: reiknað skref fyrir skref ✍️

Kennsluvefur á íslensku fyrir lokaprófið í IÐN303G Tæknileg kerfi. Aðaláherslan er á líkanagerð (gormar, tankar, varmi, rafrásir), Laplace og útreikninga, allt frá grunni. Venjuleg HTML, CSS og JavaScript án uppsetningar.

Allt er opið frá byrjun. Framvindan geymist í vafranum (`localStorage`, lykill `idn303g-reikna`).

## Uppbygging

- `index.html` hleður öllu. Listinn milli `<!-- KAFLAR -->` ræður röð kaflanna.
- `js/grunnur.js` er grunnurinn: tölur, stæður sem nemandinn slær inn (`TK.stada`), svörunarföll, Runge-Kutta og teikningar (`TK.D`).
- `js/vidmot.js` er viðmótið: forsíða, lexíur, formúlusíða, blandað próf og allar blokkagerðir.
- `js/kaflar/<kafli>.js` er efnið, ein skrá fyrir hvern kafla.
- `css/style.css` er útlitið. KaTeX kemur úr `../idn303g/vendor/katex/` og Literata úr `../assets/fonts/`.
- `tools/LEIDBEININGAR.md` lýsir því hvernig á að skrifa kafla og `tools/check.js` prófar þá.

| Blokk | Hvað hún gerir |
|---|---|
| `txt` | Kennsla í texta |
| `syni` | Sýnidæmi sem er flett í gegnum, með „Af hverju?“ við skrefin |
| `spurn` | Stutt skilningsspurning |
| `leid` | Leitt dæmi: nemandinn svarar einu skrefi í einu |
| `aefing` | Æfingadæmi með nýjum tölum, vísbendingum og lausn |
| `herma` | Hreyfanlegt líkan með sleðum, grafi og verkefnum |
| `eigid` | Sérsmíðaður gagnvirkur hluti |
| `skrifa` | Skrifæfing með gátlista |

## Prófa og skoða

```sh
node tools/check.js            # allir kaflar, eða t.d. node tools/check.js gormar
python3 -m http.server 8000 --directory ..   # http://localhost:8000/idn303g-reikna/
```

## Heimildir

Efnið er byggt á kennsluheftinu, glærum, sýnidæmum, lausnum og gömlum prófum námskeiðsins. Útreikningar voru endurreiknaðir með tölulegum forritum. Myndbönd námskeiðsins voru ekki notuð.

Vafrapróf: opnaðu síðuna, keyrðu `await import("./tools/vafraprof.js")` í stjórnborði vafrans og svo `await vafraprof()`. Það svarar öllum dæmum rétt og rangt, keyrir hermana og finnur texta sem skarast. Það skrifar í framvinduna í vafranum, svo eyddu lyklinum `idn303g-reikna` á eftir.
