# Comparația cu o alternativă de proiectare

## Ce comparăm

Cea mai importantă alegere de structură din [../03-proiectare/](../03-proiectare/) e separarea
dintre ciornă și evidență: documentele neconfirmate stau în `C-02` (Preluare și Flux Document), iar
cele confirmate în `C-04` (Validare și Evidență). `C-05` (raportare) și `C-06` (export) citesc doar
din `C-04`. Justificarea e în `01-responsabilitati.md`, punctul 2 de la „Justificarea granițelor”.

Alternativa plauzibilă, pe care proiectarea o pomenește, dar n-o urmărește până la capăt:

| | Proiectarea aleasă (**P**) | Alternativa (**A**) |
|-|----------------------------|---------------------|
| Unde stă documentul | În `C-02` până la confirmare, apoi în `C-04` | Într-o singură componentă, „Documente”, în orice stare |
| Ce e evidența | Tot ce e în `C-04` | Documentele din „Documente” care au starea `Confirmat` |
| Cine respectă `RD-07` | Structura: `C-05` și `C-06` nu văd `C-02` | Fiecare citire: `C-05` și `C-06` filtrează după stare |
| Confirmarea (`OP-04`) | Mută documentul din `C-02` în `C-04` | Schimbă starea documentului, în același loc |
| Corectarea (`OP-03`) și ștergerea (`OP-05`) | Împărțite: `C-02` înainte de confirmare, `C-04` după | O singură componentă, cu reguli diferite pe stare |

Alternativa e plauzibilă pentru că e forma cea mai simplă: un document are o stare, iar starea e un
câmp. Multe sisteme sunt construite așa.

## Criteriile

Le comparăm pe scenariile din [01-scenarii.md](01-scenarii.md) și pe cele două schimbări de cerință
din `01-problema/06-schimbarea-unei-cerinte.md`, nu pe preferințe.

| Criteriu | P | A | Scenariul care le deosebește |
|----------|---|---|-------------------------------|
| 1. O ciornă nu poate intra în totaluri sau în export (`RD-07`, `INV-05`) | Garantat de structură. Un raport nou scris în `C-05` nu poate vedea ciorne, chiar dacă autorul uită de ele | Garantat doar dacă fiecare citire filtrează după stare. Un raport nou fără filtru numără ciornele | `SC-06`: bonul lui Radu rămas în `De verificat` |
| 2. Un singur loc pentru regulile documentului | Nu. `OP-03` și `OP-05` au două componente responsabile, după stare | Da. Corectarea și ștergerea stau într-un singur loc | `SC-03` față de `SC-05`, `SC-13` față de `SC-16` |
| 3. Confirmarea e simplă și nu se poate face pe jumătate | Mai greu. Confirmarea mută documentul între două componente: trebuie să nu existe un moment în care e în ambele sau în niciuna | Ușor. Se schimbă o singură stare | `SC-14`: dubla apăsare pe confirmare |
| 4. Efectul schimbării `S-02` (prag 0,9) | Doar `C-03` | Doar componenta care aplică pragul. La fel | `S-02` |
| 5. Efectul schimbării `S-01` (confirmare cu diferență) | `C-04` trebuie să primească documente care nu respectă `INV-03`. Garanția „tot ce e în `C-04` respectă `INV-03`” cade | Se schimbă garda confirmării. Tot restul rămâne la fel | `S-01`, `PR-09` |
| 6. O corectare după confirmare nu scoate documentul din evidență | Natural: documentul e deja în `C-04`, iar `DP-02` îl ține acolo | La fel, cu `DP-02` | `SC-11` |
| 7. Cheltuiala manuală | Intră direct în `C-04` (`TR-09`), fără `C-02` | Intră direct cu starea `Confirmat` | `SC-04` |

## Ce iese din comparație

**Criteriul 1 e cel care contează cel mai mult.** `O-02` și `RD-07` sunt reguli centrale ale
proiectului: totalurile și exportul nu au voie să conțină documente neverificate. La **A**, regula
stă în N locuri (fiecare listă, fiecare total, exportul), iar o greșeală într-unul nu se vede până
când un contabil primește un fișier cu un bon neconfirmat. Exemplu concret: la **A**, dacă exportul
din `SC-06` uită filtrul, fișierul are 4 documente și 391,18 lei în loc de 3 și 376,18 lei (bonul
neconfirmat are 15,00 lei, după `ED-08`). La **P**,
greșeala nu se poate face, pentru că `C-06` nu are acces la `C-02`.

**Criteriile 2 și 3 sunt costul lui P.** Separarea împarte corectarea și ștergerea între două
componente și face din confirmare un transfer. Acest cost se vede deja în proiectare:

- `OP-03` și `OP-05` au câte două „componente responsabile”, după stare;
- `SC-14` arată că repetarea confirmării nu e tratată clar (`CV-04`). La un transfer între
  componente, o repetare a cererii e mai ușor de tratat greșit decât o simplă schimbare de stare.

**Criteriul 5 e un argument neașteptat pentru A.** Dacă echipa adoptă `S-01`, **P** pierde
proprietatea care o justifica pe jumătate („tot ce e în `C-04` respectă `INV-03`”). Separarea rămâne
utilă pentru criteriul 1, dar argumentul din `01-responsabilitati.md` („`C-04` devine singura
componentă care garantează `INV-03`”) trebuie rescris.

## Concluzia propusă

Păstrăm **P**. Criteriul 1 apără direct un obiectiv stabilit (`O-02`) și o regulă (`RD-07`), iar
costurile de la criteriile 2 și 3 se pot reduce în contracte, fără să schimbăm structura:

- `OP-04` să spună explicit că transferul din `C-02` în `C-04` e atomic și că o confirmare repetată
  pe un document deja `Confirmat` întoarce același rezultat (vezi `CV-04`);
- `OP-03` să aibă două variante numite separat (corectarea ciornei și corectarea după confirmare),
  ca diferența de reguli să fie vizibilă.

Dacă echipa adoptă `S-01`, comparația trebuie refăcută: criteriul 1 rămâne valabil, dar argumentul
pentru `INV-03` cade (vezi [04-schimbarea-cerintei.md](04-schimbarea-cerintei.md)).

Stare: comparație pe hârtie. Nu am construit un model separat pentru **A**.
