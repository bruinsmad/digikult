/* ============================================================
   digikult — turn the plain code boxes into full editors
   ------------------------------------------------------------
   Load after the editor bundle (codemirror-sql.js or codemirror-html.js) and, on SQL pages, after
   sql.js but before the page's own script:
       <script src="../../vendor/codemirror-sql.js"></script>
       <script src="../../vendor/cm-textarea.js" data-kind="sql"></script>      (or data-kind="web" for HTML/CSS)
   Every <textarea spellcheck="false"> on the page, now or added later, gets a CodeMirror editor in
   its place. The textarea stays the source of truth, so the page's own code keeps working as before:
   setting ta.value updates the editor, typing in the editor updates ta.value and fires "input",
   Ctrl+Enter reaches the textarea's keydown handlers, ta.focus() focuses the editor, and readonly
   or a .locked parent makes the editor read-only. Add class="plain" to a textarea to leave it alone.
   On SQL pages the table and column names come from the page's own sql.js database.
   ============================================================ */
(function () {
  "use strict";
  const me = document.currentScript, KIND = (me && me.dataset.kind) || "sql";
  const LANG = /^en/i.test(document.documentElement.lang || "") ? "en" : "hu";
  const PROTO = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
  const MAX_H = 520;

  const css = document.createElement("style");
  css.textContent = `
  .cmta{position:relative;display:block;width:100%;box-sizing:border-box;overflow:hidden;text-align:left}
  .cmta .cm-editor{max-height:${MAX_H}px}
  .cmta .cm-editor.cm-focused{outline:none}
  .cmta:focus-within{box-shadow:0 0 0 3px rgba(242,210,100,.45)}
  .cmta.dark .cm-editor{background:transparent !important}
  .cmta.dark .cm-gutters{background:rgba(0,0,0,.18) !important}
  .cmta.fill{position:absolute}
  .cmta.fill .cm-editor{height:100%;max-height:none}
  .cmta.ro .cm-content{opacity:.85}
  .locked .cmta{pointer-events:none}`;
  document.head.appendChild(css);

  /* ---------- SQL: remember the page's databases, for table and column suggestions ---------- */
  const dbs = new Set();
  let SQLMOD = null;
  function patchSql(SQL) {
    if (!SQL || SQL.__cmta) return SQL;
    SQL.__cmta = true; SQLMOD = SQL;
    const P = SQL.Database && SQL.Database.prototype;
    if (P) for (const m of ["exec", "run", "prepare"]) {
      const f = P[m]; if (typeof f === "function") P[m] = function () { dbs.add(this); return f.apply(this, arguments); };
    }
    /* many pages open a fresh database for every query and close it straight after: keep its tables */
    const close = P && P.close;
    if (typeof close === "function") P.close = function () { if (dbs.has(this)) { tablesOf(this, known); dbs.delete(this); cache = null; } return close.apply(this, arguments); };
    return SQL;
  }
  const known = {};
  function tablesOf(db, out) {
    const t = db.exec("SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%'");
    for (const [name] of (t[0] ? t[0].values : [])) {
      const c = db.exec(`PRAGMA table_info("${String(name).replace(/"/g, '""')}")`);
      out[name] = c[0] ? c[0].values.map(r => ({ name: r[1] })) : [];
    }
  }
  if (typeof window.initSqlJs === "function") {
    const orig = window.initSqlJs;
    window.initSqlJs = function () { return orig.apply(this, arguments).then(patchSql); };
  }
  let cache = null, cacheAt = 0;
  function schema() {
    if (cache && Date.now() - cacheAt < 2000) return cache;
    const out = Object.assign({}, known);
    for (const db of Array.from(dbs)) {
      try { tablesOf(db, out); } catch (e) { dbs.delete(db); }          /* a closed database */
    }
    /* pages that build their database only for a query: read the tables from the page's own setup (CFG.seed) */
    if (!Object.keys(out).length && SQLMOD) {
      try {
        const seed = (0, eval)("typeof CFG !== 'undefined' && CFG && CFG.seed");
        if (typeof seed === "string" && seed) { const db = new SQLMOD.Database(); db.run(seed); tablesOf(db, known); db.close(); Object.assign(out, known); }
      } catch (e) {}
    }
    cache = out; cacheAt = Date.now();
    return out;
  }
  window.CMTA_SCHEMA = schema;

  /* ---------- one textarea ---------- */
  const lum = c => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || ""); if (!m || m[4] === "0") return null; return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
  /* the page moved the textarea (e.g. into its own highlighting wrapper): the editor follows it */
  function follow(ta) {
    const w = ta.__cmw;
    if (!w || ta.previousElementSibling === w) return;
    ta.before(w);
    for (const sib of Array.from(ta.parentElement.children)) if (sib !== ta && sib !== w && sib.tagName === "PRE") sib.style.display = "none";
  }
  function upgrade(ta) {
    if (ta.__cm) { follow(ta); return; }
    if (ta.classList.contains("plain") || ta.closest(".cmta")) return;
    const make = KIND === "sql" ? window.CMSQL : window.CMHTML;
    if (!make) return;
    const cs = getComputedStyle(ta);
    const h = Math.max(ta.offsetHeight || 0, parseFloat(cs.minHeight) || 0, 56);
    const w = document.createElement("div");
    w.className = "cmta";
    const bg = cs.backgroundColor, l = lum(bg);
    if (l !== null && l < 0.35) { w.classList.add("dark"); w.style.background = bg; }
    w.style.borderRadius = cs.borderRadius;
    if (parseFloat(cs.borderTopWidth)) w.style.border = `${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor}`;
    w.style.marginTop = cs.marginTop; w.style.marginBottom = cs.marginBottom;
    const fs = parseFloat(cs.fontSize) || 15;
    if (cs.position === "absolute") {          /* an editor laid over a highlight layer: fill the same box */
      w.classList.add("fill");
      for (const k of ["top", "left", "right", "bottom", "width", "height"]) w.style[k] = cs[k];
    }
    ta.before(w);
    /* the page's own highlighting layer and line numbers are not needed any more */
    for (const sib of Array.from(ta.parentElement.children)) if (sib !== ta && sib !== w && sib.tagName === "PRE") sib.style.display = "none";
    ta.style.display = "none";

    let quiet = false;
    const onChange = v => {
      if (quiet) return;
      quiet = true; PROTO.set.call(ta, v); quiet = false;
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const label = ta.getAttribute("aria-label") || "";
    let ed, set, get;
    if (KIND === "sql") {
      ed = make.create({ parent: w, doc: PROTO.get.call(ta), onChange, label, schema, placeholder: ta.getAttribute("placeholder") || "", lang: LANG, readOnly: ta.readOnly || ta.disabled });
      set = v => { ed.value = v; }; get = () => ed.value;
    } else {
      const mode = /css/i.test(label + " " + (ta.id || "")) ? "css" : "html";
      ed = make.create({ parent: w, doc: PROTO.get.call(ta), lines: true, fit: true, label, lang: LANG, mode, phrases: LANG === "hu" ? HU_PHRASES : {}, onChange });
      set = v => ed.set(v); get = () => ed.get();
    }
    const view = ed.view;
    if (KIND === "sql") view.dom.style.fontSize = fs + "px";     /* the HTML/CSS editor follows the page's --code-size (A− / A+ buttons) */
    view.dom.style.minHeight = (w.classList.contains("fill") ? 0 : h) + "px";
    if (!w.classList.contains("fill")) view.scrollDOM.style.minHeight = h + "px";
    ta.__cm = ed; ta.__cmw = w;

    /* the page sets ta.value: show it in the editor */
    Object.defineProperty(ta, "value", {
      configurable: true,
      get() { return PROTO.get.call(ta); },
      set(v) { PROTO.set.call(ta, v); if (!quiet && get() !== String(v)) { quiet = true; set(String(v)); quiet = false; } }
    });
    ta.focus = () => view.focus();
    ta.select = () => { view.dispatch({ selection: { anchor: 0, head: view.state.doc.length } }); view.focus(); };
    /* Ctrl+Enter (and Cmd+Enter) still runs the query or the check: hand the key to the page's handler on the textarea */
    w.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault(); e.stopPropagation();
        ta.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey, bubbles: true, cancelable: true }));
      }
    }, true);
    w.addEventListener("mousedown", e => { if (e.target === w) { e.preventDefault(); view.focus(); } });
    /* read-only follows the textarea */
    const syncRo = () => {
      const ro = ta.readOnly || ta.disabled;
      w.classList.toggle("ro", ro);
      if (ed.setReadOnly) ed.setReadOnly(ro); else w.style.pointerEvents = ro ? "none" : "";
    };
    new MutationObserver(syncRo).observe(ta, { attributes: true, attributeFilter: ["readonly", "disabled"] });
    syncRo();
  }
  const HU_PHRASES = { "Find": "Keresés", "Replace": "Csere", "next": "következő", "previous": "előző", "all": "mind", "match case": "kis- és nagybetű",
    "regexp": "regex", "by word": "egész szó", "replace": "csere", "replace all": "mindet cseréli", "close": "bezárás", "current match": "aktuális találat",
    "replaced $ matches": "$ találat cserélve", "replaced match on line $": "csere a(z) $. sorban", "on line": "sor", "Go to line": "Ugrás sorra", "go": "ugrás",
    "Folded lines": "Összecsukott sorok", "Unfolded lines": "Kibontott sorok", "to": "–", "folded code": "összecsukott kód", "unfold": "kibontás" };

  /* ---------- every code box, now and later ---------- */
  const SEL = 'textarea[spellcheck="false"]:not(.plain)';
  const scan = root => { if (root.matches && root.matches(SEL)) upgrade(root); if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(upgrade); };
  const start = () => {
    scan(document.body);
    new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) scan(n); })
      .observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.CMTA = { upgrade };
})();
