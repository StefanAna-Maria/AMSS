// Model executabil mic pentru Faza 4 (04-verificare/) — OCRInvoice, AMSS 2026/2027.
//
// Întrebarea concretă (vezi ../README.md):
//   Tabelul de tranziții TR-01–TR-10, împreună cu gărzile din contractele OP-01–OP-05 din
//   03-proiectare/, păstrează INV-03 și INV-05 pe orice drum? Pe ce drumuri ajunge un document din
//   Eroare în Confirmat?
//
// Nu e un prototip al aplicației. Modelăm un singur document (partea 1) și un cont cu câteva
// documente (partea 2), cu sume în bani (numere întregi), ca să nu apară erori de rotunjire.
// Ce NU modelăm: accesul între conturi (INV-02), exportul, ora, plata, magazinul, siguranța
// numerică (doar numărul de marcaje „de verificat”).
//
// Rulare:  node 04-verificare/model/model-stari.mjs
// Fără dependențe externe. Rezultatul unei rulări reale e în rezultat-rulare.txt.

// ---------------------------------------------------------------------------------------------
// Partea 1. Un singur document: explorare exhaustivă (BFS) a stărilor atinse
// ---------------------------------------------------------------------------------------------

const INEXISTENT = 'Inexistent';
const INCARCAT = 'Încărcat';
const IN_PROCESARE = 'În procesare';
const DE_VERIFICAT = 'De verificat';
const CONFIRMAT = 'Confirmat';
const EROARE = 'Eroare';
const STERS = 'Șters';

// Răspunsuri OCR posibile, luate din exemplele EA-01, EA-02 și EA-03 (sume în bani).
const VARIANTE_OCR = {
  'EA-01 (clar)': { linii: [1498, 450, 620], total: 2568, deVerificat: 0 },
  'EA-02 (o valoare nesigură)': { linii: [1498, 450, 620], total: 2568, deVerificat: 1 },
  'EA-03 (totalul nu se potrivește)': { linii: [1498, 450, 620], total: 2868, deVerificat: 0 },
};

// Valorile pe care utilizatorul le poate scrie la corectare (domeniu mic, ales ca să conțină
// corectarea din EA-03: DETERGENT 6,20 -> 9,20 și totalul 28,68), plus o sumă invalidă (0).
const VALORI_CORECTARE = [0, 620, 920, 2568, 2868];
const MAX_LINII = 4;
const MAX_INCERCARI = 3;

const suma = (xs) => xs.reduce((a, b) => a + b, 0);

function docNou() {
  return { stare: INEXISTENT, manual: false, linii: [], total: null, deVerificat: 0, incercare: 0, inZbor: [] };
}
const cheie = (d) => JSON.stringify(d);
const copie = (d) => ({ ...d, linii: [...d.linii], inZbor: [...d.inZbor] });

// INV-03: Confirmat => zero marcaje „de verificat” și totalul == suma liniilor, la ban.
const inv03 = (d) => d.stare !== CONFIRMAT || (d.deVerificat === 0 && d.total === suma(d.linii));
// INV-04 (partea de sume): orice linie are suma > 0.
const inv04 = (d) => d.stare !== CONFIRMAT || d.linii.every((x) => x > 0);
// REL-05 / D-07: o cheltuială manuală are exact o linie.
const rel05 = (d) => !d.manual || d.linii.length === 1;

// Corectările permise de OP-03: schimbarea unei linii, a totalului, adăugarea sau eliminarea unei
// linii, acceptarea unei valori „de verificat” (P-04) și, pentru Confirmat, perechea atomică
// linie + total din exemplul lui DP-02.
function corectari(d) {
  const rez = [];
  d.linii.forEach((_, i) => {
    for (const v of VALORI_CORECTARE) rez.push({ nume: `linia ${i + 1} = ${v}`, f: (x) => { x.linii[i] = v; } });
    rez.push({ nume: `elimină linia ${i + 1}`, f: (x) => { x.linii.splice(i, 1); } });
    for (const v of VALORI_CORECTARE) for (const t of VALORI_CORECTARE)
      rez.push({ nume: `linia ${i + 1} = ${v} și total = ${t}`, f: (x) => { x.linii[i] = v; x.total = t; } });
  });
  for (const t of VALORI_CORECTARE) rez.push({ nume: `total = ${t}`, f: (x) => { x.total = t; } });
  if (d.linii.length < MAX_LINII)
    for (const v of VALORI_CORECTARE) {
      rez.push({ nume: `adaugă linie ${v}`, f: (x) => { x.linii.push(v); } });
      // OP-03 primește mai multe modificări într-o singură operație: o linie nouă și totalul nou.
      // Doar pe Confirmat: în De verificat ar umfla explorarea fără să schimbe vreo proprietate.
      if (d.stare === CONFIRMAT) rez.push({ nume: `adaugă linie ${v} și total = noua sumă a liniilor`, f: (x) => { x.linii.push(v); x.total = suma(x.linii); } });
    }
  if (d.deVerificat > 0) rez.push({ nume: 'acceptă o valoare „de verificat” (P-04)', f: (x) => { x.deVerificat -= 1; } });
  return rez;
}

// Tranzițiile, scrise cât mai aproape de tabelul din 03-proiectare/04-stari-si-tranzitii.md.
// Fiecare întoarce { tr, eticheta, d } pentru un pas acceptat. Pașii respinși sunt numărați.
const respinse = {};
// CV-01, corectat în OP-03 pe 06.12.2026 (precondiția 4): la o cheltuială manuală nu se adaugă și nu
// se elimină linii. Fals = proiectarea de la a772f08, așa cum a fost verificată; adevărat = proiectarea
// corectată (folosit doar în partea 1b).
let gardaCV01 = false;
const respinge = (motiv) => { respinse[motiv] = (respinse[motiv] || 0) + 1; };

function pasi(d) {
  const rez = [];
  const adauga = (tr, eticheta, f) => { const x = copie(d); f(x); rez.push({ tr, eticheta, d: x }); };

  if (d.stare === INEXISTENT) {
    adauga('TR-01', 'OP-01 încărcare', (x) => { x.stare = INCARCAT; });
    adauga('TR-09', 'cheltuială manuală 10,00 lei', (x) => { x.stare = CONFIRMAT; x.manual = true; x.linii = [1000]; x.total = 1000; });
  }
  if (d.stare === INCARCAT) {
    adauga('TR-02', 'trimitere la OCR (încercarea 1)', (x) => { x.stare = IN_PROCESARE; x.incercare = 1; x.inZbor.push(1); });
  }
  if (d.stare === IN_PROCESARE) {
    // Timeout (I-09): cererea rămâne „în zbor”, iar răspunsul ei poate sosi mai târziu.
    adauga('TR-04', 'timeout OCR (I-09)', (x) => { x.stare = EROARE; });
    // Motorul OCR răspunde cu eroare sau document ilizibil: răspunsul încercării curente e consumat.
    adauga('TR-04', 'motor OCR indisponibil / ilizibil', (x) => { x.stare = EROARE; x.inZbor = x.inZbor.filter((i) => i !== x.incercare); });
    respinge('OP-05: ștergere în „În procesare”');
  }
  if (d.stare === EROARE && d.incercare < MAX_INCERCARI) {
    adauga('TR-05', `reîncercare (încercarea ${d.incercare + 1})`, (x) => { x.stare = IN_PROCESARE; x.incercare += 1; x.inZbor.push(x.incercare); });
  }
  // OP-02: un răspuns OCR reușit e acceptat doar dacă documentul e „În procesare”. Contractul nu
  // spune din ce încercare trebuie să vină răspunsul; modelul urmează textul contractului.
  for (const id of new Set(d.inZbor)) {
    for (const [nume, v] of Object.entries(VARIANTE_OCR)) {
      if (d.stare === IN_PROCESARE) {
        adauga('TR-03', `răspuns OCR din încercarea ${id}: ${nume}`, (x) => {
          x.inZbor = x.inZbor.filter((i) => i !== id);
          x.stare = DE_VERIFICAT; x.linii = [...v.linii]; x.total = v.total; x.deVerificat = v.deVerificat;
          x.raspunsAcceptatDin = id;
        });
      } else {
        adauga('ignorat', `răspuns OCR tardiv din încercarea ${id} (ignorat, OP-02)`, (x) => { x.inZbor = x.inZbor.filter((i) => i !== id); });
      }
    }
  }
  if (d.stare === DE_VERIFICAT) {
    for (const c of corectari(d)) {
      const x = copie(d); c.f(x);
      if (x.linii.some((v) => v <= 0) || x.total <= 0) { respinge('OP-03: sumă <= 0 (INV-04)'); continue; }
      delete x.raspunsAcceptatDin;
      rez.push({ tr: 'TR-06', eticheta: `corectare: ${c.nume}`, d: x });
    }
    // TR-07 / OP-04: zero marcaje, cel puțin o linie, totalul se potrivește la ban.
    if (d.deVerificat === 0 && d.linii.length >= 1 && d.total === suma(d.linii)) {
      adauga('TR-07', 'OP-04 confirmare', (x) => { x.stare = CONFIRMAT; delete x.raspunsAcceptatDin; });
    } else respinge('OP-04: confirmare cu marcaje sau cu diferență de total');
  }
  if (d.stare === CONFIRMAT) {
    for (const c of corectari(d)) {
      const x = copie(d); c.f(x);
      // TR-08 / DP-02: corectarea e acceptată atomic doar dacă INV-03 și INV-04 rămân adevărate.
      const ok = x.linii.length >= 1 && x.linii.every((v) => v > 0) && x.total > 0 && x.total === suma(x.linii) && x.deVerificat === 0;
      if (!ok) { respinge('OP-03/DP-02: corectare care ar strica INV-03 sau INV-04 pe un Confirmat'); continue; }
      if (gardaCV01 && x.manual && x.linii.length !== d.linii.length) { respinge('OP-03 (precondiția 4, CV-01): linie adăugată sau eliminată la o cheltuială manuală'); continue; }
      rez.push({ tr: 'TR-08', eticheta: `corectare după confirmare: ${c.nume}`, d: x });
    }
  }
  if ([INCARCAT, DE_VERIFICAT, CONFIRMAT, EROARE].includes(d.stare)) {
    adauga('TR-10', 'OP-05 ștergere', (x) => { x.stare = STERS; x.linii = []; x.total = null; x.deVerificat = 0; });
  }
  return rez;
}

function exploreaza() {
  const start = docNou();
  const parinte = new Map([[cheie(start), null]]);
  const coada = [start];
  const muchii = [];
  while (coada.length) {
    const d = coada.shift();
    for (const p of pasi(d)) {
      muchii.push({ din: d, ...p });
      const k = cheie(p.d);
      if (!parinte.has(k)) { parinte.set(k, { d, p }); coada.push(p.d); }
    }
  }
  return { parinte, muchii, stari: [...parinte.keys()].map((k) => JSON.parse(k)) };
}

function drum(parinte, d) {
  const pasiDrum = [];
  let k = cheie(d);
  while (parinte.get(k)) { const { d: prev, p } = parinte.get(k); pasiDrum.unshift(`${p.tr} ${p.eticheta}  ->  ${p.d.stare}`); k = cheie(prev); }
  return pasiDrum;
}

// Drum minim între două stări date, pe graful de stări atinse (BFS din fiecare stare-sursă).
function drumIntre(muchii, esteSursa, esteTinta) {
  const adj = new Map();
  for (const m of muchii) { const k = cheie(m.din); if (!adj.has(k)) adj.set(k, []); adj.get(k).push(m); }
  for (const m0 of muchii) {
    if (!esteSursa(m0.din)) continue;
    const vazut = new Map([[cheie(m0.din), null]]);
    const coada = [m0.din];
    while (coada.length) {
      const d = coada.shift();
      if (esteTinta(d)) {
        const p = []; let k = cheie(d);
        while (vazut.get(k)) { const m = vazut.get(k); p.unshift(`${m.tr} ${m.eticheta}  ->  ${m.d.stare}`); k = cheie(m.din); }
        return { start: m0.din, pasi: p };
      }
      for (const m of adj.get(cheie(d)) || []) {
        const k = cheie(m.d);
        if (!vazut.has(k)) { vazut.set(k, m); coada.push(m.d); }
      }
    }
  }
  return null;
}

function partea1() {
  console.log('=== Partea 1. Un document, explorare exhaustivă ===');
  const { parinte, muchii, stari } = exploreaza();
  console.log(`Stări atinse: ${stari.length}. Pași (muchii) explorați: ${muchii.length}.`);
  const peStari = {};
  for (const s of stari) peStari[s.stare] = (peStari[s.stare] || 0) + 1;
  console.log('Stări atinse, pe starea documentului:', JSON.stringify(peStari));

  const rezultat = (id, text, ok, detalii) => {
    console.log(`\n[${id}] ${text}: ${ok ? 'ADEVĂRAT' : 'FALS'}`);
    if (detalii) for (const l of detalii) console.log('    ' + l);
  };

  // PR-01: nicio tranziție directă Eroare -> Confirmat.
  const directe = muchii.filter((m) => m.din.stare === EROARE && m.d.stare === CONFIRMAT);
  rezultat('PR-01', 'Nicio tranziție directă Eroare -> Confirmat', directe.length === 0);

  // PR-02: formularea din plan: „din Eroare nu se ajunge niciodată în Confirmat”.
  const w = drumIntre(muchii, (d) => d.stare === EROARE, (d) => d.stare === CONFIRMAT);
  const pana = w ? drum(parinte, w.start) : [];
  rezultat('PR-02', 'Din Eroare nu se ajunge niciodată în Confirmat (pe niciun drum)', w === null,
    w ? ['Contraexemplu (drum minim găsit, de la început):', ...[...pana, ...w.pasi].map((p, i) => `  ${i + 1}. ${p}`)] : null);

  // PR-03: orice intrare în Confirmat dintr-o altă stare vine din TR-07 (din De verificat) sau
  // TR-09 (cheltuială manuală). Buclele pe Confirmat sunt doar TR-08 sau un răspuns OCR tardiv ignorat.
  const intrari = muchii.filter((m) => m.d.stare === CONFIRMAT && m.din.stare !== CONFIRMAT);
  const bucle = muchii.filter((m) => m.d.stare === CONFIRMAT && m.din.stare === CONFIRMAT);
  const rele = [
    ...intrari.filter((m) => !((m.tr === 'TR-07' && m.din.stare === DE_VERIFICAT) || m.tr === 'TR-09')),
    ...bucle.filter((m) => !(m.tr === 'TR-08' || m.tr === 'ignorat')),
  ];
  rezultat('PR-03', 'Se intră în Confirmat doar prin TR-07 sau TR-09; buclele pe Confirmat sunt doar TR-08', rele.length === 0,
    [`Intrări din altă stare: ${intrari.length}. Bucle pe Confirmat: ${bucle.length}.`,
      ...rele.slice(0, 3).map((m) => `Pas neașteptat: ${m.tr} ${m.eticheta}, din ${m.din.stare}`)]);

  // PR-04: INV-03 și INV-04 în orice stare Confirmat atinsă.
  const confirmate = stari.filter((s) => s.stare === CONFIRMAT);
  const incalcari03 = confirmate.filter((s) => !inv03(s) || !inv04(s));
  rezultat('PR-04', 'INV-03 și INV-04 (sume > 0) țin în orice stare Confirmat atinsă', incalcari03.length === 0,
    [`Stări Confirmat verificate: ${confirmate.length}`]);

  // PR-05: un document Confirmat nu iese din Confirmat decât prin ștergere.
  const iesiri = muchii.filter((m) => m.din.stare === CONFIRMAT && m.d.stare !== CONFIRMAT && m.d.stare !== STERS);
  rezultat('PR-05', 'Din Confirmat se pleacă doar spre Confirmat (TR-08) sau Șters (TR-10)', iesiri.length === 0);

  // PR-06: răspunsul OCR acceptat vine din încercarea curentă.
  const tardive = muchii.filter((m) => m.tr === 'TR-03' && m.d.raspunsAcceptatDin !== m.din.incercare);
  let det = null;
  if (tardive.length) {
    const m = tardive.sort((a, b) => drum(parinte, a.din).length - drum(parinte, b.din).length)[0];
    det = ['Contraexemplu:', ...drum(parinte, m.din).map((p, i) => `  ${i + 1}. ${p}`),
      `  ${drum(parinte, m.din).length + 1}. ${m.tr} ${m.eticheta}  ->  ${m.d.stare}   <-- răspunsul încercării ${m.d.raspunsAcceptatDin} acceptat în timpul încercării ${m.din.incercare}`];
  }
  rezultat('PR-06', 'Un răspuns OCR e acceptat doar dacă vine din încercarea curentă', tardive.length === 0, det);

  // PR-07: o cheltuială manuală are exact o linie (REL-05, D-07), și după corectare.
  const manualeRele = stari.filter((s) => s.stare === CONFIRMAT && !rel05(s));
  let det7 = null;
  if (manualeRele.length) {
    const s = manualeRele.sort((a, b) => drum(parinte, a).length - drum(parinte, b).length)[0];
    det7 = ['Contraexemplu:', ...drum(parinte, s).map((p, i) => `  ${i + 1}. ${p}`), `  Liniile cheltuielii manuale: ${JSON.stringify(s.linii)}`];
  }
  rezultat('PR-07', 'O cheltuială manuală confirmată are exact o linie (REL-05), și după corectare', manualeRele.length === 0, det7);

  console.log('\nPași respinși de gărzi (numărați pe toată explorarea):');
  for (const [m, n] of Object.entries(respinse)) console.log(`    ${m}: ${n}`);
}

// Partea 1b (adăugată pe 06.12.2026): aceeași explorare, pe proiectarea corectată după CV-01.
function partea1b() {
  console.log('\n=== Partea 1b. Proiectarea corectată după CV-01 (OP-03, precondiția 4) ===');
  gardaCV01 = true;
  for (const k of Object.keys(respinse)) delete respinse[k];
  const { muchii, stari } = exploreaza();
  console.log(`Stări atinse: ${stari.length}. Pași (muchii) explorați: ${muchii.length}.`);
  const manualeRele = stari.filter((s) => s.stare === CONFIRMAT && !rel05(s));
  console.log(`\n[PR-07] O cheltuială manuală confirmată are exact o linie (REL-05), și după corectare: ${manualeRele.length === 0 ? 'ADEVĂRAT' : 'FALS'}`);
  const manuale = stari.filter((s) => s.stare === CONFIRMAT && s.manual);
  console.log(`    Stări Confirmat de cheltuială manuală verificate: ${manuale.length}`);
  const confirmate = stari.filter((s) => s.stare === CONFIRMAT);
  console.log(`[PR-04] INV-03 și INV-04 (sume > 0) țin în orice stare Confirmat atinsă: ${confirmate.every((s) => inv03(s) && inv04(s)) ? 'ADEVĂRAT' : 'FALS'}`);
  console.log('\nPași respinși de gărzi (numărați pe toată explorarea):');
  for (const [m, n] of Object.entries(respinse)) console.log(`    ${m}: ${n}`);
  gardaCV01 = false;
}

// ---------------------------------------------------------------------------------------------
// Partea 2. Un cont cu mai multe documente: INV-05 pe secvențe aleatoare, cu și fără S-01
// ---------------------------------------------------------------------------------------------

// Generator pseudo-aleator cu sămânță fixă, ca rularea să se poată repeta exact (mulberry32).
function rng(samanta) {
  let a = samanta >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Submulțime din cele 9 categorii de bază (lista completă e în 06-intrebari-deschise.md, QD-01).
const CATEGORII = ['Alimente', 'Transport', 'Casă și utilități', 'Sănătate', 'Altele'];
const LUNI = ['2026-10', '2026-11'];

// alocareAltele: regula nouă propusă în 01-problema/06 pentru S-01 (diferența acceptată intră la Altele).
function verificaInv05(evidenta, alocareAltele) {
  for (const luna of LUNI) {
    const docs = evidenta.filter((d) => d.luna === luna);
    const totalLuna = suma(docs.map((d) => d.total));
    const peCategorii = {};
    for (const d of docs) for (const l of d.linii) peCategorii[l.cat] = (peCategorii[l.cat] || 0) + l.suma;
    if (alocareAltele) for (const d of docs) peCategorii.Altele = (peCategorii.Altele || 0) + d.diferentaAcceptata;
    const sumaCategorii = suma(Object.values(peCategorii));
    if (totalLuna !== sumaCategorii) return { luna, totalLuna, sumaCategorii };
  }
  return null;
}

function simuleaza({ s01, alocareAltele = false, pasiTotal, samanta }) {
  const r = rng(samanta);
  const alege = (xs) => xs[Math.floor(r() * xs.length)];
  const sumaAleatoare = () => 100 * (1 + Math.floor(r() * 50)) + alege([0, 50, 99]);
  const evidenta = [];
  let id = 0, incalcari = 0, primul = null;
  const jurnal = [];

  for (let pas = 0; pas < pasiTotal; pas++) {
    const op = alege(['confirmă scanat', 'manual', 'corectează', 'categorie', 'șterge']);
    let descriere = '';
    if (op === 'confirmă scanat') {
      const linii = Array.from({ length: 1 + Math.floor(r() * 3) }, () => ({ suma: sumaAleatoare(), cat: alege(CATEGORII) }));
      const s = suma(linii.map((l) => l.suma));
      // OCR-ul poate sări peste o linie: totalul citit e mai mare decât suma liniilor.
      const diferenta = r() < 0.3 ? alege([100, 250, 300]) : 0;
      const total = s + diferenta;
      if (diferenta === 0 || s01) {
        evidenta.push({ id: ++id, luna: alege(LUNI), linii, total, diferentaAcceptata: diferenta });
        descriere = `confirmă document #${id}: linii ${linii.map((l) => l.suma).join('+')} = ${s}, total ${total}` + (diferenta ? ` (diferență acceptată ${diferenta}, S-01)` : '');
      } else descriere = `confirmare respinsă: diferență ${diferenta} (OP-04)`;
    } else if (op === 'manual') {
      const v = sumaAleatoare();
      evidenta.push({ id: ++id, luna: alege(LUNI), linii: [{ suma: v, cat: alege(CATEGORII) }], total: v, diferentaAcceptata: 0 });
      descriere = `cheltuială manuală #${id}: ${v}`;
    } else if (evidenta.length) {
      const d = alege(evidenta);
      if (op === 'corectează') {
        const i = Math.floor(r() * d.linii.length);
        const nou = sumaAleatoare();
        const delta = nou - d.linii[i].suma;
        const totalNou = r() < 0.5 ? d.total + delta : d.total; // uneori utilizatorul uită să schimbe totalul
        const sumaNoua = suma(d.linii.map((l, j) => (j === i ? nou : l.suma)));
        // DP-02: corectarea e atomică. Cu S-01, diferența acceptată la confirmare se păstrează, dar nu
        // apare una nouă la corectare (S-01 slăbește doar confirmarea, OP-04).
        const ok = totalNou - sumaNoua === d.diferentaAcceptata;
        if (ok) { d.linii[i].suma = nou; d.total = totalNou; if (r() < 0.2) d.luna = alege(LUNI); descriere = `corectare acceptată pe #${d.id}`; }
        else descriere = `corectare respinsă pe #${d.id} (DP-02)`;
      } else if (op === 'categorie') {
        alege(d.linii).cat = alege(CATEGORII); descriere = `schimbare de categorie pe #${d.id}`;
      } else {
        evidenta.splice(evidenta.indexOf(d), 1); descriere = `ștergere #${d.id}`;
      }
    } else descriere = `${op}: evidența e goală, nimic de făcut`;

    jurnal.push(descriere);
    const v = verificaInv05(evidenta, alocareAltele);
    if (v) { incalcari++; if (!primul) primul = { pas: pas + 1, ...v, cauza: descriere }; }
  }
  const cuDiferenta = evidenta.filter((d) => d.diferentaAcceptata > 0).length;
  return { incalcari, primul, cuDiferenta, inEvidenta: evidenta.length };
}

function partea2() {
  console.log('\n=== Partea 2. Un cont, INV-05 pe secvențe aleatoare (sămânță fixă) ===');
  const PASI = 20000, SAMANTA = 2026;
  const bani = (x) => (x / 100).toFixed(2).replace('.', ',') + ' lei';

  const a = simuleaza({ s01: false, pasiTotal: PASI, samanta: SAMANTA });
  console.log(`\n[PR-08] Proiectarea actuală: INV-05 (totalul lunii == suma pe categorii) după fiecare din ${PASI} pași: ${a.incalcari === 0 ? 'ADEVĂRAT' : 'FALS'}`);
  console.log(`    Pași după care INV-05 nu ținea: ${a.incalcari}`);

  const raport = (id, text, x) => {
    console.log(`\n[${id}] ${text}: ${x.incalcari === 0 ? 'ADEVĂRAT' : 'FALS'}`);
    console.log(`    Pași după care INV-05 nu ținea: ${x.incalcari} din ${PASI}. La final: ${x.inEvidenta} documente în evidență, ${x.cuDiferenta} cu diferență acceptată.`);
    if (x.primul) {
      console.log(`    Primul contraexemplu, la pasul ${x.primul.pas}: ${x.primul.cauza}`);
      console.log(`    Luna ${x.primul.luna}: totalul lunii ${bani(x.primul.totalLuna)}, suma pe categorii ${bani(x.primul.sumaCategorii)}`);
    }
  };
  raport('PR-09', 'Cu S-01 (confirmare cu diferență acceptată), fără regulă nouă: INV-05 ține',
    simuleaza({ s01: true, pasiTotal: PASI, samanta: SAMANTA }));
  raport('PR-10', 'Cu S-01 și regula „diferența acceptată intră la Altele”: INV-05 ține',
    simuleaza({ s01: true, alocareAltele: true, pasiTotal: PASI, samanta: SAMANTA }));
}

// ---------------------------------------------------------------------------------------------
// Partea 3. Categoriile proprii (schimbarea S-03): INV-05 și INV-07 pe secvențe aleatoare
// ---------------------------------------------------------------------------------------------
//
// Regulile, după aplicația echipei (vezi 06-intrebari-deschise.md):
// - 9 categorii de bază; utilizatorul poate adăuga categorii proprii și le poate scoate pe cele
//   de bază (ascunse) sau pe cele proprii (șterse), dar nu și Altele;
// - scoaterea unei categorii e blocată dacă o folosește vreo linie a unui document din cont;
// - o linie nouă primește doar o categorie disponibilă (de bază neascunsă sau proprie existentă);
// - categoriile nu se redenumesc; liniile de reducere pot avea sumă negativă (QD-02).
// INV-07 (propus): orice linie din evidență are o categorie care există în contul ei
// (de bază, chiar ascunsă, sau proprie neștearsă).

const BAZA = ['Alimente', 'Restaurante și cafenele', 'Transport', 'Casă și utilități', 'Sănătate', 'Cumpărături', 'Timp liber', 'Educație', 'Altele'];

function simuleazaCategorii({ blocheazaStergerea, pasiTotal, samanta }) {
  const r = rng(samanta);
  const alege = (xs) => xs[Math.floor(r() * xs.length)];
  const proprii = new Set();
  const ascunse = new Set();
  const evidenta = [];
  let idCat = 0, idDoc = 0;
  let incalcari05 = 0, incalcari07 = 0, primul07 = null, stergeriBlocate = 0, reduceri = 0;
  const disponibile = () => [...BAZA.filter((c) => !ascunse.has(c)), ...proprii];
  const exista = (c) => BAZA.includes(c) || proprii.has(c);
  const folosita = (c) => evidenta.some((d) => d.linii.some((l) => l.cat === c));

  for (let pas = 0; pas < pasiTotal; pas++) {
    const op = alege(['adaugă categorie', 'scoate categorie', 'confirmă scanat', 'manual', 'schimbă categoria unei linii', 'șterge document']);
    let descriere = op;
    if (op === 'adaugă categorie') {
      proprii.add(`Proprie-${++idCat}`);
    } else if (op === 'scoate categorie') {
      const c = alege([...disponibile()].filter((x) => x !== 'Altele'));
      if (c) {
        if (blocheazaStergerea && folosita(c)) { stergeriBlocate++; descriere = `scoaterea categoriei ${c} e blocată: e folosită`; }
        else { if (BAZA.includes(c)) ascunse.add(c); else proprii.delete(c); descriere = `scoate categoria ${c}`; }
      }
    } else if (op === 'confirmă scanat') {
      const linii = Array.from({ length: 1 + Math.floor(r() * 3) }, () => ({ suma: 100 * (1 + Math.floor(r() * 40)), cat: alege(disponibile()) }));
      if (r() < 0.3) { linii.push({ suma: -50 * (1 + Math.floor(r() * 2)), cat: linii[0].cat }); reduceri++; } // reducere (QD-02)
      const total = suma(linii.map((l) => l.suma));
      if (total > 0) evidenta.push({ id: ++idDoc, luna: alege(LUNI), linii, total, diferentaAcceptata: 0 });
    } else if (op === 'manual') {
      const v = 100 * (1 + Math.floor(r() * 40));
      evidenta.push({ id: ++idDoc, luna: alege(LUNI), linii: [{ suma: v, cat: alege(disponibile()) }], total: v, diferentaAcceptata: 0 });
    } else if (evidenta.length && op === 'schimbă categoria unei linii') {
      alege(alege(evidenta).linii).cat = alege(disponibile());
    } else if (evidenta.length && op === 'șterge document') {
      evidenta.splice(Math.floor(r() * evidenta.length), 1);
    }
    if (verificaInv05(evidenta, false)) incalcari05++;
    const orfana = evidenta.flatMap((d) => d.linii.map((l) => ({ d, l }))).find(({ l }) => !exista(l.cat));
    if (orfana) { incalcari07++; if (!primul07) primul07 = { pas: pas + 1, descriere, doc: orfana.d.id, cat: orfana.l.cat }; }
  }
  return { incalcari05, incalcari07, primul07, stergeriBlocate, reduceri, proprii: proprii.size, ascunse: ascunse.size };
}

function partea3() {
  console.log('\n=== Partea 3. Categorii proprii și reduceri (S-03, QD-02), sămânță fixă ===');
  const PASI = 20000, SAMANTA = 2026;
  const a = simuleazaCategorii({ blocheazaStergerea: true, pasiTotal: PASI, samanta: SAMANTA });
  console.log(`\n[PR-14] Cu scoaterea blocată pentru categoriile folosite: INV-05 și INV-07 țin după fiecare din ${PASI} pași: ${a.incalcari05 === 0 && a.incalcari07 === 0 ? 'ADEVĂRAT' : 'FALS'}`);
  console.log(`    Încălcări INV-05: ${a.incalcari05}. Încălcări INV-07: ${a.incalcari07}. Scoateri blocate: ${a.stergeriBlocate}. Documente cu reducere: ${a.reduceri}. La final: ${a.proprii} categorii proprii, ${a.ascunse} de bază ascunse.`);
  const b = simuleazaCategorii({ blocheazaStergerea: false, pasiTotal: PASI, samanta: SAMANTA });
  console.log(`\n[PR-15] Fără blocare (o categorie folosită se poate șterge): INV-07 ține: ${b.incalcari07 === 0 ? 'ADEVĂRAT' : 'FALS'}`);
  console.log(`    Încălcări INV-05: ${b.incalcari05}. Pași după care INV-07 nu ținea: ${b.incalcari07} din ${PASI}.`);
  if (b.primul07) console.log(`    Primul contraexemplu, la pasul ${b.primul07.pas}: „${b.primul07.descriere}”; documentul #${b.primul07.doc} are o linie în categoria ștearsă ${b.primul07.cat}.`);
}

console.log(`Rulat cu Node ${process.version}, ${new Date().toISOString()}\n`);
partea1();
partea1b();
partea2();
partea3();
