# Verificarea

Autor: Cristina Simion. Faza 4, 23.11-06.12.2026, cu actualizări pe 03-04.12.2026. Gata de revizuire.

Aici verificăm proiectarea din [../03-proiectare/](../03-proiectare/), pe baza cerințelor din
[../01-problema/](../01-problema/) și a domeniului din [../02-domeniu/](../02-domeniu/): scenarii
normale și excepționale, proprietăți care trebuie să țină pe orice drum, o alternativă de proiectare
și efectul unei schimbări de cerință. Pe 29.11.2026 am adăugat răspunsurile la întrebările deschise
`QD-01`–`QD-07`, verificate în aplicația echipei. Ce am găsit e în [05-constatari.md](05-constatari.md).

## Versiunile

- **Verificarea** s-a făcut pe `01-problema/` la `2bda01e`, `02-domeniu/` la `ef9515e` și
  `03-proiectare/` la `a772f08`. Textele citate în constatări sunt cele de atunci.
- **După verificare**, pe 03-04.12.2026, fazele 1–3 au fost actualizate cu acordul autorilor, pentru
  constatările acceptate (`CV-07`, `CV-09`, `CV-10`), în commit-urile de la `4e11079` la `36115cc`. Ce s-a schimbat, punct cu punct, e în [06-intrebari-deschise.md](06-intrebari-deschise.md), la „Ce s-a
  actualizat în fazele anterioare”.

## Fișierele

| Fișier | Ce găsești acolo |
|--------|------------------|
| [01-scenarii.md](01-scenarii.md) | 23 de scenarii (`SC-01`–`SC-23`): 9 normale și 14 excepționale. Printre ele: timeout, fișier invalid, motor OCR indisponibil, corectare după confirmare, categorii proprii, reduceri și TVA |
| [02-proprietati.md](02-proprietati.md) | 15 proprietăți (`PR-01`–`PR-15`), plus reformularea `PR-02'`, fiecare „executată” sau „propusă”, și limitele modelului |
| [03-alternativa.md](03-alternativa.md) | Separarea ciornei de evidență (`C-02` / `C-04`) comparată cu o singură componentă cu stare |
| [04-schimbarea-cerintei.md](04-schimbarea-cerintei.md) | Efectul lui `S-01` (confirmare cu diferență) și al lui `S-03` (categorii proprii) asupra proiectării, comparat cu `S-02` (pragul 0,9) |
| [05-constatari.md](05-constatari.md) | 10 constatări (`CV-01`–`CV-10`), fiecare cu sursa, dovada, o propunere și decizia echipei |
| [06-intrebari-deschise.md](06-intrebari-deschise.md) | Răspunsurile la `QD-01`–`QD-07` și `Q-04`, diferențele față de aplicație și ce s-a actualizat în fazele anterioare |
| [model/model-stari.mjs](model/model-stari.mjs) | Modelul executabil mic al stărilor, al totalurilor și al categoriilor |
| [model/rezultat-rulare.txt](model/rezultat-rulare.txt) | Rezultatul real al rulării din 29.11.2026, cu data și versiunea Node |
| [model/rezultat-rulare-2026-12-06.txt](model/rezultat-rulare-2026-12-06.txt) | Rezultatul real al rulării din 06.12.2026, cu partea 1b (proiectarea corectată după `CV-01`) |

## Pe scurt

1. **Ce ține.** Pe modelul explorat exhaustiv (58 590 de stări), nu există tranziție directă
   `Eroare → Confirmat` (`PR-01`), se intră în `Confirmat` doar prin `TR-07` sau `TR-09` (`PR-03`),
   orice document `Confirmat` respectă `INV-03` (`PR-04`), iar un document confirmat nu se întoarce
   în ciornă (`PR-05`). `INV-05` a ținut pe 20 000 de operații aleatoare (`PR-08`).
2. **Ce nu ține.** Modelul a găsit două contraexemple, verificate și pe hârtie: un răspuns OCR
   întârziat poate fi acceptat în timpul unei reîncercări (`CV-02`), iar corectarea poate da unei
   cheltuieli manuale o a doua linie (`CV-01`). `CV-01` a fost acceptată și corectată în `OP-03` pe
   06.12.2026, ca în aplicație, iar modelul rulat din nou arată că `PR-07` ține acum; `CV-02` e
   deschisă, pentru decizia echipei.
3. **Ce nu e stabilit.** Unde se ține semnalul pentru un document exportat și apoi șters (`CV-03`),
   ce primește o confirmare repetată (`CV-04`) și cine respinge un PDF stricat (`CV-06`).
4. **Proprietatea din plan** „din Eroare nu se ajunge niciodată în Confirmat” e falsă așa cum e scrisă,
   din cauza reîncercării cerute de `CF-03`. Propunem s-o înlocuim cu `PR-01` și `PR-02'` (`CV-05`).
5. **Alternativa.** Propunem să păstrăm separarea ciornei de evidență, pentru că garantează prin
   structură că totalurile și exportul nu conțin documente neconfirmate (`O-02`, `RD-07`). Costul ei
   e că corectarea și ștergerea sunt împărțite între două componente.
6. **Schimbarea `S-01`.** Atinge 2 invarianți, 3 contracte și o decizie de proiectare. Fără o regulă
   nouă de alocare a diferenței, `INV-05` cade la prima confirmare cu diferență (`PR-09`). Cu regula
   „diferența la Altele”, ține (`PR-10`). Prin comparație, `S-02` rămâne în `C-03`.
7. **Categoriile proprii (`S-03`).** Aplicația are 9 categorii de bază plus categorii proprii, iar
   dosarul spunea „exact 9” (`CV-07`). E cea mai mare dintre cele trei schimbări: atinge un concept
   din domeniu, doi invarianți, cinci componente și aduce `INV-07`, `OP-07` și `OP-08`. Regula „o
   categorie folosită nu se scoate” păstrează `INV-07` (`PR-14`); fără ea, `INV-07` cade (`PR-15`).
   Schimbarea a fost făcută în fazele 1–3 pe 03-04.12.2026.
8. **Întrebările deschise.** `QD-01`–`QD-07` sunt închise. Două răspunsuri au arătat defecte în
   proiectare: reducerile negative (`CV-09`) și siguranța categoriei (`CV-10`). Amândouă au fost
   corectate în fazele 1–3. `Q-04` (formatul SAGA) rămâne deschisă.
9. **Aplicația față de proiectare.** La verificare, aplicația nu respecta `DP-02` la corectarea unui
   document confirmat; echipa a păstrat `DP-02` în proiectare, iar din 01.12.2026 aplicația îl
   respectă (`CV-08`, închisă). Alte cinci diferențe sunt deschise, în
   [06-intrebari-deschise.md](06-intrebari-deschise.md).

## Executat și propus

Ce scrie „executat” a rulat cu adevărat:

```
node 04-verificare/model/model-stari.mjs
```

Rularea durează aproximativ 20 de secunde și nu are dependențe externe. Rezultatul din
[model/rezultat-rulare.txt](model/rezultat-rulare.txt) e cel al rulării din 29.11.2026, cu Node
v22.21.1. Pe 04.12.2026 l-am rulat din nou și a dat aceleași rezultate (diferă doar data și ora).
Pe 06.12.2026 am adăugat partea 1b, care repetă explorarea pe proiectarea corectată după `CV-01`, și
l-am rulat din nou. Rezultatul e în
[model/rezultat-rulare-2026-12-06.txt](model/rezultat-rulare-2026-12-06.txt): părțile 1, 2 și 3 dau
exact aceleași rezultate ca pe 29.11.2026, iar în partea 1b `PR-07` e adevărată. Rularea durează
acum aproximativ 40 de secunde.
Modelul e scris de noi după textul proiectării, deci poate repeta o neînțelegere a contractelor.
Limitele lui sunt în [02-proprietati.md](02-proprietati.md).

Ce scrie „propus” e urmărit pe hârtie, nu rulat. Scenariile, numele și sumele sunt pregătite de noi
pentru exemplu. Ce scrie despre aplicație e citit în codul ei, nu rulat.

## Identificatori noi

- `SC-xx`: scenariu, în [01-scenarii.md](01-scenarii.md);
- `PR-xx`: proprietate, în [02-proprietati.md](02-proprietati.md);
- `CV-xx`: constatare a verificării, în [05-constatari.md](05-constatari.md);
- `S-01a`, `S-01b`: variantele schimbării `S-01`, și `S-03`, schimbarea „categorii proprii”, în
  [04-schimbarea-cerintei.md](04-schimbarea-cerintei.md).

Identificatorii propuși de verificare și adăugați apoi în fazele 1–3 (`CF-17`, `R-10`, `Q-10`,
`REL-09`, `RD-14`, `D-12`, `ED-09`, `INV-07`, `OP-07`, `OP-08`, `DP-06`, `DP-07`) sunt definiți acolo.

> Am lucrat la ciornă cu un asistent AI (Claude, în Claude Code), în rol de autor de verificări și
> de model executabil. Modelul l-am rulat local, iar rezultatul e copiat neschimbat. Revizuirea se face
> separat, într-o conversație nouă (vezi [../revizuiri/handoff-faza-4.md](../revizuiri/handoff-faza-4.md)).
