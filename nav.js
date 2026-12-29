/* ============================================================
   digikult — site map + page menu
   ------------------------------------------------------------
   Every page includes this file once, before </body>, with a
   path relative to that page, e.g. for sql/where/heist.html:
       <script src="../../nav.js" defer></script>

   TO ADD A PAGE
   1. Put the file in  <topic>/<lesson>/<page>.html
   2. Add it to SITE below (a new lesson or topic is just a new
      object in the right list).
   3. Add the <script src="../../nav.js" defer></script> line.
   Optional per page: minutes, progress (localStorage key + chapter
   count, shown on the landing page), cover (path to an image).
   The landing page and the menu update themselves.
   ============================================================ */
(function () {
  const SITE = {
    name: { hu: "Digitális kultúra", en: "Digital Culture" },
    tagline: {
      hu: "Interaktív feladatok és bemutatók az órákhoz",
      en: "Interactive lessons and classroom demos"
    },
    topics: [
      {
        id: "sql",
        accent: "#f2d264",
        title: { hu: "Adatbázisok – SQL", en: "Databases – SQL" },
        blurb: {
          hu: "Lekérdezések a böngészőben, igazi adatbázissal. Nyomozás, terelés, csoportosítás.",
          en: "Real queries against a real database, right in the browser."
        },
        lessons: [
          {
            id: "where",
            title: { hu: "Szűrés: SELECT … FROM … WHERE", en: "Filtering: SELECT … FROM … WHERE" },
            pages: [
              {
                id: "where-intro",
                kind: "theory",
                minutes: 10,
                title: { hu: "Szűrés – elmélet", en: "Filtering – explainer" },
                desc: {
                  hu: "SELECT, FROM, WHERE lépésről lépésre: összehasonlítás, AND/OR, NULL, LIKE. Kipróbálható példák és egy rövid kvíz.",
                  en: "SELECT, FROM and WHERE step by step: comparisons, AND/OR, NULL, LIKE. Runnable examples and a short quiz."
                },
                files: { en: "sql/where/intro.html", hu: "sql/where/intro-hu.html" }
              },
              {
                id: "heist",
                kind: "story",
                minutes: 35,
                title: { hu: "Az Éjféli Paprika-rablás", en: "The Midnight Paprika Heist" },
                desc: {
                  hu: "Valaki ellopta az Éjféli Paprikát. 10 fejezet, egyetlen tábla – szűrd ki a tettest.",
                  en: "The Midnight Paprika is gone. Ten chapters, one table at a time: filter your way to the thief."
                },
                files: { en: "sql/where/heist.html", hu: "sql/where/heist-hu.html" },
                progress: { chapters: 10, keys: { en: "danube-star-v3", hu: "ejfeli-paprika-hu-v1" } }
              }
            ]
          },
          {
            id: "group-by",
            title: { hu: "Csoportosítás: GROUP BY és összesítő függvények", en: "Grouping: GROUP BY and aggregates" },
            pages: [
              {
                id: "group-by-intro",
                kind: "theory",
                minutes: 12,
                title: { hu: "Csoportosítás – elmélet", en: "Grouping – explainer" },
                desc: {
                  hu: "COUNT, SUM, AVG, MIN, MAX, GROUP BY és HAVING: hogyan lesz sok sorból egy szám, csoportonként.",
                  en: "COUNT, SUM, AVG, MIN, MAX, GROUP BY and HAVING: how many rows become one number, group by group."
                },
                files: { en: "sql/group-by/intro.html", hu: "sql/group-by/intro-hu.html" }
              },
              {
                id: "round-up",
                kind: "story",
                minutes: 35,
                title: { hu: "Bodri nagy terelése", en: "Bodri's Round-Up" },
                desc: {
                  hu: "Jön a vihar, Bodrinak be kell terelnie 48 birkát. COUNT, SUM, AVG, MAX és HAVING.",
                  en: "A storm is coming and Bodri has 48 sheep to herd. COUNT, SUM, AVG, MAX and HAVING."
                },
                files: { en: "sql/group-by/round-up.html" },
                progress: { chapters: 9, keys: { en: "round-up-v1" } }
              },
              {
                id: "langos",
                kind: "story",
                minutes: 35,
                title: { hu: "Lángos-rejtély a Balatonon", en: "The Lake Balaton Lángos Mystery" },
                desc: {
                  hu: "A tészta mindennap elfogy, a kasszában mégis kevés a pénz. Egy hét eladásai csoportosítva: GROUP BY egy és két oszlop szerint, COUNT(DISTINCT) és HAVING.",
                  en: "The dough runs out every day, yet the till is short. A week of sales, grouped: GROUP BY on one and two columns, COUNT(DISTINCT) and HAVING."
                },
                files: { en: "sql/group-by/langos.html", hu: "sql/group-by/langos-hu.html" },
                progress: { chapters: 6, keys: { en: "langos-en-v3", hu: "langos-hu-v3" } }
              },
              {
                id: "pasture",
                kind: "demo",
                title: { hu: "Bodri legelője", en: "Bodri's Pasture" },
                desc: {
                  hu: "Kivetítős bemutató: bármilyen GROUP BY lekérdezésnél Bodri karámokba tereli a birkákat.",
                  en: "Projector demo: run any GROUP BY and watch Bodri herd the sheep into pens."
                },
                files: { en: "sql/group-by/pasture.html" }
              }
            ]
          },
          {
            id: "joins",
            title: { hu: "Táblák összekapcsolása: FROM koncertek, zenekarok WHERE koncertek.zenekar_id = zenekarok.id", en: "Joining tables: FROM concerts, bands WHERE concerts.band_id = bands.id" },
            pages: [
              {
                id: "joins-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Táblák összekapcsolása – elmélet", en: "Joining tables – explainer" },
                desc: {
                  hu: "Hivatkozások, minden sor minden sorral, a párosítási szabály, három tábla és a kapcsolattípusok.",
                  en: "References, every row with every row, the matching rule, three tables and the kinds of links."
                },
                files: { en: "sql/joins/intro.html", hu: "sql/joins/intro-hu.html" }
              },
              {
                id: "backstage",
                kind: "story",
                minutes: 35,
                title: { hu: "Backstage: az eltűnt gitár", en: "Backstage: The Missing Guitar" },
                desc: {
                  hu: "Fesztiválon vagyunk, és a főzenekar gitárja eltűnt. Három tábla, egy éjszaka – kösd össze őket és találd meg a tettest.",
                  en: "A festival night and the headliner's guitar is gone. Three tables, one night – connect them and find the culprit."
                },
                files: { en: "sql/joins/backstage.html", hu: "sql/joins/backstage-hu.html" },
                progress: { chapters: 9, keys: { en: "backstage-en-v2", hu: "backstage-hu-v2" } }
              },
              {
                id: "pact",
                kind: "story",
                minutes: 35,
                title: { hu: "A megtört szövetség", en: "The Broken Pact" },
                desc: {
                  hu: "1214, a Nagy Tanács éjszakája: a sólyom elfog egy galambot, a lábán a titkos haditerv. Kapcsold össze a táblákat, csoportosítsd a leveleket, és leplezd le az árulót éjfélig.",
                  en: "1214, the night of the Great Council: the falcon catches a pigeon carrying the secret battle plan. Join the tables, group the letters and unmask the traitor before midnight."
                },
                files: { en: "sql/joins/pact.html", hu: "sql/joins/pact-hu.html" },
                progress: { chapters: 6, keys: { en: "pact-en-v3", hu: "pact-hu-v3" } }
              },
              {
                id: "matchmaker",
                kind: "demo",
                title: { hu: "A párosító", en: "The Matchmaker" },
                desc: {
                  hu: "Kivetítős bemutató, kód nélkül: előbb a táblák szerkezete, aztán vonalak kötik össze a sorokat – 1:1, 1:N és N:N.",
                  en: "Projector demo, no code: first the structure of the tables, then wires join the rows – 1:1, 1:N and N:N."
                },
                files: { en: "sql/joins/matchmaker.html", hu: "sql/joins/matchmaker-hu.html" }
              }
            ]
          },
          {
            id: "summary",
            title: { hu: "Összefoglaló: záradékok, témazáró, gyakorlás, küldetés", en: "Summary: clauses, test, practice, mission" },
            pages: [
              {
                id: "clauses",
                kind: "theory",
                minutes: 10,
                title: { hu: "Záradékok – összefoglaló", en: "Clauses – summary" },
                desc: {
                  hu: "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT egy lapon: mit csinálnak, milyen sorrendben írjuk és hajtja végre őket a gép, feltételek, összesítő függvények, táblák összekapcsolása.",
                  en: "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT on one page: what each does, the order you write them and the order they run, conditions, aggregates, joining tables."
                },
                files: { en: "sql/summary/clauses.html", hu: "sql/summary/clauses-hu.html" }
              },
              {
                id: "sql-test",
                kind: "quiz",
                minutes: 35,
                title: { hu: "Témazáró: SQL", en: "SQL test" },
                desc: {
                  hu: "Kb. 35 perc, 40 pont, egy iskolai könyvtár táblái: feleletválasztás, igaz-hamis, sorrend, párosítás, kimenet, kiegészítés, hibakeresés és saját lekérdezések. Automatikus pontozás, beadás Classroomba.",
                  en: "About 35 minutes, 40 points, a school library's tables: multiple choice, true or false, ordering, matching, predicting, gap-filling, finding mistakes and writing queries. Marked automatically, handed in on Classroom."
                },
                files: { en: "sql/summary/test.html", hu: "sql/summary/test-hu.html" }
              },
              {
                id: "sql-practice",
                kind: "practice",
                minutes: 40,
                title: { hu: "Gyakorló feladatlap: a nehéz pontok", en: "Practice sheet: the tricky parts" },
                desc: {
                  hu: "A témazáró kilenc pontja, ahol a legtöbben hibáztak: HAVING, NULL, rendezés és LIMIT, a záradékok sorrendje, az összekötő oszlop, minták, három tábla csoportokkal. Minden feladat rögtön ellenőrizhető, tippekkel.",
                  en: "The nine points of the test where most people slipped: HAVING, NULL, sorting and LIMIT, clause order, the linking column, patterns, three tables with groups. Every task can be checked at once, with tips."
                },
                files: { en: "sql/summary/practice.html", hu: "sql/summary/practice-hu.html" }
              },
              {
                id: "djinn",
                kind: "practice",
                minutes: 40,
                title: { hu: "A dzsinn tizenkét kérdése", en: "The Djinn's Twelve Riddles" },
                desc: {
                  hu: "Csak lekérdezések: egy óriási, gonosz dzsinn 12 feladata a kincstára adatbázisáról – NULL, LIKE, rendezés és LIMIT, WHERE vagy HAVING, összekötő oszlop, csoportok két és három táblán. Rossz lekérdezésnél célzott tipp.",
                  en: "Queries only: a giant, wicked djinn's 12 tasks about his treasure vault's database – NULL, LIKE, sorting and LIMIT, WHERE or HAVING, the linking column, groups across two and three tables. A targeted tip for every wrong query."
                },
                files: { en: "sql/summary/djinn.html", hu: "sql/summary/djinn-hu.html" }
              },
              {
                id: "valve",
                kind: "story",
                minutes: 35,
                title: { hu: "A nyitott szelep", en: "The Open Valve" },
                desc: {
                  hu: "2089, Aurora űrállomás: valaki kinyitotta az oxigénszelepet, a komp pedig a műszak végén indul. Az ajtók naplójából, NULL-lal, LIKE-kal és HAVING-gel leplezd le a szabotőrt.",
                  en: "2089, Station Aurora: someone opened the oxygen valve, and the shuttle leaves at the end of the shift. Use the door log, NULL, LIKE and HAVING to unmask the saboteur."
                },
                files: { en: "sql/summary/valve.html", hu: "sql/summary/valve-hu.html" },
                progress: { chapters: 6, keys: { en: "aurora-en-v1", hu: "aurora-hu-v1" } }
              },
              {
                id: "star",
                kind: "story",
                minutes: 30,
                title: { hu: "Az eltűnt csillag", en: "The Missing Star" },
                desc: {
                  hu: "Karácsonyi vásár, december 23.: eltűnt az aranycsillag a nagy fa tetejéről. Könnyebb gyakorló küldetés az egész témakörből: rendezés és LIMIT, két és három tábla, LIKE, NULL, MAX, GROUP BY és HAVING.",
                  en: "The Christmas market, December 23rd: the golden star has vanished from the top of the big tree. A gentler practice mission across the whole unit: sorting and LIMIT, two and three tables, LIKE, NULL, MAX, GROUP BY and HAVING."
                },
                files: { en: "sql/summary/star.html", hu: "sql/summary/star-hu.html" },
                progress: { chapters: 7, keys: { en: "star-en-v1", hu: "star-hu-v1" } }
              },
              {
                id: "zoo",
                kind: "story",
                minutes: 30,
                title: { hu: "Szökevény az állatkertben", en: "Runaway at the Zoo" },
                desc: {
                  hu: "Reggel 7, nyitás 9-kor: valamelyik állat kint töltötte az éjszakát. Könnyebb gyakorló küldetés az egész témakörből, csak állatokkal: rendezés és LIMIT, két és három tábla, LIKE, NULL, SUM, GROUP BY és HAVING.",
                  en: "7 am, the zoo opens at 9: one of the animals spent the night outside. A gentler practice mission across the whole unit, with animals only: sorting and LIMIT, two and three tables, LIKE, NULL, SUM, GROUP BY and HAVING."
                },
                files: { en: "sql/summary/zoo.html", hu: "sql/summary/zoo-hu.html" },
                progress: { chapters: 7, keys: { en: "zoo-en-v1", hu: "zoo-hu-v1" } }
              }
            ]
          },
          {
            id: "subqueries",
            title: { hu: "Allekérdezések: SELECT a SELECT-ben", en: "Subqueries: a SELECT inside a SELECT" },
            pages: [
              {
                id: "subqueries-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Allekérdezések – elmélet", en: "Subqueries – explainer" },
                desc: {
                  hu: "Két lépés egyben: = (SELECT MAX…), összehasonlítás az átlaggal, IN és NOT IN listákkal, allekérdezés a HAVING-ben, gyakori hibák.",
                  en: "Two steps in one: = (SELECT MAX…), comparing with the average, IN and NOT IN with lists, a subquery in HAVING, common mistakes."
                },
                files: { en: "sql/subqueries/intro.html", hu: "sql/subqueries/intro-hu.html" }
              },
              {
                id: "express",
                kind: "story",
                minutes: 35,
                title: { hu: "A Holdfény Expressz", en: "The Moonlight Express" },
                desc: {
                  hu: "1937, éjszakai vonat Velencébe: Zágráb után eltűnik egy Stradivari. Allekérdezésekkel – kocsi, átlagos csomag, vörösbor, alibi – szűkítsd a kört a tolvajig.",
                  en: "1937, a night train to Venice: after Zagreb a Stradivarius vanishes. Narrow it down with subqueries – the car, the average bag, red wine, the alibi – until only the thief is left."
                },
                files: { en: "sql/subqueries/express.html", hu: "sql/subqueries/express-hu.html" },
                progress: { chapters: 5, keys: { en: "express-en-v1", hu: "express-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "web",
        accent: "#7f9cff",
        title: { hu: "Weboldalak – HTML és CSS", en: "Web pages – HTML and CSS" },
        blurb: {
          hu: "Előbb a szerkezet HTML-címkékkel, aztán a kinézet CSS-sel – élő előnézettel, VS Code-szerű szerkesztőben.",
          en: "First the structure with HTML tags, then the looks with CSS – with a live preview in a VS Code-style editor."
        },
        lessons: [
          {
            id: "html",
            title: { hu: "HTML alapok: címkék, elemek, attribútumok", en: "HTML basics: tags, elements, attributes" },
            pages: [
              {
                id: "html-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "HTML alapok – elmélet", en: "HTML basics – explainer" },
                desc: {
                  hu: "Címkék és attribútumok, az oldal váza, címsorok, listák, linkek, képek és táblázatok. Minden példa szerkeszthető, a végén 6 kérdés.",
                  en: "Tags and attributes, the page skeleton, headings, lists, links, images and tables. Every example is editable; 6 questions at the end."
                },
                files: { en: "html/basics/intro.html", hu: "html/basics/intro-hu.html" }
              },
              {
                id: "shelter",
                kind: "story",
                minutes: 35,
                title: { hu: "A Mancs Menhely honlapja", en: "The Paw Shelter Website" },
                desc: {
                  hu: "Teri néni menhelyének szombatig honlap kell. 8 fejezetben, lépésről lépésre építed fel, a végén letöltheted.",
                  en: "Teri's animal shelter needs a website by Saturday. Build it step by step in 8 chapters, then download it."
                },
                files: { en: "html/basics/shelter.html", hu: "html/basics/shelter-hu.html" },
                progress: { chapters: 8, keys: { en: "shelter-en-v1", hu: "shelter-hu-v1" } }
              },
              {
                id: "editor",
                kind: "tool",
                title: { hu: "HTML-szerkesztő", en: "HTML editor" },
                desc: {
                  hu: "Saját weboldalak írása élő előnézettel: több oldal, saját képek, letöltés .zip-ben. Kiegészítés, Emmet és hibajelzés, mint a VS Code-ban.",
                  en: "Write your own web pages with a live preview: several pages, your own images, download as .zip. Completion, Emmet and mistake hints as in VS Code."
                },
                files: { en: "html/editor.html", hu: "html/editor-hu.html" }
              }
            ]
          },
          {
            id: "basics",
            title: { hu: "CSS: első lépések", en: "CSS: first steps" },
            pages: [
              {
                id: "first-steps",
                kind: "lesson",
                title: { hu: "CSS első lépések", en: "CSS First Steps" },
                desc: {
                  hu: "Lépésről lépésre: színek, betűk, dobozok, és azonnal látod az eredményt.",
                  en: "Step by step: colours, fonts and boxes, with the result shown instantly."
                },
                files: { en: "css/basics/first-steps.html" }
              },
              {
                id: "makeover",
                kind: "story",
                minutes: 40,
                title: { hu: "A Mancs Menhely új ruhája", en: "The Paw Shelter Makeover" },
                desc: {
                  hu: "A kész menhelyes honlap úgy néz ki, mintha 1995-ből jött volna. Egy <style> elemmel a head-ben 8 fejezetben új ruhát adsz neki.",
                  en: "The finished shelter website looks like it came from 1995. With a <style> element in the head, give it a makeover in 8 chapters."
                },
                files: { en: "css/basics/makeover.html", hu: "css/basics/makeover-hu.html" },
                progress: { chapters: 8, keys: { en: "makeover-en-v1", hu: "makeover-hu-v1" } }
              },
              {
                id: "galaxy",
                kind: "story",
                minutes: 35,
                title: { hu: "Birodalmi toborzó", en: "Imperial Recruitment" },
                desc: {
                  hu: "A Birodalmi Toborzóiroda hirdetése kész, de a megjelenése elfogadhatatlan. Csillagos ég, sárga nyitószöveg, birodalmi piros beosztások és bemért bolygók, egyszerű CSS-sel, 8 fejezetben.",
                  en: "The Imperial Recruitment Office's notice is written, but its appearance is unacceptable. A starry sky, a yellow opening crawl, Imperial red positions and targeted planets, with simple CSS, in 8 chapters."
                },
                files: { en: "css/basics/galaxy.html", hu: "css/basics/galaxy-hu.html" },
                progress: { chapters: 8, keys: { en: "galaxy-en-v6", hu: "galaxy-hu-v6" } }
              }
            ]
          },
          {
            id: "summary",
            title: { hu: "Összefoglaló: témazáró", en: "Summary: test" },
            pages: [
              {
                id: "web-test",
                kind: "quiz",
                minutes: 35,
                title: { hu: "Témazáró: HTML és CSS", en: "Test: HTML and CSS" },
                desc: {
                  hu: "Kb. 35 perc, 40 pont, a Suli Rádió honlapja: feleletválasztás, igaz-hamis, sorrend, párosítás, mit jelenít meg a böngésző, kiegészítés, hibakeresés, és saját HTML- és CSS-kód. Automatikus pontozás, beadás Classroomba.",
                  en: "About 35 minutes, 40 points, the School Radio website: multiple choice, true or false, ordering, matching, predicting what the browser shows, gap-filling, finding mistakes, and writing your own HTML and CSS. Marked automatically, handed in on Classroom."
                },
                files: { en: "css/summary/test.html", hu: "css/summary/test-hu.html" }
              },
              {
                id: "menedek",
                kind: "story",
                minutes: 45,
                title: { hu: "Menedék 7", en: "Shelter 7" },
                desc: {
                  hu: "Zombiapokalipszis van, és a túlélők bázisának honlapja romokban hever. Ismétlő küldetés a témazáró után: váz, címsorok, lista, táblázat, kép és link, majd CSS: hibás szabályok javítása, sötét üzemmód, vészjelző osztály és táblázatkeret. Nincs kész megoldás, amit csak be kell másolni.",
                  en: "A review mission after the test (Hungarian only): the zombie survivors' base needs its broken website fixed, from the skeleton to lists, tables, images, links and CSS classes."
                },
                files: { hu: "css/summary/menedek-hu.html" },
                progress: { chapters: 8, keys: { hu: "menedek-hu-v1" } }
              },
              {
                id: "filmklub",
                kind: "story",
                minutes: 60,
                title: { hu: "Iskolai Filmklub", en: "School Film Club" },
                desc: {
                  hu: "Gyakorló küldetés mindenről, amit eddig tanultunk: egy filmklub honlapját kell felépíteni a puszta szövegből. Váz, címsorok, kiemelés, listák, képek, linkek, táblázat, majd CSS az oldalra, a címsorokra, a képekre, a táblázatra és a linkekre, végül egy osztály. Minden fejezet néhány világos lépésből áll.",
                  en: "A practice mission (Hungarian only) covering everything so far: build a film club's website from plain text, from the HTML skeleton to tables, links and CSS."
                },
                files: { hu: "css/summary/filmklub-hu.html" },
                progress: { chapters: 10, keys: { hu: "filmklub-hu-v1" } }
              },
              {
                id: "filmklub-potlo",
                kind: "story",
                minutes: 30,
                title: { hu: "Iskolai Filmklub – CSS-pótlás", en: "School Film Club – CSS catch-up" },
                desc: {
                  hu: "Azoknak, akik lemaradtak: ott kezdődik, ahol a Filmklub küldetés 6. fejezete véget ér. A honlap HTML-része már kész, csak a CSS van hátra: az oldal, a címsorok, a képek, a táblázat és a linkek stílusa, végül egy osztály.",
                  en: "Catch-up (Hungarian only): starts at the end of chapter 6 of the Film Club mission, with the HTML done; only the CSS chapters are left."
                },
                files: { hu: "css/summary/filmklub-potlo-hu.html" },
                progress: { chapters: 4, keys: { hu: "filmklub-potlo-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "inkscape",
        accent: "#f0a3b8",
        title: { hu: "Vektorgrafika – Inkscape", en: "Vector graphics – Inkscape" },
        blurb: {
          hu: "Alakzatok, kitöltés és körvonal, csomópontok, halmazműveletek és szövegek – plakátok lépésről lépésre, menükkel.",
          en: "Shapes, fill and stroke, nodes, path operations and text – posters step by step, using the menus."
        },
        lessons: [
          {
            id: "path-ops",
            title: { hu: "Halmazműveletek és a csomópont-szerkesztő", en: "Path operations and the Node tool" },
            pages: [
              {
                id: "path-ops-intro",
                kind: "theory",
                minutes: 12,
                title: { hu: "Halmazműveletek – elmélet", en: "Path operations – explainer" },
                desc: {
                  hu: "Alakzat vagy útvonal, Unió, Különbség, Metszet, Kizárás, melyik vág, csomópontok és fogantyúk. Kipróbálható példák és egy rövid kvíz.",
                  en: "Shape or path, Union, Difference, Intersection, Exclusion, which one cuts, nodes and handles. Interactive examples and a short quiz."
                },
                files: { en: "inkscape/path-ops/intro.html", hu: "inkscape/path-ops/intro-hu.html" }
              },
              {
                id: "cheese-moon",
                kind: "story",
                minutes: 35,
                title: { hu: "Irány a Sajthold!", en: "Mission to the Cheese Moon" },
                desc: {
                  hu: "Űrplakát rakétával és kráteres sajtholddal: Unió, Különbség, Metszet és a csomópont-szerkesztő, képregényszerű lépésekben.",
                  en: "A space poster with a rocket and a cratered cheese Moon: Union, Difference, Intersection and the Node tool, in comic-strip steps."
                },
                files: { en: "inkscape/path-ops/cheese-moon.html", hu: "inkscape/path-ops/cheese-moon-hu.html" },
                progress: { chapters: 6, keys: { en: "cheese-moon-v1", hu: "cheese-moon-v1" } }
              },
              {
                id: "haunted-house",
                kind: "story",
                minutes: 35,
                title: { hu: "A kísértetház", en: "The Haunted House" },
                desc: {
                  hu: "Éjszakai plakát világító ablakokkal, szellemmel, ferde fával és kerítéssel: lyukak Különbséggel, fény mögöttük.",
                  en: "A night poster with glowing windows, a ghost, a leaning tree and a fence: holes cut with Difference, light behind them."
                },
                files: { en: "inkscape/path-ops/haunted-house.html", hu: "inkscape/path-ops/haunted-house-hu.html" },
                progress: { chapters: 7, keys: { en: "haunted-house-v1", hu: "haunted-house-v1" } }
              }
            ]
          },
          {
            id: "text",
            title: { hu: "Szövegek és szövegdobozok", en: "Text and text boxes" },
            pages: [
              {
                id: "text-intro",
                kind: "theory",
                minutes: 12,
                title: { hu: "Szövegek – elmélet", en: "Text – explainer" },
                desc: {
                  hu: "Szövegsor vagy szövegdoboz, betű és körvonal, szöveg útvonalon és alakzatban, szövegből útvonal. Kipróbálható példák és egy rövid kvíz.",
                  en: "A line or a text box, font and outline, text on a path and in a shape, text into a path. Interactive examples and a short quiz."
                },
                files: { en: "inkscape/text/intro.html", hu: "inkscape/text/intro-hu.html" }
              },
              {
                id: "slice-shop",
                kind: "story",
                minutes: 35,
                title: { hu: "Pizza Pont", en: "The Slice Shop" },
                desc: {
                  hu: "Pizzéria-szórólap: cím körvonallal, szöveg körben a pizza körül, szövegdoboz, szöveg körbe öntve és kivágott betűk.",
                  en: "A pizza-shop flyer: an outlined title, text round the pizza, a text box, text poured into a circle and cut-out letters."
                },
                files: { en: "inkscape/text/slice-shop.html", hu: "inkscape/text/slice-shop-hu.html" },
                progress: { chapters: 6, keys: { en: "slice-shop-v1", hu: "slice-shop-v1" } }
              },
              {
                id: "band-night",
                kind: "story",
                minutes: 35,
                title: { hu: "Zenei est", en: "Band Night" },
                desc: {
                  hu: "Koncertplakát: betűnként színezett cím, szöveg egy hanghullámon, fellépőlista, szövegbuborék és tüskés betűk a csomópont-szerkesztővel.",
                  en: "A concert poster: a title coloured letter by letter, text on a sound wave, a line-up, a speech bubble and spiky letters with the Node tool."
                },
                files: { en: "inkscape/text/band-night.html", hu: "inkscape/text/band-night-hu.html" },
                progress: { chapters: 6, keys: { en: "band-night-v1", hu: "band-night-v1" } }
              }
            ]
          },
          {
            id: "final",
            title: { hu: "Összefoglaló projekt", en: "Final project" },
            pages: [
              {
                id: "coup",
                kind: "story",
                minutes: 45,
                title: { hu: "Puccs! – a te zászlód", en: "Coup! Design your banner" },
                desc: {
                  hu: "Átveszed a hatalmat egy kitalált puccsban: az ország zászlószínei, a döntéseid és egy csúszka alapján mindenki egyedi zászlót kap – lépésről lépésre, minden eddigi eszközzel.",
                  en: "Take power in a fictional coup: your country's flag colours and your choices give every student a unique banner – guided step by step, with every tool from the year."
                },
                files: { en: "inkscape/final/coup.html", hu: "inkscape/final/coup-hu.html" },
                progress: { chapters: 7, keys: { en: "coup-v1", hu: "coup-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "gimp",
        accent: "#9be3c9",
        title: { hu: "Rasztergrafika – GIMP", en: "Raster graphics – GIMP" },
        blurb: {
          hu: "Kitöltés és színek (6. évfolyam), aztán rétegek, alfa csatorna és átalakítóeszközök – fotómontázs lépésről lépésre, menükkel.",
          en: "Fill and colours (Year 6), then layers, the alpha channel and the transform tools – a photomontage step by step, using the menus."
        },
        lessons: [
          {
            id: "fill",
            title: { hu: "Kitöltés, nagyítás, ceruza (6. évfolyam)", en: "Fill, zoom and pencil (Year 6)" },
            pages: [
              {
                id: "gimp-kepeslap",
                kind: "story",
                minutes: 45,
                title: { hu: "Karácsonyi képeslap", en: "Christmas Card" },
                desc: {
                  hu: "Fekete-fehér rajzból színes képeslap. Színválasztás, Kitöltés, Nagyítás, Visszavonás, egy rés befoltozása Ceruzával és mintás kitöltés – lépésről lépésre.",
                  en: "A black-and-white drawing becomes a coloured card: foreground colour, Bucket Fill, zoom, undo, patching a gap with the Pencil and a pattern fill."
                },
                cover: "gimp/img/kepeslap/poster.jpg",
                files: { hu: "gimp/fill/kepeslap-hu.html" },
                progress: { chapters: 7, keys: { hu: "gimp-kepeslap-v2" } }
              }
            ]
          },
          {
            id: "layers",
            title: { hu: "Rétegek, alfa csatorna és átalakítás", en: "Layers, alpha channel and transforms" },
            pages: [
              {
                id: "gimp-ufo",
                kind: "story",
                minutes: 35,
                title: { hu: "UFO a legelő felett", en: "UFO over the Pasture" },
                desc: {
                  hu: "Hamis „bizonyíték” négy képből: zöld háttér eltüntetése alfa csatornával, rétegsorrend, átméretezés, forgatás, perspektíva, áttetsző fénysugár és egy megkétszerezett tehén.",
                  en: "Fake “proof” from four pictures: removing a green background with an alpha channel, layer order, scaling, rotating, perspective, a see-through beam and a duplicated cow."
                },
                cover: "gimp/img/ufo/poster.png",
                files: { en: "gimp/layers/ufo.html", hu: "gimp/layers/ufo-hu.html" },
                progress: { chapters: 7, keys: { en: "gimp-ufo-v1", hu: "gimp-ufo-v1" } }
              },
              {
                id: "gimp-miau",
                kind: "story",
                minutes: 35,
                title: { hu: "A nagy miaú", en: "The Big Meow" },
                desc: {
                  hu: "Filmplakát hat képből: óriásmacska a Parlament mögött. Alfa csatorna, rétegsorrend, átméretezés, forgatás, tükrözés, áttetsző reflektorfény és perspektivikus filmcím.",
                  en: "A film poster from six pictures: a giant cat behind the Hungarian Parliament. Alpha channel, layer order, scaling, rotating, flipping, a see-through searchlight and a title in perspective."
                },
                cover: "gimp/img/miau/hu/poster.jpg",
                files: { en: "gimp/layers/miau.html", hu: "gimp/layers/miau-hu.html" },
                progress: { chapters: 7, keys: { en: "gimp-miau-v1", hu: "gimp-miau-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "excel",
        accent: "#5cc98a",
        title: { hu: "Táblázatkezelés – Excel", en: "Spreadsheets – Excel" },
        blurb: {
          hu: "Képletek, kitöltőjel, függvények és döntések: munkalap a böngészőben, magyar Excel-függvényekkel, és egy küldetés az Excelben.",
          en: "Formulas, the fill handle, functions and decisions: a worksheet in the browser with Hungarian Excel functions, plus a mission in real Excel."
        },
        lessons: [
          {
            id: "formulas",
            title: { hu: "Képletek és alapfüggvények: SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS", en: "Formulas and basic functions: SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS" },
            pages: [
              {
                id: "formulas-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Képletek – elmélet", en: "Formulas – explainer" },
                desc: {
                  hu: "Cellák és címek, képletek, a kitöltőjel, SZUM, ÁTLAG, MIN, MAX ismétlése, és két új függvény: DARAB és KEREKÍTÉS. Minden táblázat kipróbálható.",
                  en: "Cells and addresses, formulas, the fill handle, a SZUM/ÁTLAG/MIN/MAX refresher, then DARAB and KEREKÍTÉS. Every worksheet is live."
                },
                files: { hu: "excel/formulas/intro-hu.html" }
              },
              {
                id: "bake-sale",
                kind: "story",
                minutes: 40,
                title: { hu: "A 8.B sütivására", en: "The Class 8B Bake Sale" },
                desc: {
                  hu: "Nyolcféle süti, három nap, egy osztálykirándulás. Zsófi táblázatát kell működésre bírnod, itt a böngészőben.",
                  en: "Eight cakes, three days, one class trip. Make Zsófi's worksheet calculate, right in the browser."
                },
                files: { hu: "excel/formulas/bake-sale-hu.html" },
                progress: { chapters: 6, keys: { hu: "bake-sale-hu-v2" } }
              },
              {
                id: "sports-day",
                kind: "story",
                minutes: 45,
                title: { hu: "Sportnap – az Excelben", en: "Sports Day – in real Excel" },
                desc: {
                  hu: "Letöltöd a fájlt, és az Excelben számolod ki a sportnap eredményét: SZUM, MAX, MIN, ÁTLAG, KEREKÍTÉS, DARAB. A végén az oldal ellenőrzi a mentett fájlodat.",
                  en: "Download the file and work out the sports day results in real Excel: SZUM, MAX, MIN, ÁTLAG, KEREKÍTÉS, DARAB. At the end the page checks your saved file."
                },
                files: { hu: "excel/formulas/sports-day-hu.html" },
                progress: { chapters: 7, keys: { hu: "sports-day-hu-v1" } }
              }
            ]
          },
          {
            id: "if",
            title: { hu: "Döntések: HA és DARABTELI", en: "Decisions: HA and DARABTELI" },
            pages: [
              {
                id: "if-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "HA és DARABTELI – elmélet", en: "HA and DARABTELI – explainer" },
                desc: {
                  hu: "Feltételek (IGAZ vagy HAMIS), a HA szöveggel és számmal, a DARABTELI kritériumai, és kitekintésként a SZUMHA.",
                  en: "Conditions (IGAZ or HAMIS), HA with text and numbers, DARABTELI criteria, and a look at SZUMHA."
                },
                files: { hu: "excel/if/intro-hu.html" }
              },
              {
                id: "class-trip",
                kind: "story",
                minutes: 45,
                title: { hu: "Irány a Mátra!", en: "Off to the Mátra!" },
                desc: {
                  hu: "Letöltöd a fájlt, és Excelben szervezed meg a kirándulást: ki fizetett, ki melyik túrára megy, hány vega menü kell, és mehet-e a foglalás? HA és DARABTELI. A végén az oldal ellenőrzi a mentett fájlodat.",
                  en: "Download the file and organise the class trip in Excel: who has paid, who takes which hike, how many veggie meals, and can we book? HA and DARABTELI. At the end the page checks your saved file."
                },
                files: { hu: "excel/if/class-trip-hu.html" },
                progress: { chapters: 6, keys: { hu: "class-trip-xlsx-hu-v1" } }
              }
            ]
          },
          {
            id: "review",
            title: { hu: "Összefoglalás: minden, amit eddig tanultunk", en: "Review: everything so far" },
            pages: [
              {
                id: "santa-run",
                kind: "story",
                minutes: 45,
                title: { hu: "Mikulás-futás", en: "The Santa Run" },
                desc: {
                  hu: "Minden lefutott kilométer 500 Ft a gyermekotthonnak. Letöltöd a fájlt, és az Excelben számolod ki a jótékonysági futás eredményét: SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS, HA és DARABTELI egy táblázatban. A végén az oldal ellenőrzi a mentett fájlodat.",
                  en: "Every kilometre run is 500 Ft for the children's home. Download the file and work out the charity run's results in Excel: SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS, HA and DARABTELI in one sheet. At the end the page checks your saved file."
                },
                files: { hu: "excel/review/santa-run-hu.html" },
                progress: { chapters: 10, keys: { hu: "santa-run-hu-v1" } }
              },
              {
                id: "excel-test",
                kind: "quiz",
                minutes: 40,
                title: { hu: "Témazáró: Excel", en: "Excel test" },
                desc: {
                  hu: "40 perc, 30 pont, 14 feladat, mindenkinek más változat: cellák, képletek, kitöltőjel, SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS, HA és DARABTELI. A végén három feladat egy munkalapon. Automatikus pontozás, beadás Classroomba.",
                  en: "40 minutes, 30 points, 14 parts, a different version for everyone: cells, formulas, the fill handle, SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS, HA and DARABTELI, ending with three tasks on a worksheet. Marked automatically, handed in on Classroom."
                },
                files: { hu: "excel/review/test-hu.html" }
              }
            ]
          }
        ]
      },
      {
        id: "erettsegi",
        accent: "#b9a2ff",
        title: { hu: "Érettségi", en: "Exam prep" },
        blurb: {
          hu: "Hivatalos érettségi feladatok szó szerint, a forrásfájllal és a mintával: szövegszerkesztés és táblázatkezelés. Részfeladatonként segítség, és az oldal ellenőrzi a mentett fájlodat.",
          en: "Official Hungarian school-leaving exam tasks, word for word, with the source files and the sample: word processing and spreadsheets. Help for every subtask, and the page checks your saved file."
        },
        lessons: [
          {
            id: "szoveg",
            title: { hu: "Középszint: hivatalos szövegszerkesztési feladatok", en: "Standard level: official word processing tasks" },
            pages: [
              {
                id: "erettsegi-padel",
                kind: "exam",
                minutes: 50,
                title: { hu: "Padel", en: "Padel" },
                desc: {
                  hu: "Digitális kultúra, középszint, 2026. május. Szövegimport, margók, elválasztás, körbefuttatott képek árnyékkal, két hasáb, felsorolás, élőfej és élőláb, a Wordben.",
                  en: "Digital Culture, standard level, May 2026. Text import, margins, hyphenation, wrapped pictures with shadows, two columns, a list, header and footer, in Word."
                },
                files: { hu: "erettsegi/szoveg/padel-hu.html" },
                cover: "erettsegi/szoveg/img/padel-cover.png",
                progress: { chapters: 12, keys: { hu: "erettsegi-padel-hu-v1" } }
              }
            ]
          },
          {
            id: "kozep",
            title: { hu: "Középszint: hivatalos táblázatkezelési feladatok", en: "Standard level: official spreadsheet tasks" },
            pages: [
              {
                id: "erettsegi-langos",
                kind: "exam",
                minutes: 50,
                title: { hu: "Lángos", en: "Lángos" },
                desc: {
                  hu: "Informatika, középszint. Rendelések, kedvezmény öt lángos fölött, árlap: HA, FKERES, SZUMHA, Ft-formátum és oszlopdiagram.",
                  en: "IT, standard level. Orders, a discount above five, a price list: HA, FKERES, SZUMHA, currency format and a column chart."
                },
                files: { hu: "erettsegi/tablazat/langos-hu.html" },
                cover: "erettsegi/tablazat/img/langos-cover.png",
                progress: { chapters: 13, keys: { hu: "erettsegi-langos-hu-v1" } }
              },
              {
                id: "erettsegi-omega",
                kind: "exam",
                minutes: 50,
                title: { hu: "Omega", en: "Omega" },
                desc: {
                  hu: "Digitális kultúra, középszint, 2025. május. Egy kosárcsapat idénye: győzelmi sorozatok, a következő meccs (INDEX, DARAB), kördiagram.",
                  en: "Digital Culture, standard level, May 2025. A basketball team's season: winning streaks, the next match (INDEX, DARAB), a pie chart."
                },
                files: { hu: "erettsegi/tablazat/omega-hu.html" },
                cover: "erettsegi/tablazat/img/omega-cover.png",
                progress: { chapters: 12, keys: { hu: "erettsegi-omega-hu-v1" } }
              },
              {
                id: "erettsegi-gazfutes",
                kind: "exam",
                minutes: 50,
                title: { hu: "Gázfűtés", en: "Gas heating" },
                desc: {
                  hu: "Digitális kultúra, középszint, 2026. május. Két munkalap, hét fűtési idény: legmelegebb és leghidegebb hónapok (INDEX, HOL.VAN), vonaldiagram.",
                  en: "Digital Culture, standard level, May 2026. Two sheets, seven heating seasons: warmest and coldest months (INDEX, HOL.VAN), a line chart."
                },
                files: { hu: "erettsegi/tablazat/gazfutes-hu.html" },
                cover: "erettsegi/tablazat/img/gazfutes-cover.png",
                progress: { chapters: 9, keys: { hu: "erettsegi-gazfutes-hu-v1" } }
              },
              {
                id: "erettsegi-bajnoksag",
                kind: "exam",
                minutes: 50,
                title: { hu: "Bajnokság", en: "Championship" },
                desc: {
                  hu: "Informatika, középszint, 2019. május. Kézilabda-tabella segítség nélkül: DARABTELI, rendezés, másolható képlet a rájátszáshoz, sávdiagram, szegélyek.",
                  en: "IT, standard level, May 2019. A handball league table with no help: DARABTELI, sorting, a copyable formula for the playoff, a bar chart, borders."
                },
                files: { hu: "erettsegi/tablazat/bajnoksag-hu.html" },
                cover: "erettsegi/tablazat/img/bajnoksag-cover.png",
                progress: { chapters: 11, keys: { hu: "erettsegi-bajnoksag-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "erettsegi-gyakorlas",
        accent: "#5fd0e6",
        title: { hu: "Érettségi gyakorlás", en: "Exam practice" },
        blurb: {
          hu: "Gyakorló feladatok az érettségire.",
          en: "Practice tasks for the school-leaving exam."
        },
        lessons: [
          {
            id: "python",
            title: { hu: "Python: rövid, gondolkodtató emelt szintű feladatok", en: "Python: short advanced-level tasks that make you think" },
            pages: [
              {
                id: "eg-python-rovid",
                kind: "practice",
                minutes: 75,
                title: { hu: "10 rövid feladat", en: "10 short tasks" },
                desc: {
                  hu: "5–10 perces feladatok érettségi ötletekből: Szójáték, Nézőtér, Helyjegy, Lottó, Fej vagy írás, Közúti ellenőrzés, IPv6, Expedíció, Hiányzások, Választások. Néhány sor mindegyik, de ki kell találni, hogyan. Kezdd ezzel!",
                  en: "5–10 minute tasks based on past exam ideas, a few lines each. Start here (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/python/rovid-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-python-rovid-hu-v1" } }
              },
              {
                id: "eg-python-gondolkodtato",
                kind: "practice",
                minutes: 120,
                title: { hu: "10 gondolkodtató feladat", en: "10 tasks that make you think" },
                desc: {
                  hu: "Az érettségi feladatok nehezebb részei, kicsiben: Ötszáz, Kerítés, Gödrök, Sorozatok, Meteorológiai jelentés, Társalgó, Céges autók, Tesztverseny, Sudoku és egy hívássor. Négyben osztályt is kell írni. Az oldal minden megoldást a kényes esetekkel is kipróbál.",
                  en: "The harder parts of past exam tasks in miniature, one function each, checked against the tricky cases too (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/python/gondolkodtato-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-python-gondolkodtato-hu-v2" } }
              }
            ]
          },
          {
            id: "sql",
            title: { hu: "SQL: gondolkodtató lekérdezések egy érettségi jellegű adatbázison", en: "SQL: queries that make you think, on an exam-style database" },
            pages: [
              {
                id: "eg-sql-konyvtar",
                kind: "practice",
                minutes: 50,
                title: { hu: "10 rövid lekérdezés", en: "10 short queries" },
                desc: {
                  hu: "Egy iskolai könyvtár három táblája: AND, LIKE, LIMIT, IS NULL, GROUP BY, DISTINCT, HAVING, MONTH(), allekérdezés és SUM, egyenként 5 percben. Kezdd ezzel!",
                  en: "A school library's three tables, about five minutes per query. Start here (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/sql/konyvtar-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-sql-konyvtar-hu-v1" } }
              },
              {
                id: "eg-sql-turak",
                kind: "practice",
                minutes: 90,
                title: { hu: "10 gondolkodtató lekérdezés", en: "10 queries that make you think" },
                desc: {
                  hu: "Egy kerékpáros egyesület három táblája: allekérdezés, NOT IN, HAVING, COUNT(DISTINCT), IS NULL, holtverseny, MONTH() és kapcsolt allekérdezés. Az oldal egy másik adatbázison is lefuttatja a lekérdezésedet, és a tipikus hibákra célzott tippet ad.",
                  en: "A cycling club's three tables: subqueries, NOT IN, HAVING, COUNT(DISTINCT), IS NULL, ties, MONTH() and a correlated subquery, checked on a second database too (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/sql/turak-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-sql-turak-hu-v1" } }
              }
            ]
          },
          {
            id: "excel",
            title: { hu: "Táblázatkezelés: gondolkodtató érettségi feladatok a böngészőben", en: "Spreadsheets: exam tasks that make you think, in the browser" },
            pages: [
              {
                id: "eg-excel-rovid",
                kind: "practice",
                minutes: 50,
                title: { hu: "10 rövid Excel-feladat", en: "10 short spreadsheet tasks" },
                desc: {
                  hu: "Arány, vegyes hivatkozás, HA és ÉS, SZUMHA, kerekítés felfelé, óra és perc, KÖZÉP, ponthatárok és göngyölt összeg, egyenként 5 percben. Kezdd ezzel!",
                  en: "Shares, mixed references, SUMIF, rounding up, grade boundaries and running totals, about five minutes each. Start here (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/excel/rovid-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-excel-rovid-hu-v1" } }
              },
              {
                id: "eg-excel-gondolkodtato",
                kind: "practice",
                minutes: 90,
                title: { hu: "10 gondolkodtató Excel-feladat", en: "10 spreadsheet tasks that make you think" },
                desc: {
                  hu: "Rögzítés, HA és ÉS, DARABHATÖBB, ÁTLAGHA, FKERES, INDEX és HOL.VAN, holtversenyes helyezés, szövegfüggvények, segédoszlop és győzelmi sorozat, egy magyar Excelként működő munkalapon. Az oldal más adatokkal is kiszámolja a képleteidet.",
                  en: "Absolute references, nested IF, lookups, ranks with ties, text functions, helper columns and streaks, on a worksheet that works like Hungarian Excel (Hungarian only)."
                },
                files: { hu: "erettsegi-gyakorlas/excel/gondolkodtato-hu.html" },
                progress: { chapters: 10, keys: { hu: "eg-excel-gondolkodtato-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "word",
        accent: "#4f8fe8",
        title: { hu: "Szövegszerkesztés – Word", en: "Word processing – Word" },
        blurb: {
          hu: "Bekezdések, igazítás, behúzás, felsorolás, táblázat, kép és élőfej. Kipróbálod a böngészőben, aztán a Wordben dolgozol, és az oldal ellenőrzi a mentett fájlodat.",
          en: "Paragraphs, alignment, indents, lists, tables, pictures and headers. Try it in the browser, then work in real Word while the page checks your saved file."
        },
        lessons: [
          {
            id: "paragraphs",
            title: { hu: "Bekezdések: igazítás, behúzás, térköz, felsorolás", en: "Paragraphs: alignment, indents, spacing, lists" },
            pages: [
              {
                id: "paragraphs-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Bekezdések – elmélet", en: "Paragraphs – explainer" },
                desc: {
                  hu: "Karakter- és bekezdésformázás, a ¶ jelek, igazítás, behúzás, térköz, sorköz, felsorolás és számozás. Minden példa kipróbálható egy kis Wordben.",
                  en: "Character vs. paragraph formatting, the ¶ marks, alignment, indents, spacing, line spacing and lists. Every example is a little Word you can try."
                },
                files: { hu: "word/paragraphs/intro-hu.html" }
              },
              {
                id: "recipe",
                kind: "story",
                minutes: 45,
                title: { hu: "Mamó mézeskalácsa – a Wordben", en: "Grandma's Gingerbread – in real Word" },
                desc: {
                  hu: "A 7.B receptkönyve nyomdába megy, de Bori receptje szóközökkel és üres sorokkal van „formázva”. Rendbe teszed a Wordben, és az oldal fejezetenként ellenőrzi a fájlodat.",
                  en: "Class 7B's cookbook goes to print, but Bori's recipe is formatted with spaces and empty lines. Fix it in real Word; the page checks your file chapter by chapter."
                },
                files: { hu: "word/paragraphs/recipe-hu.html" },
                cover: "word/paragraphs/cover.svg",
                progress: { chapters: 7, keys: { hu: "recipe-hu-v1" } }
              }
            ]
          },
          {
            id: "page",
            title: { hu: "Oldal, táblázat, kép: margó, táblázat, körbefuttatás, élőfej, oldaltörés", en: "Page, table, picture: margins, tables, wrapping, headers, page breaks" },
            pages: [
              {
                id: "page-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Oldal, táblázat, kép – elmélet", en: "Page, table, picture – explainer" },
                desc: {
                  hu: "Margó és tájolás, táblázat beszúrása és formázása, kép körbefuttatása, élőfej, élőláb, oldalszám és oldaltörés.",
                  en: "Margins and orientation, inserting and formatting a table, wrapping text around a picture, headers, footers, page numbers and page breaks."
                },
                files: { hu: "word/page/intro-hu.html" }
              },
              {
                id: "forest-school",
                kind: "story",
                minutes: 45,
                title: { hu: "Erdei iskola a Bükkben – a Wordben", en: "Forest School in the Bükk – in real Word" },
                desc: {
                  hu: "Kati néni tájékoztatója a szülőknek: margók, napi program táblázatban, körbefuttatott kép, élőfej, oldalszám és oldaltörés, a Wordben.",
                  en: "The class teacher's letter to parents: margins, a timetable, a wrapped picture, a header, page numbers and a page break, in real Word."
                },
                files: { hu: "word/page/forest-school-hu.html" },
                cover: "word/page/szalajka.png",
                progress: { chapters: 6, keys: { hu: "forest-school-hu-v1" } }
              }
            ]
          },
          {
            id: "long",
            title: { hu: "Hosszú dokumentumok: csere, új oldalak, felirat, lábjegyzet", en: "Long documents: replace, page breaks, captions, footnotes" },
            pages: [
              {
                id: "long-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Hosszú dokumentumok – elmélet", en: "Long documents – explainer" },
                desc: {
                  hu: "Keresés és csere, minden fejezet új oldalon, ábrafeliratok, lábjegyzet és eltérő első oldal. Minden példa kipróbálható.",
                  en: "Find and replace, every chapter on a new page, captions, footnotes and a different first page. Every example can be tried."
                },
                files: { hu: "word/long/intro-hu.html" }
              },
              {
                id: "report",
                kind: "story",
                minutes: 50,
                title: { hu: "Beszámoló az erdei iskoláról", en: "Forest School Report" },
                desc: {
                  hu: "A 7.B beszámolója az iskola honlapjára: csere, borító, új oldalon kezdődő fejezetek, ábrafeliratok, lábjegyzet és eltérő első oldal, a Wordben. A legnehezebb Word-küldetés.",
                  en: "Class 7B's report for the school website: replace, a cover, chapters on new pages, captions, a footnote and a different first page, in Word. The hardest Word mission."
                },
                files: { hu: "word/long/report-hu.html" },
                cover: "word/long/turistahaz.png",
                progress: { chapters: 6, keys: { hu: "report-hu-v2" } }
              },
              {
                id: "trip",
                kind: "story",
                minutes: 50,
                title: { hu: "Osztálykirándulás a Dunakanyarban", en: "Class Trip to the Danube Bend" },
                desc: {
                  hu: "Még egy gyakorló küldetés ugyanezekkel a feladatokkal: csere, borító, új oldalon kezdődő fejezetek, ábrafeliratok, lábjegyzet és eltérő első oldal, a Wordben.",
                  en: "One more practice mission with the same tasks: replace, a cover, chapters on new pages, captions, a footnote and a different first page, in Word."
                },
                files: { hu: "word/long/trip-hu.html" },
                cover: "word/long/fellegvar.png",
                progress: { chapters: 6, keys: { hu: "trip-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "dk6",
        accent: "#7bc4a4",
        title: { hu: "6. évfolyam – Elméleti ismétlés", en: "Year 6 – Theory review" },
        blurb: {
          hu: "A 6.-os tankönyv elmélete röviden: szövegszerkesztés, e-világ, multimédia, adatok és felhő. Minden rész végén feladatok.",
          en: "The Year 6 textbook theory in short, with tasks after every part."
        },
        lessons: [
          {
            id: "elmelet",
            title: { hu: "Elméleti összefoglaló", en: "Theory summary" },
            pages: [
              {
                id: "dk6-osszefoglalo",
                kind: "theory",
                minutes: 40,
                title: { hu: "Digitális kultúra 6. – elméleti összefoglaló", en: "Digital Culture 6 – theory summary" },
                desc: {
                  hu: "Rövid magyarázatok és változatos feladatok (párosítás, igaz-hamis, sorba rendezés, csoportosítás), a végén pontszámmal.",
                  en: "Short explanations and varied tasks, with a score at the end."
                },
                files: { hu: "dk6/elmelet/osszefoglalo-hu.html" }
              }
            ]
          }
        ]
      },
      {
        id: "powerpoint",
        accent: "#ff9e6b",
        title: { hu: "Bemutatókészítés – PowerPoint", en: "Presentations – PowerPoint" },
        blurb: {
          hu: "Rajzolás alakzatokból, aztán animációk: megszületik Robi, a robot, felrepül a Holdra, és megérkezik a Mikulás is – a PowerPointban.",
          en: "Drawing with shapes, then animations: Robi the robot is built and flies to the Moon – in real PowerPoint."
        },
        lessons: [
          {
            id: "shapes",
            title: { hu: "Alakzatok: rajzolás, színek, sorrend, csoportosítás", en: "Shapes: drawing, colours, order, grouping" },
            pages: [
              {
                id: "shapes-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Alakzatok – elmélet", en: "Shapes – explainer" },
                desc: {
                  hu: "Alakzat beszúrása, Shift a szabályos körhöz, méretezés és forgatás, kitöltés és körvonal, szöveg, előre-hátra, csoportosítás. Kis PowerPoint-gyakorlókkal.",
                  en: "Inserting shapes, Shift for a perfect circle, resizing and rotating, fill and outline, text, order, grouping. With little PowerPoint practice windows."
                },
                files: { hu: "powerpoint/shapes/intro-hu.html" }
              },
              {
                id: "robi",
                kind: "story",
                minutes: 40,
                title: { hu: "Robi, a robot", en: "Robi the Robot" },
                desc: {
                  hu: "Az informatikateremnek kabala kell! Csupa alakzatból rajzolod meg Robit a PowerPointban, a végén az oldal megnézi a mentett fájlodat.",
                  en: "The computer room needs a mascot! Draw Robi from shapes in real PowerPoint; at the end the page checks your saved file."
                },
                files: { hu: "powerpoint/shapes/robot-hu.html" },
                progress: { chapters: 8, keys: { hu: "robi-hu-v1" } }
              }
            ]
          },
          {
            id: "animation",
            title: { hu: "Animációk: belépés, kiemelés, kilépés, mozgásvonal", en: "Animations: entrance, emphasis, exit, motion path" },
            pages: [
              {
                id: "animation-intro",
                kind: "theory",
                minutes: 15,
                title: { hu: "Animációk – elmélet", en: "Animations – explainer" },
                desc: {
                  hu: "A négy fajta animáció, irány és második animáció, indítás, időtartam, késleltetés és az Animáció munkaablak. Lejátszható gyakorlókkal.",
                  en: "The four kinds of animation, direction and a second effect, start, duration, delay and the Animation Pane. With playable practice windows."
                },
                files: { hu: "powerpoint/animation/intro-hu.html" }
              },
              {
                id: "moon-trip",
                kind: "story",
                minutes: 40,
                title: { hu: "Robi a Holdra repül", en: "Robi Flies to the Moon" },
                desc: {
                  hu: "Letöltöd a kész rajzot, és animációkkal életre kelted: beúszik a cím, megfordul a Hold, felszáll a rakéta, kitűzik a zászlót. A végén az oldal ellenőrzi a fájlt.",
                  en: "Download the finished drawing and bring it to life: the title flies in, the Moon turns, the rocket lifts off, the flag goes up. The page checks your file at the end."
                },
                files: { hu: "powerpoint/animation/moon-hu.html" },
                progress: { chapters: 7, keys: { hu: "moon-trip-hu-v1" } }
              },
              {
                id: "santa",
                kind: "story",
                minutes: 40,
                title: { hu: "Jön a Mikulás!", en: "Here Comes Santa!" },
                desc: {
                  hu: "Valaki már belepiszkált a fájlba: előbb törlöd a fölösleges animációt, aztán hull a hó, megérkezik a szán, és a csizmába csomag kerül – két animáció egy dolgon.",
                  en: "Someone has already meddled with the file: first delete the stray animation, then the snow falls, the sleigh arrives and a present lands in the boot – two animations on one thing."
                },
                files: { hu: "powerpoint/animation/santa-hu.html" },
                progress: { chapters: 7, keys: { hu: "santa-hu-v1" } }
              }
            ]
          }
        ]
      },
      {
        id: "python",
        accent: "#7da7de",
        title: { hu: "Programozás – Python", en: "Programming – Python" },
        blurb: {
          hu: "Python a böngészőben: megírod, lefuttatod, és az oldal rögtön ellenőrzi a megoldásodat.",
          en: "Python in the browser: write it, run it, and the page checks your solution right away."
        },
        lessons: [
          {
            id: "fakt",
            title: { hu: "Fakt: programozás az emelt szintű érettségire", en: "Advanced group: programming for the exam" },
            pages: [
              {
                id: "python-gyakorlo",
                kind: "practice",
                minutes: 90,
                title: { hu: "Python alapok: 14 rövid feladat", en: "Python basics: 14 small tasks" },
                desc: {
                  hu: "Az összefoglaló minden témaköréhez egy 5–10 perces feladat: változók, input, elágazás, ciklusok, listák, programozási tételek, mátrix, függvény, fájlkezelés, osztály. Az ellenőrzés más adatokkal is lefuttatja a programot.",
                  en: "One 5–10 minute task for every topic of the summary notebook: variables, input, branching, loops, lists, the standard algorithms, matrices, functions, files, classes."
                },
                files: { hu: "python/fakt/gyakorlo-hu.html" },
                progress: { chapters: 14, keys: { hu: "python-fakt-gyakorlo-hu-v1" } }
              },
              {
                id: "python-hazi-1",
                kind: "practice",
                minutes: 120,
                title: { hu: "Házi: rövidített érettségi feladatok", en: "Homework: exam tasks in miniature" },
                desc: {
                  hu: "13 feladat a csütörtöki órák anyagából: osztályok, a futas.txt beolvasása, valamint az Ötszáz, a Kerítés, a Sorozatok és a Sudoku rövidített változata. Az oldal feladatonként ellenőriz, a végén letölthető a hazi.py.",
                  en: "13 tasks from the Thursday lessons: classes, reading futas.txt, and small versions of past exam tasks. Checked task by task; download hazi.py at the end."
                },
                files: { hu: "python/fakt/hazi-1-hu.html" },
                progress: { chapters: 13, keys: { hu: "python-fakt-hazi1-hu-v1" } }
              }
            ]
          },
          {
            id: "temazaro",
            title: { hu: "Témazáró: gyakorlás mintamegoldásokkal", en: "Unit test: practice with model solutions" },
            pages: [
              {
                id: "python-temazaro-gyakorlo",
                kind: "practice",
                minutes: 120,
                title: { hu: "Témazáró gyakorló: 25 kis feladat", en: "Test practice: 25 small tasks" },
                desc: {
                  hu: "Az összefoglaló (osszefoglalo.ipynb) sorrendjében, egyre nehezedő feladatok: kiírás, bekérés, elágazás, ciklusok, listák, a tételek kézzel megírva, mátrix, függvény, az autok.txt beolvasása és osztályok. Minden feladathoz mintamegoldás tartozik.",
                  en: "Increasingly harder tasks in the order of the summary notebook, from print to classes, the standard algorithms written by hand. Every task has a model solution (Hungarian only)."
                },
                files: { hu: "python/temazaro/gyakorlo-hu.html" },
                progress: { chapters: 25, keys: { hu: "python-temazaro-hu-v1" } }
              }
            ]
          }
        ]
      }
    ]
  };

  const KIND = {
    story:  { hu: "Küldetés", en: "Mission" },
    demo:   { hu: "Bemutató", en: "Demo" },
    lesson: { hu: "Lecke", en: "Lesson" },
    theory: { hu: "Elmélet", en: "Explainer" },
    exam:   { hu: "Érettségi feladat", en: "Exam task" },
    quiz:   { hu: "Témazáró", en: "Test" },
    practice: { hu: "Gyakorló", en: "Practice" },
    tool:   { hu: "Eszköz", en: "Tool" }
  };
  const UI = {
    hu: { btn: "Oldalak", home: "Kezdőlap", close: "Bezárás", here: "itt vagy", min: "perc" },
    en: { btn: "Pages", home: "Home", close: "Close", here: "you are here", min: "min" }
  };

  /* ---------- base URL + language ---------- */
  const me = document.currentScript;
  const BASE = new URL(".", me ? me.src : location.href);
  const url = rel => new URL(rel, BASE).href;
  const norm = p => p.replace(/index\.html$/, "").replace(/\/+$/, "/");
  const herePath = norm(location.pathname);

  const LKEY = "digikult-lang";
  let lang;
  try { lang = localStorage.getItem(LKEY); } catch (e) {}
  if (lang !== "hu" && lang !== "en") lang = "hu";   /* students default to Hungarian */
  const listeners = [];
  const setLang = l => {
    lang = l;
    try { localStorage.setItem(LKEY, l); } catch (e) {}
    listeners.forEach(f => f(l));
  };
  const t = o => (o && (o[lang] || o.en || o.hu)) || "";
  const fileFor = p => p.files[lang] || p.files.en || p.files.hu;
  const isHere = p => Object.values(p.files).some(f => norm(new URL(f, BASE).pathname) === herePath);

  window.DIGIKULT = {
    SITE, KIND, UI, url, t, fileFor, isHere,
    get lang() { return lang; }, setLang, onLang: f => listeners.push(f)
  };

  /* every page wears the site's chalkboard icon in its tab */
  if (!document.querySelector('link[rel~="icon"]')) {
    const ic = document.createElement("link");
    ic.rel = "icon"; ic.type = "image/svg+xml"; ic.href = url("favicon.svg");
    document.head.appendChild(ic);
  }

  /* small modern touches on every page: even line breaks in headings, no lone last words in paragraphs,
     and the phone's browser bar in the colour of the wooden rail */
  if (!document.getElementById("dk-touch")) {
    const st = document.createElement("style"); st.id = "dk-touch";
    st.textContent = "h1,h2,h3,h4{text-wrap:balance}p,li,dd,figcaption,blockquote{text-wrap:pretty}";
    document.head.prepend(st);
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    const tc = document.createElement("meta"); tc.name = "theme-color"; tc.content = "#8a5532";
    document.head.appendChild(tc);
  }
  /* explainers are long reads: a thin chalk line along the top fills up as you go */
  const herePage = SITE.topics.flatMap(tp => tp.lessons.flatMap(ls => ls.pages)).find(isHere);
  if (herePage && herePage.kind === "theory" && !document.getElementById("dk-read")) {
    const bar = document.createElement("div"); bar.id = "dk-read"; bar.setAttribute("aria-hidden", "true");
    bar.style.cssText = "position:fixed;left:0;top:0;z-index:2147483645;width:100%;height:3px;background:#f2d264;" +
      "transform-origin:0 50%;transform:scaleX(0);pointer-events:none;box-shadow:0 0 6px rgba(242,210,100,.45)";
    let queued = false;
    const paint = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    };
    const soon = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    addEventListener("scroll", soon, { passive: true });
    addEventListener("resize", soon);
    const add = () => { document.body.appendChild(bar); paint(); };
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  }

  /* offline support: sw.js saves the site in the browser; the first time it's done, say so once */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") && !window.__digikultSW) {
    window.__digikultSW = true;
    navigator.serviceWorker.register(url("sw.js")).catch(() => {});
    navigator.serviceWorker.addEventListener("message", e => {
      if (!e.data || e.data.type !== "digikult-offline-ready") return;
      const en = (document.documentElement.lang || lang) === "en";
      const n = document.createElement("div");
      n.setAttribute("role", "status");
      n.textContent = en ? "Saved: the lessons and the editor now work without internet too." : "Elmentve: a tananyag és a szerkesztő mostantól internet nélkül is működik.";
      n.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translate(-50%,8px);z-index:2147483646;max-width:calc(100vw - 32px);box-sizing:border-box;" +
        "padding:10px 16px;border-radius:4px;background:#fdf8ec;color:#1c2f28;font:15px/1.4 'Atkinson Hyperlegible',system-ui,sans-serif;" +
        "box-shadow:0 8px 24px rgba(0,0,0,.35);opacity:0;transition:opacity .3s,transform .3s";
      document.body.appendChild(n);
      requestAnimationFrame(() => { n.style.opacity = "1"; n.style.transform = "translate(-50%,0)"; });
      setTimeout(() => { n.style.opacity = "0"; setTimeout(() => n.remove(), 400); }, 6000);
    });
  }

  /* The landing page draws its own full map; no floating menu there. */
  if (document.documentElement.hasAttribute("data-digikult-home")) return;
  if (window.__digikultNav) return;
  window.__digikultNav = true;

  /* On a page that exists in both languages, the menu speaks the page's language. */
  SITE.topics.forEach(tp => tp.lessons.forEach(ls => ls.pages.forEach(p => {
    if (!p.files.hu || !p.files.en) return;
    for (const k of ["hu", "en"]) if (norm(new URL(p.files[k], BASE).pathname) === herePath) lang = k;
  })));

  /* the same page in the other language, if there is one */
  const twinOf = l => {
    for (const tp of SITE.topics) for (const ls of tp.lessons) for (const p of ls.pages) {
      const f = p.files[l];
      if (f && isHere(p) && norm(new URL(f, BASE).pathname) !== herePath) return url(f);
    }
    return null;
  };
  /* a page's own language link remembers the choice too, so the landing page and the menu follow it */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.langlink[lang], a[hreflang]");
    const l = a && (a.getAttribute("hreflang") || a.getAttribute("lang"));
    if (l === "hu" || l === "en") try { localStorage.setItem(LKEY, l); } catch (err) {}
  }, true);

  /* ---------- floating menu ---------- */
  const host = document.createElement("div");
  host.id = "digikult-nav";
  const root = host.attachShadow({ mode: "open" });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const style = `
  :host { all: initial; }
  * { box-sizing: border-box; font-feature-settings: "calt" 0, "liga" 0; }
  .wrap { position: fixed; left: max(12px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom));
    z-index: 2147483000; font: 400 14px/1.3 "Atkinson Hyperlegible", "Segoe UI", system-ui, sans-serif; color: #eef3f1; }
  button { font: inherit; color: inherit; cursor: pointer; }
  .toggle { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px 9px 12px; border-radius: 6px;
    background: rgba(26,42,36,.95); border: 1px solid rgba(255,255,255,.22); border-bottom: 3px solid #8a5532; font-weight: 700;
    box-shadow: 0 6px 18px rgba(0,0,0,.35); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); transition: transform .15s, background .15s; }
  .toggle:hover { background: rgba(36,58,49,.98); }
  /* a round icon that hides as little of the page as possible; the label slides out on hover or focus */
  .lbl { display: inline-block; max-width: 8em; overflow: hidden; white-space: nowrap; transition: max-width .2s, opacity .2s; }
  .wrap.mini .toggle { gap: 0; padding: 12px; }
  .wrap.mini .lbl { max-width: 0; opacity: 0; }
  .wrap.mini .toggle:hover, .wrap.mini .toggle:focus-visible, .wrap.mini .toggle[aria-expanded="true"] { gap: 8px; padding: 9px 14px 9px 12px; }
  .wrap.mini .toggle:hover .lbl, .wrap.mini .toggle:focus-visible .lbl, .wrap.mini .toggle[aria-expanded="true"] .lbl { max-width: 8em; opacity: 1; }
  :focus-visible { outline: 3px solid #f2d264; outline-offset: 2px; border-radius: 4px; }
  .bars { width: 16px; height: 12px; display: grid; align-content: space-between; }
  .bars i { display: block; height: 2px; border-radius: 2px; background: currentColor; }
  .panel { position: absolute; left: 0; bottom: calc(100% + 10px); width: min(360px, calc(100vw - 24px));
    max-height: min(72vh, 620px); overflow: auto; overscroll-behavior: contain;
    background: #22362f; border: 1px solid rgba(255,255,255,.14); border-radius: 6px;
    box-shadow: 0 0 0 6px #8a5532, 0 18px 40px rgba(0,0,0,.45); padding: 8px; animation: pop .16s ease-out; }
  .panel[hidden] { display: none; }
  @keyframes pop { from { opacity: 0; transform: translateY(6px) scale(.97); } to { opacity: 1; transform: none; } }
  .head { display: flex; align-items: center; gap: 8px; padding: 4px 4px 8px 6px; position: sticky; top: -8px;
    background: #22362f; margin: -8px -8px 0; padding: 12px 12px 10px 14px; border-bottom: 2px dashed rgba(239,238,230,.16); }
  .home { flex: 1; color: #eef3f1; text-decoration: none; font: 700 19px/1.1 "Kalam", "Atkinson Hyperlegible", system-ui, sans-serif; }
  .home:hover { color: #fff; text-decoration: underline; text-decoration-color: #f2d264; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .lang { display: inline-flex; align-items: center; }
  .lang button { background: none; border: 0; padding: 4px 6px; font-size: 13px; font-weight: 700; color: #b4c4b8; }
  .lang button + button { border-left: 1.5px solid rgba(239,238,230,.25); }
  .lang button:hover { color: #fff; }
  .lang button[aria-pressed="true"] { color: #eef3f1; text-decoration: underline; text-decoration-color: #f2d264; text-decoration-thickness: 3px; text-underline-offset: 4px; }
  .x { background: none; border: 0; color: #b4c4b8; font-size: 22px; line-height: 1; padding: 2px 6px; border-radius: 4px; }
  .x:hover { color: #fff; }
  .topic { margin-top: 10px; }
  .topic h3 { margin: 0; padding: 8px 8px 2px; font: 700 20px/1.2 "Kalam", "Atkinson Hyperlegible", system-ui, sans-serif; color: var(--a); }
  .lesson { padding: 6px 8px 2px 16px; font-size: 13px; color: #b4c4b8; }
  ul { list-style: none; margin: 0; padding: 0 0 0 16px; display: grid; gap: 1px; }
  a.pg { display: grid; grid-template-columns: 1fr auto; gap: 2px 10px; align-items: baseline;
    padding: 7px 10px; border-radius: 4px; color: #eef3f1; text-decoration: none; }
  a.pg:hover { background: rgba(255,255,255,.08); }
  .tt { font-weight: 700; }
  .kd { font-size: 12px; color: #b4c4b8; white-space: nowrap; }
  .hr { grid-column: 1 / -1; font: 700 15px/1.1 "Kalam", "Atkinson Hyperlegible", system-ui, sans-serif; color: #f2d264; }
  a.pg[aria-current="page"] { background: rgba(242,210,100,.14); box-shadow: inset 3px 0 0 #f2d264; }
  /* while someone types in an editor, the button steps back so it doesn't sit on their code */
  .wrap.typing .toggle { opacity: .28; }
  .wrap.typing .toggle:hover, .wrap.typing .toggle:focus-visible { opacity: 1; }
  .toggle { transition: transform .15s, background .15s, opacity .2s; }
  @media (prefers-reduced-motion: reduce) { .panel { animation: none; } .toggle, .lbl { transition: none; } }
  @media print { .wrap { display: none; } }`;

  function render() {
    const u = UI[lang];
    const topics = SITE.topics.map(tp => `
      <section class="topic" style="--a:${tp.accent}">
        <h3>${esc(t(tp.title))}</h3>
        ${tp.lessons.map(ls => `
          <div class="lesson">${esc(t(ls.title).split(": ")[0])}</div>
          <ul>${ls.pages.map(p => {
            const cur = isHere(p);
            return `<li><a class="pg" href="${url(fileFor(p))}"${cur ? ' aria-current="page"' : ""}>
              <span class="tt">${esc(t(p.title))}</span><span class="kd">${esc(t(KIND[p.kind]))}</span>
              ${cur ? `<span class="hr">${u.here}</span>` : ""}</a></li>`;
          }).join("")}</ul>`).join("")}
      </section>`).join("");
    const open = root.querySelector(".panel") && !root.querySelector(".panel").hidden;
    root.innerHTML = `<style>${style}</style>
    <nav class="wrap mini" aria-label="${u.btn}">
      <div class="panel" id="p"${open ? "" : " hidden"}>
        <div class="head">
          <a class="home" href="${url("./")}">← ${u.home}</a>
          <span class="lang" role="group" aria-label="Language">
            <button type="button" data-l="hu" aria-pressed="${lang === "hu"}">HU</button><button type="button" data-l="en" aria-pressed="${lang === "en"}">EN</button>
          </span>
          <button class="x" type="button" aria-label="${u.close}">×</button>
        </div>
        ${topics}
      </div>
      <button class="toggle" type="button" aria-expanded="${open}" aria-controls="p"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="lbl">${u.btn}</span></button>
    </nav>`;
    wire();
  }

  function setOpen(open) {
    const panel = root.querySelector(".panel"), btn = root.querySelector(".toggle");
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) (root.querySelector('a[aria-current="page"]') || root.querySelector("a.pg")).focus();
  }
  function wire() {
    root.querySelector(".toggle").addEventListener("click", () => setOpen(root.querySelector(".panel").hidden));
    root.querySelector(".x").addEventListener("click", () => { setOpen(false); root.querySelector(".toggle").focus(); });
    root.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
      const l = b.dataset.l, tw = twinOf(l);
      setLang(l);
      if (tw) location.href = tw;          /* a page with a twin opens it; an English-only page just changes the menu */
    }));
  }
  root.addEventListener("keydown", e => { if (e.key === "Escape") { setOpen(false); root.querySelector(".toggle").focus(); } });
  document.addEventListener("click", e => { if (!e.composedPath().includes(host)) setOpen(false); });
  listeners.push(render);
  const typingIn = el => !!el && (el.tagName === "TEXTAREA" || el.isContentEditable || (el.tagName === "INPUT" && /^(text|search|)$/.test(el.type)));
  const markTyping = () => { const w = root.querySelector(".wrap"); if (w) w.classList.toggle("typing", typingIn(document.activeElement)); };
  document.addEventListener("focusin", markTyping);
  document.addEventListener("focusout", () => setTimeout(markTyping, 0));
  document.addEventListener("pointerdown", () => setTimeout(markTyping, 0), true);

  /* the menu writes in the site's two faces even on a mission page that brings its own fonts */
  if (![...document.querySelectorAll('link[href*="fonts.googleapis.com"]')].some(l => /Kalam/.test(l.href) && /Atkinson/.test(l.href))) {
    const fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Atkinson+Hyperlegible:wght@400;700&display=swap";
    document.head.appendChild(fl);
  }
  render();
  const mount = () => document.body.appendChild(host);
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
