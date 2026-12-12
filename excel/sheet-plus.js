/* ============================================================
   digikult — more Excel functions for the érettségi practice pages
   ------------------------------------------------------------
   Load after sheet.js. Adds the functions the exam needs beyond the
   8th-grade set (those pages don't load this file, so their function
   list stays short): ÉS, VAGY, NEM, HAHIBA, ÁTLAGHA, DARABHATÖBB,
   SZUMHATÖBB, DARABÜRES, FKERES, INDEX, HOL.VAN, NAGY, KICSI, SORSZÁM,
   BAL, JOBB, KÖZÉP, HOSSZ, SZÖVEG.KERES, ÖSSZEFŰZ, ABS, INT, MARADÉK,
   KEREKÍTÉS.LE, KEREKÍTÉS.FEL, SZORZAT.
   ============================================================ */
(function () {
  "use strict";
  const { XErr, E, toNum, toBool, matcher, compare, numbersOf, roundHalf, low, ALIAS, def, orZero } = XL._util;
  const isErr = XL.isErr, textOf = XL.textOf;
  const NA = why => new XErr("#HIÁNYZIK", why || "A keresett érték nincs meg a tartományban.");
  XL.ERR_HELP["#HIÁNYZIK"] = "A keresett érték nem található: elírás, vagy rossz a keresési tartomány? FKERES-nél és HOL.VAN-nál pontos egyezéshez a 4., illetve 3. rész HAMIS vagy 0 legyen.";
  const isRange = a => a && a.range;
  const width = a => a.g.c2 - a.g.c1 + 1, height = a => a.g.r2 - a.g.r1 + 1;
  const at = (a, r, c) => a.vals[r * width(a) + c];
  const num = (v, what) => { const n = toNum(v); return isErr(n) ? n : n; };
  const txt = v => isErr(v) ? v : (v && v.range) ? E.value("Itt egyetlen cella kell, nem tartomány.") : textOf(v);
  const needRange = (a, fn, part) => isRange(a) ? null : E.value(`${XL.Az(fn)} ${fn} ${part} része egy tartomány legyen, pl. B2:B20.`);

  /* ---------- logic ---------- */
  def("ÉS", "logikai1; [logikai2]; …", "IGAZ, ha minden feltétel igaz. Pl. =ÉS(B2>5;C2=\"igen\")", 1, 255, args => {
    for (const a of args) { const b = toBool(a); if (isErr(b)) return b; if (!b) return false; } return true; });
  def("VAGY", "logikai1; [logikai2]; …", "IGAZ, ha legalább egy feltétel igaz.", 1, 255, args => {
    let any = false; for (const a of args) { const b = toBool(a); if (isErr(b)) return b; if (b) any = true; } return any; });
  def("NEM", "logikai", "Megfordítja: IGAZ-ból HAMIS lesz, HAMIS-ból IGAZ.", 1, 1, args => { const b = toBool(args[0]); return isErr(b) ? b : !b; });
  def("HAHIBA", "érték; érték_hiba_esetén", "Ha az első rész hibát ad (pl. #HIÁNYZIK, #ZÉRÓOSZTÓ!), a második részt adja helyette.", 2, 2, (nodes, ev) => {
    const v = ev(nodes[0]); return isErr(v) ? orZero(ev(nodes[1])) : orZero(v); }, true);

  /* ---------- conditional counting and summing ---------- */
  function pairs(args, fn) {            /* tartomány1; kritérium1; tartomány2; kritérium2; … */
    if (args.length % 2) return E.value(`${XL.Az(fn)} ${fn} részei párban állnak: tartomány; kritérium; tartomány; kritérium…`);
    const out = [];
    for (let i = 0; i < args.length; i += 2) {
      const bad = needRange(args[i], fn, `${i + 1}.`); if (bad) return bad;
      const m = matcher(args[i + 1]); if (isErr(m)) return m;
      if (out.length && args[i].vals.length !== out[0].r.vals.length) return E.value(`${XL.Az(fn)} ${fn} tartományai egyforma méretűek legyenek.`);
      out.push({ r: args[i], m });
    }
    return out;
  }
  const hits = ps => ps[0].r.vals.map((_, k) => ps.every(p => p.m(p.r.vals[k])));
  def("DARABHATÖBB", "tartomány1; kritérium1; [tartomány2; kritérium2]; …", "Megszámolja azokat a sorokat, amelyek minden feltételnek megfelelnek.", 2, 254, args => {
    const ps = pairs(args, "DARABHATÖBB"); return isErr(ps) ? ps : hits(ps).filter(Boolean).length; });
  def("SZUMHATÖBB", "összeg_tartomány; tartomány1; kritérium1; …", "Összeadja azoknak a soroknak a számait, amelyek minden feltételnek megfelelnek.", 3, 255, args => {
    const bad = needRange(args[0], "SZUMHATÖBB", "első"); if (bad) return bad;
    const ps = pairs(args.slice(1), "SZUMHATÖBB"); if (isErr(ps)) return ps;
    let s = 0; hits(ps).forEach((h, k) => { const v = args[0].vals[k]; if (h && typeof v === "number") s += v; }); return s; });
  def("ÁTLAGHA", "tartomány; kritérium; [átlag_tartomány]", "Azoknak a számoknak az átlaga, amelyek sora megfelel a feltételnek.", 2, 3, args => {
    const bad = needRange(args[0], "ÁTLAGHA", "első"); if (bad) return bad;
    const m = matcher(args[1]); if (isErr(m)) return m;
    const src = isRange(args[2]) ? args[2] : args[0]; let s = 0, n = 0;
    args[0].vals.forEach((v, k) => { const x = src.vals[k]; if (m(v) && typeof x === "number") { s += x; n++; } });
    return n ? s / n : E.div0("Az ÁTLAGHA egyetlen, a feltételnek megfelelő számot sem talált."); });
  def("ÁTLAGHATÖBB", "átlag_tartomány; tartomány1; kritérium1; …", "Azoknak a számoknak az átlaga, amelyek sora minden feltételnek megfelel.", 3, 255, args => {
    const bad = needRange(args[0], "ÁTLAGHATÖBB", "első"); if (bad) return bad;
    const ps = pairs(args.slice(1), "ÁTLAGHATÖBB"); if (isErr(ps)) return ps;
    let s = 0, n = 0; hits(ps).forEach((h, k) => { const v = args[0].vals[k]; if (h && typeof v === "number") { s += v; n++; } });
    return n ? s / n : E.div0("Egyetlen sor sem felel meg minden feltételnek."); });
  def("DARABÜRES", "tartomány", "Megszámolja az üres cellákat.", 1, 1, args => {
    const bad = needRange(args[0], "DARABÜRES", "első"); return bad || args[0].vals.filter(v => v === null || v === "").length; });

  /* ---------- lookup ---------- */
  def("FKERES", "keresési_érték; tábla; oszlop_szám; [tartományban_keres]", "A tábla első oszlopában megkeresi az értéket, és ugyanabból a sorból adja a megadott oszlop értékét. Pontos egyezéshez a 4. rész: HAMIS (vagy 0).", 3, 4, args => {
    const t = args[1], bad = needRange(t, "FKERES", "második"); if (bad) return bad;
    const k = toNum(args[2]); if (isErr(k)) return k;
    if (k < 1 || k > width(t)) return E.ref(`A tábla csak ${width(t)} oszlopos, a ${Math.trunc(k)}. oszlop nincs benne.`);
    const exact = args.length > 3 ? !toBool(args[3]) : false, x = args[0];
    let row = -1;
    if (exact) { for (let r = 0; r < height(t); r++) if (compare(at(t, r, 0), x) === 0) { row = r; break; } }
    else { for (let r = 0; r < height(t); r++) { const c = compare(at(t, r, 0), x); if (c <= 0) row = r; else break; } }
    return row < 0 ? NA(`Az FKERES nem találta meg ezt: ${textOf(x)}.`) : orZero(at(t, row, Math.trunc(k) - 1)); });
  def("HOL.VAN", "keresési_érték; tartomány; [egyezés_típusa]", "Megadja, hányadik a keresett érték a tartományban. Pontos egyezéshez a 3. rész 0.", 2, 3, args => {
    const t = args[1], bad = needRange(t, "HOL.VAN", "második"); if (bad) return bad;
    const type = args.length > 2 ? toNum(args[2]) : 1; if (isErr(type)) return type;
    const x = args[0];
    if (type === 0) {
      if (typeof x === "string" && /[*?]/.test(x)) { const m = matcher(x); const i = t.vals.findIndex(m); return i < 0 ? NA() : i + 1; }
      const i = t.vals.findIndex(v => v !== null && compare(v, x) === 0); return i < 0 ? NA() : i + 1;
    }
    let pos = -1;
    for (let i = 0; i < t.vals.length; i++) { const c = compare(t.vals[i], x); if (type > 0 ? c <= 0 : c >= 0) pos = i; else break; }
    return pos < 0 ? NA() : pos + 1; });
  def("INDEX", "tartomány; sor_szám; [oszlop_szám]", "A tartomány megadott sorában (és oszlopában) álló érték. Pl. =INDEX(A2:A13;3)", 2, 3, args => {
    const t = args[0], bad = needRange(t, "INDEX", "első"); if (bad) return bad;
    let r = toNum(args[1]); if (isErr(r)) return r;
    let c = args.length > 2 ? toNum(args[2]) : 1; if (isErr(c)) return c;
    r = Math.trunc(r); c = Math.trunc(c);
    if (width(t) === 1 && height(t) > 1 && args.length < 3) c = 1;
    else if (height(t) === 1 && args.length < 3) { c = r; r = 1; }
    if (r < 1 || c < 1 || r > height(t) || c > width(t)) return E.ref("Az INDEX-nek megadott sor vagy oszlop kívül esik a tartományon.");
    return orZero(at(t, r - 1, c - 1)); });

  /* ---------- order statistics ---------- */
  const kth = (args, fn, desc) => {
    const ns = numbersOf([args[0]]); if (isErr(ns)) return ns;
    const k = toNum(args[1]); if (isErr(k)) return k;
    if (k < 1 || k > ns.length) return E.num(`${XL.Az(fn)} ${fn} második része 1 és ${ns.length} között legyen.`);
    ns.sort((a, b) => desc ? b - a : a - b); return ns[Math.trunc(k) - 1]; };
  def("NAGY", "tömb; k", "A k-adik legnagyobb szám. =NAGY(B2:B20;2) a második legnagyobb.", 2, 2, args => kth(args, "NAGY", true));
  def("KICSI", "tömb; k", "A k-adik legkisebb szám.", 2, 2, args => kth(args, "KICSI", false));
  def("SORSZÁM", "szám; hivatkozás; [sorrend]", "Hányadik a szám a listában. Alapból a legnagyobb az 1.; az egyenlők ugyanazt a helyezést kapják.", 2, 3, args => {
    const x = toNum(args[0]); if (isErr(x)) return x;
    const bad = needRange(args[1], "SORSZÁM", "második"); if (bad) return bad;
    const asc = args.length > 2 && toNum(args[2]) !== 0, ns = args[1].vals.filter(v => typeof v === "number");
    if (!ns.some(v => compare(v, x) === 0)) return NA("A szám nincs benne a listában.");
    return 1 + ns.filter(v => asc ? v < x : v > x).length; });
  ALIAS["SORSZÁM.EGY"] = "SORSZÁM";

  /* ---------- text ---------- */
  def("BAL", "szöveg; [hány_karakter]", "A szöveg elejéről ennyi karakter. =BAL(\"Budapest\";3) → Bud", 1, 2, args => {
    const s = txt(args[0]); if (isErr(s)) return s; const n = args.length > 1 ? toNum(args[1]) : 1; return isErr(n) ? n : n < 0 ? E.value() : s.slice(0, Math.trunc(n)); });
  def("JOBB", "szöveg; [hány_karakter]", "A szöveg végéről ennyi karakter.", 1, 2, args => {
    const s = txt(args[0]); if (isErr(s)) return s; const n = args.length > 1 ? toNum(args[1]) : 1; return isErr(n) ? n : n < 0 ? E.value() : n === 0 ? "" : s.slice(-Math.trunc(n)); });
  def("KÖZÉP", "szöveg; honnan; hány_karakter", "A szöveg egy része: a honnan-adik karaktertől kezdve ennyi karakter.", 3, 3, args => {
    const s = txt(args[0]); if (isErr(s)) return s; const a = toNum(args[1]), n = toNum(args[2]); if (isErr(a)) return a; if (isErr(n)) return n;
    return a < 1 || n < 0 ? E.value("A KÖZÉP második része legalább 1 legyen.") : s.substr(Math.trunc(a) - 1, Math.trunc(n)); });
  def("HOSSZ", "szöveg", "A szöveg karaktereinek száma.", 1, 1, args => { const s = txt(args[0]); return isErr(s) ? s : s.length; });
  def("SZÖVEG.KERES", "keresett_szöveg; szöveg; [honnan]", "Hányadik karakternél kezdődik a keresett szöveg (kis- és nagybetűt nem különböztet meg).", 2, 3, args => {
    const f = txt(args[0]), s = txt(args[1]); if (isErr(f)) return f; if (isErr(s)) return s;
    const from = args.length > 2 ? toNum(args[2]) : 1; if (isErr(from)) return from;
    const i = low(s).indexOf(low(f), Math.trunc(from) - 1); return i < 0 ? E.value(`A „${f}” nem található a szövegben.`) : i + 1; });
  def("ÖSSZEFŰZ", "szöveg1; [szöveg2]; …", "Összefűzi a szövegeket. Ugyanez az & jellel: =A2&\" \"&B2", 1, 255, args => {
    let s = ""; for (const a of args) { if (isErr(a)) return a; if (isRange(a)) return E.value("Az ÖSSZEFŰZ cellákat kap, nem tartományt."); s += textOf(a); } return s; });
  def("NAGYBETŰS", "szöveg", "Csupa nagybetűs változat.", 1, 1, args => { const s = txt(args[0]); return isErr(s) ? s : s.toLocaleUpperCase("hu"); });
  def("KISBETŰ", "szöveg", "Csupa kisbetűs változat.", 1, 1, args => { const s = txt(args[0]); return isErr(s) ? s : s.toLocaleLowerCase("hu"); });

  /* ---------- numbers ---------- */
  def("ABS", "szám", "Abszolút érték: a szám előjel nélkül.", 1, 1, args => { const x = toNum(args[0]); return isErr(x) ? x : Math.abs(x); });
  def("INT", "szám", "Lefelé kerekít a legközelebbi egészre: =INT(7,8) → 7, =INT(-2,5) → -3", 1, 1, args => { const x = toNum(args[0]); return isErr(x) ? x : Math.floor(x); });
  def("MARADÉK", "szám; osztó", "Az osztás maradéka: =MARADÉK(17;5) → 2", 2, 2, args => {
    const x = toNum(args[0]), d = toNum(args[1]); if (isErr(x)) return x; if (isErr(d)) return d; return d === 0 ? E.div0() : x - d * Math.floor(x / d); });
  def("KEREKÍTÉS.LE", "szám; hány_tizedes", "Nulla felé kerekít.", 2, 2, args => {
    const x = toNum(args[0]), d = toNum(args[1]); if (isErr(x)) return x; if (isErr(d)) return d; const m = Math.pow(10, Math.trunc(d)); return Math.trunc(x * m + 1e-9 * Math.sign(x)) / m; });
  def("KEREKÍTÉS.FEL", "szám; hány_tizedes", "Nullától elfelé kerekít.", 2, 2, args => {
    const x = toNum(args[0]), d = toNum(args[1]); if (isErr(x)) return x; if (isErr(d)) return d; const m = Math.pow(10, Math.trunc(d)), y = Math.abs(x) * m;
    return Math.sign(x) * Math.ceil(y - 1e-9) / m; });
  def("SZORZAT", "szám1; [szám2]; …", "Összeszorozza a számokat.", 1, 255, args => { const ns = numbersOf(args); return isErr(ns) ? ns : ns.reduce((p, n) => p * n, 1); });

  Object.assign(ALIAS, { AND: "ÉS", OR: "VAGY", NOT: "NEM", IFERROR: "HAHIBA", AVERAGEIF: "ÁTLAGHA", AVERAGEIFS: "ÁTLAGHATÖBB", COUNTIFS: "DARABHATÖBB",
    SUMIFS: "SZUMHATÖBB", COUNTBLANK: "DARABÜRES", VLOOKUP: "FKERES", MATCH: "HOL.VAN", HOLVAN: "HOL.VAN", LARGE: "NAGY", SMALL: "KICSI", RANK: "SORSZÁM",
    LEFT: "BAL", RIGHT: "JOBB", MID: "KÖZÉP", KOZEP: "KÖZÉP", LEN: "HOSSZ", SEARCH: "SZÖVEG.KERES", CONCATENATE: "ÖSSZEFŰZ", CONCAT: "ÖSSZEFŰZ",
    MOD: "MARADÉK", MARADEK: "MARADÉK", ROUNDDOWN: "KEREKÍTÉS.LE", ROUNDUP: "KEREKÍTÉS.FEL", PRODUCT: "SZORZAT", ES: "ÉS", ATLAGHA: "ÁTLAGHA",
    DARABHATOBB: "DARABHATÖBB", SZUMHATOBB: "SZUMHATÖBB", SORSZAM: "SORSZÁM", OSSZEFUZ: "ÖSSZEFŰZ", "SZOVEG.KERES": "SZÖVEG.KERES", UPPER: "NAGYBETŰS", LOWER: "KISBETŰ" });
})();
