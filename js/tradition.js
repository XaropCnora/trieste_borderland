/* ==========================================================================
   Steps 2, 3 and 4: Build, Compare, Reflect.

   The visitor picks evidence cards. When they press "Generate my narrative"
   we store the picked ids in PS.state.generated and fire a "ps:generated"
   event. The compare graphic and the reflect summary listen for it and redraw.
   Nothing here changes the evidence: a narrative is only a selection.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PRESNITZ;
  var PS = window.PS;

  PS.state = { selected: {}, generated: null };

  function cardById(id) {
    for (var i = 0; i < D.cards.length; i++) if (D.cards[i].id === id) return D.cards[i];
    return null;
  }
  function sourcesText(c) {
    var names = c.sources.map(function (id) { return PS.sourceName(id).short; });
    if (c.sourceNote) names.push(c.sourceNote);
    return names.length ? names.join("; ") : "none yet";
  }

  /* ---------- What does a set of cards add up to? ---------- */
  PS.analyse = function (ids) {
    var cards = ids.map(cardById);
    var fam = { documented: 0, interpretation: 0, narrative: 0, unverified: 0 };
    var used = {}, tags = {}, eras = {}, actors = [], verify = [];

    cards.forEach(function (c) {
      fam[D.classes[c.cls].family]++;
      c.sources.forEach(function (sid) { used[sid] = true; });
      c.tags.forEach(function (t) { tags[t] = true; });
      if (c.verify) verify.push(c);
    });
    Object.keys(used).forEach(function (sid) {
      var s = PS.sourceName(Number(sid));
      s.eras.forEach(function (e) { eras[e] = (eras[e] || 0) + 1; });
      s.actors.forEach(function (a) { if (actors.indexOf(a) < 0) actors.push(a); });
    });

    var allTags = [];
    D.cards.forEach(function (c) { c.tags.forEach(function (t) { if (allTags.indexOf(t) < 0) allTags.push(t); }); });

    return {
      cards: cards, families: fam, usedSources: used, tags: Object.keys(tags), eras: eras,
      actors: actors, verify: verify,
      leftOutTags: allTags.filter(function (t) { return !tags[t]; })
    };
  };

  /* Narratives closest to the generated one (by overlap of cards) */
  PS.closest = function () {
    var mine = PS.state.generated;
    if (!mine) return [];
    var best = -1, result = [];
    D.narratives.forEach(function (n) {
      var shared = n.cards.filter(function (id) { return mine.indexOf(id) > -1; }).length;
      var score = shared / (n.cards.length + mine.length - shared);
      if (score > best + 1e-9) { best = score; result = [{ n: n, shared: shared }]; }
      else if (Math.abs(score - best) < 1e-9) result.push({ n: n, shared: shared });
    });
    return result;
  };

  /* ---------- Step 2: the card picker ---------- */
  function renderBuild() {
    var mount = document.getElementById("build-ui");
    var wrap = PS.el("div", "wrap");
    var list = PS.el("ul", "cards");
    var inputs = {};

    D.cards.forEach(function (c) {
      var li = PS.el("li", "card");
      var label = PS.el("label", "card-main");
      var input = PS.el("input", "card-check");
      input.type = "checkbox";
      input.value = c.id;
      inputs[c.id] = input;

      var thumb = PS.placeholder({ kind: "Image", title: c.title, hint: "", file: "images/cards/" + c.id }, true);
      var verify = (c.verify && D.classes[c.cls].family !== "unverified")
        ? ' <span class="badge unverified" title="Further verification or research is needed">Needs verification</span>' : "";
      var body = PS.el("span", "card-body",
        '<span class="card-id">' + c.id + "</span>" +
        '<strong class="card-title">' + c.title + "</strong>" +
        '<span class="card-desc">' + c.desc + "</span>" +
        '<span class="card-badges">' + PS.badge(c.cls, c.typeLabel) + verify + "</span>" +
        '<span class="card-tags">' + c.tags.join(", ") + "</span>");
      var tick = PS.el("span", "card-tick");
      tick.setAttribute("aria-hidden", "true");

      label.appendChild(input);
      label.appendChild(thumb.el);
      label.appendChild(body);
      label.appendChild(tick);

      var more = PS.el("details", "card-more",
        "<summary>Sources and limits</summary>" +
        "<p><strong>Sources:</strong> " + sourcesText(c) + "</p>" +
        "<p><strong>Can show:</strong> " + c.establishes + "</p>" +
        "<p><strong>Cannot show:</strong> " + c.limits + "</p>");

      li.appendChild(label);
      li.appendChild(more);
      list.appendChild(li);

      input.addEventListener("change", function () {
        PS.state.selected[c.id] = input.checked;
        li.classList.toggle("is-selected", input.checked);
        refreshBar();
      });
    });
    wrap.appendChild(list);

    var bar = PS.el("div", "build-bar",
      '<p class="bar-count" aria-live="polite"></p>' +
      '<p class="bar-error" role="alert" hidden></p>' +
      '<button type="button" class="btn btn-ghost" id="clear-cards">Clear selection</button>' +
      '<button type="button" class="btn" id="generate">Generate my narrative</button>');

    mount.appendChild(wrap);
    mount.appendChild(bar);

    var count = bar.querySelector(".bar-count");
    var error = bar.querySelector(".bar-error");

    function chosen() { return D.cards.filter(function (c) { return PS.state.selected[c.id]; }).map(function (c) { return c.id; }); }
    function refreshBar() {
      var n = chosen().length;
      count.textContent = n + " of " + D.cards.length + " cards selected";
      error.hidden = true;
    }
    refreshBar();

    bar.querySelector("#clear-cards").addEventListener("click", function () {
      D.cards.forEach(function (c) { inputs[c.id].checked = false; inputs[c.id].dispatchEvent(new Event("change")); });
    });
    bar.querySelector("#generate").addEventListener("click", function () {
      var ids = chosen();
      if (!ids.length) {
        error.textContent = "Select at least one card to build a narrative.";
        error.hidden = false;
        return;
      }
      PS.state.generated = ids;
      renderNarrative();
      document.dispatchEvent(new CustomEvent("ps:generated"));
      var out = document.getElementById("narrative-out");
      out.scrollIntoView({ behavior: "smooth", block: "start" });
      out.focus({ preventScroll: true });
    });
  }

  /* The narrative reuses each card's own description, so nothing is invented.
     Each sentence keeps its evidence label. */
  function renderNarrative() {
    var out = document.getElementById("narrative-out");
    var ids = PS.state.generated;
    var a = PS.analyse(ids);
    var sentences = a.cards.map(function (c) {
      return '<span class="stmt">' + c.desc + " " + PS.badge(c.cls, c.typeLabel, true) + "</span>";
    }).join(" ");
    var flagged = a.families.narrative + a.families.unverified;

    out.innerHTML =
      '<article class="narr"><h3>Your narrative</h3>' +
      '<p class="narr-text">Presnitz is a traditional pastry associated with Trieste and the northeastern Adriatic borderlands. ' + sentences + "</p>" +
      (flagged
        ? '<p class="narr-note">' + flagged + (flagged === 1 ? " statement is" : " statements are") +
          " a retold story or an unverified reference. They appear as they circulate, not as established facts.</p>"
        : "") +
      '<p class="narr-actions"><a class="btn" href="#compare">Compare with other narratives</a> ' +
      '<a class="btn btn-ghost" href="#reflect">Reflect on your choices</a></p></article>';
  }

  /* ---------- Step 3: a line above the compare graphic ---------- */
  function renderClosest() {
    var el = document.getElementById("compare-closest");
    var c = PS.closest();
    if (!c.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = "Your narrative is closest to " + c.map(function (r) {
      return "<strong>Narrative " + r.n.id + "</strong>: " + r.n.title + " (" + r.shared + " of your cards in common)";
    }).join(" and ") + ".";
  }

  /* ---------- Step 4: what your choices add up to ---------- */
  var ERA_ORDER = ["Nineteenth century", "Twentieth century", "Twenty-first century"];

  function renderReflect() {
    var out = document.getElementById("reflect-out");
    var ids = PS.state.generated;
    if (!ids) {
      out.innerHTML =
        '<div class="empty"><h3>Your summary appears here</h3>' +
        "<p>Build a narrative first. This space then shows which sources you used, which associations you emphasized or left out, and what is still unresolved.</p>" +
        '<a class="btn" href="#build">Go to Build</a></div>';
      return;
    }
    var a = PS.analyse(ids);
    var total = ids.length;
    var flagged = a.families.narrative + a.families.unverified;

    // 1. Evidence mix
    var famKeys = ["documented", "interpretation", "narrative", "unverified"];
    var segs = famKeys.filter(function (k) { return a.families[k] > 0; }).map(function (k) {
      return '<span class="seg ' + k + '" style="flex:' + a.families[k] + '"></span>';
    }).join("");
    var mixList = famKeys.map(function (k) {
      return '<li><span class="sw seg ' + k + '"></span>' + D.families[k].label + ": <strong>" + a.families[k] + "</strong></li>";
    }).join("");
    var mixSentence = flagged
      ? flagged + " of your " + total + " " + (total === 1 ? "statement is" : "statements are") + " retold stories or unverified references, not established facts."
      : "None of your statements is a retold story or an unverified reference.";

    // 2. Sources
    var srcList = D.sources.map(function (s) {
      var on = a.usedSources[s.id];
      return '<li class="' + (on ? "used" : "omitted") + '"><span class="sr-only">' + (on ? "Used: " : "Not used: ") + "</span>" + s.short + "</li>";
    }).join("");

    // 3 and 4. Associations
    function chips(list, cls) { return list.length ? '<ul class="tagrow">' + list.map(function (t) { return '<li class="' + cls + '">' + t + "</li>"; }).join("") + "</ul>" : "<p>None.</p>"; }

    // 5. Actors
    var actorList = a.actors.length ? "<ul>" + a.actors.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "<p>No identified sources yet.</p>";

    // 6. Periods
    var maxEra = 1;
    ERA_ORDER.forEach(function (e) { if ((a.eras[e] || 0) > maxEra) maxEra = a.eras[e]; });
    var eraList = ERA_ORDER.map(function (e) {
      var n = a.eras[e] || 0;
      return '<li><span class="era-name">' + e + '</span><span class="era-bar"><span style="width:' + (n / maxEra * 100) + '%"></span></span><span class="era-n">' + n + (n === 1 ? " source" : " sources") + "</span></li>";
    }).join("");

    // 7. Unresolved
    var unresolved = a.verify.length
      ? "<ul>" + a.verify.map(function (c) { return "<li><strong>" + c.title + ".</strong> " + c.limits + "</li>"; }).join("") + "</ul>"
      : "<p>None of the cards you chose is marked as needing verification.</p>";

    var closest = PS.closest().map(function (r) { return "Narrative " + r.n.id; }).join(" and ");

    out.innerHTML =
      '<p class="reflect-lead">You chose <strong>' + total + " of " + D.cards.length + "</strong> cards. Your narrative is closest to <strong>" + closest + '</strong>. <a href="#compare">See the comparison</a>.</p>' +
      '<div class="reflect-grid">' +
        '<section class="panel"><h4>Evidence behind your statements</h4><div class="bar">' + segs + "</div><ul class=\"mix\">" + mixList + "</ul><p>" + mixSentence + "</p></section>" +
        '<section class="panel"><h4>Sources you used and left out</h4><ul class="srclist">' + srcList + "</ul></section>" +
        '<section class="panel"><h4>Associations you emphasized</h4>' + chips(a.tags, "on") + "</section>" +
        '<section class="panel"><h4>Associations you left out</h4>' + chips(a.leftOutTags, "off") + "</section>" +
        '<section class="panel"><h4>Actors in the foreground</h4>' + actorList + "</section>" +
        '<section class="panel"><h4>When your sources were written</h4><ul class="eras">' + eraList + "</ul></section>" +
        '<section class="panel wide"><h4>Still unresolved in your narrative</h4>' + unresolved + "</section>" +
      "</div>";
  }

  /* ---------- Go ---------- */
  PS.initTradition = function () {
    renderBuild();
    renderReflect();
    renderClosest();
    document.addEventListener("ps:generated", function () { renderReflect(); renderClosest(); });
  };
})();
