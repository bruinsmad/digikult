/* ============================================================
   digikult — SQL query practice pages (sqlab)
   ------------------------------------------------------------
   A page includes sql.js (sql-asm.js), ../vendor/codemirror-sql.js, this file, then calls
   SQLAB_START({ key, title, file, dbs: [script, script2], schema, tasks }).
   task: { n, step, title, src, html, cols, tip, ref, order?: [column indexes], wrong?: [[sql, tip]] }
   "Ellenőrzés" runs the student's query and the reference on both databases (the second one has
   other data, so typing in the right values doesn't pass) and explains what differs.
   ============================================================ */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MAXROWS = 60;

/* SQLite's messages in plain Hungarian; the second value is the word to underline in the editor */
function explain(msg, schema) {
  const tables = Object.keys(schema || {}), withCol = c => tables.find(t => schema[t].some(x => x.name === c)) || tables[0];
  const m = String(msg || "").replace(/^Error:\s*/, "");
  let r;
  if ((r = m.match(/no such column: ([\w.]+)/))) return [`Nincs ilyen oszlop: ${r[1]}. Elírtad, vagy hiányzik a tábla a FROM-ból?`, r[1].split(".").pop()];
  if ((r = m.match(/no such table: ([\w.]+)/))) return [`Nincs ilyen tábla: ${r[1]}. A táblák: ${tables.join(", ")}.`, r[1]];
  if ((r = m.match(/ambiguous column name: ([\w.]+)/))) return [`Kétértelmű oszlopnév: ${r[1]}. Több táblában is van ilyen oszlop: írd elé a tábla nevét, pl. ${withCol(r[1])}.${r[1]}.`, r[1]];
  if ((r = m.match(/no such function: (\w+)/))) return [`Nincs ilyen függvény: ${r[1]}.`, r[1]];
  if ((r = m.match(/near "([^"]*)": syntax error/))) return [`Szintaktikai hiba a(z) „${r[1]}” előtt vagy körül. Hiányzik egy vessző, zárójel vagy kulcsszó?`, r[1]];
  if (/incomplete input/.test(m)) return ["A lekérdezés nem teljes: hiányzik a vége (pl. egy zárójel vagy egy feltétel)?", null];
  if (/misuse of aggregate/.test(m)) return ["Összesítő függvény (COUNT, SUM, AVG, MIN, MAX) a WHERE-ben nem állhat: a csoportokra vonatkozó feltétel a HAVING-be kell, egy összesített értékkel való összehasonlításhoz pedig allekérdezés kell.", null];
  if (/wrong number of arguments to function (\w+)/.test(m)) { r = m.match(/function (\w+)/); return [`Rossz számú paramétert kapott a(z) ${r[1]} függvény.`, r[1]]; }
  if (/sub-select returns \d+ columns/.test(m)) return ["Az allekérdezés több oszlopot ad vissza, pedig itt csak egy oszlop állhat.", null];
  if (/only a single result allowed|more than one row/.test(m)) return ["Az allekérdezés több sort ad vissza, pedig itt csak egy érték állhat. IN kellene = helyett?", null];
  return ["Hiba: " + m, null];
}

window.SQLAB_START = (P) => {
let state = { solved: [], code: {}, name: "", end: false };
try { const s = JSON.parse(localStorage.getItem(P.key)); if (s && Array.isArray(s.solved)) state = Object.assign(state, s); } catch (e) {}
const save = () => { try { localStorage.setItem(P.key, JSON.stringify(state)); } catch (e) {} };
const N = P.tasks.length;
let SQL = null, DB = [];

/* ---------- databases ---------- */
function openDb(script) {
  const db = new SQL.Database();
  /* the date functions students know from the exam (MySQL) */
  const part = (a, b) => d => d == null ? null : parseInt(String(d).slice(a, b), 10);
  db.create_function("YEAR", part(0, 4));
  db.create_function("MONTH", part(5, 7));
  db.create_function("DAY", part(8, 10));
  db.run(script);
  return db;
}
function query(db, sql) {
  const s = String(sql).trim().replace(/;\s*$/, "").trim();
  if (!s) return { err: "Még nem írtál lekérdezést.", token: null };
  const plain = s.replace(/--.*$/gm, "").replace(/'[^']*'/g, "''");
  if (plain.includes(";")) return { err: "Egyszerre csak egy lekérdezést írj (egy pontosvesszővel a végén).", token: ";" };
  if (!/^\s*(SELECT|WITH)\b/i.test(plain)) return { err: "Itt csak SELECT lekérdezést futtathatsz.", token: null };
  try {
    const res = db.exec(s);
    const r = res[0] || { columns: [], values: [] };
    /* a query that returns no rows still has columns: ask SQLite for them */
    if (!res.length) { const st = db.prepare(s); r.columns = st.getColumnNames(); st.free(); }
    return { columns: r.columns, rows: r.values };
  } catch (e) {
    const [msg, token] = explain(e.message, P.schema);
    return { err: msg, token };
  }
}

/* ---------- comparing results ---------- */
const cell = v => typeof v === "number" ? Math.round(v * 1e6) / 1e6 : v;
const key = row => JSON.stringify(row.map(cell));
const sameBag = (a, b) => a.length === b.length && JSON.stringify(a.map(key).sort()) === JSON.stringify(b.map(key).sort());
const sameSeq = (a, b, cols) => JSON.stringify(a.map(r => cols.map(i => cell(r[i])))) === JSON.stringify(b.map(r => cols.map(i => cell(r[i]))));
function same(T, s, r) {
  if (s.err || r.err) return false;
  if (s.columns.length !== r.columns.length) return false;
  if (!sameBag(s.rows, r.rows)) return false;
  return !T.order || sameSeq(s.rows, r.rows, T.order);
}
function checkTask(T, code) {
  const S = DB.map(db => query(db, code));
  if (S[0].err) return { msg: S[0].err, res: S[0] };
  const R = DB.map(db => query(db, T.ref));
  if (same(T, S[0], R[0]) && same(T, S[1], R[1])) return { msg: "", res: S[0] };
  /* a typical mistake we know: same result as a known wrong query on both databases */
  for (const [w, tip] of (T.wrong || [])) {
    const W = DB.map(db => query(db, w));
    if (!W[0].err && same(T, S[0], W[0]) && same(T, S[1], W[1])) return { msg: tip, res: S[0] };
  }
  const s = S[0], r = R[0], cols = T.cols.join(", ");
  if (s.columns.length !== r.columns.length) return { msg: `A lekérdezés ${s.columns.length} oszlopot ad, a feladat ${r.columns.length} oszlopot kér, ebben a sorrendben: ${cols}.`, res: s };
  if (same(T, S[0], R[0])) return { msg: "A mostani adatokkal jó az eredmény, de egy másik adatbázison (más adatokkal) kipróbálva nem. Ne írj be kézzel olyan értéket (számot, nevet, azonosítót), amelyet a lekérdezésnek kellene kiszámolnia.", res: s };
  if (sameBag(s.rows, r.rows)) return { msg: "A sorok jók, de a sorrendjük nem. Nézd meg, mi szerint és milyen irányban kell rendezni (ORDER BY … DESC?).", res: s };
  if (s.rows.length !== r.rows.length) return { msg: `${s.rows.length} sor jött ki, de a helyes eredmény ${r.rows.length} sor.${s.rows.length > r.rows.length ? " Hiányzik egy feltétel, vagy ismétlődnek sorok (DISTINCT)?" : " Túl szigorú a feltétel?"}`, res: s };
  const round = rows => rows.map(row => row.map(v => typeof v === "number" ? Math.round(v) : v));
  if (sameBag(round(s.rows), round(r.rows))) return { msg: "Majdnem: a számok kicsit eltérnek. Figyelj a kerekítésre (ROUND(…, 1)) és a képletre.", res: s };
  return { msg: "Ugyanannyi sor jött ki, de más értékekkel. Nézd át a feltételeket és a kiszámolt oszlopokat.", res: s };
}

/* ---------- page ---------- */
function table(res) {
  if (res.err) return `<span class="err">${esc(res.err)}</span>`;
  if (!res.columns.length) return '<span class="muted">(A lekérdezés nem adott vissza oszlopot.)</span>';
  const rows = res.rows.slice(0, MAXROWS);
  const fmt = v => v === null ? '<i class="null">NULL</i>' : esc(typeof v === "number" ? String(Math.round(v * 1e6) / 1e6) : v);
  return `<div class="rescount">${res.rows.length} sor</div><div class="restable"><table><thead><tr>${res.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(v => `<td${typeof v === "number" ? ' class="num"' : ""}>${fmt(v)}</td>`).join("")}</tr>`).join("") ||
    `<tr><td colspan="${res.columns.length}" class="muted">(nincs egyetlen sor sem)</td></tr>`}</tbody></table></div>
    ${res.rows.length > MAXROWS ? `<div class="muted">… és még ${res.rows.length - MAXROWS} sor</div>` : ""}`;
}
const KEYS = window.CMSQL
  ? `<kbd>Ctrl</kbd>+<kbd>Enter</kbd> futtatás · <kbd>Ctrl</kbd>+<kbd>Space</kbd> javaslatok · <kbd>Ctrl</kbd>+<kbd>F</kbd> keresés`
  : `<kbd>Ctrl</kbd>+<kbd>Enter</kbd> futtat`;

function build() {
  $("#steps").innerHTML = P.tasks.map(T => `<button type="button" class="step" data-n="${T.n}"><span class="n">${T.n}. feladat</span><span class="t">${esc(T.step)}</span></button>`).join("");
  $("#steps").addEventListener("click", e => { const b = e.target.closest(".step"); if (b) document.getElementById("t" + b.dataset.n).scrollIntoView({ behavior: "smooth", block: "start" }); });
  $("#sections").innerHTML = P.tasks.map(T => `
  <section class="sec" id="sec${T.n}">
    <article class="card">
      <p class="chap">${T.n}. feladat · ${esc(T.step)}</p>
      <h2>${esc(T.title)}</h2>
      ${T.src ? `<p class="src">${T.src}</p>` : ""}
      <ol class="goals"><li id="t${T.n}"><span class="tn">${T.n}. feladat</span><p>${T.html}</p>
        <p class="cols">Oszlopok: ${T.cols.map(c => `<span>${esc(c)}</span>`).join("")}${T.order ? ' <em>· a sorrend is számít</em>' : ""}</p><p class="fb" hidden></p></li></ol>
      ${T.tip ? `<div class="learn"><h3>Ha elakadtál</h3><details><summary>Mutasd a tippet</summary><p>${T.tip}</p></details></div>` : ""}
    </article>
    <div class="card ed-card">
      <div class="ed-head"><h3>A lekérdezésed</h3><span>${KEYS}</span></div>
      <div class="editor sqled" style="height:${T.height || 190}px"><textarea class="code" spellcheck="false" aria-label="${T.n}. feladat: SQL lekérdezés"></textarea></div>
      <div class="btns">
        <button type="button" class="btn py" data-act="run">▶ Futtatás</button>
        <button type="button" class="btn primary" data-act="check">✓ Ellenőrzés</button>
      </div>
      <div class="out res" aria-live="polite"><span class="muted">Itt jelenik meg a lekérdezés eredménye.</span></div>
    </div>
  </section>`).join("");

  P.tasks.forEach(T => {
    const root = document.getElementById("sec" + T.n), box = root.querySelector(".editor"), ta = root.querySelector(".code");
    const initial = state.code[T.n] != null ? state.code[T.n] : "";
    let tmr;
    const store = v => { clearTimeout(tmr); tmr = setTimeout(() => { state.code[T.n] = v; save(); }, 300); };
    if (window.CMSQL) {
      box.classList.add("cm"); ta.remove();
      T.ed = window.CMSQL.create({ parent: box, doc: initial, onChange: store, onRun: () => run(T), label: `${T.n}. feladat: SQL lekérdezés`, schema: P.schema, placeholder: "SELECT …" });
    } else {
      ta.value = initial;
      ta.addEventListener("input", () => store(ta.value));
      ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(T); } });
      T.ed = { get value() { return ta.value; }, set value(v) { ta.value = v; }, setError() {}, focus: () => ta.focus() };
    }
    T.out = root.querySelector(".out");
    root.querySelector('[data-act="run"]').addEventListener("click", () => run(T));
    root.querySelector('[data-act="check"]').addEventListener("click", () => check(T));
  });
}
function ready() { if (!SQL) { $("#pyStatTxt").textContent = "Az adatbázis még töltődik…"; return false; } return true; }
function run(T) {
  if (!ready()) return;
  const r = query(DB[0], T.ed.value);
  T.ed.setError(r.err || null, r.token);
  T.out.innerHTML = table(r);
}
function check(T) {
  if (!ready()) return;
  const { msg, res } = checkTask(T, T.ed.value);
  T.ed.setError(res.err || null, res.token);
  T.out.innerHTML = table(res);
  const li = document.getElementById("t" + T.n), fb = li.querySelector(".fb");
  li.classList.toggle("ok", !msg); li.classList.toggle("bad", !!msg);
  fb.hidden = false; fb.textContent = msg || "Jó megoldás!";
  if (!msg) { if (!state.solved.includes(T.n)) state.solved.push(T.n); }
  else state.solved = state.solved.filter(x => x !== T.n);
  state.solved.sort((a, b) => a - b);
  state.end = state.solved.length === N;
  save(); paint();
}
function paint() {
  $("#solvedCount").textContent = `${state.solved.length} / ${N}`;
  document.querySelectorAll("#steps .step").forEach(b => b.classList.toggle("done", state.solved.includes(+b.dataset.n)));
  P.tasks.forEach(T => { const li = document.getElementById("t" + T.n); if (state.solved.includes(T.n) && !li.classList.contains("bad")) li.classList.add("ok"); });
  $("#endScore").textContent = `${state.solved.length} / ${N}`;
  $("#endName").textContent = state.name ? `${state.name} eredménye` : "Eredmény";
  $("#endChips").innerHTML = P.tasks.map(T => `<span class="${state.solved.includes(T.n) ? "ok" : ""}">${T.n}.${state.solved.includes(T.n) ? " ✓" : ""}</span>`).join("");
}
function download() {
  const head = `-- ${P.title}\n-- Név: ${state.name || "(nincs megadva)"}\n-- Kész feladatok: ${state.solved.join(", ") || "-"}\n`;
  const body = P.tasks.map(T => `\n-- ${T.n}. feladat: ${T.title}\n${(T.ed.value.trim() || "-- (nincs megoldás)").replace(/;?\s*$/, T.ed.value.trim() ? ";" : "")}\n`).join("");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([head + body], { type: "text/plain;charset=utf-8" }));
  a.download = P.file;
  document.body.appendChild(a); a.click(); a.remove();
}

build(); paint();
const nameIn = $("#nameIn");
nameIn.value = state.name || "";
nameIn.addEventListener("input", e => { state.name = e.target.value.trim(); save(); paint(); });
document.querySelectorAll("[data-download-all]").forEach(b => b.addEventListener("click", download));
$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Biztosan törlöd az összes lekérdezésedet és eredményedet ebből a böngészőből?")) return;
  try { localStorage.removeItem(P.key); } catch (e) {}
  location.reload();
});
const stat = (cls, txt) => { $("#pyStat").className = "pystat " + cls; $("#pyStatTxt").textContent = txt; };
initSqlJs().then(S => {
  SQL = S; DB = P.dbs.map(openDb);
  window.SQLAB_DB = DB[0];
  stat("ok", "Adatbázis kész");
}).catch(e => stat("bad", "Az adatbázis nem töltődött be. Van internet? Töltsd újra az oldalt."));
};
})();
