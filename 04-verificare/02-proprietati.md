# Verificarea proprietăților

O proprietate e o afirmație care trebuie să fie adevărată pe **orice** drum prin sistem, nu doar pe
un exemplu. Le verificăm în două feluri:

- **executată**: a rulat-o modelul din [model/model-stari.mjs](model/model-stari.mjs). Rezultatul
  real, cu data și versiunea Node, e în [model/rezultat-rulare.txt](model/rezultat-rulare.txt)
  (rularea din 29.11.2026) și în [model/rezultat-rulare-2026-12-06.txt](model/rezultat-rulare-2026-12-06.txt)
  (rularea din 06.12.2026, cu partea 1b pentru `CV-01`).
- **propusă**: am argumentat-o pe hârtie, din contracte și tabelul de tranziții, sau doar am formulat-o
  pentru o verificare viitoare. Nu e o execuție.

## Ce face modelul și ce nu face

Întrebarea concretă: tabelul `TR-01`–`TR-10`, cu gărzile din `OP-01`–`OP-05`, păstrează `INV-03` și
`INV-05` pe orice drum? Și pe ce drumuri ajunge un document din `Eroare` în `Confirmat`?

**Partea 1** urmărește un singur document și explorează exhaustiv (în lățime) toate stările la care
se poate ajunge din „inexistent”. Gărzile sunt scrise cât mai aproape de textul contractelor. Pentru
ca explorarea să se termine, domeniul e mic:

- răspunsurile OCR posibile sunt cele trei din `EA-01`, `EA-02` și `EA-03`;
- la corectare, utilizatorul poate scrie doar sumele 0; 6,20; 9,20; 25,68 și 28,68 lei;
- un document are cel mult 4 linii, iar citirea se încearcă de cel mult 3 ori;
- un răspuns OCR poate întârzia după timeout (rămâne „în zbor”) și poate sosi mai târziu.

Rezultatul: 58 590 de stări atinse și 4 745 441 de pași explorați.

**Partea 1b** (adăugată pe 06.12.2026) repetă partea 1 pe proiectarea corectată după `CV-01`: la o
cheltuială manuală, corectarea nu poate adăuga sau elimina linii. Rezultatul: 58 170 de stări și
4 743 125 de pași.

**Partea 2** urmărește un cont cu multe documente, pe 20 000 de operații alese aleator (confirmare,
cheltuială manuală, corectare, schimbare de categorie, ștergere), cu o sămânță fixă (2026), ca
rularea să se poată repeta exact. După fiecare operație verifică `INV-05` pe fiecare lună.

**Partea 3** (adăugată pe 29.11.2026, după `QD-01` și `QD-02`) face la fel pentru categoriile proprii
și reduceri: 20 000 de operații care adaugă și scot categorii, confirmă bonuri (unele cu o linie de
reducere negativă), adaugă cheltuieli manuale, schimbă categoria unor linii și șterg documente. După
fiecare operație verifică `INV-05` și invariantul propus `INV-07`.

**Limitele modelului:**

- e scris de noi după textul din `03-proiectare/` de la commit-ul `a772f08` (partea 3, după regulile
  aplicației). Dacă am înțeles greșit un contract, modelul repetă greșeala. De aceea fiecare
  contraexemplu de mai jos e verificat și pe hârtie;
- partea 1 folosește `INV-04` așa cum era la verificare, cu „sumă `> 0`” pe fiecare linie. Reducerile
  sunt verificate doar în partea 3;
- nu modelează accesul între conturi (`INV-02`), exportul, ora, magazinul sau siguranța numerică;
- domeniul de valori e mic. Partea 1 e exhaustivă doar pe acest domeniu, iar părțile 2 și 3 sunt aleatoare,
  deci nu demonstrează nimic pentru toate secvențele posibile;
- nu modelează doi utilizatori care lucrează în același timp pe același document.

## Rezultate

| ID | Proprietatea | Legată de | Cum | Rezultat |
|----|--------------|-----------|-----|----------|
| `PR-01` | Nu există nicio tranziție directă `Eroare → Confirmat` | tranziții interzise, `INV-03` | executată | adevărată |
| `PR-02` | Din `Eroare` nu se ajunge **niciodată** în `Confirmat`, pe niciun drum | planul echipei, Faza 4 | executată | **falsă**, cu contraexemplu |
| `PR-02'` | Orice drum din `Eroare` în `Confirmat` trece prin `TR-05`, apoi `TR-03`, apoi `TR-07`, cu toate gărzile lui `OP-04` | `TR-05`, `TR-07`, `CF-03` | executată (prin `PR-03`) | adevărată |
| `PR-03` | Se intră în `Confirmat` dintr-o altă stare doar prin `TR-07` (din `De verificat`) sau `TR-09` (manual). Buclele pe `Confirmat` sunt doar `TR-08` | `TR-07`, `TR-08`, `TR-09` | executată | adevărată |
| `PR-04` | `INV-03` și partea de sume din `INV-04` țin în orice stare `Confirmat` atinsă | `INV-03`, `INV-04`, `DP-02` | executată | adevărată |
| `PR-05` | Din `Confirmat` se pleacă doar spre `Confirmat` sau spre ștergere | tranziții interzise, `DP-02` | executată | adevărată |
| `PR-06` | Un răspuns OCR e acceptat doar dacă vine din încercarea curentă | `OP-02`, `02-granite-sisteme-externe.md` | executată | **falsă**, cu contraexemplu |
| `PR-07` | O cheltuială manuală are exact o linie, și după corectare | `REL-05`, `D-07` | executată | **falsă**, cu contraexemplu; adevărată după corectarea lui `OP-03` din 06.12.2026 (partea 1b) |
| `PR-08` | `INV-05`: pentru orice lună, totalul lunii e egal la ban cu suma pe categorii | `INV-05`, `RD-09` | executată (aleator) | adevărată pe 20 000 de pași |
| `PR-09` | `INV-05` ține și după schimbarea `S-01`, fără o regulă nouă | `S-01` | executată (aleator) | **falsă** |
| `PR-10` | `INV-05` ține după `S-01` dacă diferența acceptată intră la Altele | `S-01` | executată (aleator) | adevărată pe 20 000 de pași |
| `PR-11` | `INV-02`: nicio operație nu atinge un document din alt cont | `INV-02`, `CN-01` | propusă | adevărată pe hârtie |
| `PR-12` | Orice document iese din `În procesare` într-un timp mărginit | `I-09`, `OP-05` | propusă | adevărată, cu limita de 5 minute din aplicație |
| `PR-13` | `INV-01` și `INV-06`: contul documentului și imaginea-sursă nu se schimbă după creare | `INV-01`, `INV-06` | propusă | adevărată pe hârtie |
| `PR-14` | Cu categorii proprii, scoaterea blocată pentru categoriile folosite și reduceri negative: `INV-05` și `INV-07` țin | `S-03`, `QD-02`, `INV-07` | executată (aleator) | adevărată pe 20 000 de pași |
| `PR-15` | `INV-07` ține și dacă o categorie folosită se poate șterge | `S-03`, `INV-07` | executată (aleator) | **falsă**, cu contraexemplu |

## Detalii

### `PR-02`. „Din Eroare nu se ajunge niciodată în Confirmat”

Planul echipei dă proprietatea ca exemplu. Modelul a găsit un drum de 6 pași care o contrazice:

```
1. TR-01 OP-01 încărcare                                  ->  Încărcat
2. TR-02 trimitere la OCR (încercarea 1)                  ->  În procesare
3. TR-04 timeout OCR (I-09)                               ->  Eroare
4. TR-05 reîncercare (încercarea 2)                       ->  În procesare
5. TR-03 răspuns OCR din încercarea 1: EA-01 (clar)       ->  De verificat
6. TR-07 OP-04 confirmare                                 ->  Confirmat
```

Pe hârtie: `TR-05` duce din `Eroare` înapoi în `În procesare`, iar de acolo `TR-03` și `TR-07` duc în
`Confirmat`. E comportamentul cerut de `CF-03` („poate încerca din nou”), deci **nu e un defect al
proiectării**, ci o formulare prea aspră a proprietății.

Ce voia de fapt să spună proprietatea, formulat ca să poată fi verificat:

- `PR-01`: nu există tranziție directă `Eroare → Confirmat`;
- `PR-02'`: un document care a trecut prin `Eroare` ajunge în `Confirmat` doar după o citire reușită
  (`TR-03`) și o confirmare cu toate gărzile (`TR-07`). Deci nu poate intra în evidență cu valorile
  goale sau incomplete ale citirii eșuate.

Amândouă sunt adevărate în model. `PR-02'` rezultă din `PR-03`: singura intrare în `Confirmat` a
unui document scanat e `TR-07`, iar în `De verificat` se ajunge doar prin `TR-03`.

Propunem ca în dosar să rămână `PR-01` și `PR-02'`, nu formularea din plan.

### `PR-06`. Răspunsul unei încercări vechi

Contraexemplul este format din primii 5 pași ai drumului de la `PR-02`: răspunsul încercării 1, care
întârziase după timeout, sosește în timpul încercării 2 și e acceptat. `OP-02` cere doar ca documentul să fie „în starea `În procesare`”, iar în pasul 5 chiar e, dar pentru altă încercare.

Pe hârtie, regula din `02-granite-sisteme-externe.md` („răspuns tardiv după trecerea în `Eroare` sau
ștergere: [...] este ignorat”) acoperă doar cazul în care răspunsul sosește cât documentul e încă în
`Eroare`. Nu acoperă cazul în care între timp a început o reîncercare. Constatarea e `CV-02` în
[05-constatari.md](05-constatari.md).

### `PR-07`. Cheltuiala manuală cu două linii

```
1. TR-09 cheltuială manuală 10,00 lei                                         ->  Confirmat
2. TR-08 corectare după confirmare: adaugă linie 6,20 și total = noua sumă    ->  Confirmat
   Liniile cheltuielii manuale: [10,00; 6,20]
```

Pe hârtie: `OP-03` primește „linii — modificare, adăugare sau eliminare de linii” și nu face nicio
deosebire între documentul scanat și cheltuiala manuală. Gărzile lui `TR-08` (`INV-03`, `INV-04`) nu
spun nimic despre numărul de linii al cheltuielii manuale. Deci contractul permite ce `REL-05` și
`D-07` interzic. Constatarea e `CV-01`.

După verificare, pe 06.12.2026, `OP-03` a primit precondiția „la o cheltuială manuală nu se adaugă
și nu se elimină linii”, iar garda lui `TR-08` spune același lucru. Rezultatul de mai sus rămâne cel
al rulării pe proiectarea de la `a772f08`.

Pe 06.12.2026 am adăugat în model garda nouă (partea 1b, aceeași explorare exhaustivă, cu
precondiția 4 din `OP-03`) și l-am rulat din nou. Rezultatul e în
[model/rezultat-rulare-2026-12-06.txt](model/rezultat-rulare-2026-12-06.txt): `PR-07` e
**adevărată** pe toate cele 5 stări `Confirmat` de cheltuială manuală atinse, iar garda a respins 20
de corectări care adăugau sau eliminau o linie. `PR-04` ține în continuare. Părțile 1, 2 și 3 au
dat exact aceleași rezultate ca în rularea din 29.11.2026.

### `PR-08`, `PR-09` și `PR-10`. `INV-05` și schimbarea `S-01`

Cu regulile din proiectare, fără `S-01`, `INV-05` a ținut după fiecare dintre cele 20 000 de operații. Ne așteptam la
asta: `02-domeniu/03-regulile-domeniului.md` arată că `RD-09` rezultă din `RD-05` și `RD-06`, iar
modelul confirmă, pe cazurile încercate, că nicio operație din proiectare nu strică legătura.

Cu `S-01` (confirmarea permisă când utilizatorul acceptă diferența), `INV-05` a căzut la pasul 16,
chiar la prima confirmare cu diferență:

```
confirmă document #7: linii 48,99 = 48,99, total 51,49 (diferență acceptată 2,50, S-01)
Luna 2026-11: totalul lunii 66,48 lei, suma pe categorii 63,98 lei
```

Diferența dintre cele două sume e exact diferența acceptată, 2,50 lei. Invariantul nu a ținut după
19 985 de pași din 20 000: cei 15 pași fără încălcare sunt exact cei dinaintea primei confirmări cu
diferență. Odată căzut, nu s-a mai refăcut, pentru că în orice moment a mai rămas în evidență cel
puțin un document cu diferență acceptată. Cu regula „diferența acceptată intră la Altele”, propusă în
`01-problema/06-schimbarea-unei-cerinte.md`, `INV-05` a ținut din nou pe toți cei 20 000 de pași.
Efectul complet al lui `S-01` asupra proiectării e în
[04-schimbarea-cerintei.md](04-schimbarea-cerintei.md).

### `PR-04` și reducerile

`PR-04` a verificat `INV-04` așa cum era scris la verificare, cu „sumă `> 0`” pe fiecare linie. Echipa
a confirmat între timp că reducerile au sumă negativă (`QD-02`), iar `INV-04` a fost rescris pe
04.12.2026 (`CV-09`).
Partea din `PR-04` despre `INV-03` rămâne valabilă: nu depinde de semnul liniilor.

### `PR-14` și `PR-15`. Categoriile proprii

Cu regula din aplicație, scoaterea unei categorii a fost blocată de 2 557 de ori, iar nicio linie nu
a rămas cu o categorie inexistentă (`PR-14`). Fără blocare:

```
Primul contraexemplu, la pasul 40: „scoate categoria Proprie-2”;
documentul #10 are o linie în categoria ștearsă Proprie-2.
```

`INV-05` a ținut în ambele variante. Regula de blocare nu păzește egalitatea sumelor, ci `INV-07`:
fiecare sumă are o categorie care se poate afișa. Analiza e la `S-03`, în
[04-schimbarea-cerintei.md](04-schimbarea-cerintei.md).

### `PR-11`. Izolarea între conturi (propusă)

Argumentul pe hârtie:

1. fiecare operație pornită de utilizator asupra unui document sau export (`OP-01`, `OP-03`, `OP-04`,
   `OP-05`, `OP-06`) are ca primă precondiție accesul verificat prin `C-01`, iar cazul de eșec e „se
   comportă ca și cum nu ar exista”. `OP-07` și `OP-08` lucrează doar pe categoriile utilizatorului
   care le cere, iar `OP-08` tratează categoria altui utilizator ca și cum n-ar exista;
2. `OP-02` nu e pornită de utilizator, ci de `C-02`, pentru un document deja creat într-un cont, deci
   nu poate schimba contul;
3. citirile din `C-05` (liste, totaluri) depind de `C-01` în graful de dependențe.

Ce lipsește ca să fie complet: consultarea (`CF-14`, `CF-15`) nu are un contract scris, deci punctul 3
se sprijină pe graful de dependențe, nu pe o precondiție. Propunem ca revizuirea finală să verifice
că toate operațiile de citire din `C-05` filtrează după cont.

### `PR-12`. Ieșirea din `În procesare` (propusă)

Un document în `În procesare` nu poate fi șters (`OP-05`) și nici corectat (`OP-03`). Iese doar prin
`TR-03` sau `TR-04`. Dacă motorul OCR nu răspunde niciodată, singura ieșire e timeout-ul din `I-09`.
Deci proprietatea e adevărată doar dacă `I-09` are o valoare finită. La verificare nu avea. Pe
29.11.2026 am găsit-o în aplicație: 5 minute (vezi [06-intrebari-deschise.md](06-intrebari-deschise.md)),
deci proprietatea e adevărată.

### `PR-13`. Contul și imaginea-sursă nu se schimbă (propusă)

Pe hârtie: niciun contract nu primește contul sau imaginea-sursă ca valoare de schimbat. `OP-03` le
exclude explicit (postcondiția 3 pentru imagine), iar tranzițiile spre `Încărcat` din alte stări sunt
interzise. Singura operație care atinge imaginea-sursă e ștergerea (`OP-05`), permisă de `INV-06`.
