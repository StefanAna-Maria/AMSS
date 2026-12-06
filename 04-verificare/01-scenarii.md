# Scenarii normale și excepționale

Fiecare scenariu urmărește proiectarea din [../03-proiectare/](../03-proiectare/) pe un caz concret:
ce operații (`OP`) și tranziții (`TR`) se folosesc, ce invarianți (`INV`) trebuie să țină și ce
rezultat așteptăm. Pornim de la exemplele `EA-01`–`EA-05` și `ED-01`–`ED-08` și păstrăm aceleași
cifre.

Starea fiecărui scenariu:

- **propus**: l-am urmărit pe hârtie, pas cu pas, față de contracte și tabelul de tranziții. Nu e o
  execuție.
- **executat în model**: drumul de stări a fost parcurs de modelul din [model/](model/), iar
  rezultatul real e în [model/rezultat-rulare.txt](model/rezultat-rulare.txt). Partea 1 a modelului
  (un singur document) nu urmărește sumele pe categorii, magazinul sau ora, deci cifrele din scenarii
  rămân verificate pe hârtie.

Scenariile, numele și sumele sunt pregătite de noi pentru exemplu.

## Pe scurt

| ID      | Scenariu                                                     | Tip         | Tranziții                          | Rezultat                                                                  | Stare                                       |
| ------- | ------------------------------------------------------------ | ----------- | ---------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------- |
| `SC-01` | Bon citit clar, confirmat                                    | normal      | `TR-01`, `TR-02`, `TR-03`, `TR-07` | conform                                                                   | executat în model (`PR-03`)                 |
| `SC-02` | Valoare nesigură acceptată fără schimbare                    | normal      | `TR-06`, `TR-07`                   | conform                                                                   | executat în model (`PR-03`)                 |
| `SC-03` | Totalul nu se potrivește, corectat înainte de confirmare     | normal      | `TR-06`, `TR-07`                   | conform                                                                   | executat în model (`PR-04`)                 |
| `SC-04` | Cheltuială manuală                                           | normal      | `TR-09`                            | conform                                                                   | executat în model (`PR-03`)                 |
| `SC-05` | Corectare validă după confirmare                             | normal      | `TR-08`                            | conform                                                                   | executat în model (`PR-04`)                 |
| `SC-06` | Exportul lunii pentru contabil                               | normal      | `OP-06`                            | conform                                                                   | propus                                      |
| `SC-07` | Timeout la citire                                            | excepțional | `TR-04`, `TR-05`                   | conform                                                                   | executat în model (`PR-02`)                 |
| `SC-08` | Fișier invalid                                               | excepțional | niciuna (`OP-01` eșuează)          | conform, cu o neclaritate                                                 | propus                                      |
| `SC-09` | Motorul OCR indisponibil                                     | excepțional | `TR-04`                            | conform                                                                   | executat în model (`PR-01`)                 |
| `SC-10` | Răspuns OCR tardiv după o reîncercare                        | excepțional | `TR-04`, `TR-05`, `TR-03`          | **neconform** (`CV-02`)                                                   | executat în model (`PR-06`)                 |
| `SC-11` | Corectare după confirmare care strică totalul                | excepțional | niciuna (`OP-03` respinsă)         | conform                                                                   | executat în model (`PR-04`, `PR-05`)        |
| `SC-12` | Corectare după export                                        | excepțional | `TR-08`                            | conform                                                                   | propus                                      |
| `SC-13` | Ștergere în timpul citirii                                   | excepțional | `TR-10` respinsă, apoi permisă     | conform                                                                   | executat în model                           |
| `SC-14` | Dublă apăsare la încărcare și la confirmare                  | excepțional | `OP-01`, `OP-04`                   | conform la încărcare, **neclar** la confirmare (`CV-04`)                  | propus                                      |
| `SC-15` | Acces la documentul altui cont                               | excepțional | niciuna                            | conform                                                                   | propus                                      |
| `SC-16` | Ștergerea unui document deja exportat                        | excepțional | `TR-10`                            | **neclar** (`CV-03`)                                                      | propus                                      |
| `SC-17` | Corectarea unei cheltuieli manuale cu o linie nouă           | excepțional | `TR-08`                            | neconform la verificare, conform după corectarea din 06.12.2026 (`CV-01`) | executat în model (`PR-07`)                 |
| `SC-18` | Scoaterea unei categorii folosite                            | excepțional | niciuna (`OP-08` respinsă)         | conform cu aplicația                                                      | executat în model (`PR-14`)                 |
| `SC-19` | Categorie proprie nouă și categorie de bază ascunsă          | normal      | `OP-07`, `OP-08`, `TR-03`          | conform cu aplicația                                                      | executat în model (`PR-14`)                 |
| `SC-20` | Motorul OCR propune o categorie pe care utilizatorul n-o are | excepțional | `TR-03`, `TR-06`                   | neconform la verificare, conform după corectarea din 04.12.2026 (`CV-10`) | propus                                      |
| `SC-21` | Bon cu reducere                                              | normal      | `TR-03`, `TR-07`                   | neconform la verificare, conform după corectarea din 04.12.2026 (`CV-09`) | propus; sumele, executat în model (`PR-14`) |
| `SC-22` | Factură cu TVA                                               | normal      | `TR-03`, `TR-07`                   | conform                                                                   | propus                                      |
| `SC-23` | Schimbarea totalului pe un bon confirmat, în aplicație       | excepțional | `TR-08`                            | neconform în aplicație la verificare, conform din 01.12.2026 (`CV-08`)    | propus                                      |

Scenariile `SC-01`–`SC-17` au fost scrise pe proiectarea de la commit-ul `a772f08`. Scenariile
`SC-18`–`SC-23` au fost adăugate pe 29.11.2026, după răspunsurile din
[06-intrebari-deschise.md](06-intrebari-deschise.md). Coloana „Rezultat” spune ce a ieșit la
verificare; unde proiectarea a fost corectată între timp, scrie și asta. Constatările `CV-01`–`CV-10` sunt în [05-constatari.md](05-constatari.md).

## Scenarii normale

### SC-01. Bon citit clar, confirmat (`EA-01`)

Dat fiind că Andrei e în contul lui personal și a cheltuit 400,00 lei în noiembrie 2026,
când fotografiază bonul de la MINIMARKET LUNA SRL și motorul OCR întoarce valorile din `EA-01`,
toate cu siguranța de cel puțin 0,8,
atunci:

1. `OP-01` creează documentul în `Încărcat`, în `C-02`, cu imaginea-sursă atașată (`TR-01`);
2. `C-02` îl trimite la `C-03` și documentul trece în `În procesare` (`TR-02`);
3. `OP-02` reușește: nicio valoare nu primește „de verificat”, suma liniilor e 25,68 lei, diferența
   e 0, documentul trece în `De verificat` (`TR-03`);
4. `OP-04` are toate precondițiile îndeplinite și documentul trece în `Confirmat` (`TR-07`). Intră
   în evidență, în `C-04`;
5. totalul lunii devine 425,68 lei, Alimente crește cu 19,48 lei, Altele cu 6,20 lei. Cele două
   creșteri adunate dau 25,68 lei, deci `INV-05` ține.

Ce observăm: documentul trece prin `De verificat` chiar dacă nu are nimic de verificat. Numele
stării poate induce în eroare, dar comportamentul e corect: utilizatorul confirmă explicit (`CF-06`).

Stare: executat în model (drumul de stări). Sumele pe categorii: verificate pe hârtie.

### SC-02. Valoare nesigură acceptată fără schimbare (`EA-02`, `P-04`)

Dat fiind bonul din `EA-01`, dar cu ora citită 12:40, cu siguranța 0,62,
când se termină citirea și Andrei, care știe că ora e corectă, o acceptă așa cum e,
atunci:

1. după `TR-03` documentul are un marcaj „de verificat” (ora), iar `OP-04` e blocată, deși totalul
   se potrivește;
2. `OP-03` cu ora în lista câmpurilor acceptate: valoarea curentă rămâne 12:40, marcajul devine
   „confirmat” (`TR-06`);
3. `OP-04` e acum permisă (`TR-07`).

Dacă echipa respinge `P-04`, pasul 2 nu există și Andrei trebuie să rescrie 12:40 ca să poată
confirma (`Q-07`).

Stare: executat în model (drumul de stări).

### SC-03. Totalul nu se potrivește, corectat înainte de confirmare (`EA-03`)

Dat fiind bonul din `EA-01`, dar cu totalul citit 28,68 lei,
când se termină citirea,
atunci:

1. după `TR-03`, `diferența = 28,68 - 25,68 = 3,00 lei`, iar `OP-04` e blocată;
2. Andrei corectează DETERGENT de la 6,20 la 9,20 lei (`OP-03`, `TR-06`). Suma liniilor devine
   28,68 lei, iar diferența se recalculează la 0;
3. `OP-04` e permisă (`TR-07`).

Stare: executat în model (drumul de stări și `INV-03` la confirmare).

### SC-04. Cheltuială manuală (`ED-07`)

Dat fiind că e 12 noiembrie 2026 și Andrei a cheltuit 425,68 lei în noiembrie,
când trece de mână „Parcare”, 10,00 lei, 11.11.2026, Altele, numerar,
atunci documentul intră direct în `Confirmat` prin `TR-09`, în `C-04`, fără `C-02` și `C-03`.
Are o linie, totalul e 10,00 lei, deci `INV-03` ține fără nicio verificare OCR. Totalul lunii devine
435,68 lei.

Cu suma 0 sau data 13.11.2026, `TR-09` e respinsă de garda `INV-04`.

Stare: executat în model (drumul de stări).

### SC-05. Corectare validă după confirmare (`DP-02`)

Dat fiind bonul din `SC-01`, confirmat, și totalul lui noiembrie 425,68 lei,
când Andrei trimite, în aceeași operație, DETERGENT = 9,20 lei și Total = 28,68 lei,
atunci `OP-03` pe un document `Confirmat` verifică atomic `INV-03` (28,68 = 14,98 + 4,50 + 9,20) și
`INV-04`, acceptă corectarea (`TR-08`), iar totalul lunii devine 428,68 lei. Marcajele câmpurilor
schimbate devin „corectat”.

Stare: executat în model (`PR-04`: orice corectare acceptată pe `Confirmat` păstrează `INV-03`).

### SC-06. Exportul lunii pentru contabil (`EA-05`, `OP-06`)

Dat fiind situația din `EA-05` (firma Exemplu SRL, trei documente confirmate în noiembrie 2026, de
25,68, 40,00 și 310,50 lei, un bon al firmei rămas în `De verificat` și un bon de 12,00 lei în contul
personal al lui Radu),
când Ioana cere pe 1 decembrie exportul pe noiembrie,
atunci:

1. precondițiile `OP-06` țin: Ioana e membră (`I-04`), contul e de firmă, există documente
   confirmate în noiembrie;
2. `C-06` citește doar din `C-04`, deci bonul din `De verificat` (care e în `C-02`) nu poate apărea,
   iar bonul personal al lui Radu e în alt cont (`INV-02`);
3. exportul are 3 documente, 376,18 lei (25,68 + 40,00 + 310,50), primește momentul generării și nu
   se mai schimbă (`INV-06`). Cele 3 documente primesc marcajul „exportat în 2026-11”.

Stare: propus.

## Scenarii excepționale

### SC-07. Timeout la citire (`I-09`)

Dat fiind că Andrei are 425,68 lei în noiembrie și motorul OCR răspunde mai lent decât limita
stabilită,
când fotografiază un bon nou,
atunci:

1. `TR-01`, `TR-02`, apoi `C-03` oprește așteptarea, iar `OP-02` duce documentul în `Eroare`
   (`TR-04`);
2. imaginea-sursă rămâne păstrată (`INV-06`), evidența nu se schimbă, totalul lunii rămâne 425,68 lei
   (`INV-05`, `CN-03`);
3. Andrei apasă „Încearcă din nou”, documentul revine în `În procesare` (`TR-05`), fără reîncărcarea
   pozei;
4. dacă a doua citire reușește, documentul poate ajunge în `Confirmat` prin `TR-03` și `TR-07`, cu
   aceleași gărzi ca la `SC-01`.

Pasul 4 arată că o reîncercare reușită duce un document din `Eroare` până în `Confirmat`. Modelul a
găsit exact acest drum (`PR-02`). Nu e un defect, dar formularea proprietății din planul echipei
trebuie nuanțată (vezi [02-proprietati.md](02-proprietati.md)).

Cât așteaptă Andrei: cel mult 5 minute, limita de timp din aplicație (`I-09`, vezi
[06-intrebari-deschise.md](06-intrebari-deschise.md)).

Stare: executat în model (drumul de stări).

### SC-08. Fișier invalid

Dat fiind că Andrei e în contul lui,
când încearcă să încarce un fișier `.docx`,
atunci `OP-01` eșuează: formatul nu e imagine sau PDF (`CF-01`), nu se creează niciun document, nu
există nicio stare, iar Andrei primește un mesaj care spune ce formate poate încărca (`CN-06`).

Variantă: un PDF stricat, care are extensia corectă. Contractul `OP-01` spune că un fișier „corupt”
e respins la încărcare, iar granița OCR din `02-granite-sisteme-externe.md` spune că un document
„ilizibil” duce în `Eroare` (`TR-04`). Proiectarea nu spune unde e linia dintre cele două: cine
verifică dacă PDF-ul se poate deschide, `C-02` la încărcare sau `C-03` la citire. Rezultatul pentru
utilizator diferă: în primul caz nu are niciun document, în al doilea are un document în `Eroare`, pe
care trebuie să-l șteargă. Vezi `CV-06`.

Stare: propus.

### SC-09. Motorul OCR indisponibil (`EA-04`)

Dat fiind că motorul OCR e oprit și Andrei are 425,68 lei în noiembrie,
când fotografiază un bon,
atunci `C-03` primește eroare, `OP-02` duce documentul în `Eroare` (`TR-04`), Andrei vede „Documentul
nu a putut fi citit.” și butonul „Încearcă din nou”. Niciun document nu e confirmat, totalul rămâne
425,68 lei. Dacă motorul rămâne oprit, fiecare reîncercare se termină tot în `Eroare`; documentul
rămâne în afara evidenței oricât de multe reîncercări ar fi.

Modelul arată că nu există nicio tranziție directă `Eroare → Confirmat` (`PR-01`).

Stare: executat în model (drumul de stări).

### SC-10. Răspuns OCR tardiv după o reîncercare

Dat fiind un bon trimis la citire (încercarea 1),
când citirea depășește limita de timp, documentul trece în `Eroare`, Andrei apasă „Încearcă din nou”
(încercarea 2), iar răspunsul întârziat al încercării 1 sosește înaintea răspunsului încercării 2,
atunci, după textul lui `OP-02`, răspunsul e acceptat, pentru că documentul e în `În procesare`.
Contractul verifică doar starea, nu și din ce încercare vine răspunsul. Răspunsul încercării 2, care
vine după, e ignorat, pentru că documentul nu mai e în `În procesare`.

Consecința: valorile afișate vin dintr-o cerere pe care sistemul o considerase eșuată. Pentru aceeași
imagine, rezultatul e de obicei același, așa că efectul practic e mic. Dar regula din
`02-granite-sisteme-externe.md` („răspunsul sosit când documentul nu mai este în `În procesare` este
ignorat”) a fost scrisă tocmai ca să nu accepte răspunsuri vechi, iar cazul de mai sus îi scapă.
Vezi `CV-02`.

Stare: executat în model (`PR-06`, contraexemplu în 5 pași).

### SC-11. Corectare după confirmare care strică totalul (`DP-02`)

Dat fiind bonul din `SC-01`, confirmat, și totalul lui noiembrie 425,68 lei,
când Andrei schimbă doar DETERGENT la 9,20 lei, fără să schimbe totalul,
atunci `OP-03` respinge toată operația: suma liniilor ar fi 28,68 lei, totalul 25,68 lei, deci
`INV-03` n-ar mai ține. Documentul rămâne `Confirmat` cu valorile vechi, Andrei vede diferența de
3,00 lei, iar totalul lunii rămâne 425,68 lei. Documentul nu trece în `De verificat` (tranziție
interzisă).

Stare: executat în model (`PR-04`, `PR-05`). Pe toată explorarea, modelul a respins 500 326 de
corectări pe documente `Confirmat` care ar fi stricat `INV-03` sau `INV-04`, iar nicio stare
`Confirmat` atinsă nu încalcă `INV-03`.

### SC-12. Corectare după export (`DP-03`)

Dat fiind exportul din `SC-06`, generat pe 1 decembrie (3 documente, 376,18 lei),
când pe 4 decembrie Ioana corectează pe factura de 310,50 lei o linie cu 10,00 lei mai puțin și
totalul la 300,50 lei, în aceeași operație,
atunci:

1. `OP-03` acceptă corectarea (`TR-08`), pentru că `INV-03` ține;
2. totalul firmei pe noiembrie devine 366,18 lei;
3. exportul din 1 decembrie rămâne cu 376,18 lei (`INV-06`);
4. factura primește marcajul „modificat după export”, iar Ioana știe că trebuie să genereze un export
   nou.

Stare: propus.

### SC-13. Ștergere în timpul citirii

Dat fiind un bon în `În procesare`,
când Andrei încearcă să-l șteargă,
atunci `OP-05` e respinsă și Andrei e rugat să aștepte. După `TR-03` sau `TR-04` ștergerea e permisă
(`TR-10`).

Că Andrei nu așteaptă la nesfârșit se sprijină pe limita de timp din `I-09`: cel mult 5 minute.
Fără ea, un document blocat în `În procesare` nu s-ar mai putea șterge niciodată (`PR-12`).

Stare: executat în model (ștergerea în `În procesare` respinsă de 7 ori, câte o dată pentru fiecare
stare `În procesare` atinsă).

### SC-14. Dublă apăsare la încărcare și la confirmare (`CN-04`)

Dat fiind că Andrei are semnal slab,
când apasă de două ori pe încărcare, cu aceeași `cheie_idempotenta`,
atunci `OP-01` întoarce la a doua cerere documentul deja creat, fără al doilea document (postcondiția
1). Totalurile nu se dublează.

Variantă: aceeași dublă apăsare, pe butonul de confirmare. Prima cerere trece documentul în
`Confirmat`. A doua găsește documentul în `Confirmat`, nu în `De verificat`, iar `OP-04` o respinge
ca eșec. Nu apare un al doilea document, deci `CN-04` ține. Dar dacă răspunsul la prima cerere s-a
pierdut, Andrei vede doar eroarea celei de-a doua și poate crede că bonul nu s-a salvat. Vezi
`CV-04`.

Stare: propus.

### SC-15. Acces la documentul altui cont (`INV-02`)

Dat fiind că Radu are în contul lui personal bonul de 12,00 lei din `EA-05`,
când Ioana, membră a aceleiași firme, cere detaliul acelui document (de exemplu, după identificatorul
lui),
atunci `C-05` verifică accesul prin `C-01`, iar documentul se comportă ca și cum n-ar exista. Același
rezultat la corectare (`OP-03`), ștergere (`OP-05`) și confirmare (`OP-04`): fiecare contract are
accesul ca primă precondiție.

Stare: propus. Modelul nu urmărește accesul.

### SC-16. Ștergerea unui document deja exportat

Dat fiind exportul din `SC-06`,
când pe 4 decembrie Radu șterge bonul de 40,00 lei al firmei,
atunci documentul dispare din evidență (`TR-10`), totalul firmei pe noiembrie devine 336,18 lei, iar
exportul din 1 decembrie rămâne cu 376,18 lei (`INV-06`).

`OP-05` spune că „lipsa documentului față de exportul anterior este semnalată (`DP-03`)”. La
corectare, semnalul e marcajul „modificat după export”, pus pe document. La ștergere documentul nu
mai există, deci nu are pe ce să stea marcajul. Proiectarea nu spune cine ține minte semnalul și unde
îl vede Ioana. Vezi `CV-03`.

Stare: propus.

### SC-17. Corectarea unei cheltuieli manuale cu o linie nouă

Dat fiind cheltuiala manuală „Parcare” din `SC-04`, de 10,00 lei,
când Andrei o corectează și, în aceeași operație, adaugă o linie de 6,20 lei și schimbă totalul la
16,20 lei,
atunci, la verificare, `OP-03` o accepta: datele de intrare permiteau „adăugare sau eliminare de
linii”, iar gărzile (`INV-03`, `INV-04`) țineau. Cheltuiala manuală ajungea la două linii, deși
`D-07` și `REL-05` spun că are exact una.

După corectarea din 06.12.2026 (`OP-03`, precondiția 4), corectarea e respinsă, iar cheltuiala
rămâne cu o linie de 10,00 lei. La fel face și aplicația.

Stare: executat în model (`PR-07`, contraexemplu în 2 pași, pe proiectarea de la `a772f08`; pe
proiectarea corectată, corectarea e respinsă, partea 1b din rularea din 06.12.2026). Vezi
`CV-01`.

## Scenarii cu categorii, reduceri și TVA

Regulile de aici vin din aplicație și din răspunsurile echipei
([06-intrebari-deschise.md](06-intrebari-deschise.md)).

### SC-18. Scoaterea unei categorii folosite

Dat fiind că Andrei a creat categoria „Sală de sport” și are în noiembrie un abonament confirmat de
150,00 lei pe ea,
când încearcă să scoată categoria,
atunci `OP-08` o refuză: o linie din evidență o folosește. Andrei află câte documente o folosesc. Dacă
mută întâi abonamentul la Altele (`OP-03`, `TR-08`), scoaterea e permisă. Totalul lui noiembrie nu
se schimbă în niciun pas.

La fel pentru o categorie de bază: Educație nu se poate ascunde cât timp o linie o folosește. Altele
nu se poate scoate niciodată.

Stare: executat în model (`PR-14`: 2 557 de scoateri blocate, fără nicio linie orfană).

### SC-19. Categorie proprie nouă și categorie de bază ascunsă

Dat fiind că Andrei nu are nicio linie pe Educație,
când ascunde Educație și adaugă „Sală de sport”, apoi fotografiază un bon,
atunci:

1. `OP-07` respinge numele „sală de sport”, „SALA DE SPORT” sau „Sala de sport” scris a doua oară:
   e același nume;
2. la citire, motorul OCR primește lista lui Andrei: cele 8 categorii de bază rămase, plus „Sală de
   sport”. Educație nu mai e propusă;
3. o linie confirmată mai demult pe Educație ar fi rămas pe Educație. De aceea `INV-07` spune „există
   pentru utilizator”, nu „e oferită acum”: o categorie de bază ascunsă există în continuare.

Stare: executat în model (`PR-14`).

### SC-20. Motorul OCR propune o categorie pe care utilizatorul n-o are

Dat fiind că Andrei are doar cele 9 categorii de bază,
când motorul OCR întoarce pentru linia „ȘAMPON” categoria „Cosmetice”,
atunci în aplicație linia primește Altele, cu siguranța 0,4, deci „de verificat”, iar confirmarea e
blocată până când Andrei o acceptă sau alege Cumpărături.

La verificare, proiectarea spunea că o categorie propusă nu e niciodată „de verificat”, deci linia ar
fi ajuns la Altele fără să-l întrebe nimeni pe Andrei. Pe 04.12.2026, `02-granite-sisteme-externe.md`
și postcondiția 3 din `OP-02` au fost corectate după aplicație. Vezi `CV-10`.

Stare: propus.

### SC-21. Bon cu reducere

Dat fiind un bon cu LAPTE 1,5% 14,98 lei (Alimente), PÂINE 4,50 lei (Alimente) și REDUCERE -2,00 lei
(Alimente), cu totalul 17,48 lei, și 425,68 lei în noiembrie,
când se termină citirea,
atunci suma liniilor e 14,98 + 4,50 - 2,00 = 17,48 lei, egală cu totalul.

- Cu `INV-04` de la verificare („fiecare linie are sumă `> 0`”), `OP-04` respinge confirmarea din cauza liniei
  de reducere. Dacă Andrei șterge linia, suma devine 19,48 lei și nu mai dă totalul. Bonul nu poate fi
  confirmat pe niciun drum. Vezi `CV-09`.
- Cu regula din aplicație, trecută în `INV-04` pe 04.12.2026 (totalul mai mare decât 0, liniile de
  reducere pot fi negative), bonul se confirmă. Totalul lunii devine 443,16 lei, iar Alimente crește cu 17,48 lei, la fel ca totalul.

Stare: propus. Egalitatea dintre total și categorii la documente cu reducere: executat în model
(`PR-14`, 1 033 de documente cu reducere).

### SC-22. Factură cu TVA

Dat fiind o factură de la BIROTICA SRL, fără oră, cu o linie „Hârtie A4”: cantitate 2, preț unitar
25,00 lei fără TVA, TVA 9,50 lei, iar totalul facturii 59,50 lei,
când se termină citirea,
atunci suma liniei e 2 × 25,00 + 9,50 = 59,50 lei, cu TVA, egală cu totalul. `INV-03` ține fără
niciun caz special pentru TVA (`QD-03`). Lipsa orei nu blochează confirmarea (`QD-04`).

Stare: propus.

### SC-23. Schimbarea totalului pe un bon confirmat, în aplicație

Dat fiind bonul din `SC-01`, confirmat (25,68 lei),
când Andrei schimbă doar totalul în 28,68 lei,
atunci:

- după proiectare (`DP-02`), corectarea e respinsă: suma liniilor ar rămâne 25,68 lei (`SC-11`);
- în aplicație, la verificare (codul citit pe 29.11.2026), corectarea era acceptată. Liniile unui
  bon scanat nu se mai puteau corecta după confirmare, așa că bonul rămânea cu linii de 25,68 lei și
  total de 28,68 lei. În statistică, bonul era numărat întreg, cu 28,68 lei, la categoria
  documentului (Alimente, cea propusă la confirmare), deci totalul lunii și suma pe categorii rămâneau
  egale, dar `INV-03` nu mai ținea;
- în aplicație, din 01.12.2026 (commit-ul `0a48ad9` din aplicație), liniile se pot corecta și după
  confirmare, iar serverul verifică totalul cu suma liniilor (`checkTotal`, ca la confirmare). Dacă
  nu se potrivesc, corectarea e respinsă și bonul rămâne confirmat, cu valorile vechi. E
  comportamentul din `DP-02`.

Echipa a ales proiectarea din Faza 3, iar aplicația s-a aliniat între timp la ea. Vezi `CV-08`.

Stare: propus (comportamentul aplicației citit în cod, nerulat; după 01.12.2026, confirmat și în
aplicație de Cristina Simion).
