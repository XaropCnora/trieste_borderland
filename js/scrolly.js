/* ==========================================================================
   The scrollytelling engine. This is the whole trick, and it is short:

   1. The HTML has a sticky "graphic" on one side and a column of "steps".
   2. An IntersectionObserver watches a thin line across the middle of the
      screen. Whichever step crosses that line becomes the active step.
   3. We tell the graphic which step is active, and it updates itself.

   Each chapter calls PS.scrolly(id, stepsHtml, makeVisual):
     id          the id of the .scrolly section in index.html
     stepsHtml   an array of html strings, one per step
     makeVisual  a function (frame, root) that builds the sticky graphic and
                 returns { update(stepIndex) }. The ones we use are in
                 visuals.js.
   ========================================================================== */
(function () {
  "use strict";
  var PS = window.PS;

  PS.scrolly = function (id, stepsHtml, makeVisual) {
    var root = document.getElementById(id);
    var frame = root.querySelector(".graphic-frame");
    var stepsEl = root.querySelector(".steps");

    stepsHtml.forEach(function (html, i) {
      var s = PS.el("div", "step", '<div class="step-card">' + html + "</div>");
      s.dataset.i = i;
      stepsEl.appendChild(s);
    });

    var visual = makeVisual(frame, root);
    var steps = Array.prototype.slice.call(stepsEl.children);
    var current = -1;

    function activate(i) {
      if (i === current) return;
      current = i;
      steps.forEach(function (el, idx) { el.classList.toggle("is-active", idx === i); });
      visual.update(i);
    }

    // rootMargin shrinks the "viewport" to a line across the middle.
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) activate(steps.indexOf(entry.target));
      });
    }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });
    steps.forEach(function (s) { observer.observe(s); });

    activate(0);
    return { root: root, visual: visual, activate: activate };
  };
})();
