/* digikult SQL editor: CodeMirror 6 with the comforts students know from VS Code.
   Bundled into ../codemirror-sql.js with:
   esbuild entry-sql.js --bundle --minify --format=iife --global-name=CMSQL
   (npm: @codemirror/view state commands language autocomplete search lint lang-sql, @lezer/highlight, esbuild)

   CMSQL.create({ parent, doc, onChange, onRun, label, schema, placeholder, lang, readOnly })
     -> { view, value, setError(msg, token), setReadOnly(on), focus() }
   schema: { tabla: [{ name, info }] }, or a function that returns one (asked again while typing) –
           the table and column names offered as suggestions, with a short note
   lang: "hu" (default) or "en" – the language of the notes and the search panel */
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor,
         highlightSpecialChars, hoverTooltip, rectangularSelection, crosshairCursor, placeholder as cmPlaceholder } from "@codemirror/view";
import { EditorState, Compartment } from "@codemirror/state";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { LanguageSupport, bracketMatching, syntaxHighlighting, HighlightStyle, indentUnit, syntaxTree } from "@codemirror/language";
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { search, searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { linter, lintGutter, forceLinting } from "@codemirror/lint";
import { MySQL } from "@codemirror/lang-sql";
import { tags as t } from "@lezer/highlight";

const style = HighlightStyle.define([
  { tag: t.keyword, color: "#ff9cc6", fontWeight: "600" },
  { tag: [t.typeName, t.standard(t.name), t.function(t.variableName)], color: "#6ec3ff" },
  { tag: [t.string, t.special(t.string)], color: "#9be57a" },
  { tag: t.number, color: "#ffd84d" },
  { tag: [t.bool, t.null], color: "#ffa64d" },
  { tag: t.comment, color: "#7d9489", fontStyle: "italic" },
  { tag: [t.name, t.propertyName, t.special(t.name)], color: "#e9efe9" },
  { tag: [t.operator, t.punctuation, t.separator, t.paren, t.derefOperator], color: "#9fb3aa" },
]);

const theme = EditorView.theme({
  "&": { color: "#e9efe9", backgroundColor: "#1b2421", fontSize: "15px", height: "100%" },
  ".cm-scroller": { fontFamily: "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace", lineHeight: "1.6" },
  ".cm-content": { padding: "10px 0", caretColor: "#f2d264" },
  ".cm-line": { padding: "0 14px 0 8px" },
  "&.cm-focused": { outline: "2px solid rgba(242,210,100,.5)", outlineOffset: "-2px" },
  "&.cm-focused .cm-cursor": { borderLeftColor: "#f2d264", borderLeftWidth: "2px" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "rgba(242,210,100,.28)" },
  ".cm-selectionMatch": { backgroundColor: "rgba(156,200,232,.18)" },
  ".cm-gutters": { backgroundColor: "#17201d", color: "#6f8178", border: "none", borderRight: "1px solid #2c3a35" },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 6px 0 10px", minWidth: "28px" },
  ".cm-activeLine": { backgroundColor: "rgba(255,255,255,.04)" },
  ".cm-activeLineGutter": { backgroundColor: "rgba(255,255,255,.06)", color: "#c9d3cc" },
  ".cm-placeholder": { color: "#6f8178", fontStyle: "italic" },
  "&.cm-focused .cm-matchingBracket": { backgroundColor: "rgba(168,219,160,.22)", outline: "1px solid rgba(168,219,160,.55)" },
  "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "rgba(255,138,128,.25)" },
  ".cm-tooltip": { border: "1px solid #3a4a44", backgroundColor: "#24312c", color: "#e9efe9", borderRadius: "8px", overflow: "hidden" },
  ".cm-tooltip-autocomplete > ul": { fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "14px", maxHeight: "15em" },
  ".cm-tooltip-autocomplete > ul > li": { padding: "3px 10px" },
  ".cm-tooltip-autocomplete > ul > li[aria-selected]": { backgroundColor: "#3b6fb6", color: "#fff" },
  ".cm-tooltip-autocomplete > ul > li[aria-selected] .cm-completionDetail": { color: "#dbe7f7" },
  ".cm-completionIcon": { display: "none" },
  ".cm-completionDetail": { color: "#9fb3aa", fontStyle: "normal", marginLeft: "1.2em", fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif", fontSize: "13px" },
  ".cm-doc": { padding: "8px 11px", maxWidth: "340px", font: "14px/1.45 'Atkinson Hyperlegible', system-ui, sans-serif" },
  ".cm-doc b": { color: "#f2d264", fontFamily: "'JetBrains Mono', monospace", fontWeight: "600" },
  ".cm-doc code": { fontFamily: "'JetBrains Mono', monospace", color: "#a8dba0" },
  ".cm-panels": { backgroundColor: "#24312c", color: "#e9efe9", borderColor: "#3a4a44" },
  ".cm-panels-bottom": { borderTop: "1px solid #3a4a44" },
  ".cm-search": { fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif", fontSize: "14px", padding: "6px 10px" },
  ".cm-search input, .cm-search button, .cm-search label": { fontSize: "13.5px" },
  ".cm-textfield": { backgroundColor: "#1b2421", color: "#e9efe9", border: "1px solid #3a4a44", borderRadius: "5px", padding: "3px 6px" },
  ".cm-button": { backgroundImage: "none", backgroundColor: "#2f3e38", color: "#e9efe9", border: "1px solid #3a4a44", borderRadius: "5px" },
  ".cm-searchMatch": { backgroundColor: "rgba(242,210,100,.25)", outline: "1px solid rgba(242,210,100,.5)" },
  ".cm-searchMatch-selected": { backgroundColor: "rgba(242,210,100,.5)" },
  ".cm-lintRange-error": { backgroundImage: "none", textDecoration: "underline wavy #ff7a6b", textDecorationSkipInk: "none", textUnderlineOffset: "3px" },
  ".cm-diagnostic": { padding: "6px 10px", font: "14px/1.4 'Atkinson Hyperlegible', system-ui, sans-serif", whiteSpace: "pre-wrap", maxWidth: "380px" },
  ".cm-diagnostic-error": { borderLeft: "4px solid #ff7a6b" },
}, { dark: true });

/* ---------- Hungarian notes for keywords and functions ---------- */
const doc = (name, html) => { const d = document.createElement("div"); d.className = "cm-doc"; d.innerHTML = `<b>${name}</b><br>${html}`; return d; };
/* [word, kind, Hungarian note, English note] */
const NOTES = [
  ["SELECT", "k", "Mely oszlopok vagy kiszámolt értékek jelenjenek meg.", "Which columns or calculated values to show."],
  ["FROM", "k", "Mely táblákból. Több tábla: <code>FROM tura, reszvetel</code>, és a WHERE-ben kösd össze őket.", "Which tables. Several tables: <code>FROM a, b</code>, then link them in WHERE."],
  ["WHERE", "k", "Feltétel a sorokra (csoportosítás előtt).", "A condition on the rows (before grouping)."],
  ["GROUP BY", "k", "Csoportosítás: az azonos értékű sorokból egy sor lesz.", "Grouping: rows with the same value become one row."],
  ["HAVING", "k", "Feltétel a csoportokra, pl. <code>HAVING COUNT(*) >= 6</code>.", "A condition on the groups, e.g. <code>HAVING COUNT(*) >= 6</code>."],
  ["ORDER BY", "k", "Rendezés; csökkenő: <code>DESC</code>. Több szempont: vesszővel.", "Sorting; descending: <code>DESC</code>. Several keys: separate with commas."],
  ["LIMIT", "k", "Csak az első néhány sor: <code>LIMIT 1</code>.", "Only the first few rows: <code>LIMIT 1</code>."],
  ["DISTINCT", "k", "Az ismétlődő sorok vagy értékek csak egyszer.", "Repeated rows or values only once."],
  ["AND", "k", "És.", "Both conditions."], ["OR", "k", "Vagy.", "Either condition."], ["NOT", "k", "Tagadás.", "Negation."],
  ["IN", "k", "Benne van a listában vagy az allekérdezés eredményében.", "Is in the list or in the subquery's result."],
  ["NOT IN", "k", "Nincs benne a listában vagy az allekérdezés eredményében.", "Is not in the list or in the subquery's result."],
  ["IS NULL", "k", "Üres-e az érték. <code>= NULL</code> soha nem igaz!", "Is the value empty? <code>= NULL</code> is never true!"],
  ["IS NOT NULL", "k", "Nem üres az érték.", "The value is not empty."],
  ["LIKE", "k", "Mintaillesztés: <code>%</code> bármennyi karakter, <code>_</code> egy karakter.", "Pattern matching: <code>%</code> any number of characters, <code>_</code> exactly one."],
  ["BETWEEN", "k", "Két érték között, a határokat is beleértve.", "Between two values, both ends included."],
  ["AS", "k", "Új név (alias) egy oszlopnak vagy táblának.", "A new name (alias) for a column or table."],
  ["DESC", "k", "Csökkenő sorrend.", "Descending order."], ["ASC", "k", "Növekvő sorrend (ez az alapértelmezés).", "Ascending order (the default)."],
  ["INNER JOIN", "k", "Táblák összekapcsolása: <code>a INNER JOIN b ON a.id = b.a_id</code>.", "Joining tables: <code>a INNER JOIN b ON a.id = b.a_id</code>."],
  ["ON", "k", "Az összekapcsolás feltétele.", "The join condition."], ["NULL", "k", "Üres érték.", "An empty value."],
  ["COUNT", "f", "Darabszám. <code>COUNT(*)</code>: sorok; <code>COUNT(oszlop)</code>: a nem üres értékek; <code>COUNT(DISTINCT oszlop)</code>: a különböző értékek.",
                 "How many. <code>COUNT(*)</code>: rows; <code>COUNT(column)</code>: non-empty values; <code>COUNT(DISTINCT column)</code>: different values."],
  ["SUM", "f", "Összeg.", "Total."], ["AVG", "f", "Átlag.", "Average."], ["MIN", "f", "Legkisebb érték.", "Smallest value."], ["MAX", "f", "Legnagyobb érték.", "Largest value."],
  ["ROUND", "f", "Kerekítés: <code>ROUND(x, 1)</code> egy tizedesjegyre.", "Rounding: <code>ROUND(x, 1)</code> to one decimal place."],
  ["YEAR", "f", "A dátum éve: <code>YEAR(datum)</code>.", "The year of a date."], ["MONTH", "f", "A dátum hónapja (1–12).", "The month of a date (1–12)."],
  ["DAY", "f", "A dátum napja.", "The day of a date."], ["ABS", "f", "Abszolút érték.", "Absolute value."], ["LENGTH", "f", "A szöveg hossza.", "Length of a text."],
  ["UPPER", "f", "Nagybetűs változat.", "Upper-case version."], ["LOWER", "f", "Kisbetűs változat.", "Lower-case version."],
];
const PHRASES = {
  hu: { "Find": "Keresés", "Replace": "Csere", "next": "következő", "previous": "előző", "all": "mind", "match case": "kis- és nagybetű",
        "regexp": "regex", "by word": "egész szó", "replace": "csere", "replace all": "mindet cseréli", "close": "bezárás", "current match": "aktuális találat",
        "replaced $ matches": "$ találat cserélve", "replaced match on line $": "csere a(z) $. sorban", "on line": "sor", "Go to line": "Ugrás sorra", "go": "ugrás" },
  en: {}
};
const UI = { hu: { kw: "kulcsszó", fn: "függvény", table: "tábla", column: "oszlop" }, en: { kw: "keyword", fn: "function", table: "table", column: "column" } };
function wordsFor(lang) {
  const k = lang === "en" ? 3 : 2, u = UI[lang];
  return NOTES.map(n => n[1] === "f"
    ? { label: n[0], type: "function", detail: u.fn, info: () => doc(n[0], n[k]), apply: n[0] + "()", boost: 2 }
    : { label: n[0], type: "keyword", detail: u.kw, info: () => doc(n[0], n[k]), boost: 1 });
}
const L = "[\\p{L}\\d_]";
/* table and column names from the schema (an object, or a function asked again each time) */
function schemaSource(getSchema, lang) {
  const u = UI[lang];
  return ctx => {
    const node = syntaxTree(ctx.state).resolveInner(ctx.pos, -1);
    if (/String|Comment/.test(node.name)) return null;
    const S = getSchema() || {};
    const dot = ctx.matchBefore(new RegExp(`(${L}+)\\.(${L}*)$`, "u"));
    if (dot) {
      const tbl = dot.text.split(".")[0], key = Object.keys(S).find(k => k.toLowerCase() === tbl.toLowerCase());
      if (!key) return null;
      return { from: dot.from + tbl.length + 1, options: S[key].map(c => ({ label: c.name, type: "property", detail: c.info || u.column, boost: 3 })), validFor: new RegExp(`^${L}*$`, "u") };
    }
    const w = ctx.matchBefore(new RegExp(`${L}+$`, "u"));
    if (!w && !ctx.explicit) return null;
    const cols = new Map(), opts = [];
    for (const [t, cs] of Object.entries(S)) {
      opts.push({ label: t, type: "type", detail: u.table, boost: 3 });
      for (const c of cs) { const e = cols.get(c.name) || { info: c.info, in: [] }; e.in.push(t); cols.set(c.name, e); }
    }
    for (const [name, e] of cols) opts.push({ label: name, type: "property", boost: 2, detail: e.info || `${u.column}: ${e.in.join(", ")}` });
    return { from: w ? w.from : ctx.pos, options: opts, validFor: new RegExp(`^${L}*$`, "u") };
  };
}

function wordCompletions(words) {
  return ctx => {
    const w = ctx.matchBefore(/\w+$/);
    if (!w && !ctx.explicit) return null;
    const node = syntaxTree(ctx.state).resolveInner(ctx.pos, -1);
    if (/String|Comment/.test(node.name)) return null;
    return { from: w ? w.from : ctx.pos, options: words, validFor: /^\w*$/ };
  };
}

const hoverFor = words => {
  const map = new Map(words.map(w => [w.label.split(" ")[0], w]));
  return hoverTooltip((view, pos) => {
    const { from, to, text } = view.state.doc.lineAt(pos);
    let a = pos, b = pos;
    while (a > from && /\w/.test(text[a - from - 1])) a--;
    while (b < to && /\w/.test(text[b - from])) b++;
    if (a === b) return null;
    const c = map.get(text.slice(a - from, b - from).toUpperCase());
    if (!c) return null;
    return { pos: a, end: b, above: true, create: () => ({ dom: c.info() }) };
  });
};

export function create({ parent, doc: text = "", onChange = null, onRun = null, label = "", schema = {}, placeholder = "", lang = "hu", readOnly = false }) {
  lang = lang === "en" ? "en" : "hu";
  const words = wordsFor(lang), ro = new Compartment();
  const roExt = on => [EditorState.readOnly.of(!!on), EditorView.editable.of(!on)];
  const getSchema = typeof schema === "function" ? schema : () => schema;
  let err = null;   /* { msg, token } from the last run */
  const errLint = linter(view => {
    if (!err) return [];
    const d = view.state.doc.toString();
    let from = 0, to = d.length;
    if (err.token) {
      const i = d.toLowerCase().indexOf(err.token.toLowerCase());
      if (i >= 0) { from = i; to = i + err.token.length; }
    }
    if (to <= from) to = Math.min(d.length, from + 1);
    return [{ from, to, severity: "error", message: err.msg }];
  }, { delay: 0, needsRefresh: () => true });
  const runKeys = keymap.of([
    { key: "Mod-Enter", run: () => { if (onRun) onRun(); return true; }, preventDefault: true },
    { key: "Shift-Enter", run: () => { if (onRun) onRun(); return true; }, preventDefault: true },
    { key: "Mod-s", run: () => true, preventDefault: true },
  ]);
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: text,
      extensions: [
        runKeys, lineNumbers(), lintGutter(), highlightActiveLineGutter(), highlightSpecialChars(), history(), drawSelection(), dropCursor(),
        EditorState.allowMultipleSelections.of(true), rectangularSelection(), crosshairCursor(), indentUnit.of("  "),
        new LanguageSupport(MySQL.language, [MySQL.language.data.of({ autocomplete: schemaSource(getSchema, lang) }), MySQL.language.data.of({ autocomplete: wordCompletions(words) })]),
        ro.of(roExt(readOnly)), EditorState.phrases.of(PHRASES[lang]),
        syntaxHighlighting(style), bracketMatching(), closeBrackets(),
        autocompletion({ activateOnTyping: true, icons: false, maxRenderedOptions: 40 }),
        highlightActiveLine(), highlightSelectionMatches(), search({ top: false }), hoverFor(words), errLint,
        placeholder ? cmPlaceholder(placeholder) : [],
        EditorView.lineWrapping,
        keymap.of([...closeBracketsKeymap, ...completionKeymap, ...searchKeymap, ...historyKeymap, ...defaultKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": label || (lang === "en" ? "SQL query" : "SQL lekérdezés"), spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
        EditorView.updateListener.of(u => { if (u.docChanged) { if (err) { err = null; } if (onChange) onChange(u.state.doc.toString()); } }),
        theme,
      ]
    })
  });
  return {
    view,
    get value() { return view.state.doc.toString(); },
    set value(v) { view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v } }); },
    /* underline where the query went wrong (the token SQLite complained about, or the whole query); setError(null) clears it */
    setError(msg, token) { err = msg ? { msg, token } : null; forceLinting(view); },
    setReadOnly(on) { view.dispatch({ effects: ro.reconfigure(roExt(on)) }); },
    focus() { view.focus(); }
  };
}
export const findView = dom => EditorView.findFromDOM(dom);
