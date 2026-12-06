# Constatările verificării

Ce am găsit verificând proiectarea din [../03-proiectare/](../03-proiectare/), la commit-ul `a772f08`.
Textele citate la „Textul în cauză” sunt cele de atunci. Fiecare constatare are
sursa, un scenariu sau un contraexemplu concret și o propunere. Decizia e a echipei: acceptată,
respinsă cu motiv sau deschisă, cu pasul următor. Ana-Maria le trece în jurnalul din
[../revizuiri/](../revizuiri/) în Faza 5.

Deosebim trei feluri:

- **defect**: proiectarea se contrazice pe sine sau o regulă stabilită;
- **regulă nestabilită**: proiectarea nu spune ce se întâmplă, iar răspunsul îl decide echipa;
- **îmbunătățire**: proiectarea e corectă, dar se poate spune mai clar.

N-am căutat un număr anume de constatări. Pentru ce am verificat și n-a ieșit nimic, vezi
proprietățile adevărate din [02-proprietati.md](02-proprietati.md) (`PR-01`, `PR-03`, `PR-04`,
`PR-05`, `PR-08`).

| ID | Fel | Sursa | Pe scurt | Dovada | Decizia echipei |
|----|-----|-------|----------|--------|-----------------|
| `CV-01` | defect | `OP-03`, `REL-05`, `D-07` | Corectarea poate da unei cheltuieli manuale o a doua linie | `PR-07` (executată), `SC-17` | acceptată; aplicată în `OP-03` și `TR-08` pe 06.12.2026 |
| `CV-02` | defect | `OP-02`, `02-granite-sisteme-externe.md` | Un răspuns OCR întârziat poate fi acceptat în timpul unei reîncercări | `PR-06` (executată), `SC-10` | deschisă |
| `CV-03` | regulă nestabilită | `OP-05`, `DP-03` | Nu se spune unde se ține semnalul pentru un document exportat și apoi șters | `SC-16` | deschisă |
| `CV-04` | regulă nestabilită | `OP-04`, `CN-04` | O confirmare repetată pe un document deja confirmat întoarce eroare | `SC-14` | deschisă |
| `CV-05` | îmbunătățire | planul echipei, Faza 4 | Proprietatea „din Eroare nu se ajunge niciodată în Confirmat” e falsă așa cum e scrisă | `PR-02` (executată) | deschisă |
| `CV-06` | regulă nestabilită | `OP-01`, `02-granite-sisteme-externe.md` | Nu e clar dacă un PDF stricat e respins la încărcare sau ajunge în `Eroare` | `SC-08` | deschisă |
| `CV-07` | defect | `R-04`, `CF-07`, `RD-06`, `INV-04` | Dosarul spune „exact 9 categorii fixe”, dar aplicația are 9 de bază și categorii proprii | aplicația, `SC-18`–`SC-20`, `PR-14`, `PR-15` | acceptată; aplicată în fazele 1–3 pe 03–04.12.2026 |
| `CV-08` | regulă nestabilită | `DP-02`, `OP-03` | La verificare, aplicația nu respecta `DP-02`: la un document scanat confirmat totalul se putea schimba fără liniile lui | aplicația, `SC-23` | acceptată: `DP-02` rămâne în proiectare; închisă, aplicația respectă `DP-02` din 01.12.2026 |
| `CV-09` | defect | `INV-04`, `RD-10`, `OP-04` | Un bon cu reducere (linie negativă) n-ar putea fi confirmat niciodată | `QD-02`, `SC-21` | acceptată; aplicată în `R-06`, `RD-10`, `INV-04`, `OP-03` pe 04.12.2026 |
| `CV-10` | defect | `02-granite-sisteme-externe.md`, `C-03` | Proiectarea spune că o categorie propusă nu e „de verificat”, aplicația o marchează când nu o recunoaște | `QD-07`, `SC-20` | acceptată; aplicată în `C-03`, `02-granite-sisteme-externe.md`, `OP-02` pe 03–04.12.2026 |

Constatările `CV-07`–`CV-10` au apărut după răspunsurile la întrebările deschise, pe 29.11.2026
(vezi [06-intrebari-deschise.md](06-intrebari-deschise.md)). Constatările marcate „deschisă” se
discută în echipă, apoi decizia intră în jurnalul din `revizuiri/` (Faza 5).

## `CV-01`. Cheltuiala manuală cu două linii

- **Textul în cauză:** `OP-03`, „Date de intrare: [...] linii — modificare, adăugare sau eliminare de
  linii”. `REL-05`: „Cheltuiala manuală are exact una”.
- **Problema:** `OP-03` nu deosebește documentul scanat de cheltuiala manuală. Gărzile lui `TR-08`
  verifică `INV-03` și `INV-04`, dar nu numărul de linii.
- **Contraexemplu (din model):** cheltuiala manuală „Parcare”, 10,00 lei; corectare care adaugă o
  linie de 6,20 lei și schimbă totalul la 16,20 lei. Corectarea e acceptată, iar documentul are două
  linii.
- **Consecința:** se pierde avantajul lui `D-07` (o cheltuială manuală e un document cu o linie, deci
  categoria ei e una singură). Formularul de cheltuială manuală (`CF-13`) are o singură categorie,
  dar documentul ar avea două.
- **Propunerea:** o precondiție nouă în `OP-03`: „la o cheltuială manuală nu se adaugă și nu se
  elimină linii”, plus un invariant pe care să-l păzească `C-04`: „o cheltuială manuală are exact o
  linie, iar totalul ei e egal cu suma liniei”.
- **Ce face aplicația:** la corectarea unei cheltuieli manuale schimbă singura linie odată cu
  cheltuiala și nu permite adăugarea de linii (`server/src/routes/documents.ts`). Propunerea aliniază
  proiectarea cu aplicația.
- **Ce s-a făcut:** pe 06.12.2026, `OP-03` a primit precondiția 4 („la o cheltuială manuală nu se
  adaugă și nu se elimină linii”), un caz de eșec nou și o mențiune în datele de intrare; garda lui
  `TR-08` și nota despre cheltuiala manuală din `03-contracte-si-invarianti.md` spun același lucru.
  N-am adăugat un invariant separat: regula e impusă de `OP-03`, singura operație care schimbă liniile
  unui document confirmat. Modelul, rulat din nou cu această gardă (partea 1b,
  `model/rezultat-rulare-2026-12-06.txt`), arată că `PR-07` ține acum pe toate stările atinse.

## `CV-02`. Răspunsul unei încercări vechi

- **Textul în cauză:** `OP-02`, precondiția 1: „Documentul există și se află în starea
  `În procesare`.” Granița OCR: „Răspunsul sosit când documentul nu mai este în `În procesare` este
  ignorat.”
- **Problema:** după o reîncercare (`TR-05`), documentul e din nou în `În procesare`, deci un răspuns
  întârziat al încercării anterioare trece de precondiție.
- **Contraexemplu (din model):** încărcare, trimitere (încercarea 1), timeout, reîncercare
  (încercarea 2), sosește răspunsul încercării 1 și e acceptat. Când vine răspunsul încercării 2, e
  ignorat.
- **Consecința:** pentru aceeași imagine, de obicei mică. Devine importantă dacă cele două răspunsuri
  diferă, de exemplu dacă primul a fost întrerupt și e incomplet, dar nu destul de stricat ca să fie
  respins. Atunci Andrei verifică valorile unei citiri pe care sistemul o declarase eșuată.
- **Propunerea:** fiecare trimitere la OCR primește un număr de încercare, iar `OP-02` are
  precondiția „răspunsul vine din încercarea curentă”. Celelalte răspunsuri sunt ignorate, la fel ca
  răspunsurile sosite după `Eroare`.

## `CV-03`. Semnalul pentru un document exportat și apoi șters

- **Textul în cauză:** `OP-05`, postcondiția 3: „lipsa documentului față de exportul anterior este
  semnalată (`DP-03`)”.
- **Problema:** la corectare, semnalul e marcajul „modificat după export”, pe document. La ștergere,
  documentul dispare definitiv (`RD-11`), cu tot cu marcaje. Proiectarea nu spune cine ține minte că
  exportul din 1 decembrie are un document care nu mai există.
- **Scenariu:** `SC-16`. Radu șterge bonul de 40,00 lei după exportul pe noiembrie. Totalul firmei pe
  noiembrie e 336,18 lei, exportul are 376,18 lei. Ioana nu are de unde afla de diferență.
- **Ce poate decide echipa:**
  1. semnalul se ține pe `Export` („un document din acest export a fost șters”), în `C-06`;
  2. ștergerea unui document exportat e permisă, dar cere o confirmare în plus („Documentul a fost
     deja trimis contabilului”);
  3. semnalul nu se ține, iar postcondiția 3 se scoate din `OP-05`.
  Varianta 1 păstrează `INV-06` (conținutul exportului nu se schimbă, se adaugă doar o informație
  despre el), dar `C-06` primește o dependență nouă de evenimentele din `C-04`.

## `CV-04`. Confirmarea repetată

- **Textul în cauză:** `OP-04`, cazul de eșec: „stare diferită de `De verificat` [...]: confirmarea
  este respinsă.” `CN-04`: „Dacă aceeași salvare pleacă de două ori [...] se creează un singur
  document.”
- **Problema:** `CN-04` ține, pentru că nu apare un al doilea document. Dar a doua cerere de confirmare
  primește o eroare, deși ce a cerut utilizatorul s-a întâmplat.
- **Scenariu:** `SC-14`. Răspunsul la prima confirmare se pierde pe drum, iar aplicația retrimite
  cererea. Andrei vede doar „confirmarea a fost respinsă” și poate crede că bonul nu a fost salvat.
- **Propunerea:** `OP-04` primește aceeași idee ca `OP-01`: dacă documentul e deja `Confirmat`, a doua
  confirmare întoarce succes, fără niciun efect nou (fără alt avertisment de duplicat și fără alt
  calcul al totalurilor). E o decizie a echipei, pentru că schimbă un caz de eșec în succes.
- **Ce face aplicația:** exact asta. O a doua confirmare a aceleiași poze întoarce documentul deja
  salvat, cu succes (`server/src/routes/scans.ts`).

## `CV-05`. Formularea proprietății din plan

- **Textul în cauză:** planul echipei, Faza 4: „din Eroare nu se ajunge niciodată în Confirmat”.
- **Problema:** proprietatea e falsă în proiectare, cu un motiv bun: reîncercarea (`TR-05`, cerută de
  `CF-03`) duce documentul din `Eroare` înapoi în `În procesare`, iar de acolo poate fi confirmat.
- **Contraexemplu (din model):** drumul de 6 pași din `PR-02`.
- **Propunerea:** înlocuim proprietatea cu două care se pot verifica și sunt adevărate: `PR-01` (nicio
  tranziție directă) și `PR-02'` (orice drum trece printr-o citire reușită și printr-o confirmare cu
  toate gărzile). Nu e nevoie de nicio schimbare în proiectare.

## `CV-06`. PDF stricat: la încărcare sau la citire?

- **Textul în cauză:** `OP-01`, caz de eșec: „Format de fișier neacceptat sau corupt: nu se creează
  niciun document.” Granița OCR: „Document ilizibil sau răspuns gol / malformat: [...] Documentul
  trece în `Eroare`.”
- **Problema:** un PDF cu extensia corectă, dar stricat, poate fi „corupt” (respins la încărcare) sau
  „ilizibil” (document în `Eroare`). Proiectarea nu spune care componentă verifică.
- **Consecința:** în primul caz Andrei nu are niciun document. În al doilea are un document în
  `Eroare`, iar reîncercarea nu ajută niciodată, pentru că imaginea-sursă e aceeași și nu se poate
  înlocui (`INV-06`). Trebuie să-l șteargă și să încarce altul.
- **Propunerea:** `C-02` verifică la încărcare doar că fișierul se poate deschide ca imagine sau PDF.
  Tot ce trece de verificarea asta, dar nu poate fi citit, ajunge în `Eroare`. În `Eroare`, mesajul
  deosebește „motorul nu răspunde, încearcă din nou” de „documentul nu se poate citi, încarcă altă
  poză” (`CN-06`).

## `CV-07`. Categoriile nu sunt fixe

- **Textul în cauză:** `R-04`: „Sunt exact 9 categorii, iar fiecare produs are una singură.”
  `02-domeniu/02-concepte-si-relatii.md`, Categoria e o valoare fără identitate pentru că „Lista nu
  se schimbă, iar utilizatorul nu creează categorii”. `INV-04`: „exact una dintre cele 9 categorii”.
- **Problema:** regula e marcată `Stabilit`, dar aplicația are 9 categorii de bază plus categorii
  proprii, pe care utilizatorul le adaugă, le scoate și le reordonează (regulile sunt în
  [06-intrebari-deschise.md](06-intrebari-deschise.md), la `QD-01`).
- **Contraexemplu:** Andrei adaugă categoria „Sală de sport” și pune pe ea abonamentul de 150,00 lei.
  După `INV-04` de la verificare, linia nu are o categorie validă, deci documentul n-ar putea fi confirmat. În
  aplicație e confirmat, iar în statistica lunii apare „Sală de sport: 150,00 lei”.
- **Consecința:** schimbarea atinge cerințele, conceptul de categorie din domeniu, doi invarianți,
  cinci componente și aduce un invariant nou (`INV-07`) și două operații noi (`OP-07`, `OP-08`). Analiza completă e `S-03` în
  [04-schimbarea-cerintei.md](04-schimbarea-cerintei.md).
- **Ce am verificat:** cu regula din aplicație (o categorie folosită nu se scoate), `INV-05` și noul
  `INV-07` țin pe 20 000 de operații (`PR-14`). Fără regula asta, `INV-07` cade la pasul 40 (`PR-15`).
- **Observație despre aplicație:** o categorie de bază ascunsă nu mai e oferită, dar serverul o
  acceptă în continuare dacă i se trimite (`server/src/lib/categories.ts`, `isUsersCategory`). Nu
  strică niciun invariant, dar dacă dosarul scrie „o linie nouă primește doar o categorie
  disponibilă”, aplicația nu verifică regula.
- **Ce s-a făcut:** fazele anterioare au fost actualizate pe 03–04.12.2026, cu acordul autorilor.
  Lista, cu starea fiecărui punct, e în [06-intrebari-deschise.md](06-intrebari-deschise.md),
  secțiunea „Ce s-a actualizat în fazele anterioare”.

## `CV-08`. Corectarea după confirmare, în aplicație

- **Textul în cauză:** `DP-02`: corectarea unui document `Confirmat` e validată atomic, iar dacă
  strică potrivirea totalului e respinsă.
- **Ce făcea aplicația la verificare (codul citit pe 29.11.2026):** la un bon sau o factură scanată
  deja confirmată se corectau doar valorile documentului (magazin, dată, total, categorie, plată,
  notă). Liniile rămâneau cum au fost verificate, iar totalul nou nu era comparat cu suma lor
  (`server/src/routes/documents.ts`). Documentul rămânea confirmat. Rapoartele rămâneau corecte,
  pentru că un document ale cărui linii nu dau totalul e numărat întreg la categoria documentului.
- **Contraexemplu (la verificare):** `SC-23`. Pe bonul din `EA-01` (25,68 lei), Andrei schimbă
  totalul în 28,68 lei. Aplicația accepta, deși liniile făceau tot 25,68 lei. `INV-03` nu mai ținea
  pentru acest document.
- **Decizia echipei:** echipa a spus că proiectarea din Faza 3 e cea corectă. Atunci `DP-02` rămâne
  în dosar, iar diferența era a aplicației, nu a proiectării.
- **Ce face aplicația acum:** din 01.12.2026 (commit-ul `0a48ad9` din aplicație), liniile unui
  document scanat se pot corecta și după confirmare. Serverul verifică totalul cu suma liniilor
  (`checkTotal`, ca la confirmare). Dacă nu se potrivesc, întreaga corectare e respinsă, iar
  documentul rămâne confirmat, cu valorile vechi. E exact `DP-02`. Am verificat comportamentul și în
  aplicație. Constatarea e închisă: aplicația s-a aliniat la proiectare.
- **Observație:** serverul acceptă încă un total nou fără verificare dacă cererea de corectare nu
  trimite liniile (`items`). Aplicația mobilă le trimite mereu când documentul are linii, deci
  utilizatorul nu ajunge în acest caz din interfață, ci doar printr-un apel direct la server.

## `CV-09`. Reducerile

- **Textul în cauză:** `INV-04`: „Fiecare linie a unui document confirmat [...] are sumă `> 0`”.
  `OP-04`, precondiția 4.
- **Problema:** echipa a confirmat că reducerile sunt linii cu sumă negativă (`QD-02`).
- **Contraexemplu:** `SC-21`. Bon cu LAPTE 14,98 lei, PÂINE 4,50 lei și REDUCERE -2,00 lei, total
  17,48 lei. Totalul se potrivește, dar `OP-04` respinge confirmarea din cauza liniei negative. Dacă
  utilizatorul șterge linia de reducere, suma liniilor devine 19,48 lei și nu mai dă totalul. Bonul
  nu poate fi confirmat pe niciun drum.
- **Propunerea:** `INV-04` cere total mai mare decât 0 și permite linii negative la documentele
  scanate. Sumele scrise de mână la cheltuiala manuală rămân mai mari decât 0 (`RD-10`). `INV-05`
  nu se strică (`PR-14`, cu 1 033 de documente cu reducere).
- **Ce s-a făcut:** propunerea a fost trecută în `R-06`, `RD-10`, `INV-04` și în precondiția 3 din
  `OP-03`, pe 04.12.2026.

## `CV-10`. Siguranța categoriei

- **Textul în cauză:** `02-granite-sisteme-externe.md`: „Până la închiderea întrebării `QD-07`,
  categoria propusă nu primește marcajul `de verificat`.”
- **Problema:** `QD-07` e închisă. În aplicație, o categorie pe care motorul o propune, dar care nu e
  a utilizatorului, devine Altele cu siguranța 0,4, deci „de verificat”.
- **Scenariu:** `SC-20`. Motorul propune „Cosmetice” pentru un șampon. Andrei nu are categoria asta.
  Linia primește Altele, iar confirmarea e blocată până când Andrei acceptă Altele sau alege altă
  categorie.
- **Propunerea:** textul din `02-granite-sisteme-externe.md` și `C-03` se schimbă după aplicație.
- **Ce s-a făcut:** `C-03`, normalizarea din `02-granite-sisteme-externe.md` și postcondiția 3 din
  `OP-02` spun acum că o categorie necunoscută devine Altele, „de verificat” (03–04.12.2026).
