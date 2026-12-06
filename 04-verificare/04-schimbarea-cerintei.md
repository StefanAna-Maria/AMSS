# Efectul unei schimbări de cerință asupra proiectării

Faza 1 a urmărit schimbările `S-01` și `S-02` până la cerințe, reguli și exemple
([../01-problema/06-schimbarea-unei-cerinte.md](../01-problema/06-schimbarea-unei-cerinte.md)) și a
lăsat efectul asupra proiectării pentru această etapă. Faza 3 a cerut explicit analiza lui `S-01`
asupra `INV-03`, `INV-05`, `OP-03`, `OP-04` și `OP-06`
([../03-proiectare/05-decizii-proiectare.md](../03-proiectare/05-decizii-proiectare.md), punctul 2).

Am adăugat apoi `S-03`, categoriile proprii: o schimbare reală, găsită la verificare (`CV-07`).
`S-01` și `S-02` sunt analizate pe proiectarea de la commit-ul `a772f08`, care avea 6 invarianți
(`INV-01`–`INV-06`) și 6 contracte (`OP-01`–`OP-06`).

## S-01. Confirmarea permisă și când totalul nu se potrivește

Schimbarea, pe scurt: utilizatorul poate confirma un document chiar dacă suma liniilor nu dă
totalul, cu condiția să accepte explicit diferența.

### Două variante

Faza 1 a observat că `S-01` strică `R-09` și a propus o regulă nouă: diferența acceptată intră la
Altele. Urmărim ambele variante, pentru că efectul asupra proiectării e diferit.

- **S-01a**: fără regulă nouă. Totalul lunii adună totalurile documentelor, categoriile adună liniile.
- **S-01b**: cu regula „diferența acceptată intră la Altele”.

Modelul a verificat `INV-05` în ambele variante, pe 20 000 de operații aleatoare (`PR-09`, `PR-10` în
[02-proprietati.md](02-proprietati.md)): la **S-01a** invariantul cade la prima confirmare cu
diferență, iar la **S-01b** ține.

### Ce se schimbă, element cu element

| Element | S-01a | S-01b | Cât de mare e schimbarea |
|---------|-------|-------|--------------------------|
| `INV-03` | Se slăbește: „un document `Confirmat` are zero marcaje «de verificat» și, fie totalul egal cu suma liniilor, fie o diferență acceptată explicit, egală cu totalul minus suma liniilor” | La fel | Mare: e invariantul central al evidenței |
| `INV-04` | Neschimbat | Neschimbat | - |
| `INV-05` | **Cade.** Totalul lunii și suma pe categorii diferă exact cu suma diferențelor acceptate din luna aceea (`PR-09`) | Se rescrie: „suma pe categorii, cu diferențele acceptate puse la Altele, e egală cu totalul lunii” (`PR-10`) | Mare la S-01a, mediu la S-01b |
| `OP-04` (confirmarea) | Precondiția 5 devine: „totalul se potrivește **sau** utilizatorul a acceptat diferența”. Apare o dată de intrare nouă, acceptarea diferenței | La fel | Mediu |
| `OP-03` (corectarea) | Trebuie decis ce înseamnă `DP-02` pentru un document cu diferență acceptată: o corectare care schimbă diferența e respinsă, cere o nouă acceptare sau o păstrează? Fără decizie, `TR-08` nu mai are gardă clară | La fel | Mediu, cu o întrebare nouă |
| `OP-06` (exportul) | Fișierul trebuie să arate ce documente au diferență acceptată (întrebarea nouă din Faza 1, la `EA-05`). Schema SAGA (`Q-04`) poate să nu aibă un loc pentru ea | La fel. În plus, contabilul trebuie să știe că Altele conține și diferențe, nu doar linii | Mediu, depinde de `Q-04` |
| `C-04` | Păstrează o valoare nouă pe document: diferența acceptată. Argumentul „`C-04` e singura componentă care garantează `INV-03`” rămâne, dar pentru un invariant mai slab | La fel | Mic în structură, mare în justificare |
| `C-05` | Neschimbat, dar totalurile pe categorii nu mai dau totalul lunii, deci ce vede utilizatorul în `CF-15` nu mai adună la 100% | Calculează Altele cu diferențele incluse | Mic ca structură, vizibil pentru utilizator |
| `C-06` | Exportul primește un câmp nou | La fel | Mic, depinde de `Q-04` |
| `C-02`, `C-03`, `C-01` | Neschimbate | Neschimbate | - |
| Tranziții | Niciuna nouă. Se schimbă doar garda lui `TR-07` și a lui `TR-08` | La fel | Mic |
| Tranziții interzise | Rândul „`De verificat` → `Confirmat` cu diferență de sumă” dispare | La fel | Mic |
| `DP-02` | Exemplul din `04-stari-si-tranzitii.md` (corectarea incompletă a DETERGENT, respinsă) nu mai ține automat: aceeași corectare ar putea fi acceptată cu o diferență nouă | La fel | Mediu |
| Alternativa din [03-alternativa.md](03-alternativa.md) | Criteriul 5 trece în favoarea alternativei | La fel | Comparația se reface |

### Exemplu urmărit: `EA-03` cu `S-01`

Dat fiind bonul din `EA-03` (linii 25,68 lei, total 28,68 lei) și 425,68 lei în noiembrie,
când Andrei acceptă diferența de 3,00 lei și confirmă,

| Ce vede Andrei | Proiectarea, fără `S-01` | S-01a | S-01b |
|----------------|---------------------|-------|-------|
| Confirmarea | Blocată | Permisă | Permisă |
| Totalul lui noiembrie | 425,68 lei | 454,36 lei | 454,36 lei |
| Suma pe categorii în noiembrie | 425,68 lei | 451,36 lei | 454,36 lei |
| Altele crește cu | - | 6,20 lei | 9,20 lei |
| `INV-05` | ține | **nu ține**: diferență de 3,00 lei | ține |

### Ce rămâne la fel

Încărcarea, citirea OCR și granița cu motorul OCR (`C-03`), marcajele „de verificat” și pragul,
stările documentului, izolarea între conturi (`INV-02`), imaginea-sursă (`INV-06`) și cheltuiala
manuală (care are mereu totalul egal cu singura linie).

### Concluzie pentru echipă

`S-01` e o schimbare mică în tabelul de tranziții (o gardă), dar mare în invarianți: atinge 2
invarianți (`INV-03`, `INV-05`), 3 contracte (`OP-03`, `OP-04`, `OP-06`), o decizie de proiectare (`DP-02`) și argumentul pentru separarea
ciornei de evidență. Dacă echipa o adoptă vreodată, **S-01b** e varianta care păstrează `R-09` /
`INV-05`, deci o recomandăm față de **S-01a**. Rămân de decis: ce face `DP-02` cu o diferență
acceptată și cum apare diferența în exportul pentru SAGA.

## S-02. Pragul urcă de la 0,8 la 0,9 (comparație)

| Element | Ce se schimbă |
|---------|---------------|
| `C-03` | Valoarea pragului din normalizare (`RD-03`) |
| `OP-02` | Postcondiția 2: „sub 0,9” în loc de „sub 0,8” |
| Restul: `C-01`, `C-02`, `C-04`, `C-05`, `C-06`, `INV-01`–`INV-07`, `OP-01`, `OP-03`–`OP-08`, tranzițiile | Nimic |

Exemplul: la bonul din `EA-01`, plata (0,88) și denumirea DETERGENT (0,89) devin „de verificat”.
Drumul documentului e același (`TR-03`, `TR-06`, `TR-07`), doar că `TR-06` apare de două ori înainte
de confirmare.

Comparația dintre `S-01` și `S-02` arată că granițele din proiectare sunt puse unde trebuie pentru
`S-02` (schimbarea stă într-o singură componentă, cum promite `01-responsabilitati.md`), dar că o
regulă de business ca `R-03` nu are o singură casă: e împărțită între invarianți, contracte, raportare
și export. E normal pentru o regulă centrală, dar trebuie știut înainte de a o schimba.

Stare: analiză pe hârtie. Rezultatele pentru `INV-05` (`PR-09`, `PR-10`) sunt executate în model.

## S-03. Categoriile proprii ale utilizatorului

Spre deosebire de `S-01` și `S-02`, aceasta nu e o schimbare ipotetică. E o cerință care exista deja
în aplicație și pe care dosarul n-o avea (`CV-07`). Regulile ei sunt în
[06-intrebari-deschise.md](06-intrebari-deschise.md), la `QD-01`. Pe scurt: 9 categorii de bază,
plus categorii proprii; utilizatorul le adaugă, le scoate (cele de bază doar se ascund) și le
reordonează; nu le redenumește; o categorie folosită nu se scoate; Altele nu se scoate niciodată;
categoriile sunt ale utilizatorului, aceleași în contul personal și în cel al firmei.

### Ce se schimbă, element cu element

| Element                             | Ce se schimbă                                                                                                                                                                                             | Cât de mare e schimbarea                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Categoria, în domeniu               | Din valoare fără identitate devine concept cu identitate, al unui utilizator (`D-12`, propus)                                                                                                             | Mare: schimbă un concept                                                          |
| `INV-04`                            | „una dintre cele 9” devine „una dintre categoriile utilizatorului”                                                                                                                                        | Mic în text, dar acum depinde de o listă care se schimbă în timp                  |
| `INV-05`                            | Neschimbat ca egalitate. Se calculează pe categoriile utilizatorului                                                                                                                                      | Mic. Modelul arată că ține și cu categorii proprii (`PR-14`)                      |
| `INV-07` (nou)                      | „Orice linie din evidență are o categorie care există pentru utilizatorul ei”                                                                                                                             | Nou. Fără el, o categorie ștearsă ar lăsa linii „orfane” (`PR-15`)                |
| `OP-07` (nou)                       | Adăugarea unei categorii: nume de 1–30 de caractere, diferit de categoriile disponibile, fără să conteze literele mari sau diacriticele. Numele unei categorii de bază ascunse o face din nou disponibilă | Nou                                                                               |
| `OP-08` (nou)                       | Se poate scoate orice categorie în afară de Altele, doar dacă nicio linie a unui document al utilizatorului nu o folosește. O categorie de bază scoasă se ascunde, una proprie se șterge                  | Nou. Precondiția „nu e folosită” păzește `INV-07`                                 |
| Reordonarea                         | Operație simplă, fără invarianți. O lăsăm fără contract                                                                                                                                                   | -                                                                                 |
| `OP-02`                             | Motorul OCR primește lista categoriilor utilizatorului; o categorie necunoscută devine Altele, „de verificat” (`CV-10`)                                                                                   | Mediu                                                                             |
| `OP-03`, `OP-04`, `TR-03`, `TR-09`  | Gărzile verifică „o categorie a utilizatorului” în loc de „una din cele 9”                                                                                                                                | Mic                                                                               |
| `C-03`                              | Primește lista categoriilor la fiecare citire, de la `C-02`                                                                                                                                               | Mic. `C-03` primește lista ca dată de intrare, fără să depindă de altă componentă |
| `C-04`                              | Păstrează categoriile și impune `OP-07`, `OP-08`, `INV-07`                                                                                                                                                | Mediu: o responsabilitate nouă                                                    |
| `C-05`                              | Statistica lunii arată și categoriile proprii                                                                                                                                                             | Mic                                                                               |
| `C-06`                              | Exportul conține nume de categorii proprii. Nu știm dacă SAGA le acceptă (`Q-04`)                                                                                                                         | Necunoscut, depinde de `Q-04`                                                     |
| `C-01`                              | Neschimbat                                                                                                                                                                                                | -                                                                                 |
| `C-02`                              | Cere lista categoriilor de la `C-04` și o dă lui `C-03` (`DP-06`). Nu e o dependență nouă: `C-02` depindea deja de `C-04`                                                                                 | Mic                                                                               |
| Stările și tranzițiile documentului | Neschimbate                                                                                                                                                                                               | -                                                                                 |

### Ce arată modelul

Partea 3 a modelului ([model/model-stari.mjs](model/model-stari.mjs)) rulează 20 000 de operații
aleatoare: adăugare și scoatere de categorii, confirmări (unele cu reduceri), cheltuieli manuale,
schimbări de categorie pe linii, ștergeri de documente.

- Cu regula din aplicație (scoaterea blocată pentru o categorie folosită), `INV-05` și `INV-07` au
  ținut la fiecare pas. Scoaterea a fost blocată de 2 557 de ori (`PR-14`).
- Fără blocare, `INV-07` a căzut la pasul 40: categoria „Proprie-2” a fost ștearsă, deși o linie a
  documentului #10 o folosea (`PR-15`).
- `INV-05` a ținut și fără blocare. Concluzia e neașteptată: regula „o categorie folosită nu se
  scoate” nu păzește egalitatea sumelor, ci faptul că fiecare sumă are o categorie care se poate
  afișa.

### Alternative pentru ce se întâmplă la scoaterea unei categorii folosite

| Varianta | Ce se întâmplă | Avantaj | Dezavantaj |
|----------|----------------|---------|------------|
| **Blocare** (aplicația) | Scoaterea e refuzată cât timp o linie folosește categoria | `INV-07` ține fără nicio operație în plus | Utilizatorul trebuie să mute întâi liniile, una câte una |
| Mutare la Altele | Liniile trec automat la Altele | Scoaterea merge mereu | Schimbă documente confirmate (și poate exportate) fără ca utilizatorul să le atingă, deci încurcă `DP-03` |
| Ștergere logică | Categoria dispare din listă, dar liniile vechi o păstrează | Istoricul rămâne neschimbat | `INV-07` trebuie slăbit: „există sau a existat” |

Blocarea e cea mai simplă variantă care păstrează `INV-07` și nu schimbă documente deja exportate.
E alegerea aplicației și o recomandăm și pentru proiectare.

### Comparația cu `S-01` și `S-02`

| | `S-02` (prag 0,9) | `S-03` (categorii proprii) | `S-01` (confirmare cu diferență) |
|-|-------------------|----------------------------|----------------------------------|
| Concepte din domeniu atinse | 0 | 1 (Categoria) | 0 |
| Invarianți atinși | 0 | 2 (`INV-04`, `INV-05`), plus unul nou | 2 (`INV-03`, `INV-05`) |
| Contracte atinse | 1 (`OP-02`) | 3 (`OP-02`–`OP-04`), plus 2 noi | 3 (`OP-03`, `OP-04`, `OP-06`) |
| Componente atinse | 1 (`C-03`) | 5 (`C-02`–`C-06`) | 3 (`C-04`–`C-06`) |
| Stări și tranziții | neschimbate | doar gărzi | doar gărzi |

`S-03` e cea mai mare dintre cele trei, deși nu atinge deloc drumul documentului. Asta arată că
granițele din proiectare izolează bine schimbările din fluxul documentului (`S-02` stă în `C-03`),
dar nu și o schimbare a unui concept din domeniu, care se vede în toate componentele care îl
folosesc.

Stare: analiză pe hârtie. `PR-14` și `PR-15` sunt executate în model. Schimbările din tabelul de mai
sus au fost făcute în fazele 1–3 pe 03–04.12.2026, cu acordul autorilor; `C-04` a primit categoriile
prin decizia `DP-06`, iar lipsa unei limite pentru numărul de categorii e decizia propusă `DP-07`
(întrebarea `Q-10`).
