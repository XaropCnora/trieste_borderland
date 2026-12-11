/* ==========================================================================
   ALL CONTENT LIVES HERE. Edit this file to change text, add sources, cards,
   claims and so on. The other scripts only read from it.
   Source: "Presnitz data.docx" (preliminary research dossier).

   Every statement carries an evidence class (see `classes` below), so the page
   can keep apart what sources document, what narratives retell, and what
   still needs verification.
   ========================================================================== */
window.PRESNITZ = {

  siteName: "Presnitz",
  tagline: "A spiral pastry from the Trieste borderlands, and the stories told about it.",

  preliminaryNote:
    "Preliminary research. The material is still incomplete, especially on the historical circulation of Presnitz. " +
    "Statements are marked as documented, interpreted, retold as narrative, or still to verify.",

  /* Short description for the website (from the dossier) */
  description:
    "Presnitz is a rich, spiral-shaped pastry filled with nuts, raisins, dried fruit, and spices, traditionally associated " +
    "with festive occasions in Trieste. Today celebrated as a specialty of the city’s Habsburg culinary heritage, its history " +
    "encompasses Slovenian linguistic connections, nineteenth-century culinary documentation, imperial origin legends, and " +
    "contemporary tourism promotion. Its multiple cultural associations raise questions about how culinary practices become " +
    "symbols of local identity.",

  intro:
    "Presnitz is documented in nineteenth-century sources, but its present identity as a symbol of Trieste’s Habsburg past is " +
    "also the result of later interpretation, selective remembrance, commercial promotion, and institutional recognition. " +
    "This case study does not try to settle where Presnitz really comes from. It asks how the pastry came to stand for a " +
    "particular idea of Trieste, which parts of its history are emphasized, and which are overlooked.",

  researchQuestions: [
    "How has Presnitz been documented, described, and classified over time?",
    "What evidence exists of its circulation within the northeastern Adriatic and Central European cultural environments?",
    "How and when did the pastry become associated with the Habsburg imperial past?",
    "How do its Slovenian linguistic associations coexist with its representation as an Austrian or Mitteleuropean culinary specialty?",
    "Which actors and institutions have participated in constructing and promoting its heritage identity?",
    "How have its production, consumption, and cultural meanings changed over time?"
  ],

  howItWorks: [
    { id: "explore",  title: "Explore the evidence",   text: "Read about the pastry, its places, timeline, layers of meaning, sources, and the claims people make about it." },
    { id: "build",    title: "Build a tradition",      text: "Choose evidence cards to write a short heritage narrative of your own." },
    { id: "compare",  title: "Compare narratives",     text: "See how your choices overlap with four alternative ways of telling the story." },
    { id: "reflect",  title: "Reflect on your choices", text: "Look at what your narrative included, left out, and left unresolved." }
  ],

  /* The three interpretive frames (from "Presnitz flow chart.svg") */
  frames: {
    heading: "Three ways to tell the same pastry",
    items: [
      { title: "Imperial origin legend",  evidence: ["Tourism website", "Pastry-shop stories", "Local legends"] },
      { title: "Slovenian etymology",     evidence: ["Treccani", "Doria dictionary", "Ličen (2018)"] },
      { title: "Germanic classification", evidence: ["Artusi (1891)", "Historical recipe", "Author’s description"] }
    ],
    result: "Multiple interpretations of heritage"
  },

  /* ---------- Evidence vocabulary ---------- */
  families: {
    documented:     { label: "Documented",                 text: "A source records the practice, event, recipe, or act of recognition." },
    interpretation: { label: "Interpretation",             text: "An analysis, comparison, or reading of the evidence." },
    narrative:      { label: "Retold narrative",           text: "A story about the past. That it circulates is documented. Whether it happened is not." },
    unverified:     { label: "Needs verification",         text: "A reference or hypothesis that still has to be checked." },
    context:        { label: "Context",                    text: "Political or historical background, not direct evidence about the pastry." }
  },

  classes: {
    documentation: { family: "documented",     label: "Historical documentation",            def: "A source directly documents a culinary practice, historical event, recipe, or statement." },
    attribution:   { family: "documented",     label: "Documented cultural attribution",     def: "A source explicitly associates a dish with a cultural, geographical, linguistic, or national identity." },
    institutional: { family: "documented",     label: "Institutional documentation",         def: "Evidence of official recognition, classification, promotion, or another institutional intervention." },
    reporting:     { family: "documented",     label: "Contemporary reporting",              def: "Journalistic documentation of current or recent practices, claims, or events." },
    linguistic:    { family: "interpretation", label: "Linguistic interpretation",           def: "A claim concerning the linguistic history or etymology of a dish’s name." },
    scholarly:     { family: "interpretation", label: "Scholarly interpretation",            def: "An analytical interpretation based on historical, anthropological, ethnographic, or other academic research." },
    comparative:   { family: "interpretation", label: "Comparative culinary evidence",       def: "Similarities or differences between dishes, ingredients, and preparation techniques." },
    retrospective: { family: "narrative",      label: "Retrospective narrative",             def: "A story concerning the past whose circulation is documented, but whose factual content may remain unverified." },
    hypothesis:    { family: "unverified",     label: "Research hypothesis or unverified reference", def: "A potential historical relationship or source requiring further investigation." },
    context:       { family: "context",        label: "Historical context",                  def: "Political or historical background that frames the pastry’s history without directly evidencing it." }
  },

  /* ---------- Chapter: the pastry ---------- */
  pastry: {
    spellings: "Presniz, presnec, presenec",
    geography: "Trieste, Gorizia, the northeastern Adriatic borderlands, the Slovenian cultural area, and the former Habsburg territories",
    category: "Sweet pastry; festive food",
    ingredients: [
      "Puff pastry", "Walnuts", "Almonds", "Pine nuts", "Raisins",
      "Dried and/or candied fruit", "Sugar", "Cinnamon and other spices",
      "Rum or other alcoholic ingredients", "Butter"
    ],
    ingredientsNote:
      "Ingredients and proportions vary by historical source, producer, and recipe. Historical and contemporary recipes should be treated as separate records, not as variations of one standard original.",
    techniques: [
      "Prepare the pastry dough",
      "Prepare a filling of dried fruit, nuts, and spices",
      "Roll the filling into the pastry",
      "Form the pastry into its characteristic spiral",
      "Bake in the oven"
    ],
    festive:
      "Presnitz is traditionally associated with Easter, though it is also eaten on other festive occasions. Contemporary pastry shops increasingly offer it all year, which may reflect a shift from seasonal festive food to a commercial product that represents local culinary heritage.",
    related: ["Putizza", "Gubana", "Potica", "Central European strudels and other rolled pastries"],
    relatedNote:
      "These preparations share ingredients, techniques, and shapes. That suggests a wider regional repertoire, but it is not proof of descent from one original dish."
  },

  /* What the sticky photo does at each step of the pastry chapter */
  pastrySteps: [
    { caption: "One pastry, several names", zoom: 1, x: 50, y: 50 },
    { caption: "What goes inside",          zoom: 1, x: 50, y: 50 },
    { caption: "How it is made",            zoom: 1, x: 50, y: 50 },
    { caption: "Festive and year-round",    zoom: 1, x: 50, y: 50 }
  ],

  /* ---------- Chapter: places ---------- */
  placeholders: {
    map:    { kind: "Map",     title: "Map of the northeastern Adriatic borderlands", hint: "Mark Trieste, Gorizia, the Slovenian-speaking areas and the former Habsburg territories.", file: "images/map-borderlands" },
    actors: { kind: "Diagram", title: "Network of actors around Presnitz",            hint: "Actors linked to the pastry by: produced by, documented by, classified by, interpreted by, promoted by, codified by, reproduced by, consumed by, contested by.", file: "images/actors-network" }
  },

  places: [
    { short: "Trieste", title: "Trieste",
      text: "Trieste is the place most strongly tied to Presnitz today. Artusi’s nineteenth-century recipe shows the pastry in the city’s commercial culinary repertoire, and tourism organizations and pastry shops now promote it as a local specialty.",
      badges: ["documentation", "institutional"] },
    { short: "Gorizia", title: "Gorizia",
      text: "A reported reference in the newspaper Il Diavoletto links Presnitz to Gorizia in 1854. If the original confirms it, it would show circulation beyond Trieste and predate Artusi’s published recipe. The newspaper issue has not yet been consulted.",
      badges: ["hypothesis"] },
    { short: "Slovenian linguistic environment", title: "The Slovenian cultural and linguistic environment",
      text: "The name has been connected to the Slovenian terms presnec and presenec, which points to linguistic and cultural exchange in the borderlands. But the linguistic origin of a dish’s name does not necessarily show where the recipe comes from.",
      badges: ["linguistic"] },
    { short: "Habsburg and Central Europe", title: "Habsburg and Central European culinary culture",
      text: "Presnitz is often described as an Austrian or Mitteleuropean pastry, and its ingredients and techniques fit a wider Central European repertoire. Origin stories about visits by members of the imperial family strengthen the link to the Habsburg world.",
      badges: ["comparative", "retrospective"] },
    { short: "Italian national culinary culture", title: "Italian national culinary culture",
      text: "Artusi’s cookbook brought Presnitz into an important Italian national culinary text, while openly noting its Germanic associations. This matters because Trieste was still part of the Habsburg Empire when the book appeared in 1891.",
      badges: ["documentation", "attribution"] }
  ],

  /* ---------- Chapter: timeline ---------- */
  /* `group` = index of the timeline step that highlights this event */
  chronology: [
    { year: "1831–32",       short: "Alleged creation for an imperial visit",           cls: "retrospective", typeLabel: "Imperial origin narrative", group: 0,
      event: "Alleged creation of Presnitz for a visit by members of the Austrian imperial family." },
    { year: "19th c.",  short: "Narratives involving Empress Elisabeth (Sissi)",    cls: "retrospective", typeLabel: "Imperial origin narrative", group: 0,
      event: "Alternative narratives associate the pastry with Empress Elisabeth, known as Sissi." },
    { year: "1854",          short: "Reported mention in Il Diavoletto (Gorizia)",       cls: "hypothesis",    typeLabel: "Reference awaiting primary-source verification", group: 1,
      event: "Reported reference to Presnitz in Il Diavoletto, associated with Gorizia." },
    { year: "1891",          short: "Artusi publishes a recipe",                         cls: "documentation", typeLabel: "Historical cookbook", group: 2,
      event: "Pellegrino Artusi publishes a recipe for Presnitz." },
    { year: "1918–20",       short: "Habsburg rule ends; Trieste joins Italy",           cls: "context",       typeLabel: "Political and historical context", group: 3,
      event: "End of Habsburg rule and incorporation of Trieste into Italy." },
    { year: "1927",          short: "Maria Stelvio, La cucina triestina",                cls: "hypothesis",    typeLabel: "Historical cookbook requiring further examination", group: 3,
      event: "First publication of Maria Stelvio’s La cucina triestina." },
    { year: "1954",          short: "Return to Italian administration",                  cls: "context",       typeLabel: "Political and historical context", group: 3,
      event: "Trieste returns to Italian administration." },
    { year: "Late 20th c.",  short: "Growing interest in the Habsburg past",             cls: "context",       typeLabel: "Cultural and historical process", group: 4,
      event: "Growing public interest in Trieste’s Habsburg past." },
    { year: "2003",          short: "Ballinger on imperial nostalgia",                   cls: "scholarly",     typeLabel: "Academic scholarship", group: 4,
      event: "Pamela Ballinger publishes research on imperial nostalgia in Trieste." },
    { year: "2014",          short: "Hametz on Presnitz and Habsburg nostalgia",         cls: "scholarly",     typeLabel: "Academic scholarship", group: 4,
      event: "Maura Hametz publishes an article specifically examining Presnitz and Habsburg nostalgia." },
    { year: "2017",          short: "ERSA regional food compendium",                     cls: "institutional", typeLabel: "Institutional documentation", group: 4,
      event: "Presnitz appears in the regional ERSA food compendium." },
    { year: "2018",          short: "Ličen on reinventing Habsburg cuisine",             cls: "scholarly",     typeLabel: "Academic scholarship", group: 4,
      event: "Daša Ličen publishes research on the reinvention of Habsburg cuisine in Trieste." },
    { year: "2019",          short: "Carabelli on Habsburg coffeehouses",                cls: "scholarly",     typeLabel: "Academic scholarship", group: 4,
      event: "Giulia Carabelli publishes research on Habsburg coffeehouses and nostalgia." },
    { year: "2024",          short: "Local journalism revisits the origins",             cls: "reporting",     typeLabel: "Contemporary journalism", group: 5,
      event: "Local journalism revisits competing narratives concerning the origins of Presnitz." },
    { year: "Today",         short: "Tourism promotion repeats the imperial story",      cls: "institutional", typeLabel: "Institutional and commercial representation", group: 5,
      event: "Regional tourism promotion reproduces imperial origin narratives." }
  ],

  timelineSteps: [
    { title: "Two origin stories from the nineteenth century",
      text: [
        "One account places the pastry’s creation in 1831–1832, for a visit by members of the Austrian imperial family. Other accounts involve Empress Elisabeth, known as Sissi.",
        "These are retrospective origin narratives. That they circulate is documented. The events they describe have not been independently verified, and the earliest date at which each story appears is still to be established."
      ],
      badges: ["retrospective"] },
    { title: "A reference from 1854",
      text: [
        "A 2024 article by Zeno Saracino reports a mention of Presnitz in the satirical newspaper Il Diavoletto, linked to Gorizia. If confirmed, it would predate Artusi’s published recipe and show circulation beyond Trieste.",
        "The original issue still has to be consulted, so for now this is a reference identified through a secondary source."
      ],
      badges: ["hypothesis"] },
    { title: "Artusi writes the recipe down in 1891",
      text: [
        "Pellegrino Artusi includes a recipe for Presnitz in La scienza in cucina e l’arte di mangiar bene. He says he found the pastry in a Triestine pastry shop and obtained the recipe there. He associates it with German-speaking culinary culture, calling it a “dolce di Tedescheria”.",
        "The book shows that Presnitz was made and sold in Trieste by 1891. It does not say when or where it was invented."
      ],
      badges: ["documentation", "attribution"] },
    { title: "An empire ends and borders move",
      text: [
        "Habsburg rule ends and Trieste is incorporated into Italy (1918–1920). In 1954 the city returns to Italian administration. Maria Stelvio’s La cucina triestina first appears in 1927 and may be a source for how local cooking was codified. It still needs to be examined.",
        "These political events are context. How they affected the pastry’s production or consumption has to be established through further research."
      ],
      badges: ["context", "hypothesis"] },
    { title: "The Habsburg past returns to public interest",
      text: [
        "Late in the twentieth century, public interest in Trieste’s Habsburg past grows. Scholars start asking how that past is reconstructed: Ballinger (2003) on imperial nostalgia, Hametz (2014) on Presnitz itself, Ličen (2018) on the reinvention of Habsburg cuisine, and Carabelli (2019) on Habsburg coffeehouses.",
        "In 2017 the regional food compendium ERSA records Presnitz as part of the region’s traditional food."
      ],
      badges: ["scholarly", "institutional"] },
    { title: "The story is still being negotiated",
      text: [
        "In 2024 local journalism revisits the competing explanations of where Presnitz comes from. Regional tourism promotion continues to repeat the imperial origin story.",
        "The pastry’s historical identity is still being argued over in public."
      ],
      badges: ["reporting", "institutional"] }
  ],

  /* ---------- Chapter: layers (stratigraphy) ---------- */
  layers: [
    { name: "Culinary practices", band: "Recipes, ingredients, techniques, shops, households",
      text: "This layer concerns the material history of the pastry.",
      elements: ["Historical recipes", "Ingredients", "Preparation techniques", "Related culinary preparations", "Commercial pastry production", "Festive and household consumption", "Geographical circulation"],
      examples: "Reported 1854 newspaper reference; Artusi’s 1891 recipe; comparative evidence concerning other regional pastries." },
    { name: "Cultural representations", band: "Names, classifications, legends, canon",
      text: "This layer concerns how Presnitz has been named, classified, described, and interpreted.",
      elements: ["Slovenian linguistic associations", "Artusi’s Germanic culinary classification", "Imperial origin legends", "Incorporation into an Italian culinary canon", "Representations of multicultural and borderland identity"],
      examples: "Artusi; Treccani; Mario Doria; imperial origin narratives." },
    { name: "Institutional recognition and promotion", band: "Inventories, tourism, branding",
      text: "This layer concerns the actors and mechanisms through which the pastry becomes recognized and promoted as cultural heritage.",
      elements: ["Regional food inventories", "Tourism campaigns", "Commercial branding", "Institutional classifications", "Public representations of Habsburg heritage"],
      examples: "ERSA; PromoTurismoFVG; contemporary pastry-shop promotion." },
    { name: "Community reception and transmission", band: "Households, festivals, memory",
      text: "This layer concerns the continued reproduction, adaptation, consumption, and recognition of the pastry.",
      elements: ["Household preparation", "Festive practices", "Oral histories", "Intergenerational transmission", "Changes in commercial availability", "Contemporary local recognition"],
      examples: "Contemporary reporting on changing consumption patterns; future oral history interviews with local households and pastry makers." }
  ],
  layerContext: {
    name: "Political and historical transformations",
    text: "A separate contextual layer can show the changing political and cultural environment of Trieste. These events give context. They are not automatically causes of change in culinary practices.",
    elements: ["Habsburg imperial rule", "The emergence of national movements", "The incorporation of Trieste into Italy", "Fascism and Italianization", "The Second World War and postwar border changes", "Trieste’s return to Italian administration in 1954", "Contemporary revival and reinterpretation of Habsburg memory"]
  },
  layersIntro:
    "The layers are not a strict sequence. They overlap, coexist, and develop at different rates, so that new meanings attach to existing practices.",

  /* ---------- Chapter: evidence archive ---------- */
  sources: [
    { id: 1, short: "Il Diavoletto, 1854", title: "Il Diavoletto, a newspaper reference", date: "1854",
      type: "Historical newspaper", cls: "hypothesis", statusLabel: "Reference identified through a secondary source",
      place: "Gorizia", actors: ["Zeno Saracino (secondary source)"], eras: ["Nineteenth century"],
      summary: "A 2024 article by Zeno Saracino identifies a nineteenth-century reference to Presnitz in the satirical newspaper Il Diavoletto. It links the pastry to Gorizia and describes aspects of its preparation.",
      establishes: ["Presnitz may have existed before Artusi’s 1891 cookbook.", "It may have circulated in an area extending beyond Trieste.", "It points to historical associations with Gorizia."],
      limits: ["It would be difficult to use it to establish a definitive geographical origin.", "It does not show a direct link between the nineteenth-century preparation and every contemporary recipe.", "The original newspaper issue still needs to be consulted."],
      processes: "Culinary documentation, regional circulation, historical continuity.",
      tags: "Borderland culture; regional circulation; early historical documentation.",
      visual: { kind: "Image", title: "Il Diavoletto, 1854", hint: "Digitized newspaper page, to be obtained.", file: "images/source-1-il-diavoletto" },
      refs: [{ label: "Saracino, Zeno. “Le origini del presnitz, tra storia e letteratura.” Trieste All News, 24 November 2024.", url: "https://www.triesteallnews.it/2024/11/le-origini-del-presnitz-tra-storia-e-letteratura/" }] },

    { id: 2, short: "Artusi, 1891", title: "Pellegrino Artusi, La scienza in cucina e l’arte di mangiar bene", date: "1891",
      type: "Historical cookbook", cls: "documentation", statusLabel: "Historical documentation",
      place: "Trieste", actors: ["Pellegrino Artusi"], eras: ["Nineteenth century"],
      summary: "Artusi introduces the recipe with “Eccovi un altro dolce di Tedescheria e come buono!” He explains that he met the pastry in a Triestine pastry shop, obtained the recipe, and reproduced it himself. The recipe is numbered 565 in expanded editions. The source records both an existing practice and a moment of cultural classification.",
      establishes: ["Presnitz was produced and sold in Trieste by 1891.", "Artusi associated the pastry with Germanic culinary culture.", "The recipe circulated beyond Trieste through publication."],
      limits: ["It does not establish when or where the pastry was invented.", "It gives no information about an inventor."],
      processes: "Recipe circulation, culinary documentation, cultural classification, national canon formation.",
      tags: "Germanic cuisine; urban confectionery; Italian culinary canon; commercial pastry making.",
      visual: { kind: "Image", title: "Artusi, 1891", hint: "Digitized cookbook cover and recipe page.", file: "images/source-2-artusi" },
      refs: [{ label: "Artusi, Pellegrino. La scienza in cucina e l’arte di mangiar bene. Florence, 1891.", url: "https://www.pellegrinoartusi.it/il-libro/" }] },

    { id: 3, short: "Treccani and Doria", title: "Linguistic evidence: Treccani and Mario Doria", date: "Dictionary entries; Doria 1987",
      type: "Linguistic and lexicographical documentation", cls: "linguistic", statusLabel: "Linguistic interpretation",
      place: "Slovenian and Triestine dialect", actors: ["Treccani", "Mario Doria"], eras: ["Twentieth century", "Twenty-first century"],
      summary: "Treccani associates the word presniz with the Slovenian term presnec. Other interpretations, including those linked to Mario Doria’s research on the Triestine dialect, connect the name to presenec and Easter bread. This complicates the popular story that derives Presnitz from a German expression tied to an imperial prize.",
      establishes: ["A documented linguistic interpretation links the pastry’s name to the Slovenian-speaking environment.", "Explanations of the name exist beyond the imperial origin narrative."],
      limits: ["It does not prove the pastry was invented in a particular Slovenian locality.", "The linguistic origin of the name does not necessarily match the origin of the recipe."],
      processes: "Linguistic exchange, cultural interaction, competing cultural attribution.",
      tags: "Slovenian culture; multilingualism; borderland identity.",
      visual: { kind: "Image", title: "Dictionary entries", hint: "Dictionary entries and relevant historical linguistic documentation.", file: "images/source-3-linguistic" },
      refs: [
        { label: "Treccani, “Presniz.”", url: "https://www.treccani.it/vocabolario/presniz/" },
        { label: "Doria, Mario. Grande dizionario del dialetto triestino. Trieste, 1987." },
        { label: "Treccani, “Il cibo degli altri. Il mondo su una tavola.”", url: "https://www.treccani.it/magazine/lingua_italiana/articoli/parole/cibo_altri.html" }
      ] },

    { id: 4, short: "Hametz, 2014", title: "Maura Hametz, Presnitz in the Piazza", date: "2014",
      type: "Peer-reviewed academic article", cls: "scholarly", statusLabel: "Scholarly interpretation",
      place: "Trieste", actors: ["Maura E. Hametz"], eras: ["Twenty-first century"],
      summary: "Hametz examines how Presnitz relates to contemporary nostalgia for the Habsburg Empire in Trieste. Rather than treating culinary heritage as the simple survival of old traditions, she places Presnitz within wider processes of identity construction and selective remembrance.",
      establishes: ["An interpretation of the pastry as an object of cultural memory.", "A historical framework for examining Habsburg nostalgia.", "Evidence of the link between culinary representations and contemporary identity.", "A basis for investigating competing historical narratives."],
      limits: ["It does not establish that contemporary nostalgic representations accurately reproduce nineteenth-century culinary realities."],
      processes: "Imperial nostalgia, selective memory, identity construction, heritagization.",
      tags: "Habsburg nostalgia; imperial heritage; contemporary identity construction.",
      visual: { kind: "Image", title: "Hametz, 2014", hint: "Suggested: first page of the article. Not specified in the dossier yet.", file: "images/source-4-hametz" },
      refs: [{ label: "Hametz, Maura E. “Presnitz in the Piazza: Habsburg Nostalgia in Trieste.” Journal of Austrian Studies 47, no. 2 (2014).", url: "https://elearning.unite.it/pluginfile.php/273198/mod_resource/content/0/presnitz_piazza_nostalgia_trieste.pdf" }] },

    { id: 5, short: "ERSA, 2017", title: "ERSA, Cibario del Friuli Venezia Giulia", date: "2017 edition",
      type: "Regional institutional food compendium", cls: "institutional", statusLabel: "Institutional documentation",
      place: "Friuli Venezia Giulia", actors: ["ERSA (Agenzia regionale per lo sviluppo rurale)"], eras: ["Twenty-first century"],
      summary: "The regional food compendium records Presnitz in the traditional culinary repertoire of Friuli Venezia Giulia. Its treatment of Presnitz, putizza, and gubana allows related festive preparations to be compared. Inclusion in an institutional compendium is itself an event in the construction of heritage.",
      establishes: ["Institutional recognition of Presnitz as part of regional traditional food culture.", "Codification of culinary characteristics and historical associations.", "Incorporation of the pastry into a publicly recognized territorial repertoire."],
      limits: ["Any imperial origin legends it reproduces should be treated with caution.", "Institutional recognition does not necessarily match the practices of all local communities."],
      processes: "Institutional codification, regional heritage construction, classification, standardization.",
      tags: "Regional identity; official recognition; traditional food; territorial heritage.",
      visual: { kind: "Image", title: "ERSA compendium", hint: "Relevant pages from the regional food compendium.", file: "images/source-5-ersa" },
      refs: [{ label: "ERSA. Cibario del Friuli Venezia Giulia. 2017.", url: "https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/allegati/CibarioERSAedizione2017-2.pdf" }] },

    { id: 6, short: "Ličen, 2018", title: "Daša Ličen, Reinventing Habsburg Cuisine in Twenty-First Century Trieste", date: "2018",
      type: "Peer-reviewed academic article", cls: "scholarly", statusLabel: "Scholarly interpretation",
      place: "Trieste", actors: ["Daša Ličen"], eras: ["Twenty-first century"],
      summary: "Ličen examines how Habsburg culinary culture is being reinvented in Trieste, with attention to which cultural influences are recognized and which are not. Her discussion of Presnitz addresses the emphasis on Germanic associations despite the Slovenian roots attributed to the name.",
      establishes: ["Ethnographic and scholarly evidence of selective cultural remembrance.", "An interpretation of the reinvention of Habsburg cuisine in contemporary Trieste.", "A discussion of tensions between Germanic and Slavic cultural associations.", "A framework connecting commercial practices with the construction of culinary identity."],
      limits: ["It does not establish that all producers and consumers reproduce the same cultural hierarchies.", "It does not show that the different cultural associations are necessarily mutually exclusive."],
      processes: "Reinvention, cultural selection, marginalization, linguistic representation, commercialization.",
      tags: "Habsburg nostalgia; Slovenian cultural associations; selective remembrance; multicultural identity.",
      visual: { kind: "Image", title: "Ličen, 2018", hint: "Suggested: first page of the article. Not specified in the dossier yet.", file: "images/source-6-licen" },
      refs: [{ label: "Ličen, Daša. “Reinventing Habsburg Cuisine in Twenty-First Century Trieste.” Folklore: Electronic Journal of Folklore 71 (2018).", url: "https://www.folklore.ee/folklore/vol71/licen.pdf" }] },

    { id: 7, short: "PromoTurismoFVG", title: "PromoTurismoFVG, Presnitz", date: "Contemporary; publication date to be established",
      type: "Official tourism promotion", cls: "institutional", statusLabel: "Institutional documentation",
      place: "Friuli Venezia Giulia", actors: ["PromoTurismoFVG"], eras: ["Twenty-first century"],
      summary: "The regional tourism website presents Presnitz as a traditional local specialty. It repeats an origin story linking the pastry to a visit by a member of the Habsburg imperial family and a pastry competition, and ties the name to a German expression associated with a princess’s prize.",
      establishes: ["Official tourism promotion circulates an imperial origin narrative.", "Habsburg historical associations are used in territorial tourism branding."],
      limits: ["It does not confirm that the story is historically accurate.", "The proposed German etymology needs to be verified."],
      processes: "Tourism promotion, territorial branding, narrative reproduction, selective remembrance.",
      tags: "Imperial heritage; tourism; territorial identity; commercialization.",
      visual: { kind: "Image", title: "PromoTurismoFVG page", hint: "Screenshot of the tourism page and associated promotional imagery.", file: "images/source-7-promoturismo" },
      refs: [{ label: "PromoTurismoFVG, “Presnitz.”", url: "https://www.turismofvg.it/it/enogastronomia/prodotti-tipici/presnitz" }] },

    { id: 8, short: "Saracino, 2024", title: "Zeno Saracino, Le origini del presnitz, tra storia e letteratura", date: "24 November 2024",
      type: "Local journalism", cls: "reporting", statusLabel: "Contemporary reporting",
      place: "Trieste", actors: ["Zeno Saracino"], eras: ["Twenty-first century"],
      summary: "The article revisits competing explanations of where Presnitz comes from, pointing to historical newspaper references, linguistic interpretations, and origin legends. It also discusses the pastry’s changing commercial and festive associations.",
      establishes: ["The pastry’s historical identity is still publicly negotiated.", "Competing origin narratives circulate in contemporary local journalism.", "It reports changes in seasonal consumption and commercial availability."],
      limits: [],
      limitsNote: "Limitations not yet assessed in the dossier.",
      processes: "Public history, reinterpretation, commercialization, changing culinary practices.",
      tags: "Competing origins; seasonal consumption; commercialization; public memory.",
      visual: { kind: "Image", title: "Saracino, 2024", hint: "Suggested: screenshot of the article. Not specified in the dossier yet.", file: "images/source-8-saracino" },
      refs: [{ label: "Saracino, Zeno. “Le origini del presnitz, tra storia e letteratura.” Trieste All News, 24 November 2024.", url: "https://www.triesteallnews.it/2024/11/le-origini-del-presnitz-tra-storia-e-letteratura/" }] }
  ],

  /* ---------- Chapter: claims ---------- */
  claimsIntro:
    "The claims below are not interchangeable origin stories. They concern different aspects of the pastry: its name, recipe, circulation, classification, documentation, and symbolic associations. They are not necessarily mutually exclusive.",
  claims: [
    { id: 1, title: "Presnitz originated in connection with an imperial visit",
      claim: "Presnitz was invented for a visit by members of the Austrian imperial family, possibly through a pastry competition.",
      variations: "Accounts name different sovereigns and occasions, including Francis I and the Austrian empress, and Empress Elisabeth.",
      actors: "Tourism organizations, local storytellers, and commercial actors.",
      period: "Nineteenth century", date: "Earliest documented appearance to be established.",
      sources: [4, 6, 7, 8], cls: "retrospective", status: "Retrospective origin narrative. Its circulation is documented, but the historical event it describes requires independent verification.",
      significance: "Creates a symbolic bond between the pastry and the imperial court, which feeds present-day images of Trieste’s Habsburg identity." },
    { id: 2, title: "The name Presnitz comes from a German expression about a princess’s prize",
      claim: "The pastry’s name derives from a German expression associated with an imperial competition or a princess’s prize.",
      actors: "Tourism organizations and popular accounts of the pastry’s origins.",
      sources: [6, 7, 8], cls: "retrospective", status: "Retrospective etymological narrative. Complicated by alternative linguistic evidence connecting the name to Slovenian.",
      significance: "Reinforces the link between the pastry and the Habsburg court through the reading of its name." },
    { id: 3, title: "The name Presnitz has Slovenian linguistic roots",
      claim: "The name is connected to Slovenian terms such as presnec or presenec.",
      actors: "Linguists, lexicographers, and scholars of regional culinary culture.",
      sources: [3, 6], cls: "linguistic", status: "Linguistic interpretation supported by lexicographical sources.",
      significance: "Shows the weight of Slovenian cultural and linguistic interaction in the borderlands and complicates exclusively Austrian readings.",
      limitation: "The linguistic origin of the name does not establish the geographical origin of the recipe." },
    { id: 4, title: "Presnitz belongs to German-speaking culinary culture",
      claim: "Presnitz can be classified as a pastry associated with German-speaking culinary culture.",
      actors: "Pellegrino Artusi.", date: "1891",
      sources: [2], cls: "attribution", status: "Documented historical classification.",
      significance: "Shows that Germanic culinary associations existed in the nineteenth century, though they do not establish an exclusively German or Austrian origin." },
    { id: 5, title: "Presnitz circulated beyond Trieste",
      claim: "Presnitz was part of a broader regional culinary repertoire extending beyond the city.",
      evidence: "A reported 1854 reference associated with Gorizia; linguistic associations; similarities with other regional pastries.",
      sources: [1, 3, 5, 6, 8], cls: "hypothesis", status: "Preliminary historical and comparative interpretation.",
      significance: "Challenges geographically exclusive readings of culinary heritage and places the pastry in a wider borderland environment.",
      limitation: "Specific routes of culinary transmission and the original newspaper reference require further verification." },
    { id: 6, title: "Presnitz is a traditional Triestine specialty",
      claim: "Presnitz is a product representative of Trieste and its local culinary identity.",
      actors: "Regional institutions, tourism organizations, pastry shops, and local consumers.",
      sources: [5, 7, 8], cls: "attribution", status: "Documented contemporary cultural and institutional attribution.",
      significance: "Shows the territorialization of a culinary practice that may have circulated in a wider regional environment." },
    { id: 7, title: "Presnitz represents contemporary Habsburg nostalgia",
      claim: "The contemporary representation of Presnitz reflects a selective reconstruction of Trieste’s Habsburg past.",
      actors: "Maura Hametz, Daša Ličen, and other scholars examining imperial nostalgia.",
      sources: [4, 6, 7], cls: "scholarly", status: "Scholarly interpretation supported by historical and ethnographic research.",
      significance: "Moves attention from the question of historical origins to the present-day processes through which the pastry comes to represent a particular idea of Trieste." }
  ],

  /* ---------- Chapter: actors and processes ---------- */
  actors: [
    { name: "Historical Triestine pastry makers", type: "Culinary producers",              action: "Produced and transmitted the pastry",                                   when: "Documented by 1891",        role: "participant" },
    { name: "Pellegrino Artusi",                  type: "Cookbook author",                  action: "Documented, classified, and published the recipe",                      when: "1891",                      role: "participant" },
    { name: "Maria Stelvio",                      type: "Cookbook author",                  action: "Potentially documented and codified local culinary practices",          when: "From 1927",                 role: "participant" },
    { name: "Mario Doria",                        type: "Linguist",                         action: "Interpreted linguistic associations",                                   when: "1987",                      role: "analyst" },
    { name: "Treccani",                           type: "Lexicographical institution",      action: "Documents linguistic associations",                                     when: "Contemporary",              role: "participant" },
    { name: "Maura Hametz",                       type: "Historian",                        action: "Interpreted Presnitz in relation to imperial nostalgia",                when: "2014",                      role: "analyst" },
    { name: "ERSA",                               type: "Regional public institution",      action: "Codified the pastry within regional traditional food culture",          when: "2017 edition",              role: "participant" },
    { name: "Daša Ličen",                         type: "Anthropologist and ethnologist",   action: "Interpreted culinary reinvention and cultural selection",               when: "2018",                      role: "analyst" },
    { name: "PromoTurismoFVG",                    type: "Tourism organization",             action: "Promotes Presnitz and reproduces imperial origin narratives",           when: "Contemporary",              role: "participant" },
    { name: "Zeno Saracino",                      type: "Journalist",                       action: "Revisited and questioned competing origin narratives",                  when: "2024",                      role: "analyst" },
    { name: "Local pastry shops",                 type: "Commercial actors",                action: "Produce, commercialize, and represent culinary heritage",               when: "Historical and contemporary", role: "participant" },
    { name: "Local households and consumers",     type: "Community actors",                 action: "Consume, adapt, remember, and potentially transmit recipes",            when: "Historical and contemporary", role: "participant" }
  ],
  actorsIntro:
    "These actors take part in documenting, interpreting, promoting, and passing on the pastry. The page separates those who help construct culinary heritage from those who study that construction.",
  actorsRelations: "produced by, documented by, classified by, interpreted by, promoted by, codified by, reproduced by, consumed by, contested by",

  processes: [
    { name: "Culinary circulation",              text: "The movement of ingredients, techniques, recipes, and culinary knowledge within a multilingual and multicultural regional environment." },
    { name: "Documentation",                     text: "The transformation of culinary knowledge into written records, such as cookbooks, newspapers, and dictionaries." },
    { name: "Cultural classification",           text: "The attribution of the pastry to particular geographical, linguistic, or national culinary traditions." },
    { name: "Narrative construction",            text: "The development and reproduction of stories connecting the pastry to significant historical figures and events." },
    { name: "Selective remembrance",             text: "The privileging of particular historical associations, such as the Habsburg imperial past, over other possible cultural connections." },
    { name: "Institutional codification",        text: "The incorporation of the pastry into regional inventories and recognized categories of traditional food." },
    { name: "Commercialization and tourism promotion", text: "The transformation of the pastry into a product representative of local identity and attractive to visitors." },
    { name: "Community transmission",            text: "The continued preparation, consumption, adaptation, and remembrance of the pastry within households and local communities." }
  ],

  /* ---------- Step 2: Build ---------- */
  buildIntro: [
    "Imagine you are curating an exhibition, developing a tourism campaign, or writing a description of Presnitz for a cultural institution. Choose the evidence cards you would include.",
    "Your choices decide which parts of the pastry’s history your narrative emphasizes. You cannot change the evidence or turn an unverified claim into a fact. The exercise shows how selection and emphasis can produce different stories about the same pastry."
  ],

  /* `sources` are source ids. `verify: true` marks cards that still need
     verification or further research. `establishes` and `limits` are short
     summaries written from the dossier’s source and claim notes. */
  cards: [
    { id: "PRES-E01", title: "The imperial origin legend",
      desc: "Popular stories associate the invention of Presnitz with a visit by the Habsburg imperial family.",
      sources: [4, 6, 7], typeLabel: "Retrospective narrative", cls: "retrospective", tags: ["Imperial prestige", "Habsburg heritage"],
      establishes: "The story circulates in tourism material, local storytelling, and commercial accounts.",
      limits: "That an imperial visit led to the invention of the pastry." },
    { id: "PRES-E02", title: "A princess’s prize",
      desc: "One popular explanation connects the pastry’s name to an imperial pastry competition.",
      sources: [6, 7], typeLabel: "Retrospective etymological claim", cls: "retrospective", tags: ["Imperial heritage", "Naming"], verify: true,
      establishes: "The explanation is repeated in tourism promotion and popular accounts.",
      limits: "A verified German origin of the name. Linguistic evidence points elsewhere." },
    { id: "PRES-E03", title: "Slovenian linguistic connections",
      desc: "Linguistic research connects the name Presnitz to Slovenian terms associated with festive bread.",
      sources: [3, 6], typeLabel: "Linguistic interpretation", cls: "linguistic", tags: ["Multilingualism", "Slovenian culture", "Borderland exchange"],
      establishes: "A documented linguistic interpretation links the name to the Slovenian-speaking environment.",
      limits: "That the pastry was invented in a Slovenian locality, or that the name’s origin is the recipe’s origin." },
    { id: "PRES-E04", title: "Artusi’s 1891 recipe",
      desc: "A recipe obtained from a Triestine pastry shop appears in Artusi’s cookbook.",
      sources: [2], typeLabel: "Historical documentation", cls: "documentation", tags: ["Culinary circulation", "Urban confectionery"],
      establishes: "Presnitz was made and sold in a Triestine pastry shop by 1891.",
      limits: "When or where it was invented, or by whom." },
    { id: "PRES-E05", title: "A Germanic pastry in an Italian cookbook",
      desc: "Artusi explicitly describes Presnitz as belonging to German-speaking culinary culture.",
      sources: [2], typeLabel: "Historical attribution", cls: "attribution", tags: ["Central Europe", "National canon formation"],
      establishes: "In 1891 Artusi associated Presnitz with German-speaking culinary culture.",
      limits: "An exclusively German or Austrian origin." },
    { id: "PRES-E06", title: "Earlier regional circulation",
      desc: "A reported 1854 newspaper reference associates Presnitz with Gorizia.",
      sources: [1, 8], typeLabel: "Historical reference awaiting verification", cls: "hypothesis", tags: ["Borderland culture", "Regional circulation"], verify: true,
      establishes: "A reported mention may show circulation beyond Trieste.",
      limits: "A definitive origin. The original newspaper issue has still to be consulted." },
    { id: "PRES-E07", title: "A family of regional pastries",
      desc: "Presnitz shares certain ingredients and techniques with putizza, gubana, and potica.",
      sources: [5], sourceNote: "Comparative culinary research", typeLabel: "Culinary comparison", cls: "comparative", tags: ["Shared culinary repertoire"], verify: true,
      establishes: "Shared ingredients and techniques suggest a wider regional repertoire.",
      limits: "Direct descent from a single original dish." },
    { id: "PRES-E08", title: "Maritime trade and ingredients",
      desc: "The pastry’s ingredients raise questions about Trieste’s historical commercial networks.",
      sources: [], sourceNote: "Further historical research required", typeLabel: "Contextual research question", cls: "hypothesis", tags: ["Maritime exchange", "Commercial culture"], verify: true,
      establishes: "Only that the question is worth asking.",
      limits: "Any specific trade route. Further historical research is required." },
    { id: "PRES-E09", title: "Regional recognition",
      desc: "ERSA documents Presnitz within the traditional culinary repertoire of Friuli Venezia Giulia.",
      sources: [5], typeLabel: "Institutional documentation", cls: "institutional", tags: ["Regional heritage", "Codification"],
      establishes: "The pastry is recognized in a regional institutional compendium (2017).",
      limits: "That this recognition matches the practices of all local communities." },
    { id: "PRES-E10", title: "Promoting Trieste’s imperial heritage",
      desc: "Official tourism promotion reproduces the pastry’s associations with the Habsburg court.",
      sources: [7], typeLabel: "Contemporary promotional narrative", cls: "institutional", tags: ["Tourism", "Territorial branding"],
      establishes: "Official tourism promotion circulates the imperial origin narrative.",
      limits: "That the story is historically accurate." },
    { id: "PRES-E11", title: "Remembering the Habsburg past",
      desc: "Scholars interpret Presnitz as an object through which Trieste’s imperial past is selectively remembered.",
      sources: [4, 6], typeLabel: "Scholarly interpretation", cls: "scholarly", tags: ["Nostalgia", "Selective memory"],
      establishes: "A scholarly reading of Presnitz as an object of selective cultural memory.",
      limits: "That nostalgic representations accurately reproduce nineteenth-century culinary realities." },
    { id: "PRES-E12", title: "From festive pastry to commercial specialty",
      desc: "Contemporary reporting discusses the pastry’s increasing availability beyond its traditional festive occasions.",
      sources: [8], typeLabel: "Contemporary reporting", cls: "reporting", tags: ["Commercialization", "Changing consumption"], verify: true,
      establishes: "A journalist reports that the pastry is increasingly available beyond festive occasions.",
      limits: "How far or how lasting the change is. So far only one article reports it." }
  ],

  /* ---------- Step 3: Compare ---------- */
  compareIntro:
    "These four narratives are illustrative curatorial interpretations, not definitive or mutually exclusive historical explanations. Scroll through them to see where your choices overlap.",
  narratives: [
    { id: "A", title: "Presnitz as Habsburg imperial heritage",
      emphasis: "Imperial prestige, Central European culinary culture, and Habsburg memory.",
      cards: ["PRES-E01", "PRES-E02", "PRES-E04", "PRES-E05", "PRES-E10"],
      example: "Presnitz is a pastry closely associated with Trieste’s Habsburg cultural heritage. Popular accounts connect it to the imperial court, while Pellegrino Artusi’s nineteenth-century cookbook identifies it with German-speaking culinary culture. Today, tourism organizations continue to promote the pastry as a symbol of Trieste’s imperial past.",
      foregrounds: ["The imperial court", "Germanic culinary associations", "Habsburg prestige", "Contemporary representations of imperial heritage"],
      marginalizes: ["Slovenian linguistic associations", "Evidence of broader regional circulation", "The role of ordinary pastry makers and households", "The contemporary construction of imperial nostalgia"],
      caution: "The imperial origin legend is not independently established as a historical event." },
    { id: "B", title: "Presnitz as a shared borderland tradition",
      emphasis: "Multilingualism, cultural exchange, and regional culinary circulation.",
      cards: ["PRES-E03", "PRES-E04", "PRES-E06", "PRES-E07"],
      example: "Presnitz belongs to a culinary environment shaped by interactions between Italian, Slovenian, and Central European cultures. Its Slovenian linguistic associations and similarities with other regional pastries complicate exclusively national interpretations. A reported nineteenth-century reference connecting it to Gorizia also raises questions about its circulation across the northeastern Adriatic borderlands.",
      foregrounds: ["Slovenian linguistic connections", "Regional culinary similarities", "Cultural interaction across political and linguistic borders", "Shared culinary practices"],
      marginalizes: ["The specific role of Trieste’s commercial pastry shops", "The contemporary significance of Habsburg nostalgia", "Institutional recognition and tourism promotion"],
      caution: "Linguistic and culinary similarities do not establish a definitive geographical origin or route of transmission. The reported 1854 reference requires primary-source verification." },
    { id: "C", title: "Presnitz as a product of urban confectionery culture",
      emphasis: "Pastry makers, commercial circulation, and recipe documentation.",
      cards: ["PRES-E04", "PRES-E05", "PRES-E08", "PRES-E12"],
      example: "Presnitz can be understood through Trieste’s urban confectionery culture. By 1891, Pellegrino Artusi had encountered the pastry in a local shop and incorporated its recipe into his influential cookbook. Its subsequent commercialization demonstrates the importance of producers, consumers, and commercial networks in maintaining and transforming culinary practices.",
      foregrounds: ["Local pastry makers", "Commercial production", "Recipe circulation", "Changing patterns of consumption"],
      marginalizes: ["Imperial origin narratives", "Slovenian linguistic associations", "Institutional heritage recognition"],
      caution: "Specific historical ingredient trade routes and the development of local pastry-making businesses require further research." },
    { id: "D", title: "Presnitz as a contemporary heritage construction",
      emphasis: "Institutional recognition, tourism, selective memory, and the reinterpretation of the past.",
      cards: ["PRES-E01", "PRES-E03", "PRES-E09", "PRES-E10", "PRES-E11", "PRES-E12"],
      example: "Although Presnitz is documented in nineteenth-century culinary sources, its contemporary identity as a symbol of Trieste’s Habsburg past is also shaped by tourism promotion, institutional recognition, and selective remembrance. Its heritage identity demonstrates how existing culinary practices can acquire new cultural and historical meanings over time.",
      foregrounds: ["Contemporary institutional and commercial actors", "Heritage promotion", "Habsburg nostalgia", "Selection and marginalization of cultural associations", "The distinction between historical practice and its contemporary representation"],
      marginalizes: ["Earlier culinary practices", "The role of households and everyday consumption", "The sensory and material dimensions of the pastry"],
      caution: "Contemporary heritage construction does not imply that the pastry itself is a recent invention or that historical cultural associations are necessarily fabricated." }
  ],

  /* ---------- Step 4: Reflect ---------- */
  reflectIntro:
    "The aim is not to find the most authentic heritage narrative. It is to see that cultural heritage involves selection, interpretation, representation, and recognition, while keeping what is historically substantiated apart from what is only retold.",
  reflectQuestions: [
    "How did your selection of evidence influence the story you constructed?",
    "Which cultural influences became more visible in your narrative?",
    "Which cultural associations did you leave out?",
    "Would a pastry maker, a historian, a tourism organization, and a local household tell the same story?",
    "Does a dish need a historically verified origin to become recognized as cultural heritage?",
    "How does the contemporary representation of the past influence what we understand as tradition?"
  ],
  objective: [
    "The Presnitz case study shows how an existing culinary practice can acquire new cultural meanings over time through documentation, classification, historical narration, institutional recognition, commercial promotion, and community transmission. Its present identity as a traditional Triestine pastry is not necessarily the simple survival of a fixed historical identity. It reflects the interaction between culinary continuity and changing interpretations of the past.",
    "The aim is not to decide whether Presnitz is authentically Austrian, Slovenian, Italian, or Triestine, but to make visible the processes through which these associations have been constructed, negotiated, and selectively emphasized. Culinary heritage is not simply inherited from the past. It is continually produced through decisions made in the present."
  ],

  /* ---------- Bibliography ---------- */
  bibliography: {
    direct: [
      { text: "Ballinger, Pamela. “Imperial Nostalgia: Mythologizing Habsburg Trieste.” Journal of Modern Italian Studies 8, no. 1 (2003).", note: "A framework for understanding the selective reconstruction and political uses of Trieste’s Habsburg past." },
      { text: "Carabelli, Giulia. “Habsburg Coffeehouses in the Shadow of the Empire: Revisiting Nostalgia in Trieste.” History and Anthropology (2019).", note: "Commercial spaces, tourism, historical memory, and contemporary interpretations of the Habsburg past." },
      { text: "Hametz, Maura E. “Presnitz in the Piazza: Habsburg Nostalgia in Trieste.” Journal of Austrian Studies 47, no. 2 (2014).", note: "Presnitz as an object of imperial nostalgia and cultural identity construction.", url: "https://elearning.unite.it/pluginfile.php/273198/mod_resource/content/0/presnitz_piazza_nostalgia_trieste.pdf" },
      { text: "Ličen, Daša. “Reinventing Habsburg Cuisine in Twenty-First Century Trieste.” Folklore: Electronic Journal of Folklore 71 (2018).", note: "Contemporary culinary reinvention and the selective emphasis on particular cultural influences.", url: "https://www.folklore.ee/folklore/vol71/licen.pdf" }
    ],
    theory: [
      { text: "Bessière, Jacinthe. “Local Development and Heritage: Traditional Food and Cuisine as Tourist Attractions in Rural Areas.” Sociologia Ruralis 38, no. 1 (1998): 21–34." },
      { text: "Bessière, Jacinthe. “‘Heritagisation’, a Challenge for Tourism Promotion and Regional Development: An Example of Food Heritage.” Journal of Heritage Tourism 8, no. 4 (2013)." },
      { text: "Hobsbawm, Eric, and Terence Ranger, eds. The Invention of Tradition. Cambridge University Press, 1983." },
      { text: "Matta, Raúl. “Food Incursions into Global Heritage: Peruvian Cuisine’s Slippery Road to UNESCO.” Social Anthropology 24, no. 3 (2016)." },
      { text: "Smith, Laurajane. Uses of Heritage. Routledge, 2006." },
      { text: "Sutton, David E. Remembrance of Repasts: An Anthropology of Food and Memory. Berg, 2001." },
      { text: "UNESCO. Convention for the Safeguarding of the Intangible Cultural Heritage. 2003.", url: "https://ich.unesco.org/en/convention" }
    ],
    theoryNote: "These works provide a theoretical framework for investigating heritage as an active cultural process involving selection, institutional authority, collective memory, reproduction, and transmission."
  }
};
