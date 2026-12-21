# Jurnalul revizuirilor

Fiecare intrare spune ce a găsit evaluatorul, ce propune el și ce decide echipa. Evaluatorul
propune, echipa decide. Coloana „Decizia echipei” rămâne goală până la decizie. La o respingere se
scrie motivul, iar la o constatare rămasă deschisă, pasul următor.

Modelul AI folosit ca evaluator în cele patru revizuiri: *Claude Sonnet 5.5*.

## Ședința echipei din 17.12.2026

Echipa a discutat 8 întrebări, grupate din constatările de mai jos. Rezultatul, așa cum l-a
formulat echipa, e în tabel; formularea completă, pe fiecare constatare, e în ultima coloană a
rândului ei. Modificările care rezultă, pe faze, sunt în
[modificari-de-aplicat.md](modificari-de-aplicat.md).

| # | Întrebarea | Rezultatul | Constatări |
|---|---|---|---|
| 1 | Un utilizator își poate pune categoria pe un document al firmei și apoi s-o scoată? | Respinsă propunerea. Motiv: nu poate pune categoria lui pe un cont al firmei, deci nu are ce scoate. De clarificat față de `QD-01` | `RV-14`, `21`, `48`, `59` |
| 2 | O categorie scoasă, folosită pe un document încă „De verificat” | Acceptată: linia trece la Altele, „de verificat” | `RV-47`, `60` |
| 3 | Răspunsul întârziat al primei citiri OCR, după o reîncercare | Respinsă. Motiv: motorul OCR citește un document odată. Verificare rămasă | `CV-02`, `RV-44` |
| 4 | Document exportat, apoi șters sau modificat | Altă soluție: fără ștergere după export; marcajul rămâne, iar un export nou îl stinge pe cel vechi. De confirmat sensul | `CV-03`, `RV-45`, `63` |
| 5 | Adăugarea unui produs înainte de confirmare | Deschisă: răspuns „da”, dar de verificat dacă cere modificări | `RV-01` |
| 6 | Confirmare repetată; posibil duplicat | Deschisă: se ia prima confirmare reușită, iar ce vine după se respinge. De discutat | `CV-04` |
| 7 | Ștergerea contului | Acceptată: se șterg doar documentele personale | `RV-05`, `46` |
| 8 | PDF stricat | Parțial acceptată: de definit „stricat” | `CV-06` |

Nediscutate în ședință: `RV-33`, `RV-42`, `RV-53`, `CV-05`, corecturile de text și restul
constatărilor. Pentru ele, autorul fazei propune în scris o decizie, iar rezultatul se trece în
coloana fiecărui rând.

## Faza 1. Problema și cerințele

- Evaluator: agent AI, într-o conversație nouă (15.12.2026). Primit: `01-problema/*.md` și
  `handoff-faza-1.md`.
- Versiunea revizuită: fișierele curente, commit `3b49a8c`. Predarea trimite la `2bda01e`; de atunci
  s-au schimbat `02-limitele-sistemului.md`, `03-cerinte.md` și `04-ipoteze-si-intrebari.md`
  (CF-17, R-10, Q-10 și altele).
- Ce nu s-a verificat: nu a existat o descriere inițială a problemei separată de dosar. Codul
  aplicației invocat ca sursă în `04-verificare/` nu a fost citit. Exemplele și modelul nu au fost
  rulate. Fazele 2–4 au fost consultate doar pentru trimiterile din Faza 1.
- Calculele din EA-01 la EA-05 și S-02 au fost refăcute de mână și ies.

### Pe criterii

| Criteriu | Rezultat | Constatări |
|---|---|---|
| 1. Etichete | Toate cerințele au etichetă, unele nu mai corespund | RV-07, RV-08 |
| 2. Fără implementare | În mare respectat | RV-13 |
| 3. Granița nucleului | Nu e clară peste tot | RV-01, RV-03, RV-05, RV-12 |
| 4. Ipoteze cu consecințe | Coloana e completată peste tot, dar sunt lipsuri | RV-08, RV-09 |
| 5. Exemple cu cifre | Calculele ies, două puncte nu se pot verifica | RV-06, RV-10 |
| 6. Urmărirea S-01 și S-02 | Incompletă | RV-02, RV-11 |

### Constatări: defecte

| ID | Fișier, ID | Problema | Consecință | Propunere | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|---|
| RV-01 | `03-cerinte.md` CF-04, CF-05, CF-08; `02` pasul „Verificare și corecție”; `05` EA-03 | Nicio cerință nu permite corectarea unei valori nemarcate sau a totalului, nici adăugarea ori ștergerea unei linii, înainte de confirmare. EA-03 corectează DETERGENT (siguranța 0,91, nemarcat) | Dacă motorul OCR sare un produs, R-03 blochează confirmarea, iar utilizatorul poate doar să schimbe suma altei linii. Faza 3 (`OP-03`) permite deja toate acestea, fără cerință | Acceptare: cerință nouă pentru corectarea înainte de confirmare | Deschisă. Echipa răspunde „da”, dar crede că nu cere modificări și verifică. Pas următor: cine verifică confirmă dacă un text existent acoperă adăugarea și ștergerea de linii înainte de confirmare (în `03-cerinte.md`, `CF-04`, `CF-05` și `CF-08` nu o pomenesc) |
| RV-02 | `06` S-02 | S-02 spune „forma exemplelor” rămâne la fel și atinge doar EA-01. La pragul 0,9, Plata (0,88) și denumirea DETERGENT (0,89) sunt marcate și în EA-02, EA-03 | „Doar ora e marcată” (EA-02) și „nicio valoare nu e marcată” (EA-03) devin false; confirmarea rămâne blocată după pașii descriși | Acceptare: EA-02, EA-03 și definiția din `README.md` intră în S-02 | |
| RV-03 | `02` rândul „Categorisire”; `03` CF-17 | Administrarea categoriilor (CF-17) e în tabelul nucleului, dar CF-17 e la „din jurul nucleului” | Nu se știe dacă R-10 se modelează în detaliu la domeniu și proiectare | Acceptare. Propun: alegerea categoriei unei linii în nucleu, administrarea listei în afara lui | |
| RV-04 | `04` Q-06; `02` rândul „Categorisire” | `02` spune „înainte și după confirmare”, iar Q-06 e încă deschisă. În Faza 2 e doar propunere. Q-07 și Q-09 trebuiau lămurite înainte de Faza 2 și sunt tot deschise | Un cititor ia răspunsul drept hotărât, altul drept nehotărât | Deschisă: echipa decide, apoi închide Q-06 sau reformulează `02` | |
| RV-05 | `03` CF-16, CF-12 | CF-16 șterge „documentele”, CF-12 spune că documentele firmei nu sunt ale angajatului | Radu își șterge contul: nu se știe dacă dispar bonurile firmei din EA-05 | Acceptare: CF-16 să spună „documentele personale”. Soarta firmei fără membri rămâne întrebare pentru beneficiar | Acceptată (echipa): la ștergerea contului se șterg doar documentele personale. Soarta unei firme fără membri rămâne întrebare deschisă |
| RV-06 | `05` tabelul bonului, EA-01; `03` CF-02, CF-07 | Exemplele nu dau siguranța categoriei, iar regula QD-07 (categorie necunoscută devine Altele, 0,4, „de verificat”) lipsește din `01-problema/` | „Nicio valoare nu e marcată” (EA-01) nu se poate verifica. Dacă DETERGENT e la Altele ca rezervă, EA-01 e greșit | Acceptare: siguranțele categoriilor în exemple, regula în CF-07 | |
| RV-07 | `03` CN-01 | „Vede și modifică doar documentele din contul lui. La B2B le vede și pe ale firmei” (etichetă Stabilit). Partea B2B depinde de I-04, care permite și corectarea și ștergerea | După CN-01, Radu nu poate corecta factura Ioanei; după I-04, poate | Acceptare: aliniere cu I-04, partea B2B etichetată separat | |
| RV-08 | `03` CN-04, CF-12 | CN-04 („ipoteză pentru documentele scanate”) nu are I-xx și nu spune ce se schimbă. CF-12 trimite la I-04, care nu acoperă „personal sau al firmei, niciodată amândouă” | O dublă apăsare ar putea crea două bonuri, fără ipoteză care să o spună | Acceptare: câte o ipoteză cu consecința ei | |
| RV-09 | `04` I-06, I-02, I-08 la I-10 | I-06 descrie ce se întâmplă dacă ipoteza e aplicată, nu dacă e falsă. I-02 spune doar „se schimbă contractul”. I-08 la I-10 sunt confirmate, dar rămân ipoteze; limita de 5 minute nu apare în nicio cerință | Facturile pe mai multe pagini riscă să nu poată fi confirmate (I-06 și R-03) | Acceptare: rescriere I-06 și I-02, mutare la „Stabilit”, limita în CF-03. Întrebare pentru beneficiar: sunt frecvente facturile pe mai multe pagini? | |
| RV-10 | `05` EA-05 | „Nu apar documente din octombrie sau decembrie”, dar datele de pornire nu conțin așa ceva | Un export care ignoră luna trece testul | Acceptare: un bon din 31.10 și unul din 01.12, cu sume | |
| RV-11 | `06` S-01 | Lipsesc CF-15, CF-08 (diferență creată la corectarea de după confirmare) și O-01. Întrebarea despre export nu are ID în lista Q | CF-15 cere în continuare o egalitate care nu mai ține | Acceptare | |
| RV-12 | `04` R-06 | R-06 permite linii negative, dar nu cere totalul documentului mai mare decât 0 (QD-02) | Un bon cu total 0 sau negativ se poate confirma | Acceptare | |

### Constatări: întrebări pentru beneficiar

| ID | Întrebarea | De ce contează | Pasul următor | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|
| RV-14 | La firmă, ale cui sunt categoriile proprii? Poate Radu scoate o categorie folosită pe un document al firmei? | R-10 vorbește de „utilizator”, iar documentul e al firmei | Echipa decide și completează R-10 | Respinsă propunerea de la ședința echipei din 17.12.2026. Motiv (echipa): utilizatorul nu poate pune categoria lui pe un document al contului de firmă, deci nu are ce scoate de acolo. De clarificat: `06-intrebari-deschise.md` (`QD-01`) spune că categoriile sunt aceleași în contul personal și în cel al firmei. Dacă regula echipei e cea corectă, se schimbă `REL-09`, `RD-14` și `INV-07` |
| RV-15 | Cheltuiala manuală poate fi a firmei, contează ca „confirmată” și intră în export? | „Confirmare” înseamnă salvare după verificare, pe care cheltuiala manuală o sare | Echipa decide înainte de a închide I-02 | |
| RV-16 | Cum devine cineva membru al unei firme și cum alege dacă bonul e personal sau al firmei? | Nu apare nici în nucleu, nici în lista celor din afară | Un rând în `02` și o ipoteză | |
| RV-17 | OCRInvoice e doar aplicație de telefon? | CN-06 și Q-01 presupun telefonul, fără să fie spus | O ipoteză explicită | |

### Constatări: îmbunătățiri opționale

| ID | Ce | Decizia echipei (motiv / pasul următor) |
|---|---|---|
| RV-13 | CF-03 fixează patru etape de progres și CF-09 textul unui dialog (criteriul 2). Pentru CF-03, `01-problema/` nu spune cine raportează etapa, deși motorul OCR e extern | |
| RV-18 | Exemple lipsă: accesul din alt cont (CN-01), o linie de reducere, scoaterea unei categorii folosite. EA-04 trimite la CN-03, dar nu verifică „ce a scris nu se pierde” | |
| RV-19 | Greșeli de scriere: „proprusă” (Q-10), „proprie,cu” (CF-17) | |

### Verificat fără probleme

- Calculele din EA-01 la EA-05 și S-02.
- CN-05: cere o proprietate de securitate fără tehnologie, deci nu e detaliu de implementare.

## Faza 2. Modelarea domeniului

- Evaluator: agent AI, într-o conversație nouă (15.12.2026). Primit: `01-problema/*.md`,
  `02-domeniu/*.md` și `handoff-faza-2.md`.
- Versiunea revizuită: cea din predare (`02-domeniu` la `ef9515e`, `01-problema` la `2bda01e`),
  comparată cu fișierele curente (commit `f4c0078`). Constatările marcate „(curent)” apar doar în
  fișierele curente.
- Ce nu s-a verificat: regulile RP01–RP04 și lista celor 9 categorii nu au sursă în repository.
  `03-proiectare/`, `04-verificare/` și celelalte rezumate de predare nu au fost citite. Evaluatorul
  a citit `README.md` din rădăcină și diferențele din git. Exemplele nu au fost rulate.
- Calculele din ED-01 la ED-09 și EA-01 la EA-05 au fost refăcute de mână și ies.
- Predarea se contrazice: secțiunea 3 cere ca QD-01 să fie închisă înainte de revizuire, secțiunea 5
  o lasă de închis după. În fișierele curente QD-01 e închisă.

### Pe criterii

| Criteriu | Rezultat | Constatări |
|---|---|---|
| 1. Definiție, identitate sau valoare | Parțial | RV-29, RV-30 |
| 2. RD trimite la Faza 1 sau e marcată | În mare, da | RV-26, RV-27 |
| 3. Nicio regulă pierdută sau schimbată | Parțial | RV-26, RV-28 |
| 4. Fiecare D are alternativă și exemplu | Parțial: D-03, D-04, D-07, D-10, D-11 | RV-23, RV-24, RV-25 |
| 5. Cifrele din ED și potrivirea cu EA | Calculele ies, cronologia din ED-06 nu | RV-22 |
| 6. Fără implementare | În mare respectat | RV-41 |
| 7. Întrebări netranșate pe tăcute | Parțial | RV-27, RV-31, RV-36 |

### Constatări: defecte

| ID | Fișier, ID | Problema | Consecință | Propunere | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|---|
| RV-20 | `03-regulile-domeniului.md` RD-12; `04` D-09; `02` REL-07 | RD-12 spune „cuprinde exact documentele din evidența firmei”, fără „la momentul generării” | Citită literal, RD-12 e privirea recalculată respinsă la D-09: în ED-08, după 3 decembrie exportul din 1 decembrie (3 documente, evidența are 4) ar încălca regula | Acceptare: „așa cum era evidența la momentul generării” în RD-12 | |
| RV-21 | (curent) `02-concepte` REL-09; `03` RD-06, RD-14; D-01 | Categoriile sunt ale utilizatorului, documentele firmei sunt ale contului. RD-14 protejează doar categoriile folosite pe „un document al utilizatorului” | Radu pune „Deplasări” pe un document al firmei, apoi scoate categoria: linia rămâne fără categorie (RD-06, RD-09). Vezi și RV-14 | Întrebare deschisă: categoriile din contul de firmă sunt ale membrului sau ale firmei? Până atunci, RD-14 să acopere liniile din orice cont | Vezi RV-14 (respinsă, cu clarificarea de acolo) |
| RV-22 | `04-distinctii` ED-06; `05` EA-01 | „425,68 lei în noiembrie” pe 2 noiembrie include bonul din 10 noiembrie | Exemplul are o stare de pornire imposibilă | Acceptare: altă dată sau altă sumă de pornire | |
| RV-23 | `04-distinctii` D-03, ED-03 | ED-03 ilustrează D-04: cu alternativa la D-03 rezultatul ar fi același | Exemplul nu deosebește decizia de alternativă | Acceptare: exemplu nou, de pildă reîncercarea după „Eroare” (vezi RV-37) | |
| RV-24 | `04-distinctii` D-04, ED-04; `02-concepte` tabelul „Marcaj” | CF-04 cere doar un marcaj, nu valoarea inițială. ED-04 arată numai pragul. Marcajul nu are rând pentru o valoare readusă la cea citită | Ora 12:40 (0,62) schimbată în 12:45, apoi iar în 12:40: nu se știe ce marcaj are | Respingerea motivului actual, rescriere cu acest caz și completarea tabelului | |
| RV-25 | `04-distinctii` D-11, D-07, D-10 | D-11 nu are exemplu. ED-07 și ED-08 nu arată ce ar ieși cu alternativa la D-07, respectiv D-10 | Criteriul 4 nu e îndeplinit | Acceptare: exemplu pentru D-11 și contrast explicit pentru D-07 și D-10 | |
| RV-26 | `03-regulile` RD-09; `04-ipoteze` R-09 | Partea „procentele adunate dau 100%” e scoasă din domeniu, fără loc unde să fie urmărită | Regula se poate pierde. Predarea spune că R-01–R-09 apar toate în RD | Acceptare a mutării, cu trimitere explicită spre Faza 3 ca proprietate de afișare | |
| RV-27 | `03-regulile` RD-11 | „Dispare definitiv” nu e marcat ca propunere. CF-09 spune doar că dispare din listă și totaluri | O ștergere reversibilă e exclusă fără decizie | Acceptare: „definitiv” marcat Propunere AI și legat de Q-03 | |
| RV-28 | (curent) `03-regulile` RD-14; `04-ipoteze` R-10; ED-09 | RD-14 a pierdut unicitatea numelui și reordonarea din R-10. ED-09 tratează „SALA DE SPORT” ca „Sală de sport”, deși nicio regulă nu spune că se ignoră majusculele și diacriticele | ED-09 se sprijină pe o regulă care nu e în RD-14 | Acceptare: unicitatea în RD-14. Egalitatea de nume (majuscule, diacritice, română și engleză) rămâne întrebare deschisă | |
| RV-29 | `02-concepte` „Tipul documentului” | Motivul „doar o etichetă folosită la filtrare” contrazice QD-03 și QD-04, unde tipul schimbă regulile (TVA, ora) | Proiectarea poate ignora tipul la validare | Acceptare: rămâne valoare, cu altă justificare | |
| RV-30 | `01-glosar.md`; `02-concepte` | „Totalul documentului” e definit doar ca valoare citită. Emailul ca identitate e etichetat „Stabilit”, deși CF-11 nu o spune. „Membru” (cu rol) nu apare în tabele, „Firmă” nu e definită | La cheltuiala manuală nu se citește niciun total. Nu se știe dacă rolul schimbă drepturile (Q-05) | Acceptare: completarea definițiilor, identitatea prin email marcată ca propunere | |

### Constatări: reguli nerezolvate și întrebări

| ID | Întrebarea | De ce contează | Pasul următor | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|
| RV-31 | ED-01 presupune că a doua încărcare a aceluiași bon e permisă? | Rezultatul „două documente” depinde de Q-08, încă deschisă | O frază în ED-01 care spune de ce depinde | |
| RV-32 | La firmă, al cui fus orar contează pentru luna documentului, „azi” și export? (RD-08, RD-10, RD-12) | Contul are mai mulți utilizatori. Un bon din 31.10, 23:50, poate cădea în luni diferite | Echipa decide înainte de contractul exportului | |
| RV-33 | Se pot adăuga, șterge sau reordona linii? (D-05, REL-05) | Linia e identificată de poziție, care se schimbă la ștergere. Nicio regulă RD nu oprește a doua linie la cheltuiala manuală | O regulă RD marcată ca propunere. Se decide odată cu RV-01 | |
| RV-34 | Totalul documentului se poate corecta după confirmare? (RD-05, CF-08) | Dacă DETERGENT se corectează la 9,20 și totalul rămâne 25,68, corectarea nu poate respecta RD-05 | Se adaugă în Q-02 | |
| RV-35 | Documentele neconfirmate ale firmei le văd și le șterg toți membrii? (RD-02, RD-07, RD-11, D-10) | RD-07 le ține în afara listei, iar RD-11 vorbește doar de ștergerea din evidență | Faza 3 | |
| RV-36 | Cine cere exportul, când, și se păstrează exporturile? (diagrama din `02-concepte`, REL-07, D-09) | „Cere” și „luna cerută” presupun răspunsuri la Q-04 și Q-05. ED-08 presupune că se știe ce conținea fișierul | Formulare neutră și o întrebare despre păstrare | |
| RV-37 | „Încearcă din nou” după „Eroare” e același document sau unul nou? (D-02, D-03, D-10) | Schimbă identitatea și ce rămâne în sistem după o citire eșuată | Faza 3 | |
| RV-38 | Un document scanat cu dată viitoare, citită cu siguranță mare, se poate confirma? (RD-10) | RD-10 limitează la „azi” doar data pusă de utilizator | Faza 3 | |

### Constatări: îmbunătățiri opționale

| ID | Ce | Decizia echipei (motiv / pasul următor) |
|---|---|---|
| RV-39 | Marcajul „confirmat” folosește același cuvânt ca starea „Confirmat” și „Confirmare”. Se poate numi „acceptat” | |
| RV-40 | „Cont personal” și „Utilizator” sunt 1:1 (REL-01). D-01 nu explică de ce sunt două concepte | |
| RV-41 | „Poziția” ca identitate a liniei și „cod fix” la categorii sunt aproape de implementare. Stările documentului țin de Faza 3 (Q-01) | |

### Verificat fără probleme

- Calculele din ED-01 la ED-09 și EA-01 la EA-05.
- RD-01 la RD-13 trimit la o regulă sau cerință din Faza 1.
- Identificatorii folosiți în `02-domeniu/` (fișierele curente) au toți un rând sau un titlu de
  definiție (căutare automată, 16.12.2026).
- D-01, D-02, D-05, D-06, D-08 și D-09 au alternativă și exemplu care le deosebește (D-09 cu rezerva din RV-20).
- RD-09 rezultă din RD-04, RD-05 și RD-06, și cu linii de reducere.
- Ipoteza din predare „categoria nu are siguranță” nu se potrivea cu CF-02 și CF-04. Fișierele curente
  au corectat-o (QD-07).
- Greșelile de scriere din Q-10 și CF-17 sunt deja la RV-19.

## Faza 3. Proiectarea sistemului

- Evaluator: agent AI, într-o conversație nouă (15.12.2026). Primit: `01-problema/*.md`,
  `02-domeniu/*.md`, `03-proiectare/*.md` și `handoff-faza-3.md`.
- Versiunea revizuită: fișierele curente, commit `f4c0078`. Predarea trimite la `ef9515e` (domeniu),
  `2bda01e` (problema) și la commit-ul `03-proiectare` (`a772f08`); de atunci s-au schimbat toate
  cele trei foldere.
- Predarea nu mai descrie fișierele: vorbește de `INV-01`–`INV-06`, `OP-01`–`OP-06` și
  `DP-01`–`DP-05`, iar fișierele au și `INV-07`, `OP-07`, `OP-08`, `DP-06`, `DP-07`. Criteriile 3 și 5
  au fost aplicate și acestora.
- Ce nu s-a verificat: `04-verificare/` nu a fost citit, deci trimiterile la `PR-14`, `PR-15`, `CV-01`
  și răspunsurile la `QD-01`–`QD-07` nu au fost confirmate. Evaluatorul a citit `AGENTS.md`,
  `README.md` din rădăcină și istoricul git. Nu s-a rulat niciun cod.

### Pe criterii

| Criteriu | Rezultat | Constatări |
|---|---|---|
| 1. Graf fără cicluri, granițe izolate | Ține pentru dependențele declarate; două dependențe nedeclarate | RV-46, RV-47 |
| 2. Contracte externe și eșecuri | Contractele există, lipsesc cazuri de eșec | RV-44, RV-49, RV-50, RV-52 |
| 3. Trasabilitate | În mare ține; nu s-au găsit cerințe inventate | RV-46, RV-55, RV-57 |
| 4. Stări, tranziții și contracte fără contradicții | Diagrama coincide cu `TR-01`–`TR-10`; rămân două contradicții | RV-42, RV-43 |
| 5. `DP-xx` marcate, cu alternativă și consecințe | Toate cele 7 îndeplinesc forma; niciun `QD` tranșat pe tăcute | RV-53, RV-57 |
| 6. Fără tehnologii; 01 și 02 nemodificate | Fără baze de date, framework-uri sau clase; 01 și 02 s-au modificat după commit-urile din predare | RV-57 |

### Constatări: defecte

| ID | Fișier, ID | Problema | Consecință | Propunere | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|---|
| RV-42 | `03-contracte-si-invarianti.md` OP-03 (intrări); D-11 | „Tip document” se poate corecta, fără să fie interzisă trecerea între documentele scanate și cheltuiala manuală | Un bon cu 3 linii și imagine devine „manuală” (contra D-07, REL-05), sau o cheltuială manuală devine „bon” fără imagine (contra REL-04, CF-01) | Acceptare: precondiție în OP-03, tipul se schimbă doar între bon, factură și chitanță | |
| RV-43 | `03-contracte-si-invarianti.md` INV-04, OP-03 precondiția 3 | INV-04 spune „orice sumă introdusă manual e mai mare decât 0”, fără excepția pentru reducere din RD-10 și OP-03 | O reducere corectată de la -2,00 la -2,50 e respinsă de INV-04 și acceptată de OP-03 | Acceptare: excepția din RD-10 trece și în această frază | |
| RV-44 | `03-contracte-si-invarianti.md` OP-02; `02-granite` „Răspuns tardiv”; TR-05 | Un răspuns e ignorat doar dacă documentul nu mai e „În procesare”. După reîncercare e din nou „În procesare” | Citirea 1 expiră, pornește citirea 2, apoi sosește eroarea citirii 1: documentul trece în „Eroare”, iar rezultatul bun al citirii 2 se pierde. `README.md` din rădăcină pomenește o problemă asemănătoare din Faza 4 | Acceptare: fiecare citire are un identificator de încercare, OP-02 acceptă doar încercarea curentă | Respinsă de echipă. Motiv (echipa): motorul OCR citește un singur document odată. Pas următor: de verificat dacă o reîncercare anulează prima citire; dacă nu, răspunsul întârziat al primei citiri poate ajunge tot în timpul celei de-a doua |
| RV-45 | `03-contracte-si-invarianti.md` OP-05 postcondiția 3; `02-granite` SAGA; DP-03 | Lipsa unui document șters „e semnalată”, dar singurul semnal definit e un marcaj pe document, care dispare odată cu el. „Modificat după export” nu se stinge niciodată | După un export nou care conține corectarea, documentul rămâne marcat ca modificat | Deschisă: echipa alege unde stă semnalul și când se stinge, apoi ajustează OP-05 | Altă soluție decât cea propusă (echipa): un document exportat nu se mai poate șterge deloc, deci la ștergere nu mai e nimic de semnalat. Marcajul „modificat după export” rămâne, iar un export nou îl stinge pe cel vechi (exemplu: o factură storno, de retur). Pas următor: de confirmat sensul exact cu echipa și de ajustat `OP-05`, `DP-03`, `CF-09`, `RD-11` și `SC-16` |
| RV-46 | `01-responsabilitati.md` C-01, graful; CF-16 | C-01 „inițiază ștergerea” documentelor, dar nu depinde de C-02 sau C-04, care depind de el. CF-16 nu are contract | Dacă C-01 le apelează, apare ciclul C-01, C-04, C-01. Nu se știe ce se întâmplă cu documentele „În procesare”. Vezi și RV-05 | Acceptare: contract pentru ștergerea contului, cu direcția dependenței stabilită | Acceptată în principiu, pe baza RV-05. Pas următor: contractul pentru ștergerea contului și direcția dependenței se scriu în faza 3 |
| RV-47 | `03-contracte-si-invarianti.md` OP-08 precondiția 3, INV-07; DP-06 | OP-08 vorbește de orice „document al utilizatorului”, DP-06 doar de evidență. C-04 nu vede ciornele din C-02 | Andrei șterge categoria proprie „Sală de sport”, folosită pe un bon „De verificat”: la confirmare linia are o categorie inexistentă | Deschisă: fie OP-08 verifică și ciornele, fie OP-02 și OP-04 trec linia la Altele, „de verificat” | Acceptată: la confirmare, linia cu o categorie scoasă între timp trece la Altele, „de verificat” (`OP-02`, `OP-04`) |

### Constatări: reguli nerezolvate și întrebări

| ID | Întrebarea | De ce contează | Pasul următor | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|
| RV-48 | La un document al firmei, cine este „utilizatorul” din INV-07? | Ioana nu are în listă categoria proprie pusă de Radu, iar sumele pe categorii pot să nu mai dea totalul (INV-05). La ștergerea contului lui Radu categoria dispare. Aceeași temă ca RV-14 și RV-21 | Se decide odată cu RV-14 și RV-21 | Vezi RV-14 (respinsă, cu clarificarea de acolo) |
| RV-49 | Cum deosebește contabilul documentele dintr-un export regenerat? (`02-granite` SAGA, OP-06) | Exportul nou repetă documentele din cel vechi. Fișierul nu are identificatori, deci importul ambelor le dublează în SAGA | Identificator de document și de export în contract, sau export doar cu diferența. Se leagă de Q-04 | |
| RV-50 | Ce răspunde resetarea parolei când emailul e indisponibil? (`02-granite` Email, CN-05) | Dacă eroarea apare doar pentru adresele cu cont, se află că adresa are cont | Același răspuns în ambele cazuri, cu retrimitere ulterioară | |
| RV-51 | Ce face dintr-o linie o „linie de reducere”? (OP-03, INV-04) | Dacă e doar semnul sumei, o linie negativă adăugată de utilizator poate acoperi o diferență de total | Echipa completează regula, pornind de la QD-02 | |
| RV-52 | Care e „structura minimă” a unui răspuns OCR și cum se marchează o valoare lipsă? (`02-granite`, OP-02) | O dată lipsă nu are siguranță, deci nici marcaj, iar INV-04 nu spune dacă blochează confirmarea | Echipa completează regula, pornind de la QD-04 | |
| RV-53 | Avertismentul de duplicat vine înainte sau după confirmare? (OP-04, DP-05) | Documentul intră în evidență înaintea avertismentului, care nu se păstrează | Confirmare în doi pași sau marcaj păstrat „posibil duplicat” | |
| RV-54 | Selectarea, generarea și marcarea din OP-06 sunt un singur pas? | O corectare între selectare și marcare rămâne în afara fișierului, fără „modificat după export” | O precizare în OP-06 | |
| RV-55 | Unde e contractul cheltuielii manuale (TR-09) și cât ține `cheie_idempotenta`? | Operația are doar o notă. Nu se știe ce face o cheie refolosită după ștergere sau cu alt conținut | Contract nou pentru cheltuiala manuală, cu regula cheii | |

### Constatări: îmbunătățiri opționale

| ID | Ce | Decizia echipei (motiv / pasul următor) |
|---|---|---|
| RV-56 | TR-02 nu are contract și nu se spune cine o pornește. Editarea aceluiași document de doi membri ai firmei nu are regulă | |
| RV-57 | Versiune și formă: predarea cere 01 și 02 nemodificate, dar ambele s-au schimbat (`git log`; acordul autorilor apare în mesajul a doar o parte din commit-uri). `05-decizii` păstrează rânduri „UPDATAT:”, spune și că QD sunt deschise, și că sunt închise; data închiderii diferă între fișiere. Tabelul din `03-proiectare/README.md` are intervalele vechi. OP-03 atribuie lui INV-04 condiția „cel puțin o linie”, care nu e în textul lui. „CSV/XML” (DP-04, OP-06) poate rămâne „text structurat” până la Q-04 | |

### Întrebări din Faza 2 la care `03-proiectare/` propune un răspuns

| Constatare | Unde răspunde | Ce rămâne |
|---|---|---|
| RV-33 (linii) | OP-03 permite adăugarea și ștergerea, nu și la cheltuiala manuală | Reordonarea și poziția liniei |
| RV-34 (total după confirmare) | OP-03, DP-02 | Nimic |
| RV-35 (ciornele firmei) | INV-02, OP-05 | Nimic |
| RV-36 (export) | OP-06, DP-04, INV-06 | Cât timp se păstrează exporturile |
| RV-37 (reîncercare) | TR-05: același document | RV-44 |
| RV-38 (dată viitoare citită) | OP-04 precondiția 4 blochează confirmarea | Nimic |

RV-32 (fusul orar la firmă) rămâne deschisă: contractele spun doar „fusul orar al utilizatorului”.

### Verificat fără probleme

- Graful `C-01`–`C-06` declarat nu are cicluri; tabelul, diagrama și textul coincid.
- Diagrama de stări conține toate tranzițiile `TR-01`–`TR-10`.
- Ștergerea în „În procesare” e interzisă la fel în OP-05, TR-10, tranzițiile interzise și diagramă.
- Cheltuiala manuală cu o singură linie e tratată la fel în OP-03, TR-08 și notă.
- Calculele din exemplele pentru DP-02 și DP-03.
- `DP-01`–`DP-07` sunt marcate `Propunere AI` și au alternativă respinsă.

## Faza 4. Verificarea

- Evaluator: agent AI, într-o conversație nouă (15.12.2026). Primit: `01-problema/*.md`,
  `02-domeniu/*.md`, `03-proiectare/*.md`, `04-verificare/*` (cu `model/`) și `handoff-faza-4.md`.
- Versiunea revizuită: fișierele curente, commit `f4c0078`. Gărzile modelului și citatele din
  constatări au fost comparate cu `2bda01e`, `ef9515e` și `a772f08`.
- Model rulat: `node 04-verificare/model/model-stari.mjs`, Node v22.21.1, 15.12.2026, aproximativ 50 de
  secunde. Rezultatul e identic, în afară de dată, cu `rezultat-rulare-2026-12-06.txt`, iar părțile
  1–3 și cu `rezultat-rulare.txt`.
- Ce nu s-a verificat: codul aplicației (inclusiv commit-ul `0a48ad9`), „planul echipei” citat la
  `CV-05`, documentul de la Scrum. Data rulării din 29.11 nu se poate confirma din git, pentru că
  toate fișierele Fazei 4 au intrat pe 06.12.
- Calculele din EA, ED, SC, `S-01` și `PR-09` au fost refăcute cu un script și ies.

### Pe criterii

Criteriile sunt cele 7 din `handoff-faza-4.md`, secțiunea 4.

| Criteriu | Rezultat | Constatări |
|---|---|---|
| 1. Scenarii cu `OP`, `TR`, `INV` existente și cifrele din `EA`/`ED` | Da, cu rezerve | RV-66, RV-68 |
| 2. Gărzile modelului ca în proiectare și aplicație | Da pentru părțile 1 și 1b, parțial pentru partea 3; aplicația nu a putut fi comparată | RV-66 |
| 3. Rezultatele „executate” se regăsesc și se reproduc | Da, cu o etichetă greșită | RV-66 |
| 4. Fiecare `CV` are sursă, contraexemplu și e real | Da pe conținut; tipul e discutabil la trei | RV-61, RV-65 |
| 5. Alternativa comparată pe cerințe și scenarii | Parțial | RV-64 |
| 6. Tabelele `S-01` și `S-03` fără omisiuni | La `S-01` nu s-au găsit omisiuni; `S-03` omite `C-01` | RV-59 |
| 7. Rândurile „făcut” se regăsesc în fișiere | Da, dar rămân contradicții | RV-67 |

### Constatări: defecte

| ID | Fișier, ID | Problema | Consecință | Propunere | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|---|
| RV-58 | `handoff-faza-4.md` secțiunea 3; `04-verificare/README.md` tabelul de fișiere și punctul 9 | Trimit la cinci „diferențe față de aplicație” din `06-intrebari-deschise.md`, dar fișierul nu are această secțiune | Cele cinci puncte deschise nu pot fi evaluate. „Documentul apare abia la confirmare” ar contrazice DP-01 și D-10, iar lipsa tipului „chitanță” atinge CF-14, OP-01 și D-11 | Acceptare: se restabilește secțiunea sau se scot trimiterile | |
| RV-59 | `04-schimbarea-cerintei.md`, tabelul `S-03`, rândul `C-01` („Neschimbat”) | C-01 șterge contul (CF-16), dar tabelul nu spune ce se întâmplă cu categoriile proprii folosite pe documentele firmei, nici la ieșirea din firmă | Radu pune „Cafea birou” pe un bon al firmei, apoi își șterge contul: linia poate rămâne fără categorie (INV-07) | Acceptare: C-01 și ieșirea din firmă intră în tabel. Regula se decide odată cu RV-14, RV-21 și RV-48 | Vezi RV-14. Ștergerea contului: RV-05 |

### Constatări: reguli nerezolvate și întrebări

| ID | Întrebarea | De ce contează | Pasul următor | Decizia echipei (motiv / pasul următor) |
|---|---|---|---|---|
| RV-60 | Ciornele contează la OP-08? (aceeași temă ca RV-47) | Verificarea nu o acoperă: `folosita()` din model caută doar în evidență, deci `PR-14` nu spune nimic despre o linie din „De verificat” | Se decide odată cu RV-47; apoi modelul sau limitele lui se actualizează | Acceptată odată cu RV-47. Pas următor: limitele din `02-proprietati.md` spun că `PR-14` nu acoperă ciornele, sau modelul se completează |
| RV-61 | Se poate considera `CV-08` închisă? | Observația din `CV-08` spune că serverul acceptă un total nou fără verificare dacă cererea nu trimite liniile, deci INV-03 nu e impus la server | „Închisă pentru interfață, rest deschis la server”, sau decizie scrisă că apelul direct e în afara perimetrului | |
| RV-62 | La `S-01b`, ce se întâmplă cu o diferență negativă? | Modelul încearcă doar diferențe pozitive (`PR-10`). Linii de 48,99 lei și total 46,49 ar pune -2,50 la Altele, iar procentele din CF-15 pot ieși fără sens (exemplu pe hârtie, nerulat) | De rezolvat doar dacă echipa adoptă `S-01` | |
| RV-63 | Cum află firma că un export e depășit de un document confirmat după el? (ED-08; extinde `CV-03` și RV-45) | „Exportat în {lună}” se pune doar pe documentele incluse, deci bonul nou de 15,00 lei nu dă niciun semnal | Se discută împreună cu `CV-03` | Acceptată (echipa): un export nou îl stinge pe cel vechi; vezi RV-45 |

### Constatări: îmbunătățiri opționale

| ID | Ce | Decizia echipei (motiv / pasul următor) |
|---|---|---|
| RV-64 | `03-alternativa.md`: criteriile 3 și 5 nu deosebesc cele două variante. A doua confirmare (`SC-14`, `CV-04`) e respinsă la fel în ambele, iar `S-01` slăbește INV-03 în ambele. Concluzia de a păstra separarea rămâne susținută de criteriul 1 | |
| RV-65 | `CV-09` și `CV-10` sunt „defect”, dar textele din `a772f08` spuneau că depind de `QD-02`, respectiv `QD-07`: sunt întrebări închise, cu actualizare. `CV-08` ar fi mai exact „diferență față de aplicație” decât „regulă nestabilită” | |
| RV-66 | `SC-19` e marcat „executat”, dar modelul nu verifică unicitatea numelui, readucerea unei categorii ascunse sau lista trimisă la OCR; lipsurile nu sunt în limitele din `02-proprietati.md`. „1 033 de documente cu reducere” numără bonurile generate: într-o copie a modelului, 1 023 intră în evidență și 10 sunt respinse | |
| RV-67 | Pe lângă RV-57: `02-domeniu/README.md` spune încă despre categorie că e o valoare fără identitate (contra D-12); `TR-03` nu spune că Altele primește „de verificat”; în OP-02 postcondițiile 3 și 4 sunt pe același rând | |
| RV-68 | CN-04 e „Stabilit” pentru cheltuiala manuală, dar dubla ei apăsare nu are scenariu (`SC-14` acoperă documentele scanate). Vezi și RV-55 | |
| RV-69 | `PR-01` și `PR-05` verifică tabelul de tranziții scris în model, iar `INV-05` din `PR-08`, `PR-10` și `PR-14` rezultă din gărzi: sunt verificări de consecvență. `PR-02'` e dedus din `PR-03`, fără linie în rezultat. Partea 1 folosește INV-04 de dinainte de reduceri | |
| RV-70 | Autoarea verificării a scris și adăugirile din fazele 1–3 pe care le verifică partea 3 a modelului. Propunere: autorii fazelor să confirme OP-07, OP-08, INV-07, DP-06 și DP-07 | |

### Constatările verificării (`CV-01`–`CV-10`)

Deciziile deja luate de echipă sunt în `04-verificare/05-constatari.md`.

| ID | Propunerea evaluatorului | Decizia echipei (motiv / pasul următor) |
|---|---|---|
| `CV-01` | Acceptare. Corectarea e în OP-03 și TR-08. Schimbarea tipului documentului rămâne separat (RV-42) | Acceptată; aplicată în OP-03 și TR-08 pe 06.12.2026 |
| `CV-02` | Acceptare ca defect, cu număr de încercare. RV-44 arată și cazul erorii întârziate | Respinsă de echipă, cu verificarea rămasă din RV-44 |
| `CV-03` | Deschisă; vezi RV-45 și RV-63 | Altă soluție decât cea propusă: vezi RV-45 |
| `CV-04` | Deschisă; propunerea e rezonabilă. Comportamentul aplicației nu a fost verificat | Deschisă. Echipa crede că se ia prima confirmare reușită, iar ce vine după se respinge. Pas următor: de stabilit ce vede utilizatorul la a doua cerere, eroare sau „documentul e deja confirmat” |
| `CV-05` | Acceptare ca îmbunătățire; textul din plan nu a fost văzut | |
| `CV-06` | Deschisă; OP-01 („corupt”) și granița OCR („ilizibil”) se suprapun | Parțial acceptată (echipa). Pas următor: de definit ce înseamnă „stricat” (fișier care nu se deschide ca imagine sau PDF, sau care se deschide dar nu poate fi citit), apoi de ales ce se respinge la încărcare și ce ajunge în `Eroare` |
| `CV-07` | Acceptare ca defect; actualizările sunt făcute. Vezi RV-59, RV-60, RV-67 | Acceptată; aplicată în fazele 1–3 pe 03–04.12.2026 |
| `CV-08` | Rest deschis (RV-61) și alt tip (RV-65) | Acceptată: `DP-02` rămâne în proiectare; închisă, aplicația îl respectă din 01.12.2026. Restul semnalat în RV-61 e de discutat |
| `CV-09` | Acceptare pe conținut, alt tip (RV-65) | Acceptată; aplicată în R-06, RD-10, INV-04 și OP-03 pe 04.12.2026 |
| `CV-10` | Acceptare pe conținut, alt tip (RV-65); vezi și RV-67 | Acceptată; aplicată în C-03, `02-granite-sisteme-externe.md` și OP-02 pe 03–04.12.2026 |

### Verificat fără probleme

- Contraexemplele pentru `PR-02`, `PR-06` și `PR-07` se reproduc cum sunt descrise, iar `PR-07` ține în
  partea 1b.
- Cifrele citate din rulare (58 590 și 58 170 de stări, 500 326 de corectări respinse, pasul 16 la
  `PR-09`, pasul 40 la `PR-15`, 2 557 de scoateri blocate) sunt în rezultatul nou.
- Gărzile părților 1 și 1b urmăresc OP-01–OP-05 și TR-01–TR-10 de la `a772f08`, plus precondiția 4 din
  OP-03, cu simplificările scrise în limite.
- Rândurile marcate „făcut” în `06-intrebari-deschise.md` sunt în fișierele curente.
