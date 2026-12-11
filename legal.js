// Rechtliche Seiten: Sprachwahl und Zurück-Link. Kein Tracking, keine fremden Skripte.
(function () {
  "use strict";

  // ---------- Sprache ----------
  // Gleiche Wahl wie in der App (localStorage "standpunkt.v1"), sonst Gerätesprache
  var lang = "de";
  try {
    var st = JSON.parse(localStorage.getItem("standpunkt.v1") || "{}") || {};
    lang = st.lang === "en" || st.lang === "de" ? st.lang : (/^de\b/i.test(navigator.language || "") ? "de" : "en");
  } catch (e) {}
  if (/#en\b/.test(location.hash)) lang = "en";
  if (/#de\b/.test(location.hash)) lang = "de";

  function show(l) {
    lang = l;
    document.documentElement.lang = l;
    var parts = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < parts.length; i++) parts[i].hidden = parts[i].getAttribute("data-lang") !== l;
    var btns = document.querySelectorAll(".langs button");
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute("aria-pressed", String(btns[j].getAttribute("data-set") === l));
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.getAttribute("content");
  }
  var langBtns = document.querySelectorAll(".langs button");
  for (var k = 0; k < langBtns.length; k++) {
    langBtns[k].addEventListener("click", function () { show(this.getAttribute("data-set")); });
  }
  show(lang);

  // Zurück: kam man aus der App (gleiche Herkunft), im Verlauf zurück, sonst normal zur Startseite
  var back = document.querySelectorAll(".back");
  for (var b = 0; b < back.length; b++) {
    back[b].addEventListener("click", function (e) {
      var ref = document.referrer || "";
      if (history.length > 1 && ref.indexOf(location.origin) === 0) { e.preventDefault(); history.back(); }
    });
  }

})();
