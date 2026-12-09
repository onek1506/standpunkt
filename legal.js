// Rechtliche Seiten: Sprachwahl und Kontaktformular. Kein Tracking, keine fremden Skripte.
(function () {
  "use strict";

  // ---------- Kontaktformular: Einstellungen ----------
  // Access Key von web3forms.com (wird beim Anlegen an die Empfänger-E-Mail geschickt).
  // Der Schlüssel ist bewusst öffentlich; im Web3Forms-Dashboard die erlaubte Domain eintragen.
  var FORM = {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "", // ⚠️ hier eintragen, sonst zeigt die Seite stattdessen die E-Mail-Adresse
  };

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

  // ---------- Kontaktformular ----------
  var forms = document.querySelectorAll("form[data-contact]");
  for (var f = 0; f < forms.length; f++) setup(forms[f]);

  function setup(form) {
    var l = form.closest("[data-lang]").getAttribute("data-lang");
    var T = l === "en"
      ? { sending: "Sending …", ok: "Thanks! Your message has been sent.", err: "Sending failed. Please try again or write an email.", off: "The form is not active yet. Please write an email instead.", invalid: "Please enter a valid email address and a message." }
      : { sending: "Wird gesendet …", ok: "Danke! Deine Nachricht ist angekommen.", err: "Senden hat nicht geklappt. Bitte nochmal versuchen oder eine E-Mail schreiben.", off: "Das Formular ist noch nicht aktiv. Bitte schreib stattdessen eine E-Mail.", invalid: "Bitte gib eine gültige E-Mail-Adresse und eine Nachricht ein." };
    var status = form.querySelector(".status");
    var btn = form.querySelector(".send");
    var say = function (msg, cls) { status.textContent = msg; status.className = "status" + (cls ? " " + cls : ""); };

    if (!FORM.accessKey) { btn.disabled = true; say(T.off, "err"); return; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim().slice(0, 80);
      var email = form.elements.email.value.trim().slice(0, 120);
      var msg = form.elements.message.value.trim().slice(0, 3000);
      if (form.elements.botcheck.checked) return; // Spam-Falle: Menschen sehen das Feld nicht
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 5) { say(T.invalid, "err"); return; }
      btn.disabled = true; say(T.sending);
      fetch(FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        referrerPolicy: "no-referrer",
        body: JSON.stringify({
          access_key: FORM.accessKey,
          subject: "Standpunkt: Nachricht über das Kontaktformular",
          from_name: "Standpunkt Kontaktformular",
          name: name || "-",
          email: email,
          message: msg,
          botcheck: false,
        }),
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success !== false; }); })
        .then(function (ok) {
          if (ok) { form.reset(); say(T.ok, "ok"); } else { say(T.err, "err"); }
          btn.disabled = false;
        }, function () { say(T.err, "err"); btn.disabled = false; });
    });
  }
})();
