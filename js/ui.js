/* ==========================================================================
   Small shared helpers: building elements, evidence badges, and the
   placeholder box that turns into a real image once you add the file.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PRESNITZ;
  var PS = window.PS = window.PS || {};

  PS.clamp = function (n, min, max) { return Math.min(max, Math.max(min, n)); };
  PS.pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

  /* Create an element: PS.el("div", "class names", "<b>inner html</b>") */
  PS.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* Evidence badge. `cls` is a key of D.classes. The style comes from the
     class's family (documented, interpretation, narrative, unverified, context).
     Pass `label` to override the text. */
  PS.badge = function (cls, label, small) {
    var c = D.classes[cls];
    return '<span class="badge ' + c.family + (small ? " sm" : "") + '" title="' + c.def + '">' + (label || c.label) + "</span>";
  };

  PS.badges = function (list) {
    return '<p class="badges">' + list.map(function (k) { return PS.badge(k); }).join(" ") + "</p>";
  };

  PS.sourceName = function (id) {
    for (var i = 0; i < D.sources.length; i++) if (D.sources[i].id === id) return D.sources[i];
    return null;
  };

  /* ----- Placeholder -----
     Shows a labelled box saying what image or chart belongs here. If a file
     named `spec.file` + .jpg/.png/.webp/.svg exists, the image replaces the
     box automatically. So to fill a placeholder, just save the image with the
     name shown in the box. */
  var EXTS = ["jpg", "png", "webp", "svg", "jpeg"];

  PS.placeholder = function (spec, compact) {
    var root = PS.el("div", "ph" + (compact ? " ph-compact" : ""));
    root.innerHTML =
      '<img class="ph-img" alt="" hidden>' +
      '<div class="ph-body"><span class="ph-kind"></span><strong class="ph-title"></strong>' +
      '<span class="ph-hint"></span><code class="ph-file"></code></div>';
    var img = root.querySelector(".ph-img");
    var token = 0;

    function set(s) {
      var mine = ++token;
      root.classList.remove("has-image");
      img.hidden = true;
      img.removeAttribute("src");
      root.querySelector(".ph-kind").textContent = (compact ? "" : s.kind + " placeholder");
      root.querySelector(".ph-title").textContent = compact ? "" : s.title;
      root.querySelector(".ph-hint").textContent = compact ? "Image" : s.hint;
      root.querySelector(".ph-file").textContent = compact ? "" : s.file + ".jpg (or .png, .webp, .svg)";
      img.alt = s.alt || s.title;

      var k = 0;
      (function tryNext() {
        if (mine !== token || k >= EXTS.length) return;
        var probe = new Image();
        probe.onload = function () {
          if (mine !== token) return;
          img.src = probe.src;
          img.hidden = false;
          root.classList.add("has-image");
        };
        probe.onerror = function () { k++; tryNext(); };
        probe.src = s.file + "." + EXTS[k];
      })();
    }

    set(spec);
    return { el: root, set: set };
  };
})();
