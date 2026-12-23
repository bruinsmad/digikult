/* digikult Python editor: CodeMirror 6 with the comforts students know from VS Code / IDLE.
   Bundled into ../codemirror-python.js with:
   esbuild entry.js --bundle --minify --format=iife --global-name=CMPY
   (npm: @codemirror/view state commands language autocomplete search lint lang-python,
    @replit/codemirror-indentation-markers, @lezer/highlight, esbuild)

   CMPY.create({ parent, doc, onChange, onRun, label, readOnly }) -> { view, value, setError(line, msg), focus() }
   readOnly: true shows code that can be read and copied but not changed (model solutions) */
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor,
         highlightSpecialChars, hoverTooltip, rectangularSelection, crosshairCursor, Decoration } from "@codemirror/view";
import { EditorState, StateField, StateEffect } from "@codemirror/state";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { LanguageSupport, indentOnInput, bracketMatching, syntaxHighlighting, HighlightStyle, indentUnit, syntaxTree,
         foldGutter, foldKeymap, codeFolding } from "@codemirror/language";
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap, snippetCompletion, completeFromList } from "@codemirror/autocomplete";
import { search, searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { linter, lintGutter, forceLinting } from "@codemirror/lint";
import { pythonLanguage, localCompletionSource } from "@codemirror/lang-python";
import { indentationMarkers } from "@replit/codemirror-indentation-markers";
import { tags as t } from "@lezer/highlight";

/* ---------- looks: the site's dark board, colours close to VS Code's Python ---------- */
const style = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword, t.operatorKeyword], color: "#ff9cc6", fontWeight: "600" },
  { tag: [t.bool, t.null, t.self], color: "#ffa64d" },
  { tag: [t.string, t.special(t.string)], color: "#9be57a" },
  { tag: t.number, color: "#ffd84d" },
  { tag: t.comment, color: "#7d9489", fontStyle: "italic" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#6ec3ff" },
  { tag: t.definition(t.variableName), color: "#e9efe9" },
  { tag: [t.className, t.definition(t.className)], color: "#ffd84d", fontWeight: "700" },
  { tag: t.propertyName, color: "#b8d8ff" },
  { tag: [t.operator, t.punctuation, t.separator, t.paren, t.squareBracket, t.brace, t.derefOperator], color: "#9fb3aa" },
  { tag: t.invalid, color: "#ff6b6b" },
]);

const theme = EditorView.theme({
  "&": { color: "#e9efe9", backgroundColor: "#1b2421", fontSize: "14px", height: "100%" },
  ".cm-scroller": { fontFamily: "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace", lineHeight: "1.55" },
  ".cm-content": { padding: "10px 0", caretColor: "#f2d264" },
  ".cm-line": { padding: "0 14px 0 8px" },
  "&.cm-focused": { outline: "2px solid rgba(242,210,100,.5)", outlineOffset: "-2px" },
  "&.cm-focused .cm-cursor": { borderLeftColor: "#f2d264", borderLeftWidth: "2px" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "rgba(242,210,100,.28)" },
  ".cm-selectionMatch": { backgroundColor: "rgba(156,200,232,.18)" },
  ".cm-gutters": { backgroundColor: "#17201d", color: "#6f8178", border: "none", borderRight: "1px solid #2c3a35" },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 6px 0 10px", minWidth: "28px" },
  ".cm-foldGutter .cm-gutterElement": { padding: "0 4px", color: "#6f8178", cursor: "pointer" },
  ".cm-foldGutter .cm-gutterElement:hover": { color: "#f2d264" },
  ".cm-foldPlaceholder": { backgroundColor: "#2f6a8a", border: "none", color: "#fff", padding: "0 6px", borderRadius: "4px", margin: "0 3px" },
  ".cm-activeLine": { backgroundColor: "rgba(255,255,255,.04)" },
  ".cm-activeLineGutter": { backgroundColor: "rgba(255,255,255,.06)", color: "#c9d3cc" },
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
  ".cm-lintRange-warning": { backgroundImage: "none", textDecoration: "underline wavy #f2b84a", textDecorationSkipInk: "none", textUnderlineOffset: "3px" },
  ".cm-diagnostic": { padding: "6px 10px", font: "14px/1.4 'Atkinson Hyperlegible', system-ui, sans-serif", whiteSpace: "pre-wrap", maxWidth: "380px" },
  ".cm-diagnostic-error": { borderLeft: "4px solid #ff7a6b" },
  ".cm-diagnostic-warning": { borderLeft: "4px solid #f2b84a" },
  ".cm-errLine": { backgroundColor: "rgba(239,125,111,.14)", boxShadow: "inset 3px 0 0 #ef7d6f" },
  ".cm-gutter-lint .cm-gutterElement": { padding: "0 2px" },
}, { dark: true });

/* ---------- Hungarian notes for what students use: builtins, keywords, methods ---------- */
const B = (label, info, detail = "beépített függvény") => ({ label, type: "function", detail, info: () => doc(label, info), apply: label + "()", boost: 2 });
const doc = (name, html) => { const d = document.createElement("div"); d.className = "cm-doc"; d.innerHTML = `<b>${name}</b><br>${html}`; return d; };
const BUILTINS = [
  B("print", "Kiírja a képernyőre a megadott értékeket. <code>sep=\"\"</code>: elválasztó, <code>end=\"\"</code>: sorvég."),
  B("input", "Beolvas egy sort a billentyűzetről, mindig <i>szövegként</i>. Számhoz: <code>int(input())</code>."),
  B("int", "Egész számmá alakít: <code>int(\"42\")</code> → 42, <code>int(3.9)</code> → 3."),
  B("float", "Valós számmá alakít: <code>float(\"2.5\")</code> → 2.5."),
  B("str", "Szöveggé alakít: <code>str(7)</code> → \"7\"."),
  B("len", "Hossz: a lista, szöveg, szótár elemeinek száma."),
  B("range", "Számsorozat: <code>range(5)</code> → 0..4, <code>range(1, 10, 2)</code> → 1, 3, 5, 7, 9."),
  B("sum", "Összeg: <code>sum([1, 2, 3])</code> → 6."),
  B("min", "Legkisebb elem. <code>key=</code> paraméterrel azt is megadhatod, mi szerint."),
  B("max", "Legnagyobb elem. <code>key=</code> paraméterrel azt is megadhatod, mi szerint."),
  B("abs", "Abszolút érték: <code>abs(-3)</code> → 3."),
  B("round", "Kerekítés: <code>round(3.14159, 2)</code> → 3.14. Vigyázz: <code>round(2.5)</code> → 2."),
  B("sorted", "Új, rendezett listát ad vissza. <code>reverse=True</code>: csökkenő, <code>key=</code>: mi szerint."),
  B("list", "Listát készít, pl. szövegből betűket vagy <code>range</code>-ből számokat."),
  B("dict", "Üres vagy megadott szótár."),
  B("set", "Halmaz: minden érték csak egyszer szerepel benne."),
  B("tuple", "Rendezett n-es (nem módosítható lista)."),
  B("enumerate", "Sorszám és elem együtt: <code>for i, x in enumerate(lista):</code>"),
  B("zip", "Párosítja több lista azonos indexű elemeit."),
  B("open", "Fájl megnyitása: <code>open(\"adat.txt\", encoding=\"utf-8\")</code>, írásra: <code>\"w\"</code>."),
  B("isinstance", "Igaz, ha az érték a megadott típusú."),
  B("type", "Az érték típusa."),
  B("chr", "Karakter a kódjából: <code>chr(65)</code> → \"A\"."),
  B("ord", "Karakter kódja: <code>ord(\"A\")</code> → 65."),
  B("divmod", "Hányados és maradék egyszerre: <code>divmod(17, 5)</code> → (3, 2)."),
  B("any", "Igaz, ha legalább egy elem igaz."),
  B("all", "Igaz, ha minden elem igaz."),
  B("reversed", "Visszafelé járja be a sorozatot."),
];
const K = (label, info) => ({ label, type: "keyword", detail: "kulcsszó", info: () => doc(label, info) });
const KEYWORDS = [
  K("if", "Elágazás."), K("elif", "Különben, ha…"), K("else", "Különben."), K("for", "Ciklus egy sorozat elemein."),
  K("while", "Ciklus, amíg a feltétel igaz."), K("break", "Kilép a ciklusból."), K("continue", "A ciklus következő lépésére ugrik."),
  K("def", "Függvény létrehozása."), K("return", "A függvény eredménye; a függvény itt véget ér."), K("class", "Osztály létrehozása."),
  K("in", "Benne van-e? Illetve a for ciklusban: az elemein."), K("not", "Tagadás."), K("and", "És."), K("or", "Vagy."),
  K("True", "Igaz."), K("False", "Hamis."), K("None", "Nincs érték."), K("pass", "Üres utasítás."), K("import", "Modul betöltése."),
  K("from", "<code>from math import sqrt</code>"), K("with", "<code>with open(…) as f:</code> – a fájl a blokk végén bezárul."),
  K("as", "Új név."), K("lambda", "Rövid névtelen függvény, pl. <code>key=lambda x: x[1]</code>."), K("is", "Ugyanaz az objektum-e."),
  K("global", "Globális változó a függvényben."), K("try", "Hibakezelés."), K("except", "Ha hiba történt."), K("self", "Az objektum maga (osztályon belül)."),
];
const S = (label, detail, tmpl) => snippetCompletion(tmpl, { label, detail, type: "text", boost: -1 });
const SNIPPETS = [
  S("for", "ciklus: for … in range()", "for ${i} in range(${n}):\n\t${}"),
  S("for", "ciklus: for … in lista", "for ${elem} in ${lista}:\n\t${}"),
  S("while", "ciklus: while", "while ${feltetel}:\n\t${}"),
  S("if", "elágazás", "if ${feltetel}:\n\t${}"),
  S("if", "elágazás: if … else", "if ${feltetel}:\n\t${}\nelse:\n\t"),
  S("def", "függvény", "def ${nev}(${parameterek}):\n\t${}\n\treturn ${eredmeny}"),
  S("class", "osztály __init__-tel", "class ${Nev}:\n\tdef __init__(self, ${adatok}):\n\t\t${}"),
  S("with", "fájl beolvasása soronként", "with open(\"${fajl}.txt\", encoding=\"utf-8\") as f:\n\tfor sor in f:\n\t\tadat = sor.strip().split(${\" \"})\n\t\t${}"),
  S("with", "fájlba írás", "with open(\"${fajl}.txt\", \"w\", encoding=\"utf-8\") as f:\n\tprint(${}, file=f)"),
  S("print", "kiírás f-stringgel", "print(f\"${}\")"),
  S("main", "if __name__ == \"__main__\"", "if __name__ == \"__main__\":\n\t${}"),
];
const M = (label, info) => ({ label, type: "method", detail: "metódus", info: () => doc(label, info), apply: label + "()" });
const METHODS = [
  M("append", "Lista végére fűz egy elemet."), M("insert", "Beszúr: <code>lista.insert(index, elem)</code>."), M("pop", "Kiveszi és visszaadja az elemet (alapból az utolsót)."),
  M("remove", "Törli az első ilyen értékű elemet."), M("index", "Az első előfordulás indexe."), M("count", "Hányszor szerepel."),
  M("sort", "Helyben rendezi a listát (nem ad vissza semmit!)."), M("reverse", "Helyben megfordítja a listát."), M("copy", "Másolat."),
  M("extend", "Hozzáfűzi egy másik lista elemeit."), M("clear", "Kiüríti."),
  M("split", "Szöveg darabolása listába: <code>\"a;b\".split(\";\")</code> → [\"a\", \"b\"]."), M("strip", "Levágja a szóközöket és a sorvégjelet a szöveg széleiről."),
  M("join", "Lista összefűzése szöveggé: <code>\", \".join(lista)</code>."), M("replace", "Csere: <code>s.replace(\"a\", \"b\")</code>."),
  M("upper", "Nagybetűs változat."), M("lower", "Kisbetűs változat."), M("startswith", "Ezzel kezdődik-e?"), M("endswith", "Ezzel végződik-e?"),
  M("find", "Hol található (vagy -1)."), M("isdigit", "Csak számjegyekből áll-e?"), M("zfill", "Balról nullákkal tölti fel: <code>\"7\".zfill(2)</code> → \"07\"."),
  M("format", "Formázás; helyette f-string is jó."), M("keys", "A szótár kulcsai."), M("values", "A szótár értékei."), M("items", "Kulcs–érték párok: <code>for k, v in d.items():</code>"),
  M("get", "Érték a kulcshoz, alapértékkel: <code>d.get(k, 0)</code>."), M("add", "Halmazhoz ad egy elemet."), M("readlines", "A fájl összes sora listában."),
  M("write", "Szöveget ír a fájlba (sorvég nélkül!)."), M("read", "A fájl teljes tartalma."),
];
const words = new Map([...BUILTINS, ...KEYWORDS].map(c => [c.label, c]));
const MW = new Map(METHODS.map(c => [c.label, c]));

function pyCompletions(ctx) {
  const before = ctx.matchBefore(/\.\w*$/);
  const node = syntaxTree(ctx.state).resolveInner(ctx.pos, -1);
  if (node.name === "String" || node.name === "Comment" || node.name === "FormatString") return null;
  if (before) return { from: before.from + 1, options: METHODS, validFor: /^\w*$/ };
  const w = ctx.matchBefore(/\w+$/);
  if (!w && !ctx.explicit) return null;
  return { from: w ? w.from : ctx.pos, options: [...BUILTINS, ...KEYWORDS, ...SNIPPETS], validFor: /^\w*$/ };
}

/* hovering over a builtin or method shows the same note */
const hover = hoverTooltip((view, pos) => {
  const { from, to, text } = view.state.doc.lineAt(pos);
  let a = pos, b = pos;
  while (a > from && /\w/.test(text[a - from - 1])) a--;
  while (b < to && /\w/.test(text[b - from])) b++;
  if (a === b) return null;
  const w = text.slice(a - from, b - from), dot = a > from && text[a - from - 1] === ".";
  const c = dot ? MW.get(w) : words.get(w);
  if (!c) return null;
  return { pos: a, end: b, above: true, create: () => ({ dom: c.info() }) };
});

/* ---------- the line where the last run stopped with an error ---------- */
const setErr = StateEffect.define();
const NOERR = { line: 0, msg: "", deco: Decoration.none };
const errField = StateField.define({
  create: () => NOERR,
  update(v, tr) {
    for (const e of tr.effects) if (e.is(setErr)) {
      if (!e.value) return NOERR;
      const { line, msg } = e.value;
      return { line, msg, deco: Decoration.set([Decoration.line({ class: "cm-errLine" }).range(tr.state.doc.line(line).from)]) };
    }
    return tr.docChanged ? NOERR : v;
  },
  provide: f => EditorView.decorations.from(f, v => v.deco)
});

/* ---------- a quiet syntax check while typing: unclosed brackets, missing colons… ---------- */
const syntaxLint = linter(view => {
  const out = [], seen = new Set();
  syntaxTree(view.state).iterate({ enter: n => {
    if (!n.type.isError) return;
    const line = view.state.doc.lineAt(n.from);
    if (seen.has(line.number)) return;
    seen.add(line.number);
    out.push({ from: n.from, to: Math.max(n.to, Math.min(n.from + 1, line.to)), severity: "warning",
               message: "Itt valami nem stimmel: hiányzik egy zárójel, kettőspont vagy idézőjel? Vagy rossz a behúzás?" });
  } });
  const err = view.state.field(errField);
  if (err.line && err.line <= view.state.doc.lines) {
    const l = view.state.doc.line(err.line), from = l.from + (l.text.length - l.text.trimStart().length);
    out.unshift({ from, to: Math.max(from, l.to), severity: "error", message: err.msg || "Itt állt meg a program." });
  }
  return out.slice(0, 6);
}, { delay: 900 });

export function create({ parent, doc: text = "", onChange = null, onRun = null, label = "", readOnly = false }) {
  const runKeys = keymap.of([
    { key: "Mod-Enter", run: () => { if (onRun) onRun(); return true; }, preventDefault: true },
    { key: "Shift-Enter", run: () => { if (onRun) onRun(); return true; }, preventDefault: true },
    { key: "Mod-s", run: () => true, preventDefault: true },   /* the code saves itself; don't open the browser's save dialog */
  ]);
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: text,
      extensions: [
        runKeys,
        readOnly ? [EditorState.readOnly.of(true), EditorView.editable.of(false)] : [],
        lineNumbers(), foldGutter({ openText: "▾", closedText: "▸" }), lintGutter(), highlightActiveLineGutter(),
        highlightSpecialChars(), history(), drawSelection(), dropCursor(), codeFolding(),
        EditorState.allowMultipleSelections.of(true), rectangularSelection(), crosshairCursor(),
        indentOnInput(), indentUnit.of("    "), EditorState.tabSize.of(4),
        new LanguageSupport(pythonLanguage), pythonLanguage.data.of({ autocomplete: pyCompletions }), pythonLanguage.data.of({ autocomplete: localCompletionSource }),
        syntaxHighlighting(style), bracketMatching(), closeBrackets(),
        autocompletion({ activateOnTyping: true, icons: false, maxRenderedOptions: 40 }),
        highlightActiveLine(), highlightSelectionMatches(), search({ top: false }),
        indentationMarkers({ thickness: 1, colors: { light: "#33433c", dark: "#33433c", activeLight: "#5b7a6c", activeDark: "#5b7a6c" } }),
        hover, syntaxLint, errField,
        keymap.of([...closeBracketsKeymap, ...completionKeymap, ...searchKeymap, ...foldKeymap, ...historyKeymap, ...defaultKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": label || "Python kód", spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
        EditorView.updateListener.of(u => { if (u.docChanged && onChange) onChange(u.state.doc.toString()); }),
        theme,
      ]
    })
  });
  return {
    view,
    get value() { return view.state.doc.toString(); },
    set value(v) { view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v } }); },
    /* mark the line where the program stopped, with the explanation as a tooltip; setError(null) clears it */
    setError(line, msg) {
      const n = line && line >= 1 && line <= view.state.doc.lines ? line : null;
      view.dispatch({ effects: setErr.of(n ? { line: n, msg } : null) });
      forceLinting(view);
    },
    focus() { view.focus(); }
  };
}

/* the editor that holds this element (used by the automated tests) */
export const findView = dom => EditorView.findFromDOM(dom);
