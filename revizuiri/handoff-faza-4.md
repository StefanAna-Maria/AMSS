# Predarea Fazei 4 către revizuire și finalizare

De la Cristina Simion (Faza 4, verificarea), către evaluatorul verificării și către Ana-Maria
Ștefan, care face revizuirea finală și sinteza în Faza 5.

## 1. Rolul, întrebarea, ce așteptăm și unde se oprește

- Rolul: evaluator al verificării, nu autor.
- Întrebarea: verificările din `04-verificare/` (scenariile `SC-01`–`SC-23`, proprietățile
  `PR-01`–`PR-15`, comparația cu alternativa, efectele schimbărilor `S-01` și `S-03`, răspunsurile la
  `QD-01`–`QD-07`) sunt corecte față de proiectare și față de aplicație? Constatările `CV-01`–`CV-10`
  sunt reale, nu greșeli de citire? Actualizările din fazele 1–3 de pe 03–04.12.2026 spun ce cer
  constatările acceptate?
- Ce așteptăm: o listă de constatări. Fiecare are fișierul, ID-ul și o propunere de decizie
  (acceptată, respinsă cu motiv sau deschisă, cu pasul următor). Constatările intră în jurnalul din
  `revizuiri/`.
- Unde se oprește: evaluatorul nu rescrie fișierele și nu modifică proiectarea. Deciziile pe
  constatările deschise le ia echipa.

## 2. Fișierele și versiunea

| Fișier | Versiunea |
|--------|-----------|
| `04-verificare/*.md`, `04-verificare/model/*` | același commit cu acest rezumat |
| `01-problema/`, `02-domeniu/`, `03-proiectare/`, așa cum au fost verificate | commit-urile `2bda01e`, `ef9515e` și `a772f08` |
| `01-problema/`, `02-domeniu/`, `03-proiectare/`, după actualizările cerute de verificare | commit-urile de la `4e11079` la `f4eba00` (03–04.12.2026) |

Evaluatorul primește acest rezumat, fișierele din `04-verificare/` și fișierele curente din
`01-problema/`, `02-domeniu/` și `03-proiectare/`. Pentru `06-intrebari-deschise.md`, sursa e și
aplicația OCRInvoice a echipei: fișierele din aplicație sunt numite acolo, pentru fiecare regulă.

## 3. Ce e decis, ce e ipoteză și ce e deschis

- Rezultate executate (cu rularea în `04-verificare/model/rezultat-rulare.txt`): `PR-01`–`PR-10`,
  `PR-14` și `PR-15`. `PR-07` pe proiectarea corectată după `CV-01` (partea 1b):
  `04-verificare/model/rezultat-rulare-2026-12-06.txt`.
- Rezultate pe hârtie: scenariile marcate „propus”, `PR-11`–`PR-13`, comparația cu alternativa și
  tabelele de efecte ale lui `S-01` și `S-03`.
- Răspunsuri ale echipei din 29.11.2026, verificate în aplicație: `QD-01`–`QD-07`, `I-08`, `I-09`,
  `I-10` (în `04-verificare/06-intrebari-deschise.md`).
- Decise de echipă:
  - `CV-07`, `CV-09`, `CV-10`: acceptate și trecute în fazele 1–3 pe 03–04.12.2026;
  - `CV-01`: acceptată și trecută în `OP-03` și `TR-08` pe 06.12.2026 (branch-ul `cristina`,
    `36115cc`);
  - `CV-08`: `DP-02` rămâne în proiectare; închisă, pentru că din 01.12.2026 aplicația verifică
    totalul cu suma liniilor și la corectare (commit-ul `0a48ad9` din aplicație).
- Deschise, pentru discuția echipei:
  - `CV-02`: defect, cu o propunere de schimbare în `OP-02`;
  - `CV-03`, `CV-04`, `CV-06`: reguli nestabilite, cu variante;
  - `CV-05`: înlocuirea proprietății din plan cu `PR-01` și `PR-02'`;
  - păstrarea separării `C-02` / `C-04` (din `03-alternativa.md`);
  - varianta `S-01b`, dacă echipa adoptă vreodată `S-01`;
  - `Q-04` (formatul SAGA) și `Q-10` (numărul maxim de categorii, cu decizia propusă `DP-07`);
  - diferențele față de aplicație din `06-intrebari-deschise.md`: o firmă cu un singur utilizator,
    documentul care apare abia la confirmare, lipsa tipului „chitanță”, poza păstrată la ștergere și
    categoria documentului.

## 4. Constrângeri, scenarii, invarianți și criterii

- Constrângeri: verificarea nu alege tehnologii și nu e un prototip al aplicației. Modelul e scris în
  JavaScript doar ca să poată fi rulat, fără dependențe.
- Scenarii: `SC-01`–`SC-23` în `04-verificare/01-scenarii.md`, pornite din `EA-01`–`EA-05` și
  `ED-01`–`ED-08`.
- Invarianți urmăriți: `INV-01`–`INV-07`, cu accent pe `INV-03`, `INV-05` și `INV-07`.
- Criterii de revizuire:
  1. Fiecare scenariu folosește doar operații, tranziții și invarianți care există în `03-proiectare/`,
     cu cifrele din `EA` și `ED`.
  2. Gărzile din `model/model-stari.mjs` spun același lucru ca `OP-01`–`OP-05` și `TR-01`–`TR-10` de
     la commit-ul `a772f08` (partea 1b adaugă precondiția 4 din `OP-03`, după `CV-01`), iar partea 3 spune același lucru ca regulile categoriilor din aplicație.
     Unde modelul simplifică, simplificarea e scrisă în limitele din `02-proprietati.md`.
  3. Fiecare rezultat „executat” se regăsește în `model/rezultat-rulare.txt` sau, pentru partea 1b, în
     `model/rezultat-rulare-2026-12-06.txt`, iar rularea comenzii dă aceleași rezultate (cu altă dată
     și oră).
  4. Fiecare constatare `CV` are sursa, un contraexemplu sau scenariu și e un defect real, nu o
     neînțelegere a textului proiectării.
  5. Comparația cu alternativa folosește criterii legate de cerințe și scenarii, nu preferințe.
  6. Tabelele de efecte ale lui `S-01` și `S-03` nu omit niciun invariant, contract sau componentă
     atinse.
  7. Fiecare rând marcat „făcut” în `06-intrebari-deschise.md` se regăsește în fișierul curent din
     faza respectivă.

## 5. Ce am verificat și ce mai e de făcut

- Am verificat: am rulat modelul pe 29.11.2026 și din nou pe 04.12.2026, cu Node v22.21.1, cu aceleași
  rezultate; pe 06.12.2026 l-am rulat cu partea 1b (corectarea pentru `CV-01`), cu părțile 1–3
  neschimbate și `PR-07` adevărată; am citit în codul aplicației regulile pentru categorii, reduceri, TVA, siguranța
  categoriei, limita de timp și corectarea după confirmare; am verificat în aplicație corectarea
  după confirmare (`CV-08`, după schimbarea din 01.12.2026); am urmărit pe hârtie fiecare
  contraexemplu din model față de textul contractelor; am refăcut calculele din `SC-01`–`SC-23` și din
  tabelul pentru `EA-03` cu `S-01`; am verificat că rândurile marcate „făcut” în
  `06-intrebari-deschise.md` sunt în fișierele de la commit-ul `f4eba00`.
- Nu am verificat: accesul între conturi în model, exportul în model, comportamentul a doi utilizatori
  care lucrează simultan pe același document, alternativa într-un model separat, aplicația în
  execuție pentru celelalte reguli (doar codul ei).
- Mai e de făcut: revizuirea într-o conversație nouă, decizia echipei pe constatările deschise și
  integrarea în sinteza din `README.md` (Faza 5).

## Cererea de revizuire

Se lipește într-o conversație AI nouă, împreună cu fișierele.

> Lucrezi ca evaluator (agent de revizuire) pentru partea „Verificare” a unui dosar de analiză și
> proiectare AMSS despre OCRInvoice. Nu rescrie nimic. Primești fișierele din `01-problema/`,
> `02-domeniu/`, `03-proiectare/`, `04-verificare/` (inclusiv `model/`) și acest rezumat. Verifică
> cele 7 criterii de mai sus. Dacă poți rula modelul, rulează-l și spune ce ai obținut; dacă nu poți,
> spune că nu l-ai rulat. Pentru fiecare constatare scrie fișierul și ID-ul, textul în cauză,
> problema, un scenariu sau un contraexemplu concret și ce propui: acceptare, respingere cu motiv sau
> o întrebare deschisă cu pasul următor. Deosebește un defect de o regulă de funcționare nerezolvată
> și de o îmbunătățire opțională. Nu inventa erori și nu spune că ai verificat ceva ce n-ai putut
> verifica.
