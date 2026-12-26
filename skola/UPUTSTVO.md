# Škola — uputstvo

**Šta je:** aplikacija za samoobrazovanje: 15 oblasti, 77 lekcija (spisak u `KURIKULUM.md`), učenje sa pogađanjem, proverom, prisećanjem i ponavljanjem kartica.

**Adresa za telefon:** https://skola-app.andrija-radmilovic1990.workers.dev (worker `skola-app` prenosi `/Aplikacije/skola/` sa Pages). Proba bez prijave i sa lokalnom bazom: dodati `?proba`.

**Fajlovi:** `index.html` (aplikacija), `lekcije.js` (sav sadržaj + `RED`, redosled učenja), `manifest.json` (id/scope/start_url `/Aplikacije/skola/`), `sw.js`, `KURIKULUM.md` (spisak oblasti i lekcija), `ona.js` (svaki nalog osim vlasnikovog: ženski ili muški rod po izboru pri prvom ulasku, neutralna pitanja, šale posle provera; `ROD`/`ROD_M`, `SALE`/`SALE_M`, `TIHO` = delovi bez šale), `testovi/`.

## Kako uči (ne menjati bez razloga)

- Lekcija: pogodi pre čitanja → delovi sa proverom odmah (odgovori izmešani) → prisećanje bez gledanja → ključne ideje → 2 pitanja za razgovor → 5 kartica u ponavljanje.
- Ponavljanje: kutije 0–5, razmaci 1, 3, 7, 21, 60, 120 dana; promašena kartica se vraća na kraj reda; prvo ponavljanje sutra.
- „Proveri se": svaka završena lekcija, bilo kad i koliko god puta (dugme u spisku oblasti i u pregledu lekcije) — samo pitanja (kuka + provere delova, izmešano), pa rezultat. Ne menja prvi prolaz, kartice ni mesto gde se stalo.
- Početna: prvo ponavljanje, pa sledeća lekcija po `RED`.
- Izvori metoda: probni test pre učenja (Kornell, Hays i Bjork 2009), prisećanje i razmak (Dunlosky i dr. 2013; Roediger i Karpicke), uzastopno ponovno učenje (Rawson i Dunlosky).

## Baza (`skola/` u Budžet bazi)

| putanja | ko piše | šta |
|---|---|---|
| `skola/stanje` | aplikacija | gde je stao `{lekcija, korak}` |
| `skola/lekcije/<id>` | aplikacija | pogodak, provere, prisećanje, odgovori, `zavrseno`, `samoprovera` `{datum, tacno, od}` (poslednja) |
| `skola/kartice/<lekcija>_<i>` | aplikacija | `{kutija, sledece, poslednje, znao}` |
| `skola/dublje/<lekcija>_<deo>` | aplikacija | „Hoću više o ovome" — jedan zapis po delu lekcije (stari zapisi imaju ključ po vremenu; `za_helenu` ih spaja) |
| `skola/primedbe/<ts>` | aplikacija | „Imam primedbu" `{lekcija, deo, tekst, datum}` |
| `skola/za_helenu` | aplikacija | sažetak za asistenta (~2.400 znakova), osvežava se sam |
| `skola/komentari/<id>` | asistent | `{datum, tekst}` — vidi se u aplikaciji |
| `skola_gost/<uid>/…` | aplikacija | svaki drugi nalog: svoj napredak, bez asistenta; `rod` = 'z' ili 'm' |

**Gosti:** svako ko dobije link može „Uđi kao gost", bez naloga. Gost ne dodiruje bazu: napredak je u `localStorage` njegovog uređaja (`skola-gost`, `skola-rod-gost`, `skola-ulaz`). Prijava Google nalogom je samo za naloge koje pravila baze već puštaju. Nov mejl se NE dodaje u korenski spisak pravila, jer taj spisak otvara celu bazu (i Budžet).

## Primedba ili nova lekcija

1. Pročitaj primedbe: `skola/primedbe` u bazi.
2. Izmena u `lekcije.js` (nova oblast dobija sledeći slobodan id da se ne pomeri napredak; mesto u redu priče se podesi u `RED`), pa u `KURIKULUM.md`.
3. Pravila sadržaja: samo osnove, sistematski (pojmovi, podela, redosled), tek onda rasprave; sporne teme sa više strana (svaka prvo kako je vidi pristalica). Lekcija: kuka, 4–5 delova sa proverom, 4–5 ključnih ideja, 5 kartica, 2 pitanja.
4. Testovi (iz korena repoa):
   - `node skola/testovi/struktura.mjs` → „struktura OK"
   - `python3 -m http.server 8766 &` pa `U=http://localhost:8766/skola/?proba PW=$(npm root -g)/playwright node skola/testovi/test-skola.js` → sve PROŠLO
   - `node skola/testovi/test-ona.mjs` → SVE PROŠLO (javi ako izmena u `lekcije.js` pokvari zamenu u `ona.js`)
   - gost: isto na 8767 sa `skola/testovi/test-gost.js`
   - ulaz bez naloga (lažni Firebase, prava baza se ne dira): isto na 8767 sa `skola/testovi/test-ulaz.js`
   - vlasnik (prepoznavanje po SHA-256 otisku mejla; mejl ne stoji u repou): `VLASNIK_EMAIL=<Andrijin mejl> node skola/testovi/test-vlasnik.mjs` → SVE PROŠLO
5. Push na `main`; posle par minuta isti test uživo: `U='https://skola-app.andrija-radmilovic1990.workers.dev/?proba'`.
