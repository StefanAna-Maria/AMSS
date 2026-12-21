# Modificări de aplicat în fazele 1–4

Rezultă din deciziile ședinței din 17.12.2026 (vezi [jurnal-revizuiri.md](jurnal-revizuiri.md)).
Fișierele fiecărei faze se modifică doar cu acordul autorului ei, în câte un commit pe temă, cu
ID-ul constatării în mesaj. Rezumatele `handoff-faza-*.md` nu se modifică: sunt predări făcute la o
versiune anume.

Stare: **decisă** = echipa a hotărât; **de confirmat** = depinde de o lămurire încă deschisă în
jurnal.

## Faza 1 – `01-problema/` (autor: Florențiu Mihai)

| Unde | Modificarea | Din | Stare |
|---|---|---|---|
| `03-cerinte.md`, `CF-16` | „documentele” devine „documentele personale”. Soarta unei firme fără membri rămâne întrebare deschisă | `RV-05` | decisă |
| `03-cerinte.md`, ștergerea documentului (`CF-09`) | Un document exportat nu se mai șterge | `RV-45`, `CV-03` | de confirmat (sensul deciziei 4) |
| `03-cerinte.md`, `CF-04`, `CF-05`, `CF-08` | Răspunsul verificării: acoperă vreunul adăugarea sau ștergerea de linii înainte de confirmare? Dacă nu, cerință nouă | `RV-01` | de confirmat (cine verifică) |
| `04-ipoteze-si-intrebari.md`, `R-10` | Categoriile și contul de firmă, după clarificarea de la `RV-14` | `RV-14` | de confirmat |

## Faza 2 – `02-domeniu/` (autor: Andreea Dima)

| Unde | Modificarea | Din | Stare |
|---|---|---|---|
| `03-regulile-domeniului.md`, `RD-11` | Ștergerea nu e permisă după export | `RV-45`, `CV-03` | de confirmat |
| `04-distinctii-si-alternative.md`, `D-09` și `ED-08` | Un export nou îl stinge pe cel vechi; exemplu cu o factură storno (de retur) | `RV-45`, `RV-63` | decisă (exemplul e de scris) |
| `03-regulile-domeniului.md`, `RD-14`; `02-concepte-si-relatii.md`, `REL-09` | Categoriile la un document al firmei, după clarificarea de la `RV-14` | `RV-14`, `21`, `48` | de confirmat |

## Faza 3 – `03-proiectare/` (autor: Luisa Frincu)

| Unde | Modificarea | Din | Stare |
|---|---|---|---|
| `03-contracte-si-invarianti.md`, `OP-02` și `OP-04` | O linie a cărei categorie a fost scoasă între timp trece la Altele, „de verificat”, la confirmare | `RV-47` | decisă |
| `03-contracte-si-invarianti.md`, `OP-05` (postcondiția 3); `05-decizii-proiectare.md`, `DP-03` | Fără ștergere după export, deci fără semnal la ștergere. Marcajul „modificat după export” rămâne și se stinge la un export nou | `RV-45`, `CV-03` | de confirmat |
| `03-contracte-si-invarianti.md`, `OP-06` | Un export nou marchează exporturile vechi ca depășite | `RV-63` | decisă |
| `01-responsabilitati.md`, `C-01`; contract nou | Ștergerea contului șterge doar documentele personale; contract și direcția dependenței (fără ciclu) | `RV-05`, `RV-46` | decisă (contractul e de scris) |

## Faza 4 – `04-verificare/` (autor: Cristina Simion)

| Unde | Modificarea | Din | Stare |
|---|---|---|---|
| `05-constatari.md`, coloana „Decizia echipei” | `CV-02` respinsă, cu verificarea rămasă; `CV-03` altă soluție; `CV-04` deschisă; `CV-06` parțial acceptată | decizii 3, 4, 6, 8 | decisă |
| `01-scenarii.md`, `SC-16` | Documentul șters după export devine un caz refuzat | `RV-45` | de confirmat |
| `02-proprietati.md`, limitele modelului | `PR-14` nu acoperă ciornele, sau modelul se completează | `RV-60` | decisă |

## Întrebări de lămurit cu echipa înainte de a aplica

1. **Decizia 1:** `06-intrebari-deschise.md` (`QD-01`) spune, după aplicație, că categoriile sunt
   aceleași în contul personal și în cel al firmei. Rămâne regula din aplicație sau cea a echipei?
2. **Decizia 3:** o reîncercare anulează prima citire OCR? Dacă nu, răspunsul întârziat al primei
   citiri poate ajunge în timpul celei de-a doua.
3. **Decizia 4:** ce nu se mai permite după export: doar ștergerea sau și corectarea?
4. **Decizia 6:** la a doua confirmare, utilizatorul vede eroare sau „documentul e deja confirmat”?
5. **Decizia 8:** ce înseamnă „stricat”: un fișier care nu se deschide ca imagine sau PDF, sau unul
   care se deschide dar nu poate fi citit?
6. **Decizia 5:** cine verifică dacă o cerință existentă acoperă adăugarea de linii înainte de
   confirmare?
