/* digikult offline support.
   On the first visit the browser quietly saves every page, script, style and drawing, plus the fonts and the
   SQL engine, so lessons and the editor keep working without internet. A mission's screenshots are saved the
   first time that mission is opened. Online, pages always come fresh from the network; files with ?v= tags
   (which never change under the same tag) come straight from the saved copy.
   The file list below is written by tools/build-sw.py: run it before pushing. */

/* FILES:BEGIN (written by tools/build-sw.py, don't edit by hand) */
const VERSION = "ead4518fb6";
const CORE = [
"./",
"css/basics/first-steps.html",
"css/basics/galaxy-hu.html",
"css/basics/galaxy.html",
"css/basics/img/bodri.svg",
"css/basics/img/cirmi.svg",
"css/basics/img/galaxy/badge.svg",
"css/basics/img/galaxy/endor.svg",
"css/basics/img/galaxy/hoth.svg",
"css/basics/img/galaxy/stars.svg",
"css/basics/img/galaxy/tatooine.svg",
"css/basics/img/logo.svg",
"css/basics/img/morzsa.svg",
"css/basics/img/pamacs.svg",
"css/basics/makeover-hu.html",
"css/basics/makeover.html",
"css/index.html",
"css/summary/filmklub-hu.html",
"css/summary/filmklub-potlo-hu.html",
"css/summary/final-hu.html",
"css/summary/img/filmklub-logo.svg",
"css/summary/img/filmszalag.svg",
"css/summary/img/menedek-logo.svg",
"css/summary/img/menedek.svg",
"css/summary/img/popcorn.svg",
"css/summary/img/vetito.svg",
"css/summary/menedek-hu.html",
"css/summary/test-hu.html",
"css/summary/test.html",
"dk6/elmelet/osszefoglalo-hu.html",
"erettsegi-gyakorlas/excel/gondolkodtato-hu.html",
"erettsegi-gyakorlas/excel/rovid-hu.html",
"erettsegi-gyakorlas/index.html",
"erettsegi-gyakorlas/python/gondolkodtato-hu.html",
"erettsegi-gyakorlas/python/rovid-hu.html",
"erettsegi-gyakorlas/sql/konyvtar-hu.html",
"erettsegi-gyakorlas/sql/turak-hu.html",
"erettsegi/exam.css",
"erettsegi/exam.js",
"erettsegi/index.html",
"erettsegi/szoveg/forras/padel/forras.txt",
"erettsegi/szoveg/padel-hu.html",
"erettsegi/tablazat/bajnoksag-hu.html",
"erettsegi/tablazat/forras/alapszakasz.txt",
"erettsegi/tablazat/forras/gaz.txt",
"erettsegi/tablazat/forras/merkozesek.txt",
"erettsegi/tablazat/forras/rendeles.txt",
"erettsegi/tablazat/gazfutes-hu.html",
"erettsegi/tablazat/langos-hu.html",
"erettsegi/tablazat/omega-hu.html",
"excel/cats.js",
"excel/explainer.css",
"excel/explainer.js",
"excel/formulas/bake-sale-hu.html",
"excel/formulas/intro-hu.html",
"excel/formulas/sportnap.xlsx",
"excel/formulas/sports-day-hu.html",
"excel/if/class-trip-hu.html",
"excel/if/intro-hu.html",
"excel/if/kirandulas.xlsx",
"excel/index.html",
"excel/mission.css",
"excel/mission.js",
"excel/real.js",
"excel/review/mikulas-futas.xlsx",
"excel/review/santa-run-hu.html",
"excel/review/test-hu.html",
"excel/sheet-plus.js",
"excel/sheet.css",
"excel/sheet.js",
"excel/xlab.js",
"favicon.svg",
"gimp/exam/mirrorlake-source-files.zip",
"gimp/exam/tukorto-forrasfajlok.zip",
"gimp/exam/tukorto-hu.html",
"gimp/exam/tukorto.html",
"gimp/files/kepeslap-forrasfajlok.zip",
"gimp/files/miau-forrasfajlok.zip",
"gimp/files/miau-source-files.zip",
"gimp/files/ufo-forrasfajlok.zip",
"gimp/files/ufo-source-files.zip",
"gimp/fill/kepeslap-hu.html",
"gimp/img/common/gimp-map.jpg",
"gimp/img/common/hu/gimp-map.jpg",
"gimp/img/common/hu/tools.png",
"gimp/img/common/tools.png",
"gimp/index.html",
"gimp/layers/miau-hu.html",
"gimp/layers/miau.html",
"gimp/layers/ufo-hu.html",
"gimp/layers/ufo.html",
"gimp/mission.css",
"gimp/mission.js",
"heist-hu.html",
"heist.html",
"html/basics/img/bodri.svg",
"html/basics/img/cirmi.svg",
"html/basics/img/logo.svg",
"html/basics/img/morzsa.svg",
"html/basics/img/pamacs.svg",
"html/basics/intro-hu.html",
"html/basics/intro.html",
"html/basics/shelter-hu.html",
"html/basics/shelter.html",
"html/checks.js",
"html/editor-hu.html",
"html/editor.html",
"html/index.html",
"html/style-picker.css",
"html/style-picker.js",
"html/theme-art/candy.svg",
"html/theme-art/comic.svg",
"html/theme-art/cyber.svg",
"html/theme-art/forest.svg",
"html/theme-art/kitty.svg",
"html/theme-art/lava.svg",
"html/theme-art/none.svg",
"html/theme-art/ocean.svg",
"html/theme-art/rainbow.svg",
"html/theme-art/space.svg",
"html/theme-art/treasure.svg",
"html/theme-art/vampire.svg",
"html/theme-art/war.svg",
"index.html",
"inkscape/explainer.css",
"inkscape/explainer.js",
"inkscape/final/coup-hu.html",
"inkscape/final/coup.css",
"inkscape/final/coup.html",
"inkscape/final/coup.js",
"inkscape/img/common/hu/inkscape-map.png",
"inkscape/img/common/hu/tools.png",
"inkscape/img/common/inkscape-map.png",
"inkscape/img/common/tools.png",
"inkscape/img/common/tools/al-bottom.png",
"inkscape/img/common/tools/al-ch.png",
"inkscape/img/common/tools/al-cv.png",
"inkscape/img/common/tools/al-left.png",
"inkscape/img/common/tools/al-right.png",
"inkscape/img/common/tools/al-top.png",
"inkscape/img/common/tools/di-ch.png",
"inkscape/img/common/tools/ellipse.png",
"inkscape/img/common/tools/node.png",
"inkscape/img/common/tools/pen.png",
"inkscape/img/common/tools/rect.png",
"inkscape/img/common/tools/selector.png",
"inkscape/img/common/tools/star.png",
"inkscape/img/common/tools/text.png",
"inkscape/index.html",
"inkscape/mission.css",
"inkscape/mission.js",
"inkscape/path-ops/cheese-moon-hu.html",
"inkscape/path-ops/cheese-moon.html",
"inkscape/path-ops/haunted-house-hu.html",
"inkscape/path-ops/haunted-house.html",
"inkscape/path-ops/intro-hu.html",
"inkscape/path-ops/intro.html",
"inkscape/text/band-night-hu.html",
"inkscape/text/band-night.html",
"inkscape/text/intro-hu.html",
"inkscape/text/intro.html",
"inkscape/text/slice-shop-hu.html",
"inkscape/text/slice-shop.html",
"nav.js",
"pasture.html",
"powerpoint/anim-lab.js",
"powerpoint/anim.js",
"powerpoint/animation/holdutazas.pptx",
"powerpoint/animation/intro-hu.html",
"powerpoint/animation/mikulas.pptx",
"powerpoint/animation/moon-hu.html",
"powerpoint/animation/santa-hu.html",
"powerpoint/explainer.css",
"powerpoint/explainer.js",
"powerpoint/index.html",
"powerpoint/mission.css",
"powerpoint/pptx.js",
"powerpoint/real.js",
"powerpoint/shape-lab.js",
"powerpoint/shapes/intro-hu.html",
"powerpoint/shapes/robot-hu.html",
"python/fakt/gyakorlo-hu.html",
"python/fakt/hazi-1-hu.html",
"python/pylab.css",
"python/pylab.js",
"python/temazaro/gyakorlo-hu.html",
"round-up.html",
"sql/group-by/intro-hu.html",
"sql/group-by/intro.html",
"sql/group-by/langos-hu.html",
"sql/group-by/langos.html",
"sql/group-by/pasture.html",
"sql/group-by/round-up.html",
"sql/index.html",
"sql/joins/backstage-hu.html",
"sql/joins/backstage.html",
"sql/joins/intro-hu.html",
"sql/joins/intro.html",
"sql/joins/matchmaker-hu.html",
"sql/joins/matchmaker.html",
"sql/joins/pact-hu.html",
"sql/joins/pact.html",
"sql/sqlab.js",
"sql/subqueries/express-hu.html",
"sql/subqueries/express.html",
"sql/subqueries/intro-hu.html",
"sql/subqueries/intro.html",
"sql/summary/clauses-hu.html",
"sql/summary/clauses.html",
"sql/summary/djinn-hu.html",
"sql/summary/djinn.html",
"sql/summary/exam-hu.html",
"sql/summary/exam.html",
"sql/summary/exam2-hu.html",
"sql/summary/exam2.html",
"sql/summary/final-hu.html",
"sql/summary/final.html",
"sql/summary/practice-hu.html",
"sql/summary/practice.html",
"sql/summary/star-hu.html",
"sql/summary/star.html",
"sql/summary/test-hu.html",
"sql/summary/test.html",
"sql/summary/valve-hu.html",
"sql/summary/valve.html",
"sql/summary/zoo-hu.html",
"sql/summary/zoo.html",
"sql/where/heist-hu.html",
"sql/where/heist.html",
"sql/where/intro-hu.html",
"sql/where/intro.html",
"vendor/cm-textarea.js",
"vendor/codemirror-html.js",
"vendor/codemirror-python.js",
"vendor/codemirror-sql.js",
"vendor/xlsx.full.min.js",
"word/doc.css",
"word/doc.js",
"word/docx.js",
"word/explainer.css",
"word/explainer.js",
"word/index.html",
"word/long/beszamolo.docx",
"word/long/intro-hu.html",
"word/long/kirandulas.docx",
"word/long/report-hu.html",
"word/long/trip-hu.html",
"word/mission.css",
"word/page/erdei-iskola.docx",
"word/page/forest-school-hu.html",
"word/page/intro-hu.html",
"word/paragraphs/cover.svg",
"word/paragraphs/intro-hu.html",
"word/paragraphs/recept.docx",
"word/paragraphs/recipe-hu.html",
"word/real.js"
];
const EXTERNAL = [
"https://cdn.jsdelivr.net/npm/",
"https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.mjs",
"https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js",
"https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
"https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600;700&display=swap",
"https://fonts.googleapis.com/css2?family=Bree+Serif&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Bree+Serif&family=Cabin+Sketch:wght@700&family=Kalam:wght@400;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600;700&display=swap",
"https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600;700&display=swap",
"https://fonts.googleapis.com/css2?family=Exo+2:wght@600;700;800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Kalam:wght@700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@600;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap",
"https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap",
"https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600;700&display=swap",
"https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Atkinson+Hyperlegible:wght@400;700&display=swap",
"https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap",
"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap",
"https://fonts.googleapis.com/css2?family=Young+Serif&family=Kalam:wght@400;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap"
];
const PAGE_IMAGES = {
"erettsegi/szoveg/padel-hu.html": [
"erettsegi/szoveg/img/padel-minta-1.png",
"erettsegi/szoveg/img/padel-minta-2.png"
],
"erettsegi/tablazat/bajnoksag-hu.html": [
"erettsegi/tablazat/img/bajnoksag-minta.png"
],
"erettsegi/tablazat/gazfutes-hu.html": [
"erettsegi/tablazat/img/gazfutes-minta-2023.png",
"erettsegi/tablazat/img/gazfutes-minta-evek.png"
],
"erettsegi/tablazat/langos-hu.html": [
"erettsegi/tablazat/img/langos-minta.png"
],
"erettsegi/tablazat/omega-hu.html": [
"erettsegi/tablazat/img/omega-minta.png"
],
"gimp/exam/tukorto-hu.html": [
"gimp/exam/tukorto-minta.jpg"
],
"gimp/exam/tukorto.html": [
"gimp/exam/mirrorlake-sample.jpg"
],
"gimp/fill/kepeslap-hu.html": [
"gimp/img/kepeslap/bonus.jpg",
"gimp/img/kepeslap/gimp-map.jpg",
"gimp/img/kepeslap/groups.jpg",
"gimp/img/kepeslap/poster.jpg",
"gimp/img/kepeslap/save.jpg",
"gimp/img/kepeslap/step1.jpg",
"gimp/img/kepeslap/step2.jpg",
"gimp/img/kepeslap/step3.jpg",
"gimp/img/kepeslap/step4.jpg",
"gimp/img/kepeslap/step5.jpg",
"gimp/img/kepeslap/step6.jpg",
"gimp/img/kepeslap/step7.jpg",
"gimp/img/kepeslap/tools.png"
],
"gimp/layers/miau-hu.html": [
"gimp/img/miau/hu/bonus.jpg",
"gimp/img/miau/hu/poster.jpg",
"gimp/img/miau/hu/save.png",
"gimp/img/miau/hu/step1.jpg",
"gimp/img/miau/hu/step2.jpg",
"gimp/img/miau/hu/step3.jpg",
"gimp/img/miau/hu/step4.jpg",
"gimp/img/miau/hu/step5.jpg",
"gimp/img/miau/hu/step6.jpg",
"gimp/img/miau/hu/step7.jpg"
],
"gimp/layers/miau.html": [
"gimp/img/miau/bonus.jpg",
"gimp/img/miau/poster.jpg",
"gimp/img/miau/save.png",
"gimp/img/miau/step1.jpg",
"gimp/img/miau/step2.jpg",
"gimp/img/miau/step3.jpg",
"gimp/img/miau/step4.jpg",
"gimp/img/miau/step5.jpg",
"gimp/img/miau/step6.jpg",
"gimp/img/miau/step7.jpg"
],
"gimp/layers/ufo-hu.html": [
"gimp/img/ufo/hu/bonus.jpg",
"gimp/img/ufo/hu/poster.png",
"gimp/img/ufo/hu/save.png",
"gimp/img/ufo/hu/step1.jpg",
"gimp/img/ufo/hu/step2.jpg",
"gimp/img/ufo/hu/step3.jpg",
"gimp/img/ufo/hu/step4.jpg",
"gimp/img/ufo/hu/step5.jpg",
"gimp/img/ufo/hu/step6.jpg",
"gimp/img/ufo/hu/step7.jpg"
],
"gimp/layers/ufo.html": [
"gimp/img/ufo/bonus.jpg",
"gimp/img/ufo/poster.png",
"gimp/img/ufo/save.png",
"gimp/img/ufo/step1.jpg",
"gimp/img/ufo/step2.jpg",
"gimp/img/ufo/step3.jpg",
"gimp/img/ufo/step4.jpg",
"gimp/img/ufo/step5.jpg",
"gimp/img/ufo/step6.jpg",
"gimp/img/ufo/step7.jpg"
],
"inkscape/path-ops/cheese-moon-hu.html": [
"inkscape/img/cheese-moon/hu/bonus.png",
"inkscape/img/cheese-moon/hu/poster.png",
"inkscape/img/cheese-moon/hu/save.png",
"inkscape/img/cheese-moon/hu/step1.png",
"inkscape/img/cheese-moon/hu/step2.png",
"inkscape/img/cheese-moon/hu/step3.png",
"inkscape/img/cheese-moon/hu/step4.png",
"inkscape/img/cheese-moon/hu/step5.png",
"inkscape/img/cheese-moon/hu/step6.png"
],
"inkscape/path-ops/cheese-moon.html": [
"inkscape/img/cheese-moon/bonus.png",
"inkscape/img/cheese-moon/poster.png",
"inkscape/img/cheese-moon/save.png",
"inkscape/img/cheese-moon/step1.png",
"inkscape/img/cheese-moon/step2.png",
"inkscape/img/cheese-moon/step3.png",
"inkscape/img/cheese-moon/step4.png",
"inkscape/img/cheese-moon/step5.png",
"inkscape/img/cheese-moon/step6.png"
],
"inkscape/path-ops/haunted-house-hu.html": [
"inkscape/img/haunted-house/hu/bonus.png",
"inkscape/img/haunted-house/hu/poster.png",
"inkscape/img/haunted-house/hu/save.png",
"inkscape/img/haunted-house/hu/step1.png",
"inkscape/img/haunted-house/hu/step2.png",
"inkscape/img/haunted-house/hu/step3.png",
"inkscape/img/haunted-house/hu/step4.png",
"inkscape/img/haunted-house/hu/step5.png",
"inkscape/img/haunted-house/hu/step6.png",
"inkscape/img/haunted-house/hu/step7.png"
],
"inkscape/path-ops/haunted-house.html": [
"inkscape/img/haunted-house/bonus.png",
"inkscape/img/haunted-house/poster.png",
"inkscape/img/haunted-house/save.png",
"inkscape/img/haunted-house/step1.png",
"inkscape/img/haunted-house/step2.png",
"inkscape/img/haunted-house/step3.png",
"inkscape/img/haunted-house/step4.png",
"inkscape/img/haunted-house/step5.png",
"inkscape/img/haunted-house/step6.png",
"inkscape/img/haunted-house/step7.png"
],
"inkscape/text/band-night-hu.html": [
"inkscape/img/band-night/hu/bonus.png",
"inkscape/img/band-night/hu/poster.png",
"inkscape/img/band-night/hu/save.png",
"inkscape/img/band-night/hu/step1.png",
"inkscape/img/band-night/hu/step2.png",
"inkscape/img/band-night/hu/step3.png",
"inkscape/img/band-night/hu/step4.png",
"inkscape/img/band-night/hu/step5.png",
"inkscape/img/band-night/hu/step6.png"
],
"inkscape/text/band-night.html": [
"inkscape/img/band-night/bonus.png",
"inkscape/img/band-night/poster.png",
"inkscape/img/band-night/save.png",
"inkscape/img/band-night/step1.png",
"inkscape/img/band-night/step2.png",
"inkscape/img/band-night/step3.png",
"inkscape/img/band-night/step4.png",
"inkscape/img/band-night/step5.png",
"inkscape/img/band-night/step6.png"
],
"inkscape/text/slice-shop-hu.html": [
"inkscape/img/slice-shop/hu/bonus.png",
"inkscape/img/slice-shop/hu/poster.png",
"inkscape/img/slice-shop/hu/save.png",
"inkscape/img/slice-shop/hu/step1.png",
"inkscape/img/slice-shop/hu/step2.png",
"inkscape/img/slice-shop/hu/step3.png",
"inkscape/img/slice-shop/hu/step4.png",
"inkscape/img/slice-shop/hu/step5.png",
"inkscape/img/slice-shop/hu/step6.png"
],
"inkscape/text/slice-shop.html": [
"inkscape/img/slice-shop/bonus.png",
"inkscape/img/slice-shop/poster.png",
"inkscape/img/slice-shop/save.png",
"inkscape/img/slice-shop/step1.png",
"inkscape/img/slice-shop/step2.png",
"inkscape/img/slice-shop/step3.png",
"inkscape/img/slice-shop/step4.png",
"inkscape/img/slice-shop/step5.png",
"inkscape/img/slice-shop/step6.png"
],
"word/long/intro-hu.html": [
"word/long/szalajka.png",
"word/long/turistahaz.png"
],
"word/long/report-hu.html": [
"word/long/szalajka.png",
"word/long/turistahaz.png"
],
"word/long/trip-hu.html": [
"word/long/fellegvar.png",
"word/long/hajo.png"
],
"word/page/forest-school-hu.html": [
"word/page/szalajka.png"
],
"word/page/intro-hu.html": [
"word/page/szalajka.png"
]
};
/* FILES:END */

const CACHE = "digikult-" + VERSION;
const EXTERNAL_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "cdn.jsdelivr.net", "cdnjs.cloudflare.com"];
const here = new URL("./", self.location).href;
const abs = p => new URL(p, here).href;

async function put(cache, url, init){
  try {
    const res = await fetch(url, init);
    if (res.ok || res.type === "opaque") { await cache.put(url, res.clone()); return res; }
  } catch (e) {}
  return null;
}
/* a Google Fonts stylesheet points at the font files themselves: save those too */
async function putFontCss(cache, url){
  const res = await put(cache, url, { mode: "cors" });
  if (!res) return;
  const css = await res.text();
  await Promise.all([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => put(cache, m[1], { mode: "cors" })));
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* one at a time in small batches, so a classroom of laptops doesn't flood the Wi-Fi; a missing file never blocks the rest */
    const jobs = [...CORE.map(p => () => put(cache, abs(p), { cache: "reload" })),
                  ...EXTERNAL.map(u => () => u.includes("fonts.googleapis.com") ? putFontCss(cache, u) : put(cache, u, { mode: "cors" }))];
    for (let i = 0; i < jobs.length; i += 6) await Promise.all(jobs.slice(i, i + 6).map(j => j()));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys(), old = keys.filter(k => k.startsWith("digikult-") && k !== CACHE), first = !old.length;
    /* keep screenshots and worksheets already saved under the previous version */
    if (old.length) {
      const cache = await caches.open(CACHE);
      for (const k of old) {
        const prev = await caches.open(k);
        for (const req of await prev.keys()) if (/\.(png|pdf)$/i.test(new URL(req.url).pathname) && !(await cache.match(req))) await cache.put(req, await prev.match(req));
        await caches.delete(k);
      }
    }
    await self.clients.claim();
    if (first) (await self.clients.matchAll({ type: "window" })).forEach(c => c.postMessage({ type: "digikult-offline-ready" }));
  })());
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms))]);
async function fromCache(req){
  const cache = await caches.open(CACHE);
  return (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true })) ||
         (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true }));
}
/* pages: fresh from the network when it answers within a few seconds, else the saved copy */
async function networkFirst(req, page){
  const cache = await caches.open(CACHE);
  try {
    /* "no-cache" asks the server whether the page changed (a tiny 304 when it didn't), instead of taking the
       browser's own copy, which GitHub Pages lets it keep for 10 minutes; a just-pushed update shows at once */
    const res = await timeout(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }), 4000);
    if (res.ok) {
      cache.put(req, res.clone());
      if (page) saveImagesFor(new URL(req.url));
      return res;
    }
    return (await fromCache(req)) || res;
  } catch (e) {
    const hit = await fromCache(req);
    if (hit) return hit;
    if (page) return offlinePage();
    throw e;
  }
}
async function cacheFirst(req){
  const hit = await fromCache(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") (await caches.open(CACHE)).put(req, res.clone());
  return res;
}
/* the first time a mission page is opened, its screenshots are saved for later */
async function saveImagesFor(url){
  let path = decodeURIComponent(url.pathname.slice(new URL(here).pathname.length)) || "index.html";
  const list = PAGE_IMAGES[path];
  if (!list) return;
  const cache = await caches.open(CACHE);
  for (const p of list) if (!(await cache.match(abs(p)))) await put(cache, abs(p));
}
function offlinePage(){
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1c2f28;color:#e9efe9;font:17px/1.5 system-ui,sans-serif;padding:24px;box-sizing:border-box}
main{max-width:34em}h1{font-size:1.4em;margin:0 0 .4em}a{color:#ffd84d}</style>
<main><h1>Nincs internet</h1><p>Ezt az oldalt még nem nyitottad meg, ezért nincs elmentve. A már megnyitott oldalak internet nélkül is működnek.</p>
<p lang="en">No internet. You haven't opened this page before, so it isn't saved yet. Pages you've already opened work offline.</p>
<p><a href="${here}">Digitális kultúra – kezdőlap / home</a></p></main>`;
  return new Response(html, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (!url.href.startsWith(here)) return;
    const page = req.mode === "navigate" || /(\.html|\/)$/.test(url.pathname);
    if (page) e.respondWith(networkFirst(req, true));
    else if (/[?&]v=/.test(url.search)) e.respondWith(cacheFirst(req));
    else e.respondWith(networkFirst(req, false));
  } else if (EXTERNAL_HOSTS.includes(url.host)) {
    e.respondWith(cacheFirst(req));
  }
});
