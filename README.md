# Presnitz: scrollytelling prototype

Open `index.html` by double-clicking it. No build step, no server, no internet needed.
Preliminary research material: the page labels what is documented, interpreted, retold as narrative, or still to verify.

## Structure of the page (follows the "Tradition Machine" steps)

| Section | What it does |
|---|---|
| Intro | Description, research questions, the three frames, how to read the evidence labels |
| **Explore** | Scrollytelling chapters: pastry, places, timeline, four layers, sources, claims, actors and processes |
| **Build** | 12 evidence cards. Pick the ones you trust, then generate a narrative |
| **Compare** | Your narrative against narratives A to D, with a card-overlap view |
| **Reflect** | Evidence mix, sources used or left out, emphasized and omitted associations, open questions |
| Sources | Bibliography |

The recipe/dish selection step is intentionally not built.

## Files

- `index.html`: page skeleton and mount points
- `css/style.css`: red and white palette (Trieste flag), all layout
- `js/data.js`: **all the content**. Edit this file to change text, cards, sources, claims, narratives
- `js/ui.js`: small helpers (badges, placeholders)
- `js/scrolly.js`: the scrollytelling engine (sticky graphic + steps, IntersectionObserver)
- `js/visuals.js`: the sticky graphics for each chapter
- `js/tradition.js`: card picker, narrative generator, comparison and reflection
- `js/main.js`: builds the page from `data.js`
- `images/`: your photo, plus any placeholder images you add

## How scrollytelling works here

Each chapter has a sticky graphic on one side and text steps on the other. When a step crosses the middle of the screen it becomes active and tells the graphic to update (`visual.update(stepIndex)`). To add a chapter: add a block in `index.html`, its data in `data.js`, and a `PS.scrolly(id, stepsHtml, makeVisual)` call in `main.js`.

## Placeholders for your images and charts

Every dashed "Image" box shows the file name it expects. Save a file with that name in `images/` (`.jpg`, `.png`, `.webp`, `.svg` or `.jpeg`) and it replaces the placeholder automatically. Examples: `images/source-1-il-diavoletto.jpg`, `images/cards/PRES-E01.jpg`. Names are set in `data.js` (the `placeholders`, `sources` and cards entries).

The browser console will show many "file not found" lines. That is the placeholder check looking for images you have not added yet, not an error.

## Evidence labels

Each statement carries a text label in one of four styles: documented (solid red), interpretation (outlined), retold narrative (dashed red), needs verification (hatched grey). Five cards are flagged "Needs verification" (E02, E06, E07, E08, E12); the 1854 Il Diavoletto reference is shown as unverified.

## Judgement calls

- Card "can show / cannot show" lines are condensed from the dossier.
- Actors are grouped into participants and analysts.
- The RELISH / Tradition Machine name is not used; change `siteName` in `data.js` to add it.
- The page is long (about 35 scroll steps); chapters can be trimmed by removing their blocks.
