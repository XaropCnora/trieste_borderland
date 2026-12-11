/* ==========================================================================
   Page assembly: turns the content in data.js into the page.
   Each chapter below = one list of steps + one sticky visual (visuals.js).
   To add a chapter: add a .scrolly block in index.html, then a PS.scrolly(...)
   call here.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PRESNITZ;
  var PS = window.PS;
  var V = PS.visuals;
  var $ = function (id) { return document.getElementById(id); };

  document.documentElement.classList.add("js");

  /* ---------- Small html builders for step text ---------- */
  function para(t) { return "<p>" + t + "</p>"; }
  function list(items, tag, cls) {
    return "<" + (tag || "ul") + (cls ? ' class="' + cls + '"' : "") + ">" +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</" + (tag || "ul") + ">";
  }
  function facts(pairs) {
    return '<dl class="facts">' + pairs.filter(Boolean).map(function (p) { return "<dt>" + p[0] + "</dt><dd>" + p[1] + "</dd>"; }).join("") + "</dl>";
  }
  function step(title, inner) { return '<h4 class="step-title">' + title + "</h4>" + inner; }
  function links(refs) {
    return '<p class="fine">' + refs.map(function (r) {
      return r.url ? '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.label + "</a>" : r.label;
    }).join("<br>") + "</p>";
  }

  /* ---------- Introduction ---------- */
  $("hero-tag").textContent = D.tagline;
  $("hero-note").textContent = D.preliminaryNote;
  $("intro-description").textContent = D.description;
  $("intro-text").textContent = D.intro;
  $("intro-questions").innerHTML = D.researchQuestions.map(function (q) { return "<li>" + q + "</li>"; }).join("");

  $("frames-title").textContent = D.frames.heading;
  $("frames").innerHTML =
    '<div class="frames-grid">' + D.frames.items.map(function (f) {
      return '<div class="frame-item"><p class="fr-title">' + f.title + "</p>" + list(f.evidence) + "</div>";
    }).join("") + "</div>" +
    '<p class="frames-result">' + D.frames.result + "</p>";

  $("how").innerHTML = D.howItWorks.map(function (h, i) {
    return '<li><a href="#' + h.id + '"><span class="how-no" aria-hidden="true">' + (i + 1) + "</span><strong>" + h.title + "</strong><span>" + h.text + "</span></a></li>";
  }).join("");

  var famHtml = Object.keys(D.families).map(function (k) {
    return '<li><span class="badge ' + k + '">' + D.families[k].label + "</span><span>" + D.families[k].text + "</span></li>";
  }).join("");
  var classHtml = Object.keys(D.classes).map(function (k) {
    var c = D.classes[k];
    return "<dt>" + PS.badge(k) + "</dt><dd>" + c.def + "</dd>";
  }).join("");
  $("evidence-key").innerHTML =
    '<ul class="families">' + famHtml + "</ul>" +
    '<details class="all-labels"><summary>All ten evidence labels</summary><dl>' + classHtml + "</dl></details>";

  /* ---------- Chapter: the pastry ---------- */
  var P = D.pastry;
  PS.scrolly("sc-pastry", [
    step("One pastry, several names", facts([
      ["Also written", P.spellings],
      ["Category", P.category],
      ["Associated places", P.geography]
    ])),
    step("What goes inside", list(P.ingredients, "ul", "cols") + para(P.ingredientsNote)),
    step("How it is made", list(P.techniques, "ol")),
    step("A festive pastry, and a year-round product",
      para(P.festive) + "<p><strong>Related preparations</strong></p>" + list(P.related) + para(P.relatedNote))
  ], V.photo);

  /* ---------- Chapter: places ---------- */
  PS.scrolly("sc-places", D.places.map(function (p) {
    return step(p.title, para(p.text) + PS.badges(p.badges));
  }), V.places);

  /* ---------- Chapter: timeline ---------- */
  PS.scrolly("sc-timeline", D.timelineSteps.map(function (s) {
    return step(s.title, s.text.map(para).join("") + PS.badges(s.badges));
  }), V.timeline);

  /* ---------- Chapter: layers ---------- */
  $("layers-intro").textContent = D.layersIntro;
  var layerSteps = D.layers.map(function (L, i) {
    return step("Layer " + (i + 1) + ": " + L.name,
      para(L.text) + list(L.elements) + '<p class="fine"><strong>Examples.</strong> ' + L.examples + "</p>");
  });
  layerSteps.push(step("Context: " + D.layerContext.name, para(D.layerContext.text) + list(D.layerContext.elements)));
  PS.scrolly("sc-layers", layerSteps, V.layers);

  /* ---------- Chapter: evidence archive ---------- */
  PS.scrolly("sc-sources", D.sources.map(function (s) {
    var limits = s.limits.length
      ? "<p><strong>What it cannot show</strong></p>" + list(s.limits)
      : '<p class="fine">' + s.limitsNote + "</p>";
    return step("Source " + s.id + ": " + s.title,
      facts([["Date", s.date], ["Type", s.type], ["Association", s.place]]) +
      para(s.summary) +
      "<p><strong>What it can show</strong></p>" + list(s.establishes) + limits +
      '<p class="fine"><strong>Relevant processes.</strong> ' + s.processes + "<br><strong>Narrative tags.</strong> " + s.tags + "</p>" +
      links(s.refs));
  }), V.source);

  /* ---------- Chapter: claims ---------- */
  $("claims-intro").textContent = D.claimsIntro;
  PS.scrolly("sc-claims", D.claims.map(function (c) {
    var names = c.sources.map(function (id) { return PS.sourceName(id).short; }).join("; ");
    return step("Claim " + c.id + ": " + c.title,
      PS.badges([c.cls]) +
      facts([
        ["The claim", c.claim],
        c.variations ? ["Variations", c.variations] : null,
        c.evidence ? ["Evidence", c.evidence] : null,
        c.actors ? ["Who repeats or holds it", c.actors] : null,
        c.period ? ["Period referenced", c.period] : null,
        c.date ? ["Date of the claim", c.date] : null,
        ["Supported by", names],
        ["Evidence status", c.status],
        ["Why it matters", c.significance],
        c.limitation ? ["Limitation", c.limitation] : null
      ]));
  }), V.claims);

  /* ---------- Chapter: who takes part ---------- */
  $("actors-intro").textContent = D.actorsIntro;
  $("actors-diagram").appendChild(PS.placeholder(D.placeholders.actors).el);
  $("actors-diagram").appendChild(PS.el("p", "fine", "<strong>Relationships to show.</strong> " + D.actorsRelations + "."));

  function actorRows(role) {
    return D.actors.filter(function (a) { return a.role === role; }).map(function (a) {
      return "<tr><th scope=\"row\">" + a.name + "</th><td>" + a.type + "</td><td>" + a.action + "</td><td>" + a.when + "</td></tr>";
    }).join("");
  }
  $("actors-table").innerHTML =
    "<thead><tr><th>Actor</th><th>Type</th><th>Action or relationship</th><th>Date or period</th></tr></thead>" +
    '<tbody><tr class="group"><th colspan="4">Actors who help construct culinary heritage</th></tr>' + actorRows("participant") + "</tbody>" +
    '<tbody><tr class="group"><th colspan="4">Scholars and commentators who analyze it</th></tr>' + actorRows("analyst") + "</tbody>";

  $("processes").innerHTML = D.processes.map(function (p) {
    return "<div><h5>" + p.name + "</h5><p>" + p.text + "</p></div>";
  }).join("");

  /* ---------- Step 2 text ---------- */
  $("build-intro").innerHTML = D.buildIntro.map(para).join("");

  /* ---------- Step 3: compare ---------- */
  $("compare-intro").textContent = D.compareIntro;
  PS.scrolly("sc-compare", D.narratives.map(function (n) {
    return step("Narrative " + n.id + ": " + n.title,
      para("<strong>Central emphasis.</strong> " + n.emphasis) +
      '<blockquote class="example">' + n.example + "</blockquote>" +
      "<p><strong>What it foregrounds</strong></p>" + list(n.foregrounds) +
      "<p><strong>What it may marginalize</strong></p>" + list(n.marginalizes) +
      '<p class="caution"><strong>Historical caution.</strong> ' + n.caution + "</p>");
  }), V.overlap);

  /* ---------- Step 4: reflect ---------- */
  $("reflect-intro").textContent = D.reflectIntro;
  $("reflect-questions").innerHTML = D.reflectQuestions.map(function (q) { return "<li>" + q + "</li>"; }).join("");
  $("objective").innerHTML = D.objective.map(para).join("");

  /* ---------- Bibliography ---------- */
  function biblio(items) {
    return "<ul class=\"refs\">" + items.map(function (b) {
      return "<li>" + b.text + (b.note ? " <span class=\"fine\">" + b.note + "</span>" : "") +
        (b.url ? ' <a href="' + b.url + '" target="_blank" rel="noopener">Link</a>' : "") + "</li>";
    }).join("") + "</ul>";
  }
  var srcRefs = [];
  D.sources.forEach(function (s) { s.refs.forEach(function (r) { if (!srcRefs.some(function (x) { return x.label === r.label; })) srcRefs.push(r); }); });
  $("biblio-out").innerHTML =
    "<h3>Sources in the evidence archive</h3>" +
    "<ul class=\"refs\">" + srcRefs.map(function (r) {
      return "<li>" + r.label + (r.url ? ' <a href="' + r.url + '" target="_blank" rel="noopener">Link</a>' : "") + "</li>";
    }).join("") + "</ul>" +
    "<h3>Scholarship on Trieste and Presnitz</h3>" + biblio(D.bibliography.direct) +
    "<h3>Theory of food, heritage, tradition, and memory</h3>" + biblio(D.bibliography.theory) +
    '<p class="fine">' + D.bibliography.theoryNote + "</p>";

  /* ---------- Build, compare, reflect interaction ---------- */
  PS.initTradition();

  /* ---------- Top bar: progress line and current section ---------- */
  var progress = $("progress");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (h > 0 ? PS.clamp(window.scrollY / h, 0, 1) : 0) + ")";
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (a) {
        var on = a.dataset.nav === e.target.id;
        a.classList.toggle("is-current", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["explore", "build", "compare", "reflect", "sources"].forEach(function (id) { sectionObserver.observe($(id)); });
})();
