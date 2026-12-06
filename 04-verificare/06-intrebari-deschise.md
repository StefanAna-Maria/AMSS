# Întrebările deschise și răspunsurile lor

Faza 3 a lăsat pentru verificare întrebările de domeniu `QD-01`–`QD-07` și formatul SAGA (`Q-04`)
([../03-proiectare/05-decizii-proiectare.md](../03-proiectare/05-decizii-proiectare.md), punctul 3).
Pentru fiecare spunem răspunsul, de unde vine, ce schimbă în proiectare și ce s-a actualizat în
fișierele anterioare.

Sursele răspunsurilor:

- **echipa**: răspunsul dat de echipă pe 29.11.2026, prin Cristina Simion;
- **aplicația**: aplicația OCRInvoice pe care am implementat-o (proiectul de la cursul de Scrum),
  citită în cod pe 29.11.2026. Numim fișierul din aplicație unde se vede regula.

Etichete: un răspuns confirmat de aplicație devine `Stabilit`. Ce rămâne nehotărât rămâne `Întrebare`.

## Pe scurt

| ID      | Întrebarea                                                        | Răspunsul                                                                                                                                                                          | Sursa                | Ce schimbă                                                                                            | Stare        |
| ------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------- | ------------ |
| `QD-01` | Care sunt cele 9 categorii?                                       | Alimente, Restaurante și cafenele, Transport, Casă și utilități, Sănătate, Cumpărături, Timp liber, Educație, Altele. **În plus, utilizatorul își poate adăuga categorii proprii** | echipa,<br>aplicația | `R-04`, `CF-07`, `CF-17` (nouă), `RD-06`, `INV-04`, `INV-07` (nou), `C-02`–`C-06` (schimbarea `S-03`) | închisă      |
| `QD-02` | O linie poate avea sumă negativă?                                 | Da, reducerile au sumă negativă și categoria produsului la care se aplică                                                                                                          | echipa, aplicația    | `INV-04`, `RD-10`, `OP-03`, `OP-04` (`CV-09`)                                                         | închisă      |
| `QD-03` | La factură, liniile sunt cu TVA?                                  | Da. Suma liniei e totalul cu TVA: cantitate × preț unitar + TVA                                                                                                                    | echipa, aplicația    | Nimic în `INV-03`. Linia unei facturi mai ține, informativ, cantitatea, prețul unitar și TVA-ul       | închisă      |
| `QD-04` | Ce valori sunt obligatorii pe tip?                                | Un document scanat are cel puțin o linie. O factură nu are oră. O cheltuială manuală nu are produse afișate                                                                        | echipa, aplicația    | Confirmă precondiția „cel puțin o linie” din `OP-04`. Ora devine opțională la factură                 | închisă      |
| `QD-05` | Un utilizator poate fi în mai multe firme?                        | Nu, în cel mult una                                                                                                                                                                | echipa, aplicația    | `REL-02` trece din `Ipoteză` în `Stabilit`                                                            | închisă      |
| `QD-06` | Ce înseamnă „suma” și „categoria” din `CF-08` la mai multe linii? | Sunt ale fiecărei linii. Linia ține totalul ei (preț unitar × cantitate), iar fiecare linie are categoria ei                                                                       | echipa               | Textul lui `CF-08`                                                                                    | închisă      |
| `QD-07` | Categoria propusă de OCR are siguranță?                           | Da. Dacă motorul propune o categorie care nu e a utilizatorului, linia primește Altele, cu siguranța 0,4, deci „de verificat”                                                      | aplicația            | `C-03`, `02-granite-sisteme-externe.md` (`CV-10`)                                                     | închisă      |
| `Q-04`  | Ce format acceptă SAGA?                                           | Nu știm încă. Partea de export nu a fost lucrată                                                                                                                                   | echipa               | Nimic deocamdată                                                                                      | **deschisă** |

Răspunsuri care confirmă ipoteze din Faza 1:

| ID | Ce confirmă | Sursa |
|----|-------------|-------|
| `I-08` | Pragul e 0,8 și nu se schimbă din setări | aplicația (`shared/src/scan.ts`, `LOW_CONFIDENCE = 0.8`) |
| `I-09` | Limita de timp a citirii e de 5 minute, configurabilă la instalare | aplicația (`server/src/lib/ocr-client.ts`, `OCR_TIMEOUT_MS`, implicit 300 000 ms) |
| `I-10` | Nicio diferență, oricât de mică, nu e tolerată | echipa, aplicația (`shared/src/scan-review.ts`, `checkTotal`, egalitate la ban) |

Odată cu `I-09` stabilită, proprietatea `PR-12` din [02-proprietati.md](02-proprietati.md) e
îndeplinită: un document iese din `În procesare` în cel mult 5 minute.

## Detalii

### `QD-01`. Categoriile

Cele 9 categorii de bază sunt în aplicație, în `shared/src/expense.ts`. Partea a doua a întrebării,
legătura cu regulile RP01–RP04, nu se mai urmărește: regulile dosarului rămân `R-01`–`R-09`, iar
sursa pentru categorii e aplicația.

Răspunsul aduce o schimbare de cerință: `R-04` spune „Sunt exact 9 categorii”, iar aplicația are 9
categorii **de bază**, plus categoriile proprii ale utilizatorului. Regulile din aplicație
(`server/src/routes/categories.ts`, `server/src/lib/categories.ts`):

| Regula | Etichetă |
|--------|----------|
| Utilizatorul poate adăuga categorii proprii, cu un nume de 1–30 de caractere | Stabilit |
| Două categorii nu pot avea același nume. „Sală”, „SALA” și „sala” sunt același nume | Stabilit |
| Poate scoate o categorie de bază (ea doar se ascunde și nu mai e oferită) sau una proprie (se șterge) | Stabilit |
| Nu poate scoate o categorie folosită de vreo linie a unui document al lui | Stabilit |
| Nu poate scoate niciodată Altele, categoria implicită | Stabilit |
| Poate reordona categoriile | Stabilit |
| Categoriile nu se redenumesc | Stabilit |
| Nu există subcategorii | Stabilit |
| Numărul maxim de categorii proprii | Nestabilit în aplicație (nu a fost testat). E întrebarea `Q-10`, cu decizia propusă `DP-07`: fără limită |
| Categoriile sunt ale utilizatorului și sunt aceleași în contul lui personal și în contul firmei | Stabilit |

Efectul asupra proiectării e în [04-schimbarea-cerintei.md](04-schimbarea-cerintei.md), ca `S-03`,
iar constatarea e `CV-07` în [05-constatari.md](05-constatari.md).

### `QD-02`. Reducerile

Pe bon, o reducere e o linie separată, cu sumă negativă și cu categoria produsului la care se aplică.
Aplicația cere motorului OCR exact asta (`server/src/lib/ocr-prompt.ts`) și acceptă o linie negativă
(`shared/src/scan-review.ts`, `parseLineAmount`).

Ce se schimbă:

- `INV-04` spunea, la verificare, „fiecare linie a unui document confirmat [...] are sumă `> 0`”. Un
  bon cu reducere n-ar fi putut fi confirmat niciodată (`SC-21`, `CV-09`). Regula nouă: totalul documentului e mai mare
  decât 0. O linie a unui document scanat poate fi negativă. O sumă scrisă de mână la o cheltuială
  manuală rămâne mai mare decât 0 (`RD-10`);
- precondiția 3 din `OP-03` și precondiția 4 din `OP-04`, care trimit la `INV-04`.

Pe 04.12.2026, regula nouă a fost trecută în `R-06`, `RD-10`, `INV-04` și în precondiția 3 din `OP-03`.

`INV-05` nu se strică: e o egalitate de sume, iar o linie negativă scade categoria ei cu aceeași
sumă cu care scade totalul. Modelul a verificat asta pe 1 033 de documente cu reducere (`PR-14`).

### `QD-03`. TVA la facturi

Pe factură, linia arată totalul cu TVA, iar dedesubt, scrisă cu gri, e defalcarea: cantitate, preț
unitar fără TVA și TVA. În aplicație suma liniei e `cantitate × preț unitar + TVA`
(`server/prisma/schema.prisma`, comentariul de la `DocumentLine`). Deci `RD-04` și `INV-03` rămân
cum sunt: totalul facturii e egal cu suma liniilor, cu TVA. Scenariul e `SC-22`.

### `QD-04`. Valorile obligatorii pe tip

- Un document scanat are cel puțin o linie. Aplicația respinge confirmarea fără linii
  (`validateScannedDocument`). Precondiția din `OP-04` e confirmată.
- O factură nu are oră. Valoarea „ora” e opțională la factură.
- O cheltuială manuală nu are produse afișate. În aplicație, ea are totuși o linie ascunsă, cu aceeași
  denumire, sumă și categorie ca cheltuiala, care se schimbă odată cu ea la corectare
  (`server/src/routes/documents.ts`). Asta e exact decizia `D-07` din domeniu: **D-07 rămâne**, doar
  că linia nu se vede în aplicație.

### `QD-05`. Membru în cel mult o firmă

Confirmat. `REL-02` („zero sau unul”) a trecut din `Ipoteză` în `Stabilit`.

### `QD-06`. Suma și categoria la corectare

Când un bon are două produse la fel, linia ține totalul lor (preț unitar × 2), iar fiecare linie are
categoria ei. `CF-08` spune acum că suma și categoria se corectează pe fiecare linie.

### `QD-07`. Siguranța categoriei

În aplicație, motorul OCR alege categoria dintre categoriile utilizatorului: cele de bază pe care nu
le-a ascuns, plus cele proprii (`server/src/lib/scan-processor.ts`). Dacă numele întors nu e al
niciunei categorii a utilizatorului, linia primește Altele, cu siguranța 0,4
(`server/src/lib/ocr-reading.ts`, `readCategory`). E sub pragul de 0,8, deci categoria e
„de verificat”. La verificare, proiectarea spunea invers: „categoria propusă nu primește marcajul
«de verificat»” (`CV-10`). Textul a fost corectat după aplicație pe 03–04.12.2026.

### `Q-04`. Formatul SAGA

Rămâne deschisă. Partea de export nu a fost lucrată, deci nu avem schema câmpurilor obligatorii.
`OP-06` și `C-06` rămân la nivelul de acum, iar `SC-06` rămâne „propus”.

## Ce s-a actualizat în fazele anterioare

Pe 03–04.12.2026, Cristina Simion a actualizat fișierele din fazele 1–3, cu acordul autorilor, în
commit-uri separate (de la `4e11079` la `f4eba00`). Pe 06.12.2026 s-a adăugat corectarea pentru
`CV-01`, pe branch-ul `cristina` (`36115cc`). Tabelele de mai jos spun ce s-a cerut, din cauza
cărei constatări, și ce s-a făcut. `revizuiri/handoff-faza-1.md` și `handoff-faza-2.md` nu se
modifică: sunt predări făcute la o versiune anume. Exemplele în care „Altele” apare doar ca valoare
(`EA-01`, `ED-05`, `ED-07` etc.) rămân, pentru că Altele rămâne o categorie de bază.

### `01-problema/` (autor: Florențiu Mihai)

| Unde | Ce s-a cerut | Din cauza | Stare |
|------|--------------|-----------|-------|
| `03-cerinte.md`, `CF-07` | Fiecare produs are una dintre cele 9 categorii de bază sau o categorie proprie. Implicit e Altele | `CV-07` | făcut |
| `03-cerinte.md`, tabelul „din jurul nucleului” | Cerință nouă, `CF-17` „Categoriile utilizatorului” | `CV-07` | făcut |
| `03-cerinte.md`, `CF-08` | Suma și categoria se corectează pe linie | `QD-06` | făcut |
| `04-ipoteze-si-intrebari.md`, `R-04` | 9 categorii de bază, plus categorii proprii; fiecare produs are una singură | `CV-07` | făcut; regulile de gestionare au intrat într-o regulă nouă, `R-10` |
| `04-ipoteze-si-intrebari.md`, `R-06` | O linie de reducere a unui document scanat poate fi negativă | `QD-02` | făcut |
| `04-ipoteze-si-intrebari.md`, `I-08`, `I-09`, `I-10` | Confirmate de aplicație (0,8; 5 minute; fără toleranță) | răspunsurile de mai sus | făcut, ca notă sub tabelul de ipoteze |
| `04-ipoteze-si-intrebari.md` | Întrebare nouă `Q-10`: număr maxim de categorii proprii | `QD-01` | făcut |
| `02-limitele-sistemului.md`, rândul „Categorisire” | Utilizatorul își gestionează categoriile; motorul OCR propune din categoriile lui | `CV-07`, `QD-07` | făcut |

### `02-domeniu/` (autor: Andreea Dima)

| Unde | Ce s-a cerut | Din cauza | Stare |
|------|--------------|-----------|-------|
| `01-glosar.md` | Lista celor 9 categorii de bază; termenii „Categorie de bază” și „Categorie proprie” | `QD-01`, `CV-07` | făcut |
| `02-concepte-si-relatii.md` | Categoria trece la „Concepte cu identitate” | `CV-07` | făcut |
| `02-concepte-si-relatii.md`, relațiile | `REL-09` nouă; `REL-02` trece în `Stabilit` | `CV-07`, `QD-05` | făcut |
| `02-concepte-si-relatii.md`, diagrama | Săgeata „Utilizator → Categorie” | `CV-07` | făcut |
| `02-concepte-si-relatii.md`, „Ce valori are un document” | Categoria liniei are siguranță; factura nu are oră; suma liniei e cu TVA, iar o reducere e negativă | `QD-07`, `QD-04`, `QD-03`, `QD-02` | făcut |
| `03-regulile-domeniului.md`, `RD-06`, `RD-10` | Categoriile utilizatorului; excepția pentru reduceri | `CV-07`, `QD-02` | făcut |
| `03-regulile-domeniului.md` | Regulă nouă `RD-14` (o categorie folosită nu se scoate; Altele nu se scoate) | `CV-07`, `PR-15` | făcut |
| `03-regulile-domeniului.md`, întrebările `QD` | `QD-01`–`QD-07` închise, cu trimitere la acest fișier | toate | făcut |
| `04-distinctii-si-alternative.md` | Decizie nouă `D-12` (categoria identificată de sistem, nu de nume) și exemplul `ED-09` | `CV-07` | făcut |

### `03-proiectare/` (autor: Luisa Frincu)

| Unde                                                                                                            | Ce s-a cerut                                                                                                    | Din cauza                 | Stare                                                             |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------- |
| `01-responsabilitati.md`, `C-03`, `C-04`, `C-05`                                                                | `C-04` păstrează categoriile; `C-03` primește lista de la `C-02`; `C-05` lucrează pe categoriile utilizatorului | `CV-07`, `CV-10`          | făcut, cu o justificare nouă (punctul 5)                          |
| `02-granite-sisteme-externe.md`, normalizarea                                                                   | O categorie necunoscută devine Altele, „de verificat”                                                           | `CV-10`                   | făcut                                                             |
| `03-contracte-si-invarianti.md`, `INV-04`, `INV-05`                                                             | Categoriile utilizatorului; totalul mai mare decât 0; reducerile pot fi negative                                | `CV-07`, `CV-09`          | făcut                                                             |
| `03-contracte-si-invarianti.md`                                                                                 | Invariant nou `INV-07`                                                                                          | `CV-07`                   | făcut                                                             |
| `03-contracte-si-invarianti.md`                                                                                 | Contracte noi `OP-07` și `OP-08`                                                                                | `CV-07`                   | făcut                                                             |
| `03-contracte-si-invarianti.md`, `OP-02`, `OP-03`, nota despre cheltuiala manuală                               | Categoria utilizatorului; Altele „de verificat” la citire; reducerile la corectare                              | `CV-07`, `CV-09`, `CV-10` | făcut                                                             |
| `04-stari-si-tranzitii.md`, `TR-09`                                                                             | Categoria utilizatorului în gardă                                                                               | `CV-07`                   | făcut (`TR-03` nu pomenea cele 9 categorii, deci nu s-a schimbat) |
| `05-decizii-proiectare.md`                                                                                      | Punctul 3 închis; decizii noi `DP-06` (categoriile stau în `C-04`) și `DP-07` (fără limită, pentru `Q-10`)      | toate                     | făcut                                                             |
| `03-contracte-si-invarianti.md`, `OP-03` și nota despre cheltuiala manuală; `04-stari-si-tranzitii.md`, `TR-08` | La o cheltuială manuală nu se adaugă și nu se elimină linii                                                     | `CV-01`                   | făcut pe 06.12.2026,                                              |
