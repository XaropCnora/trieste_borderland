/* ==========================================================================
   The sticky graphics. Each one is a function (frame, root) that builds its
   own DOM once and returns { update(stepIndex) }. Changing a class or a CSS
   variable inside update() lets the CSS animate the change smoothly.

   photo      zooms the photograph             (chapter: the pastry)
   places     map placeholder + place chips    (chapter: places)
   timeline   list of events, group highlighted (chapter: timeline)
   layers     stacked bands                    (chapter: layers of meaning)
   source     placeholder for the source image (chapter: evidence archive)
   claims     which sources support a claim    (chapter: claims)
   overlap    your cards vs a narrative        (step 3: compare)
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PRESNITZ;
  var PS = window.PS;
  var V = PS.visuals = {};

  /* ---------- photo: zoom and pan, plus a spiral that draws with the scroll ---------- */
  V.photo = function (frame, root) {
    frame.classList.add("frame-photo");
    frame.innerHTML =
      '<img src="images/presnitz.jpg" alt="Two spiral presnitz pastries on a blue and white plate">' +
      '<div class="graphic-label"><span class="gl-count"></span><span class="gl-caption"></span></div>' +
      '<svg class="spiral" viewBox="0 0 100 100" aria-hidden="true"><path class="spiral-bg"></path><path class="spiral-line"></path></svg>';

    var img = frame.querySelector("img");
    var count = frame.querySelector(".gl-count");
    var caption = frame.querySelector(".gl-caption");
    var bg = frame.querySelector(".spiral-bg");
    var line = frame.querySelector(".spiral-line");

    // An Archimedean spiral as an SVG path
    var turns = 2.5, maxT = turns * 2 * Math.PI, d = "";
    for (var t = 0; t <= maxT; t += 0.1) {
      var r = 3 + 42 * (t / maxT);
      d += (t === 0 ? "M" : "L") + (50 + r * Math.cos(t)).toFixed(2) + " " + (50 + r * Math.sin(t)).toFixed(2) + " ";
    }
    bg.setAttribute("d", d);
    line.setAttribute("d", d);
    var len = line.getTotalLength();
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;

    function progress() {
      var rect = root.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var p = total > 0 ? PS.clamp(-rect.top / total, 0, 1) : 0;
      line.style.strokeDashoffset = len * (1 - p);
    }
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; progress(); });
    }, { passive: true });
    progress();

    return {
      update: function (i) {
        var s = D.pastrySteps[i];
        img.style.setProperty("--zoom", s.zoom);
        img.style.setProperty("--x", s.x + "%");
        img.style.setProperty("--y", s.y + "%");
        count.textContent = PS.pad2(i + 1) + " / " + PS.pad2(D.pastrySteps.length);
        caption.textContent = s.caption;
      }
    };
  };

  /* ---------- places: a map placeholder with a chip per context ---------- */
  V.places = function (frame) {
    frame.classList.add("frame-places");
    var ph = PS.placeholder(D.placeholders.map);
    var list = PS.el("ul", "chips");
    D.places.forEach(function (p) { list.appendChild(PS.el("li", "chip", p.short)); });
    frame.appendChild(ph.el);
    frame.appendChild(list);
    var chips = Array.prototype.slice.call(list.children);
    return {
      update: function (i) { chips.forEach(function (c, k) { c.classList.toggle("is-active", k === i); }); }
    };
  };

  /* ---------- timeline: all events listed, the current group stays bright ---------- */
  V.timeline = function (frame) {
    frame.classList.add("frame-timeline");
    var wrap = PS.el("div", "tl-wrap");
    var ol = PS.el("ol", "tl");
    D.chronology.forEach(function (ev) {
      var c = D.classes[ev.cls];
      ol.appendChild(PS.el("li", "tl-row",
        '<span class="tl-year">' + ev.year + "</span>" +
        '<span class="tl-mark ' + c.family + '" aria-hidden="true"></span>' +
        '<span class="tl-text">' + ev.short + '<span class="sr-only">. ' + c.label + "</span></span>"));
    });
    wrap.appendChild(ol);
    frame.appendChild(wrap);

    var legend = PS.el("ul", "tl-legend");
    ["documented", "interpretation", "narrative", "unverified", "context"].forEach(function (f) {
      legend.appendChild(PS.el("li", "", '<span class="tl-mark ' + f + '" aria-hidden="true"></span>' + D.families[f].label));
    });
    frame.appendChild(legend);

    var rows = Array.prototype.slice.call(ol.children);
    var last = 0;

    function update(i) {
      last = i;
      var first = null, end = null;
      rows.forEach(function (row, k) {
        var on = D.chronology[k].group === i;
        row.classList.toggle("is-active", on);
        if (on) { if (!first) first = row; end = row; }
      });
      // If the list is taller than the frame, slide it so the active rows are centred
      var viewH = wrap.clientHeight, total = ol.scrollHeight;
      var mid = (first.offsetTop + end.offsetTop + end.offsetHeight) / 2;
      var shift = PS.clamp(mid - viewH / 2, 0, Math.max(0, total - viewH));
      ol.style.transform = "translateY(" + (-shift) + "px)";
    }
    window.addEventListener("resize", function () { update(last); });
    return { update: update };
  };

  /* ---------- layers: stacked bands inside a dashed "context" frame ---------- */
  V.layers = function (frame) {
    frame.classList.add("frame-layers");
    var ctx = PS.el("div", "strata-frame",
      '<p class="strata-ctx">Context: ' + D.layerContext.name + "</p>");
    var bands = [];
    // Layer 1 sits at the bottom as the material base, so build top-down in reverse
    for (var k = D.layers.length - 1; k >= 0; k--) {
      var L = D.layers[k];
      var b = PS.el("div", "band",
        '<span class="band-no">Layer ' + (k + 1) + '</span><span class="band-name">' + L.name + '</span><span class="band-sub">' + L.band + "</span>");
      b.dataset.i = k;
      bands.push(b);
      ctx.appendChild(b);
    }
    frame.appendChild(ctx);
    return {
      update: function (i) {
        bands.forEach(function (b) { b.classList.toggle("is-active", Number(b.dataset.i) === i); });
        ctx.classList.toggle("is-active", i === D.layers.length);
      }
    };
  };

  /* ---------- source: a placeholder for the source's own image ---------- */
  V.source = function (frame) {
    frame.classList.add("frame-source");
    var head = PS.el("div", "src-head");
    var ph = PS.placeholder(D.sources[0].visual);
    var foot = PS.el("p", "src-foot");
    frame.appendChild(head);
    frame.appendChild(ph.el);
    frame.appendChild(foot);
    return {
      update: function (i) {
        var s = D.sources[i];
        head.innerHTML = '<span class="src-no">Source ' + s.id + " of " + D.sources.length + "</span>" + PS.badge(s.cls, s.statusLabel);
        ph.set(s.visual);
        foot.innerHTML = "<strong>" + s.short + "</strong> " + s.type;
      }
    };
  };

  /* ---------- claims: which of the eight sources support the current claim ---------- */
  V.claims = function (frame) {
    frame.classList.add("frame-claims");
    var title = PS.el("h4", "", "");
    var grid = PS.el("ul", "src-grid");
    D.sources.forEach(function (s) {
      grid.appendChild(PS.el("li", "src-chip",
        '<span class="src-chip-no">' + s.id + '</span><span>' + s.short + '</span><span class="sr-only"></span>'));
    });
    var quote = PS.el("p", "claim-quote");
    var status = PS.el("div", "claim-status");
    frame.appendChild(title);
    frame.appendChild(grid);
    frame.appendChild(quote);
    frame.appendChild(status);
    var chips = Array.prototype.slice.call(grid.children);
    return {
      update: function (i) {
        var c = D.claims[i];
        title.textContent = "Claim " + c.id + " rests on " + (c.sources.length === 1 ? "one source" : c.sources.length + " sources");
        chips.forEach(function (chip, k) {
          var on = c.sources.indexOf(D.sources[k].id) > -1;
          chip.classList.toggle("is-support", on);
          chip.querySelector(".sr-only").textContent = on ? "Supports this claim" : "Does not support this claim";
        });
        quote.textContent = c.claim;
        status.innerHTML = PS.badge(c.cls) + "<p>" + c.status + "</p>";
      }
    };
  };

  /* ---------- overlap: your chosen cards against one narrative ---------- */
  V.overlap = function (frame) {
    frame.classList.add("frame-overlap");
    var summary = PS.el("p", "ov-summary");
    var grid = PS.el("ul", "ov-grid");
    D.cards.forEach(function (c) {
      grid.appendChild(PS.el("li", "ov-chip", "<small>" + c.id.replace("PRES-", "") + "</small><span class=\"ov-t\">" + c.title + "</span>"));
    });
    var legend = PS.el("ul", "ov-legend");
    frame.appendChild(summary);
    frame.appendChild(grid);
    frame.appendChild(legend);

    var chips = Array.prototype.slice.call(grid.children);
    var idx = 0;

    function render() {
      var n = D.narratives[idx];
      var mine = PS.state.generated;
      var shared = 0, yoursOnly = 0;
      chips.forEach(function (chip, k) {
        var id = D.cards[k].id;
        var inN = n.cards.indexOf(id) > -1;
        var inMine = !!mine && mine.indexOf(id) > -1;
        if (inN && inMine) shared++;
        if (!inN && inMine) yoursOnly++;
        chip.className = "ov-chip" + (inN && inMine ? " is-shared" : inMine ? " is-yours" : inN ? " is-theirs" : "");
      });
      if (mine) {
        summary.innerHTML = "<strong>Narrative " + n.id + "</strong> uses " + n.cards.length + " cards. " +
          (shared ? "You chose " + shared + " of them" : "You chose none of them") +
          (yoursOnly ? ", plus " + yoursOnly + (yoursOnly === 1 ? " card" : " cards") + " it does not use." : ".");
        legend.innerHTML =
          '<li><span class="sw is-shared"></span>In both</li>' +
          '<li><span class="sw is-yours"></span>Yours only</li>' +
          '<li><span class="sw is-theirs"></span>Narrative only</li>' +
          '<li><span class="sw"></span>Neither</li>';
      } else {
        summary.innerHTML = "<strong>Narrative " + n.id + "</strong> uses " + n.cards.length +
          ' of the ' + D.cards.length + ' cards. <a href="#build">Build your own narrative</a> to see how yours compares.';
        legend.innerHTML = '<li><span class="sw is-theirs"></span>Used by this narrative</li><li><span class="sw"></span>Not used</li>';
      }
    }
    document.addEventListener("ps:generated", render);
    return { update: function (i) { idx = i; render(); } };
  };
})();
