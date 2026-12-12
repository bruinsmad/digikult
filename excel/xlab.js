/* ============================================================
   digikult — spreadsheet practice pages (xlab), for the érettségi tasks
   ------------------------------------------------------------
   Load sheet.js, sheet-plus.js, then this, and call
   XLAB_START({ key, title, tasks }).
   task: { n, step, title, src, html, tip,
           grid: { cols, rows, widths, cells, formats, styles, locked },   (as for XL.grid)
           alt: { A2: …, … },          other data for the same cells: the student's formulas must work with it too
           targets: [{ range, ref | expect(get, a), abs?, label? }],      what to check, with the model formula of the first cell
           wrong: [{ range, ref | expect, tip }] }                          typical mistakes, recognised by their results
   ============================================================ */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const low = s => String(s).toLocaleLowerCase("hu");
function same(v, e) {
  if (XL.isErr(e)) return XL.isErr(v) && v.code === e.code;
  if (typeof e === "number") return typeof v === "number" && Math.abs(v - e) <= 1e-6 * Math.max(1, Math.abs(e));
  if (typeof e === "string") return typeof v === "string" && low(v.trim()) === low(e.trim());
  if (e === null) return v === null || v === "" || v === 0;
  return v === e;
}

window.XLAB_START = (P) => {
let state = { solved: [], code: {}, name: "", end: false };
try { const s = JSON.parse(localStorage.getItem(P.key)); if (s && Array.isArray(s.solved)) state = Object.assign(state, s); } catch (e) {}
const save = () => { try { localStorage.setItem(P.key, JSON.stringify(state)); } catch (e) {} };
const N = P.tasks.length;
XL.guardFormulas();

/* the expected value of a target cell, on any sheet: the model formula moved along like a fill, or a function */
function expected(sheet, spec, a) {
  const g = XL.rangeOf(spec.range), p = XL.parseA(a);
  if (spec.expect) return spec.expect(x => sheet.value(x), a);
  return sheet.calc(XL.shiftFormula(spec.ref, p.r - g.r1, p.c - g.c1), a);
}
const cellsOf = r => XL.cellsOf(XL.rangeOf(r));
/* the same student cells, but with the other data under them */
function altSheet(T, g) {
  const s = new XL.Sheet(T.grid.cols, T.grid.rows);
  for (const [a, v] of Object.entries(g.sheet.raw)) s.set(a, v);
  for (const [a, v] of Object.entries(T.alt || {})) s.set(a.toUpperCase(), v);
  return s;
}
/* does the student's result match a typical mistake on both data sets? */
function knownMistake(T, g, alt) {
  for (const w of (T.wrong || [])) {
    const cells = cellsOf(w.range);
    const hit = s => cells.every(a => same(s.value(a), expected(s, w, a)));
    if (hit(g.sheet) && hit(alt)) return w.tip;
  }
  return null;
}
function checkTask(T) {
  const g = T.g, alt = altSheet(T, g);
  for (const t of T.targets) {
    const spec = Object.assign({}, t, t.expect ? { expect: (gg, a) => t.expect(x => g.sheet.value(x), a) } : {});
    const r = XL.check(g, spec);
    if (!r.ok) {
      const filled = cellsOf(t.range).every(a => (g.raw(a) ?? "") !== "");
      const allFormulas = cellsOf(t.range).every(a => String(g.raw(a) ?? "")[0] === "=");
      let msg = (filled && allFormulas && knownMistake(T, g, alt)) || r.msg;
      /* a name typed in by hand is not "a number worked out in your head" */
      if (/fejben számoltad/.test(msg) && typeof g.value(r.at) === "string")
        msg = `${XL.Az(r.at)} ${r.at} cellába jó szöveget írtál, de kézzel. Képlettel olvasd ki a táblázatból, hogy magától frissüljön, ha változnak az adatok!`;
      return { msg, at: r.at };
    }
  }
  for (const t of T.targets) for (const a of cellsOf(t.range)) {
    if (!same(alt.value(a), expected(alt, t, a))) {
      return { msg: knownMistake(T, g, alt) || `A képleted a mostani adatokkal jó eredményt ad, de ha más adatok kerülnek a táblázatba, ${XL.az(a)} ${a} cella már nem. Ne írj be kézzel olyan számot vagy szöveget, amelyet a képletnek kellene kiszámolnia vagy kiolvasnia egy cellából; és nézd meg, jó cellákra hivatkozol-e.`, at: a };
    }
  }
  return { msg: "" };
}

function build() {
  $("#steps").innerHTML = P.tasks.map(T => `<button type="button" class="step" data-n="${T.n}"><span class="n">${T.n}. feladat</span><span class="t">${esc(T.step)}</span></button>`).join("");
  $("#steps").addEventListener("click", e => { const b = e.target.closest(".step"); if (b) document.getElementById("t" + b.dataset.n).scrollIntoView({ behavior: "smooth", block: "start" }); });
  $("#sections").innerHTML = P.tasks.map(T => `
  <section class="sec xsec" id="sec${T.n}">
    <article class="card">
      <p class="chap">${T.n}. feladat · ${esc(T.step)}</p>
      <h2>${esc(T.title)}</h2>
      ${T.src ? `<p class="src">${T.src}</p>` : ""}
      <ol class="goals"><li id="t${T.n}"><span class="tn">${T.n}. feladat</span><p>${T.html}</p><p class="fb" hidden></p></li></ol>
      ${T.tip ? `<div class="learn"><h3>Ha elakadtál</h3><details><summary>Mutasd a tippet</summary><p>${T.tip}</p></details></div>` : ""}
    </article>
    <div class="card ed-card">
      <div class="ed-head"><h3>A munkalap</h3><span>Írd a képletet a cellába, és húzd le a kitöltőjellel · <kbd>Ctrl</kbd>+<kbd>Z</kbd> visszavonás</span></div>
      <div class="sheet-host"></div>
      <div class="btns">
        <button type="button" class="btn primary" data-act="check">✓ Ellenőrzés</button>
        <button type="button" class="btn" data-act="reset">Újrakezdés ennél a feladatnál</button>
      </div>
      <p class="sum" hidden></p>
    </div>
  </section>`).join("");

  P.tasks.forEach(T => {
    const root = document.getElementById("sec" + T.n);
    let tmr;
    T.g = XL.grid(root.querySelector(".sheet-host"), Object.assign({ label: `${T.n}. feladat munkalapja` }, T.grid, {
      onChange: g => { clearTimeout(tmr); tmr = setTimeout(() => { state.code[T.n] = g.userCells(); save(); }, 300); }
    }));
    if (state.code[T.n]) T.g.load(state.code[T.n]);
    T.g.setTargets(T.targets.map(t => t.range));
    root.querySelector('[data-act="check"]').addEventListener("click", () => check(T));
    root.querySelector('[data-act="reset"]').addEventListener("click", () => {
      if (!confirm("Biztosan visszaállítod ezt a munkalapot? Az itt beírt képleteid elvesznek.")) return;
      T.g.reset(); delete state.code[T.n]; save();
    });
  });
}
function check(T) {
  const { msg, at } = checkTask(T);
  const li = document.getElementById("t" + T.n), fb = li.querySelector(".fb");
  li.classList.toggle("ok", !msg); li.classList.toggle("bad", !!msg);
  fb.hidden = false; fb.textContent = msg || "Jó megoldás!";
  if (at) T.g.select(at);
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
/* the formulas, one task after the other, to hand in */
function download() {
  let out = `${P.title}\nNév: ${state.name || "(nincs megadva)"}\nKész feladatok: ${state.solved.join(", ") || "-"}\n`;
  P.tasks.forEach(T => {
    out += `\n${T.n}. feladat: ${T.title}\n`;
    const mine = Object.entries(T.g.userCells()).filter(([, v]) => v !== "");
    mine.sort(([a], [b]) => { const p = XL.parseA(a), q = XL.parseA(b); return p.c - q.c || p.r - q.r; });
    out += mine.length ? mine.map(([a, v]) => `  ${a}: ${v}`).join("\n") + "\n" : "  (nincs megoldás)\n";
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
  a.download = P.file;
  document.body.appendChild(a); a.click(); a.remove();
}

build(); paint();
window.XLAB_PAGE = P;   /* for the automated tests */
const nameIn = $("#nameIn");
nameIn.value = state.name || "";
nameIn.addEventListener("input", e => { state.name = e.target.value.trim(); save(); paint(); });
document.querySelectorAll("[data-download-all]").forEach(b => b.addEventListener("click", download));
$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Biztosan törlöd az összes képletedet és eredményedet ebből a böngészőből?")) return;
  try { localStorage.removeItem(P.key); } catch (e) {}
  location.reload();
});
};
})();
