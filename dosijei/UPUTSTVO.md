# Dosijei Svetilišta — uputstvo

**Šta je:** jedna stranica koja najavljuje detektivske slučajeve „Dosijei Svetilišta“ (fascikla, koverte, glas, rešenje) i skuplja kontakte ljudi koje to zanima („Javi mi kad izađe“). Nema prodaje ni cena. Služi da se izmeri interesovanje pre nego što slučajevi krenu u prodaju.

**Adresa:** https://dosijei-app.andrija-radmilovic1990.workers.dev — worker `dosijei-app` prenosi `/Aplikacije/dosijei/` sa Pages. Na github.io stranica preusmerava na tu adresu (osim sa `?proba`).

**Prijave:** formular šalje `POST /prijava` `{kontakt}` (mejl ili Instagram; skriveno polje `adresa2` je zamka za botove). Worker proveri unos i upiše ga u Durable Object `Lista` (binding `LISTA`). Isti kontakt se ne upisuje dvaput, a jedna IP adresa može najviše 5 prijava na sat. Spisak: `GET /lista` sa zaglavljem `x-kljuc` (secret `KLJUC` na workeru). **Kontakti nikad ne idu u ovaj repo.** Kod workera je u privatnom repou helena-sistem (`primena/workeri/dosijei-app.js`).

**Slike:** dosije na vrhu, koraci i telefon su nacrtani (CSS/SVG), bez fotografija. Kad budu prave fotografije kompleta, idu u `dosijei/slike/` (samo slike bez rešenja i tragova).

**Test:** lokalno `wrangler dev` sa `IZVOR=http://localhost:8765`, `KLJUC=test123` i Durable Object-om `Lista` (migracija `new_sqlite_classes`), Pages iz foldera sa simlinkom `Aplikacije` → koren repoa (`python3 -m http.server 8765`). Provera u Chromium-u (Pixel 7 i računar): preusmerenje, bez horizontalnog skrola, greška za loš unos, upis, pamćenje posle osvežavanja, spisak, bez JS grešaka.
