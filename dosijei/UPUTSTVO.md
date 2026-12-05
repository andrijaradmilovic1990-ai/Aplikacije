# Dosijei Svetilišta — uputstvo

**Šta je:** stranica detektivskih slučajeva „Dosijei Svetilišta“. Od 04.12.2026 na vrhu prodaje slučaj 2 „Rukopis“ (2.500 din, pouzećem, formular za porudžbinu), ispod je slučaj 1 „Poslednja tura“ kao izlog („Iz arhive“), a na dnu „Javi mi kad izađe sledeći“.

**Struktura (od 05.12.2026):** sajt ima pet strana sa zajedničkim `stil.css` i `app.js`; meni (marka, Rukopis · Kako se igra · Arhiva · O nama, dugme „Naruči“) i podnožje su ponovljeni u svakoj strani, pa se menjaju u svih pet.
- `index.html` — početna: naslovna sa cenom, „Kako se igra“ u 3 koraka, činjenice, porudžbina (`#naruci`), tri kartice ka ostalim stranama. Na telefonu ~5 ekrana (pre 18).
- `rukopis.html` — prvi papir, foto sobe, šest lica, „Zašto baš ovaj“ (3 stavke).
- `kako-se-igra.html` — koraci, činjenice, česta pitanja (`#pitanja`; poštarina 300–500 din).
- `arhiva.html` — ceo slučaj 1 sa glasom i prijavom „Javi mi kad izađe“.
- `o-nama.html` — kratko o autoru i mesto za audio intervju (USKORO).

**Adresa:** https://dosijei-app.andrija-radmilovic1990.workers.dev — worker `dosijei-app` prenosi `/Aplikacije/dosijei/` sa Pages. Na github.io stranica preusmerava na tu adresu (osim sa `?proba`).

**Prijave:** formular šalje `POST /prijava` `{kontakt}` (mejl ili Instagram; skriveno polje `adresa2` je zamka za botove). Worker proveri unos i upiše ga u Durable Object `Lista` (binding `LISTA`). Isti kontakt se ne upisuje dvaput, a jedna IP adresa može najviše 5 prijava na sat. Spisak: `GET /lista` sa zaglavljem `x-kljuc` (secret `KLJUC` na workeru). **Kontakti nikad ne idu u ovaj repo.** Kod workera je u privatnom repou helena-sistem (`primena/workeri/dosijei-app.js`).

**Porudžbine (od 04.12.2026):** formular šalje `POST /porudzbina` `{ime, telefon, ulica, mesto, kom 1–5, mejl?, napomena?}` (zamka `adresa2`; najviše 3 po IP na sat). Worker proveri unos, upiše porudžbinu u `Lista` (ključ `p:00001`…) i preko service bindinga `STRAZAR` (helena-strazar) doda red u OBAVEZE samo sa imenom, mestom i brojem komada, pa Andrija dobije podsetnik. Ceo spisak sa adresama: `/pregled` (traži ključ `KLJUC`, pamti ga u telefonu; status nova/poslato/plaćeno/otkazano menja se iz padajućeg menija). API: `GET /porudzbine`, `POST /status {br, status}`, oba sa `x-kljuc`. **Adrese i telefoni kupaca nikad ne idu u ovaj repo.** Slike za „Rukopis“ su `slike/r-*.webp` (samo fascikla: pisaća mašina, radna soba, šest lica).

**Sadržaj slučaja 1 (od 29.11.2026):** stranica je izlog slučaja 1 „Poslednja tura“, i to SAMO materijala iz fascikle (ono što igrač dobija na početku): pismo inspektora (skraćeno), fotografije 1, 7 i 8, šest kartona lica (bez telefona i adresa), novinski isečak. Ništa iz koverti, tragova ni rešenja. Slike su u `dosijei/slike/` (webp, smanjene iz `foto/` slučaja; generisane u Gemini-ju/ChatGPT-u). `slike/glas-ranko.mp3` je Andrijin glas (Ranko ostavlja poruku, ~22 s; druga verzija 29.11. uveče), snimljen telefonom, pa očišćen od šuma (noisereduce po prve 2 s), propušten kroz telefonsku liniju (300–3400 Hz, kompresija, loudnorm −17 LUFS) i dopunjen tihim šumom i bipovima.

**Test:** lokalno `wrangler dev` sa `IZVOR=http://localhost:8765`, `KLJUC=test123` i Durable Object-om `Lista` (migracija `new_sqlite_classes`), Pages iz foldera sa simlinkom `Aplikacije` → koren repoa (`python3 -m http.server 8765`). Provera u Chromium-u (Pixel 7 i računar): preusmerenje, sve slike učitane, plejer (pusti, napredak, pauza), bez horizontalnog skrola, greška za loš unos, upis, pamćenje posle osvežavanja, spisak, bez JS grešaka.
