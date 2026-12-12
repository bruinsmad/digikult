/* digikult SQL editor: CodeMirror 6 with the comforts students know from VS Code.
   Bundled into ../codemirror-sql.js with:
   esbuild entry-sql.js --bundle --minify --format=iife --global-name=CMSQL
   (npm: @codemirror/view state commands language autocomplete search lint lang-sql, @lezer/highlight, esbuild)

   CMSQL.create({ parent, doc, onChange, onRun, label, schema, placeholder }) -> { view, value, setError(msg, token), focus() }
   schema: { tabla: [{ name, info }] } – table and column names offered while typing, with a short note */
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor,
         highlightSpecialChars, hoverTooltip, rectangularSelection, crosshairCursor, placeholder as cmPlaceholder } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { LanguageSupport, bracketMatching, syntaxHighlighting, HighlightStyle, indentUnit, syntaxTree } from "@codemirror/language";
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { search, searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { linter, lintGutter, forceLinting } from "@codemirror/lint";
import { MySQL, schemaCompletionSource } from "@codemirror/lang-sql";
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
const KW = (label, info, detail = "kulcsszó") => ({ label, type: "keyword", detail, info: () => doc(label, info), boost: 1 });
const FN = (label, info) => ({ label, type: "function", detail: "függvény", info: () => doc(label, info), apply: label + "()", boost: 2 });
const WORDS = [
  KW("SELECT", "Mely oszlopok vagy kiszámolt értékek jelenjenek meg."), KW("FROM", "Mely táblákból. Több tábla: <code>FROM tura, reszvetel</code>, és a WHERE-ben kösd össze őket."),
  KW("WHERE", "Feltétel a sorokra (csoportosítás előtt)."), KW("GROUP BY", "Csoportosítás: az azonos értékű sorokból egy sor lesz."),
  KW("HAVING", "Feltétel a csoportokra, pl. <code>HAVING COUNT(*) >= 6</code>."), KW("ORDER BY", "Rendezés; csökkenő: <code>DESC</code>. Több szempont: vesszővel."),
  KW("LIMIT", "Csak az első néhány sor: <code>LIMIT 1</code>."), KW("DISTINCT", "Az ismétlődő sorok vagy értékek csak egyszer."),
  KW("AND", "És."), KW("OR", "Vagy."), KW("NOT", "Tagadás."), KW("IN", "Benne van a listában vagy az allekérdezés eredményében."),
  KW("NOT IN", "Nincs benne a listában vagy az allekérdezés eredményében."), KW("IS NULL", "Üres-e az érték. <code>= NULL</code> soha nem igaz!"),
  KW("IS NOT NULL", "Nem üres az érték."), KW("LIKE", "Mintaillesztés: <code>%</code> bármennyi karakter, <code>_</code> egy karakter."),
  KW("BETWEEN", "Két érték között, a határokat is beleértve."), KW("AS", "Új név (alias) egy oszlopnak vagy táblának."),
  KW("DESC", "Csökkenő sorrend."), KW("ASC", "Növekvő sorrend (ez az alapértelmezés)."), KW("INNER JOIN", "Táblák összekapcsolása: <code>tura INNER JOIN reszvetel ON tura.id = reszvetel.tura_id</code>."),
  KW("ON", "Az összekapcsolás feltétele."), KW("NULL", "Üres érték."),
  FN("COUNT", "Darabszám. <code>COUNT(*)</code>: sorok; <code>COUNT(oszlop)</code>: a nem üres értékek; <code>COUNT(DISTINCT oszlop)</code>: a különböző értékek."),
  FN("SUM", "Összeg."), FN("AVG", "Átlag."), FN("MIN", "Legkisebb érték."), FN("MAX", "Legnagyobb érték."),
  FN("ROUND", "Kerekítés: <code>ROUND(x, 1)</code> egy tizedesjegyre."), FN("YEAR", "A dátum éve: <code>YEAR(datum)</code>."),
  FN("MONTH", "A dátum hónapja (1–12): <code>MONTH(datum)</code>."), FN("DAY", "A dátum napja: <code>DAY(datum)</code>."),
  FN("ABS", "Abszolút érték."), FN("LENGTH", "A szöveg hossza."), FN("UPPER", "Nagybetűs változat."), FN("LOWER", "Kisbetűs változat."),
];
const WMAP = new Map(WORDS.map(w => [w.label.split(" ")[0], w]));

function wordCompletions(ctx) {
  const w = ctx.matchBefore(/\w+$/);
  if (!w && !ctx.explicit) return null;
  const node = syntaxTree(ctx.state).resolveInner(ctx.pos, -1);
  if (/String|Comment/.test(node.name)) return null;
  return { from: w ? w.from : ctx.pos, options: WORDS, validFor: /^\w*$/ };
}

const hover = hoverTooltip((view, pos) => {
  const { from, to, text } = view.state.doc.lineAt(pos);
  let a = pos, b = pos;
  while (a > from && /\w/.test(text[a - from - 1])) a--;
  while (b < to && /\w/.test(text[b - from])) b++;
  if (a === b) return null;
  const c = WMAP.get(text.slice(a - from, b - from).toUpperCase());
  if (!c) return null;
  return { pos: a, end: b, above: true, create: () => ({ dom: c.info() }) };
});

export function create({ parent, doc: text = "", onChange = null, onRun = null, label = "", schema = {}, placeholder = "" }) {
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
  const tables = Object.keys(schema).map(n => ({ label: n, type: "type", detail: "tábla", boost: 3 }));
  const schemaSource = schemaCompletionSource({ dialect: MySQL, schema: Object.fromEntries(Object.entries(schema).map(([tn, cols]) =>
    [tn, cols.map(c => ({ label: c.name, type: "property", detail: c.info || "oszlop" }))])), tables });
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
        new LanguageSupport(MySQL.language, [MySQL.language.data.of({ autocomplete: schemaSource }), MySQL.language.data.of({ autocomplete: wordCompletions })]),
        syntaxHighlighting(style), bracketMatching(), closeBrackets(),
        autocompletion({ activateOnTyping: true, icons: false, maxRenderedOptions: 40 }),
        highlightActiveLine(), highlightSelectionMatches(), search({ top: false }), hover, errLint,
        placeholder ? cmPlaceholder(placeholder) : [],
        EditorView.lineWrapping,
        keymap.of([...closeBracketsKeymap, ...completionKeymap, ...searchKeymap, ...historyKeymap, ...defaultKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": label || "SQL lekérdezés", spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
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
    focus() { view.focus(); }
  };
}
export const findView = dom => EditorView.findFromDOM(dom);
