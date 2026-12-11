(() => {
  "use strict";

  const $app = document.getElementById("app");
  const $toast = document.getElementById("toast");
  const KEY = "standpunkt.v1";
  const LOG_MAX = 1000; // Protokoll begrenzen, damit der Speicher nie vollläuft

  // ---------- Sprache ----------
  // Gewählte Sprache steht im Speicher. Ohne Wahl: Deutsch auf deutschen Geräten, sonst Englisch.
  const LANG = (() => {
    let want = null;
    try { want = (JSON.parse(localStorage.getItem(KEY) || "{}") || {}).lang; } catch (e) {}
    if (want !== "de" && want !== "en") want = /^de\b/i.test(navigator.language || "") ? "de" : "en";
    return want === "en" && window.DECK_EN ? "en" : "de";
  })();
  const L = (de, en) => (LANG === "en" ? en : de);
  document.documentElement.lang = LANG;
  const DECK = LANG === "en" ? window.DECK_EN : { CATEGORIES: window.CATEGORIES, DEPTHS: window.DEPTHS, CARDS: window.CARDS, EXITS: window.EXITS };
  const CARDS = DECK.CARDS, CATS = DECK.CATEGORIES, DEPTHS = DECK.DEPTHS, EXITS = DECK.EXITS;

  // ---------- Speicher ----------
  const DEFAULTS = {
    lang: LANG,
    players: ["", "", "", ""],
    cats: Object.keys(CATS),
    depths: [1, 2, 3],
    played: [],
    log: [],
    hideInstall: false,
    onboarded: false,
    tips: {},
    customs: [],
    knownCats: [],
  };
  // Gespeicherten Daten nie blind vertrauen: Typ, Wertebereich und Länge prüfen.
  // (Auf github.io teilen sich alle Seiten eines Kontos denselben Speicherbereich.)
  const arr = (v) => (Array.isArray(v) ? v : []);
  const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
  const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : lo; };
  const DEFAULT_NAME = /^(Spieler|Player) \d+$/;
  const store = (() => {
    let raw = {};
    try { raw = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) raw = {};
    const s = Object.assign({}, DEFAULTS, raw);
    s.lang = LANG;
    s.players = arr(s.players).slice(0, 10).map((p) => { const t = str(p, 16); return DEFAULT_NAME.test(t) ? "" : t; });
    while (s.players.length < 2) s.players.push("");
    s.cats = arr(s.cats).filter((k) => typeof k === "string" && CATS[k]);
    s.knownCats = arr(s.knownCats).filter((k) => typeof k === "string");
    s.depths = arr(s.depths).filter((d) => d === 1 || d === 2 || d === 3);
    s.played = arr(s.played).filter((x) => typeof x === "string").slice(-500);
    s.log = arr(s.log).filter((x) => x && typeof x === "object" && !Array.isArray(x)).slice(-LOG_MAX);
    s.customs = arr(s.customs).filter((c) => c && typeof c.q === "string").slice(0, 8)
      .map((c) => ({ q: str(c.q, 140), l: str(c.l, 18), r: str(c.r, 18), ctx: str(c.ctx, 180) }));
    s.tips = s.tips && typeof s.tips === "object" && !Array.isArray(s.tips) ? s.tips : {};
    s.onboarded = s.onboarded === true;
    s.hideInstall = s.hideInstall === true;
    return s;
  })();
  const save = () => {
    if (store.log.length > LOG_MAX) store.log = store.log.slice(-LOG_MAX);
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  };
  // Neue Themen nach einem Update automatisch mit auswählen, entfernte aussortieren
  (() => {
    const all = Object.keys(CATS);
    const fresh = all.filter((k) => !store.knownCats.includes(k));
    if (!fresh.length) return;
    store.cats = store.cats.filter((k) => CATS[k]).concat(fresh.filter((k) => !store.cats.includes(k)));
    store.knownCats = all;
    save();
  })();

  // ---------- Zustand ----------
  const S = {
    screen: store.onboarded ? "home" : "onboarding", sheet: null, ob: 0, cdTarget: null,
    card: null, phase: "pre", idx: 0, pre: [], post: [],
    cur: null, talkStart: 0, talkSec: 0, used: {},
    session: null, skipped: [], exitQ: null, rating: null,
    awarded: false, logged: false, again: null,
    focusCat: null, guideStep: 0, guideMax: 0,
  };

  // ---------- Laufenden Abend sichern ----------
  // iOS beendet Web-Apps im Hintergrund gern. Damit Punkte und Runde nicht verloren gehen,
  // wird der Abend nach jedem Schritt gespeichert und kann bis zu 12 Std. später fortgesetzt werden.
  const SKEY = "standpunkt.session.v1";
  const RESUME_MAX = 12 * 3600 * 1000;
  const AUTO_RESUME = 3 * 60 * 1000; // kurz weg gewesen: direkt weiter, ohne Nachfrage
  function saveSession() {
    if (!S.session || S.screen === "home" || S.screen === "onboarding") return;
    try {
      localStorage.setItem(SKEY, JSON.stringify({
        t: Date.now(), players: store.players.slice(), screen: S.screen, cdTarget: S.cdTarget,
        cardId: S.card && S.card.id, phase: S.phase, idx: S.idx, pre: S.pre, post: S.post,
        talkSec: S.talkSec, used: S.used, session: S.session, skipped: S.skipped,
        rating: S.rating, awarded: S.awarded, logged: S.logged, again: S.again,
        customCard: S.card && S.card.custom ? S.card : null,
        focusCat: S.focusCat, guideStep: S.guideStep, guideMax: S.guideMax,
      }));
    } catch (e) {}
  }
  function clearSession() { resumable = null; try { localStorage.removeItem(SKEY); } catch (e) {} }
  function loadSession() {
    try {
      const s = JSON.parse(localStorage.getItem(SKEY) || "null");
      if (!s || typeof s !== "object" || !s.session || typeof s.session !== "object" || !(Date.now() - s.t <= RESUME_MAX)) { localStorage.removeItem(SKEY); return null; }
      // Alles, was später in HTML oder CSS landet, wird hier auf erlaubte Werte gebracht
      s.players = arr(s.players).slice(0, 10).map((p) => { const t = str(p, 16); return DEFAULT_NAME.test(t) ? "" : t; });
      if (s.players.length < 2) return null;
      const P = s.players.length;
      s.session = {
        rounds: num(s.session.rounds, 0, 999) | 0, talkSec: num(s.session.talkSec, 0, 1e6) | 0, started: num(s.session.started, 0, 1e15),
        points: s.players.map((_, i) => num(arr(s.session.points)[i], 0, 999) | 0),
      };
      s.pre = arr(s.pre).slice(0, P).map((p) => ({ pos: num(p && p.pos, 0, 10), guess: num(p && p.guess, 0, 10) }));
      s.post = arr(s.post).slice(0, P).map((v) => num(v, 0, 10));
      s.idx = num(s.idx, 0, P) | 0;
      s.talkSec = num(s.talkSec, 0, 1e6) | 0;
      s.skipped = arr(s.skipped).filter((x) => typeof x === "string").slice(-200);
      s.used = s.used && typeof s.used === "object" && !Array.isArray(s.used) ? s.used : {};
      s.phase = s.phase === "post" ? "post" : "pre";
      s.focusCat = typeof s.focusCat === "string" && CATS[s.focusCat] ? s.focusCat : null;
      s.guideStep = num(s.guideStep, 0, GUIDE_LEN - 1) | 0;
      s.guideMax = num(s.guideMax, 0, GUIDE_LEN - 1) | 0;
      s.rating = s.rating === 1 || s.rating === -1 ? s.rating : null;
      s.again = ["ja", "vielleicht", "nein"].includes(s.again) ? s.again : null;
      s.cdTarget = s.cdTarget === "final" ? "final" : "reveal";
      if (typeof s.screen !== "string" || !Object.prototype.hasOwnProperty.call(screens, s.screen) || s.screen === "onboarding" || s.screen === "home") s.screen = "card";
      // Eigene Frage nie als fertiges HTML übernehmen, sondern aus dem Rohtext neu bauen (escapt)
      if (s.customCard) {
        const r = s.customCard.raw;
        s.customCard = r && typeof r.q === "string" && r.q.trim().length >= 8
          ? Object.assign(buildCustomCard({ q: str(r.q, 140), l: str(r.l, 18), r: str(r.r, 18), ctx: str(r.ctx, 180) }),
            /^eigene-\d+$/.test(s.customCard.id) ? { id: s.customCard.id } : {})
          : null;
        if (!s.customCard) return null;
      }
      if (s.cardId && !s.customCard && !CARDS.some((c) => c.id === s.cardId)) return null;
      return s;
    } catch (e) { return null; }
  }
  let resumable = null;

  // ---------- Helfer ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => (Math.round(n * 10) / 10).toFixed(1).replace(".", L(",", "."));
  const fmtShort = (n) => fmt(n).replace(/[.,]0$/, "");
  const avg = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const nameOf = (i) => (store.players[i] || "").trim() || `${L("Spieler", "Player")} ${i + 1}`;
  const n = () => store.players.length;
  const CUSTOM_CAT = { label: L("Eure Frage", "Your question"), color: "#c9bba6" };
  const cat = (c) => CATS[c.cat] || CUSTOM_CAT;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const mmss = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const isStandalone = window.navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;

  // ---------- Native App (iOS über Capacitor) ----------
  // In der Web-Version ist das alles inaktiv. In der App ruft es native Funktionen direkt über die Bridge auf.
  const CAP = window.Capacitor;
  const isNative = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  const showLog = !isNative || window.STANDPUNKT_BETA === true; // Testprotokoll nur im Web und in Beta-Builds

  // ---------- Empfehlen, Bewerten, Feedback ----------
  // appStoreId kommt beim iOS-Build aus codemagic.yaml (APP_STORE_APPLE_ID), siehe standpunkt-ios/scripts/sync-www.js.
  // Solange leer: Empfehlen teilt den Web-Link, der Bewerten-Link bleibt ausgeblendet.
  const APP = { version: "1.0", appStoreId: String(window.STANDPUNKT_APP_STORE_ID || ""), web: "https://onek1506.github.io/standpunkt/", mail: "kenowho.games@gmail.com" };
  const appStoreUrl = /^\d{6,12}$/.test(APP.appStoreId) ? `https://apps.apple.com/app/id${APP.appStoreId}` : "";
  const rateUrl = appStoreUrl ? `${appStoreUrl}?action=write-review` : "";
  // E-Mail-Links: kein Server, kein Dienstleister. Vorbefüllt werden nur Betreff, Version, Plattform und ggf. die Karten-ID.
  const mailHref = (subject, body) => `mailto:${APP.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const platformTxt = () => `Standpunkt ${APP.version} · ${isNative ? "iOS-App" : "Web"} · ${LANG.toUpperCase()}`;
  const feedbackHref = () => mailHref(L("Feedback zu Standpunkt", "Feedback on Standpunkt"),
    L(`Was hat euch gefallen?\n\n\nWas hat gestört oder gefehlt?\n\n\nIdee für eine Frage?\n\n\n---\n${platformTxt()}`,
      `What did you like?\n\n\nWhat bothered you or was missing?\n\n\nIdea for a question?\n\n\n---\n${platformTxt()}`));
  const reportHref = (c) => mailHref(L(`Karte melden: ${c.id}`, `Report card: ${c.id}`),
    L(`Karte: „${c.q}“ (${c.id})\n\nWas ist falsch oder problematisch?\n\n\n---\n${platformTxt()}`,
      `Card: “${c.q}” (${c.id})\n\nWhat is wrong or problematic?\n\n\n---\n${platformTxt()}`));
  function callNative(plugin, method, opts) {
    if (!isNative) return Promise.reject(new Error("web"));
    try {
      if (CAP.nativePromise) return CAP.nativePromise(plugin, method, opts || {});
      const p = CAP.Plugins && CAP.Plugins[plugin];
      return p && p[method] ? p[method](opts || {}) : Promise.reject(new Error("no plugin"));
    } catch (e) { return Promise.reject(e); }
  }
  function haptic(kind) {
    if (!isNative) return;
    const call = kind === "success" ? ["notification", { type: "SUCCESS" }]
      : ["impact", { style: kind === "tap" ? "MEDIUM" : "LIGHT" }];
    callNative("Haptics", call[0], call[1]).catch(() => {});
  }
  const canShare = isNative || typeof navigator.share === "function";
  // Android/Chrome: eigener Installieren-Knopf, sobald der Browser die Installation anbietet
  let installPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    if (S.screen === "home") render();
  });
  window.addEventListener("appinstalled", () => { installPrompt = null; });

  let toastT;
  function toast(msg) {
    $toast.textContent = msg;
    $toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => $toast.classList.remove("show"), 2200);
  }

  // Rechtliche Seiten: liegen neben index.html. Die Einzeldatei-Vorschau setzt eine absolute Basis-URL.
  const LEGAL_BASE = typeof window.STANDPUNKT_LEGAL_BASE === "string" ? window.STANDPUNKT_LEGAL_BASE : "";
  const legalLink = (file, label) => `<a href="${LEGAL_BASE}${file}${LANG === "en" ? "#en" : ""}">${label}</a>`;
  const legalLinks = () => legalLink("impressum.html", L("Impressum", "Legal notice")) + legalLink("datenschutz.html", L("Datenschutz", "Privacy")) + legalLink("kontakt.html", L("Kontakt", "Contact"));

  // Sprachumschalter: zeigt immer die jeweils andere Sprache an
  function dailyHTML() {
    const c = dailyCard();
    if (!c) return "";
    const done = store.played.includes(c.id);
    return `<div class="daily" style="--c:${CATS[c.cat].color}">
      <div class="daily-top"><span class="daily-badge">${L("Frage des Tages", "Question of the day")}</span><span class="daily-date">${todayLabel()}</span></div>
      <p class="daily-q">${c.q}</p>
      <div class="daily-poles"><span>0 · ${c.left}</span><span>${c.right} · 10</span></div>
      <div class="daily-actions">
        <button class="btn btn-secondary" data-a="dailyPlay">${done ? L("Nochmal spielen", "Play again") : L("Mit dieser Frage starten", "Start with this one")}</button>
        <button class="btn btn-ghost" data-a="dailyShare">${L("In den Gruppenchat", "Send to the group")}</button>
      </div>
    </div>`;
  }

  const langBtn = (cls) => `<button class="${cls}" data-a="setLang" data-v="${L("en", "de")}" lang="${L("en", "de")}" aria-label="${L("Switch to English", "Auf Deutsch umschalten")}">${L("English", "Deutsch")}</button>`;

  // ---------- Frage des Tages ----------
  // Für alle gleich, ohne Server: Die Karten werden nach einer festen Prüfsumme ihrer ID sortiert,
  // jeder Kalendertag nimmt die nächste. Gleiche IDs in beiden Sprachen, also auch dieselbe Frage.
  // Ausgelassen: Karten mit Warnhinweis und tiefe Karten (die Frage soll sich auch im Gruppenchat eignen).
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  // Neue Karten (Feld "since") kommen hinten an die Reihe. Der Anker hält den bisherigen Plan stabil:
  // Bis die alte Runde durch ist, kommt jeden Tag dieselbe Frage wie vor dem Update.
  const byHash = (a, b) => hash("standpunkt:" + a) - hash("standpunkt:" + b) || (a < b ? -1 : 1);
  const dailyOk = (c) => !c.warn && c.depth <= 2;
  const DAILY_IDS = window.CARDS.filter((c) => dailyOk(c) && !c.since).map((c) => c.id).sort(byHash)
    .concat(window.CARDS.filter((c) => dailyOk(c) && c.since).map((c) => c.id).sort(byHash));
  const DAILY_ANCHOR = 20798, DAILY_OLD_LEN = 77; // 11.12.2026, Länge des Pools vor v6
  function dailyCard() {
    const d = new Date();
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    const n = DAILY_IDS.length;
    const i = (((DAILY_ANCHOR % DAILY_OLD_LEN) + day - DAILY_ANCHOR) % n + n) % n;
    const id = DAILY_IDS[i];
    return CARDS.find((c) => c.id === id) || null;
  }
  const todayLabel = () => new Date().toLocaleDateString(L("de-DE", "en-GB"), { day: "numeric", month: "long" });

  // ---------- Kartenauswahl ----------
  function drawCard(light) {
    // Themenabend: nur ein Thema, dafür alle Tiefen
    const inFilter = S.focusCat ? CARDS.filter((c) => c.cat === S.focusCat)
      : CARDS.filter((c) => store.cats.includes(c.cat) && store.depths.includes(c.depth));
    if (!inFilter.length) { toast(L("Keine Karten für diese Auswahl", "No cards for this selection")); return null; }
    let pool = inFilter.filter((c) => !store.played.includes(c.id) && !S.skipped.includes(c.id) && c !== S.card);
    if (!pool.length) {
      // Alle in dieser Auswahl gespielt: Stapel neu mischen
      store.played = store.played.filter((id) => !inFilter.some((c) => c.id === id));
      S.skipped = [];
      save();
      pool = inFilter.filter((c) => c !== S.card);
      if (!pool.length) pool = inFilter;
      toast(L("Alle Karten durch – Stapel neu gemischt", "All cards played – deck reshuffled"));
    }
    // Erste Karte des Abends: möglichst leicht einsteigen
    // Sanft steigern: 1. Karte leicht, 2. Karte höchstens mittel
    if (S.session && S.session.rounds < 2) {
      const max = S.session.rounds === 0 ? 1 : 2;
      const easy = pool.filter((c) => c.depth <= max);
      if (easy.length) pool = easy;
    }
    // Notausgang: lieber etwas Leichtes
    if (light) {
      let easy = pool.filter((c) => c.depth === 1);
      // Im Themenabend notfalls auf ein leichtes anderes Thema ausweichen: Notausgang heißt Luft holen
      if (!easy.length) easy = CARDS.filter((c) => c.depth === 1 && c.cat !== "gerechtigkeit" && !store.played.includes(c.id) && !S.skipped.includes(c.id));
      if (easy.length) pool = easy;
    }
    return pick(pool);
  }

  function setCard(c) {
    Object.assign(S, { card: c, phase: "pre", idx: 0, pre: [], post: [], used: {}, rating: null, awarded: false, logged: false, talkSec: 0, guideStep: 0, guideMax: 0 });
    S.screen = "card";
  }

  function newCard(light) {
    const c = drawCard(light);
    if (!c) return false;
    setCard(c);
    return true;
  }

  // ---------- Eigene Frage ----------
  const GENERIC_TWISTS_DE = [
    { t: "Steel-Man", x: "Die Seite mit weniger Stimmen formuliert ihr Argument nicht selbst, das macht jemand von der Gegenseite. Die Minderheit entscheidet, ob es gut genug war." },
    { t: "Spiegel-Regel", x: "Bevor du dein Argument bringst, fasst du in einem Satz zusammen, was die Person vor dir gesagt hat. Erst nach ihrem „Ja, genau“ redest du weiter." },
    { t: "Fakten oder Werte?", x: "Stopp. Streitet ihr gerade darüber, was stimmt, oder darüber, was wichtig ist? Jeder sagt, was für ihn am Ende den Ausschlag gibt." },
    { t: "„Ich würde umdenken, wenn …“", x: "Jeder vervollständigt den Satz: „Ich würde meine Meinung ändern, wenn …“. Die anderen dürfen nur nachfragen, nicht widersprechen." },
    { t: "Die Gegenseite in 30 Sekunden", x: "Jeder hält ein 30-Sekunden-Plädoyer für die Seite, auf der er nicht steht. Danach: Welches Argument war am stärksten?" },
  ];
  const EXAMPLES_DE = [
    { q: "Sollte man zum Geburtstag Wunschlisten verschicken?", l: "Unromantisch", r: "Praktisch" },
    { q: "Sollte man seinen Ex zur Hochzeit einladen dürfen?", l: "Niemals", r: "Warum nicht" },
    { q: "Ist Social Media insgesamt gut für uns?", l: "Schadet", r: "Hilft" },
    { q: "Sollte man im Urlaub komplett offline sein?", l: "Unnötig", r: "Unbedingt" },
  ];
  const GENERIC_TWISTS = L(GENERIC_TWISTS_DE, [
    { t: "Steel man", x: "The side with fewer votes doesn't make its own argument. Someone from the other side does it for them. The minority decides whether it was good enough." },
    { t: "Mirror rule", x: "Before you make your point, sum up in one sentence what the person before you said. Only after they say “Yes, exactly” do you continue." },
    { t: "Facts or values?", x: "Stop. Are you arguing about what is true, or about what matters? Everyone says what tips the balance for them in the end." },
    { t: "“I'd change my mind if …”", x: "Everyone completes the sentence: “I would change my mind if …”. The others may only ask questions, not argue." },
    { t: "The other side in 30 seconds", x: "Everyone gives a 30-second speech for the side they are not on. Then: which argument was strongest?" },
  ]);
  const EXAMPLES = L(EXAMPLES_DE, [
    { q: "Should you send wish lists for your birthday?", l: "Unromantic", r: "Practical" },
    { q: "Should you be allowed to invite your ex to your wedding?", l: "Never", r: "Why not" },
    { q: "Is social media good for us overall?", l: "Harmful", r: "Helpful" },
    { q: "Should you be completely offline on holiday?", l: "Pointless", r: "Absolutely" },
  ]);
  function buildCustomCard(d) {
    const raw = { q: d.q.trim(), l: d.l.trim() || L("Dagegen", "Against"), r: d.r.trim() || L("Dafür", "For"), ctx: d.ctx.trim() };
    return {
      id: "eigene-" + Date.now(), custom: true, cat: "eigene", depth: 0, raw,
      q: esc(raw.q), ctx: esc(raw.ctx), left: esc(raw.l), right: esc(raw.r),
      persp: null, twist: pick(GENERIC_TWISTS), facts: null,
    };
  }

  function resumeSession() {
    const s = resumable;
    if (!s) return;
    store.players = s.players; save();
    Object.assign(S, {
      sheet: null, cdTarget: s.cdTarget, card: s.customCard || CARDS.find((c) => c.id === s.cardId) || null,
      phase: s.phase, idx: s.idx, pre: s.pre || [], post: s.post || [], talkSec: s.talkSec || 0,
      used: s.used || {}, session: s.session, skipped: s.skipped || [], rating: s.rating,
      awarded: s.awarded, logged: s.logged, again: s.again,
      focusCat: s.focusCat || null, guideStep: s.guideStep || 0, guideMax: s.guideMax || 0,
    });
    let scr = s.screen;
    if (scr === "input") scr = "handoff";          // Eingabe nie offen wiederherstellen: erst wieder „Ich bin …“
    if (scr === "countdown") scr = s.cdTarget;
    if (scr === "custom") scr = "card";
    if (!S.card && scr !== "score") scr = "score";
    if (scr === "talk") S.talkStart = Date.now() - S.talkSec * 1000;
    S.screen = scr;
    resumable = null;
  }

  function startEvening(focus, firstCard) {
    resumable = null;
    S.focusCat = CATS[focus] ? focus : null;
    S.session ={ rounds: 0, points: store.players.map(() => 0), talkSec: 0, started: Date.now() };
    S.skipped = [];
    S.again = null;
    if (firstCard) setCard(firstCard);
    else if (!newCard()) S.session = null;
    render();
  }

  // ---------- Auswertung ----------
  function closest() {
    const a = avg(S.pre.map((p) => p.pos));
    let best = Infinity, who = [];
    S.pre.forEach((p, i) => {
      const d = Math.abs(p.guess - a);
      if (d < best - 1e-9) { best = d; who = [i]; }
      else if (Math.abs(d - best) < 1e-9) who.push(i);
    });
    return { a, who, best };
  }

  function logRound() {
    if (S.logged) return;
    S.logged = true;
    if (!S.card.custom) store.played.push(S.card.id);
    store.log.push({
      t: Date.now(), id: S.card.id, n: n(), ...(S.card.custom ? { custom: S.card.raw } : {}),
      pre: S.pre.map((p) => p.pos), guess: S.pre.map((p) => p.guess),
      post: S.post.slice(), talk: S.talkSec, used: Object.keys(S.used), rating: null,
      ...(S.card.guide ? { guide: S.used.guide ? S.guideMax + 1 : 0 } : {}),
    });
    S.session.rounds++;
    S.session.talkSec += S.talkSec;
    save();
  }

  // ---------- Bausteine ----------
  function topbar(step) {
    const labels = L(["Frage", "Einordnen", "Reden", "Auflösung"], ["Question", "Vote", "Talk", "Result"]);
    const dots = labels.map((l, i) => `<i class="${i < step ? "done" : i === step ? "on" : ""}" title="${l}"></i>`).join("");
    return `<div class="top">
      <button class="icon-btn" data-a="quit" aria-label="${L("Runde verlassen", "Leave round")}">✕</button>
      <div class="steps-wrap" aria-label="${L("Schritt", "Step")} ${step + 1} ${L("von", "of")} 4: ${labels[step]}"><div class="steps">${dots}</div><span class="step-label">${labels[step]}</span></div>
      <button class="pill-btn" data-a="sheet" data-v="exit">${L("Notausgang", "Way out")}</button>
    </div>`;
  }

  function depthDots(d) {
    return `<span class="depth" aria-label="${L("Tiefe", "Depth")} ${DEPTHS[d]}">${[1, 2, 3].map((i) => `<i class="${i <= d ? "on" : ""}"></i>`).join("")}</span>`;
  }

  function cardHTML(c) {
    return `<article class="card" style="--cat:${cat(c).color}">
      <div class="card-meta"><span class="dot"></span>${cat(c).label}${c.guide ? `<span class="badge">${L("Leitfaden", "Guide")}</span>` : ""}${c.depth ? depthDots(c.depth) : ""}</div>
      <h1 class="q${c.q.length > 110 ? " long" : ""}">${c.q}</h1>
      ${c.ctx ? `<p class="ctx">${c.ctx}</p>` : ""}
      <div class="poles-card"><span>0 · ${c.left}</span><span>${c.right} · 10</span></div>
      ${c.warn ? `<div class="warn">${c.warn}</div>` : ""}
    </article>`;
  }

  function scaleHTML(values, { a, ghost, ghostA, short } = {}) {
    const counts = {};
    const ticks = [0, 2, 4, 6, 8, 10].map((t) => `<span class="tick" style="left:${t * 10}%">${t}</span>`).join("");
    const pts = values.map((v, i) => {
      const k = (counts[v] = (counts[v] || 0) + 1) - 1;
      return `<span class="pt" style="left:${v * 10}%;bottom:${30 + k * 18}px;animation-delay:${0.1 + i * 0.09}s"></span>`;
    }).join("");
    const gCounts = {};
    const gpts = (ghost || []).map((v) => {
      const k = (gCounts[v] = (gCounts[v] || 0) + 1) - 1;
      return `<span class="pt ghost" style="left:${v * 10}%;bottom:${30 + k * 18}px"></span>`;
    }).join("");
    const gAvg = ghostA != null ? `<span class="avg ghost" style="left:${ghostA * 10}%"></span>` : "";
    const mAvg = a != null ? `<span class="avg" style="left:${a * 10}%"><b>Ø ${fmt(a)}</b></span>` : "";
    return `<div class="scale${short ? " short" : ""}"><span class="axis"></span>${ticks}${gAvg}${mAvg}${gpts}${pts}</div>
      <div class="scale-poles"><span>${S.card.left}</span><span>${S.card.right}</span></div>`;
  }

  function sliderHTML(k, label, sub, step, value, touched) {
    return `<div class="slider-block">
      <div class="sl-head">
        <span class="sl-label">${label}${sub ? `<small>${sub}</small>` : ""}</span>
        <span class="sl-val ${touched ? "" : "q-mark"}" id="v-${k}">${touched ? fmtShort(value) : "?"}</span>
      </div>
      <input type="range" class="range ${touched ? "" : "untouched"}" min="0" max="10" step="${step}" value="${value}" data-k="${k}" aria-label="${label}">
      <div class="poles"><span>${S.card.left}</span><span>${S.card.right}</span></div>
    </div>`;
  }

  // Einmalige Hinweise beim ersten Mal
  function tip(key, text) {
    if (store.tips[key]) return "";
    return `<div class="tip"><span class="tip-i" aria-hidden="true">i</span><p>${text}</p><button data-a="dismissTip" data-v="${key}">OK</button></div>`;
  }

  // ---------- Gesprächsleitfaden (Gerechtigkeit) ----------
  // Methode: konkreter Fall → Gründe → Prinzip → Fall abwandeln → Prinzip prüfen → was den Ausschlag gibt.
  // Ziel ist nicht Einigung, sondern zu verstehen, warum man so urteilt.
  function guideStepsDe(c) {
    const [v1, v2] = c.guide.vars;
    return [
      { k: "So geht's", t: "Vom Fall zum Prinzip, und zurück.",
        h: `<p>Eine Person liest jeden Schritt laut vor. Ihr müsst euch nicht einigen. Es geht darum herauszufinden, <em>warum</em> ihr so urteilt, und ob euer Grund auch hält, wenn sich der Fall ändert.</p>
          <ol class="g-map"><li>Gründe hören</li><li>Ein Prinzip daraus machen</li><li>Den Fall zweimal drehen</li><li>Was den Ausschlag gibt</li></ol>` },
      { k: "Schritt 1 · Gründe", t: "Wer steht am Rand?",
        h: `<p>Je eine Person, die eher bei <b class="pl">„${c.left}“</b> und eine, die eher bei <b class="pr">„${c.right}“</b> steht, nennt ihren wichtigsten Grund. Nur einen, in einem Satz.</p>
          <p class="g-rule">Alle anderen hören zu und dürfen nur nachfragen, nicht widersprechen.</p>` },
      { k: "Schritt 2 · Prinzip", t: "Macht eine Regel daraus.",
        h: `<p>Formuliert jeden Grund als Regel, die nicht nur hier gilt:</p>
          <p class="g-quote">„Es ist richtig, … zu tun, weil …“</p>
          <p class="g-rule">Würde die Person diese Regel auch in anderen Fällen unterschreiben? Fällt jemandem ein Fall ein, in dem sie schiefgeht?</p>` },
      { k: "Schritt 3 · Der Fall dreht sich", t: v1.t,
        h: `<p class="g-case">${v1.x}</p><p class="g-rule">Wer würde jetzt anders entscheiden? Kurz Hand hoch, wer mag. Was genau ist anders als beim ursprünglichen Fall?</p>` },
      { k: "Schritt 4 · Noch ein Dreh", t: v2.t,
        h: `<p class="g-case">${v2.x}</p><p class="g-rule">Passen eure Regeln aus Schritt 2 noch? Wenn nicht: Was müsste man an der Regel ändern?</p>` },
      { k: "Schritt 5 · Was zählt?", t: "Welche Brille gibt den Ausschlag?",
        h: `<div class="lens"><b>Folgen</b><span>Was führt zum besten Ergebnis für alle Betroffenen?</span></div>
          <div class="lens"><b>Rechte &amp; Freiheit</b><span>Was darf man niemandem antun, egal was es bringt? Hat jeder zugestimmt?</span></div>
          <div class="lens"><b>Sinn &amp; Verdienst</b><span>Worum geht es bei der Sache eigentlich, und was haben die Beteiligten verdient?</span></div>
          <p class="g-rule">Jeder sagt kurz, welche Brille bei ihm am stärksten war. Oft ist das der eigentliche Grund für den Streit.</p>` },
      { k: "Zum Schluss", t: "Uneinig, aber klüger.",
        h: `<p>Niemand muss überzeugt sein. Jeder nennt ein Argument der Gegenseite, das er ab heute ernster nimmt.</p>
          <p class="g-rule">Danach ordnet ihr euch noch einmal ein. Mal sehen, ob sich etwas bewegt hat.</p>` },
    ];
  }
  function guideStepsEn(c) {
    const [v1, v2] = c.guide.vars;
    return [
      { k: "How it works", t: "From the case to the principle, and back.",
        h: `<p>One person reads each step out loud. You don't have to agree. The point is to find out <em>why</em> you judge the way you do, and whether your reason still holds when the case changes.</p>
          <ol class="g-map"><li>Hear the reasons</li><li>Turn them into a principle</li><li>Twist the case twice</li><li>What tips the balance</li></ol>` },
      { k: "Step 1 · Reasons", t: "Who is at the edges?",
        h: `<p>One person leaning towards <b class="pl">“${c.left}”</b> and one leaning towards <b class="pr">“${c.right}”</b> each give their most important reason. Just one, in one sentence.</p>
          <p class="g-rule">Everyone else listens and may only ask questions, not argue.</p>` },
      { k: "Step 2 · Principle", t: "Turn it into a rule.",
        h: `<p>Phrase each reason as a rule that applies beyond this case:</p>
          <p class="g-quote">“It is right to … because …”</p>
          <p class="g-rule">Would the person sign that rule in other cases too? Can anyone think of a case where it goes wrong?</p>` },
      { k: "Step 3 · The case turns", t: v1.t,
        h: `<p class="g-case">${v1.x}</p><p class="g-rule">Who would decide differently now? Quick show of hands, if you like. What exactly is different from the original case?</p>` },
      { k: "Step 4 · One more twist", t: v2.t,
        h: `<p class="g-case">${v2.x}</p><p class="g-rule">Do your rules from step 2 still fit? If not: what would you have to change about the rule?</p>` },
      { k: "Step 5 · What counts?", t: "Which lens tips the balance?",
        h: `<div class="lens"><b>Consequences</b><span>What leads to the best outcome for everyone affected?</span></div>
          <div class="lens"><b>Rights &amp; freedom</b><span>What must you never do to anyone, no matter the benefit? Did everyone consent?</span></div>
          <div class="lens"><b>Purpose &amp; merit</b><span>What is the thing really about, and what do the people involved deserve?</span></div>
          <p class="g-rule">Everyone briefly says which lens was strongest for them. Often that is the real reason for the disagreement.</p>` },
      { k: "To finish", t: "Still disagreeing, but wiser.",
        h: `<p>Nobody has to be convinced. Everyone names one argument from the other side that they will take more seriously from now on.</p>
          <p class="g-rule">Then you vote once more. Let's see if anything has moved.</p>` },
    ];
  }
  const guideSteps = (c) => (LANG === "en" ? guideStepsEn(c) : guideStepsDe(c));
  const GUIDE_LEN = 7;

  // ---------- Onboarding ----------
  const OB_LAST = 3;
  const obVisuals = {
    cards: `<div class="v-cards" aria-hidden="true">
        <div class="mini-card c1"></div><div class="mini-card c2"></div>
        <div class="mini-card c3"><span class="mc-meta">${L("Alltag", "Everyday")}</span><b>${L("Sollte Trinkgeld abgeschafft werden?", "Should tipping be abolished?")}</b><span class="mc-poles"><i>0</i><i>10</i></span></div>
      </div>`,
    scale: `<div class="v-scale" aria-hidden="true"><div class="scale">
        <span class="axis"></span>
        ${[0, 5, 10].map((t) => `<span class="tick" style="left:${t * 10}%">${t}</span>`).join("")}
        <span class="avg" style="left:56%"><b>Ø ${fmt(5.6)}</b></span>
        <span class="guess" style="left:62%"><b>${L("dein Tipp", "your guess")}</b></span>
        ${[2, 4, 7, 9, 6].map((v, i) => `<span class="pt" style="left:${v * 10}%;bottom:30px;animation-delay:${0.2 + i * 0.15}s"></span>`).join("")}
      </div><div class="scale-poles"><span>${L("dagegen", "against")}</span><span>${L("dafür", "for")}</span></div></div>`,
    talk: `<div class="v-talk" aria-hidden="true">
        <div class="bubble b1">${L("Aber was ist mit …", "But what about …")}</div>
        <div class="bubble b2">${L("Okay, guter Punkt.", "Okay, fair point.")}</div>
        <div class="bubble b3">${L("Ich seh's anders.", "I see it differently.")}</div>
        <div class="phone-down"></div>
      </div>`,
  };

  function obGo(i) {
    S.ob = Math.max(0, Math.min(OB_LAST, i));
    const track = document.querySelector(".ob-track");
    if (!track) return;
    track.style.transform = `translateX(${-S.ob * 100}%)`;
    document.querySelectorAll(".ob-slide").forEach((s, k) => { s.classList.toggle("active", k === S.ob); s.setAttribute("aria-hidden", k !== S.ob); });
    document.querySelectorAll(".ob-dots i").forEach((d, k) => d.classList.toggle("on", k === S.ob));
    const btn = document.getElementById("ob-next");
    btn.textContent = S.ob === OB_LAST ? (resumable ? L("Fertig", "Done") : L("Erste Karte ziehen", "Draw first card")) : L("Weiter", "Next");
    btn.dataset.a = S.ob === OB_LAST ? (resumable ? "obClose" : "obStart") : "obNext";
    document.getElementById("ob-skip").style.visibility = S.ob === OB_LAST ? "hidden" : "visible";
  }

  function bindOnboardingSwipe() {
    const vp = document.querySelector(".ob-viewport");
    if (!vp) return;
    let x0 = null, y0 = 0;
    vp.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; x0 = e.clientX; y0 = e.clientY; });
    vp.addEventListener("pointerup", (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) obGo(S.ob + (dx < 0 ? 1 : -1));
    });
  }

  // ---------- Screens ----------
  const screens = {
    onboarding() {
      const slides = [
        { v: obVisuals.cards, t: L("Eine Frage.<br>Eure Runde.", "One question.<br>Your table."), x: L("Standpunkt bringt euch über Themen ins Gespräch, bei denen man selten weiß, wo die anderen stehen. Ein Handy reicht, es geht reihum.", "Standpunkt gets you talking about things where you rarely know where the others stand. One phone is enough, you pass it around.") },
        { v: obVisuals.scale, t: L("Verdeckt einordnen.<br>Den Tisch schätzen.", "Vote in secret.<br>Guess the table."), x: L("Jeder setzt sich geheim auf 0 bis 10 und tippt, wo der Durchschnitt landet. Wer am nächsten dran ist, holt den Punkt.", "Everyone secretly places themselves from 0 to 10 and guesses where the average will land. Closest guess wins the point.") },
        { v: obVisuals.talk, t: L("Handy weg.<br>Redet.", "Phone down.<br>Talk."), x: L("Danach ordnet ihr euch nochmal ein und seht, ob sich etwas bewegt hat. Wird es zu hitzig, gibt es den Notausgang.", "Afterwards you vote again and see whether anything moved. If it gets too heated, there's a way out.") },
      ];
      const names = store.players.map((_, i) => `<span>${esc(nameOf(i))}</span>`).join("");
      const setup = `<div class="ob-slide ob-setup ${S.ob === OB_LAST ? "active" : ""}">
          <h1 class="ob-title">${L("Wie viele<br>seid ihr?", "How many<br>are you?")}</h1>
          <p class="ob-text">${L("Das Handy geht in dieser Reihenfolge reihum. Namen sind optional, machen die Punktewertung aber schöner.", "The phone goes round in this order. Names are optional, but they make the scores nicer.")}</p>
          <div class="stepper big">
            <button data-a="players" data-v="-1" aria-label="${L("Weniger Spieler", "Fewer players")}">−</button>
            <span class="val">${n()}</span>
            <button data-a="players" data-v="1" aria-label="${L("Mehr Spieler", "More players")}">+</button>
          </div>
          <div class="names" style="justify-content:center">${names}<button data-a="sheet" data-v="names">${L("Namen eintragen", "Add names")}</button></div>
        </div>`;
      const all = slides.map((s, i) => `<div class="ob-slide ${i === S.ob ? "active" : ""}" aria-hidden="${i !== S.ob}">
          <div class="ob-visual">${s.v}</div>
          <h1 class="ob-title">${s.t}</h1>
          <p class="ob-text">${s.x}</p>
        </div>`).join("") + setup;
      const last = S.ob === OB_LAST;
      return `<section class="screen ob">
        <div class="top">
          ${store.onboarded ? `<button class="icon-btn" data-a="obClose" aria-label="${L("Schließen", "Close")}">✕</button>` : langBtn("pill-btn")}
          <button class="pill-btn" id="ob-skip" data-a="obSkip" style="visibility:${last ? "hidden" : "visible"}">${L("Überspringen", "Skip")}</button>
        </div>
        <div class="ob-viewport"><div class="ob-track" style="transform:translateX(${-S.ob * 100}%)">${all}</div></div>
        <div class="ob-dots" aria-hidden="true">${[0, 1, 2, 3].map((k) => `<i class="${k === S.ob ? "on" : ""}"></i>`).join("")}</div>
        <div class="actions">
          <button class="btn btn-primary" id="ob-next" data-a="${last ? (resumable ? "obClose" : "obStart") : "obNext"}">${last ? (resumable ? L("Fertig", "Done") : L("Erste Karte ziehen", "Draw first card")) : L("Weiter", "Next")}</button>
        </div>
      </section>`;
    },

    countdown() {
      return `<section class="screen">
        <div class="center-stack">
          <div class="cd" id="cd">3</div>
          <p class="lede">${S.cdTarget === "final" ? L("Hat sich etwas bewegt?", "Has anything moved?") : L("Gleich seht ihr, wo der Tisch steht.", "Let's see where the table stands.")}</p>
        </div>
      </section>`;
    },

    home() {
      const names = store.players.map((_, i) => `<span>${esc(nameOf(i))}</span>`).join("");
      const avail = CARDS.filter((c) => store.cats.includes(c.cat) && store.depths.includes(c.depth));
      const fresh = avail.filter((c) => !store.played.includes(c.id)).length;
      const selCats = Object.keys(CATS).filter((k) => store.cats.includes(k));
      const allCats = selCats.length === Object.keys(CATS).length;
      const catTxt = allCats ? L("Alle Themen", "All topics") : !selCats.length ? L("Kein Thema", "No topic") : selCats.length <= 2 ? selCats.map((k) => CATS[k].label).join(" & ") : `${selCats.length} ${L("Themen", "topics")}`;
      const depTxt = store.depths.length === 3 ? L("alle Tiefen", "all depths") : !store.depths.length ? L("keine Tiefe", "no depth") : [1, 2, 3].filter((d) => store.depths.includes(d)).map((d) => DEPTHS[d]).join(", ");
      const deckRow = `<button class="deck-row" data-a="sheet" data-v="deck">
          <span class="deck-dots" aria-hidden="true">${selCats.map((k) => `<i style="background:${CATS[k].color}"></i>`).join("")}</span>
          <span class="deck-txt"><b>${catTxt} · ${depTxt}</b><small>${avail.length ? L(`${avail.length} Karten, davon ${fresh} ungespielt`, `${avail.length} cards, ${fresh} not played yet`) : L("Wähle mindestens ein Thema und eine Tiefe", "Pick at least one topic and one depth")}</small></span>
          <span class="deck-edit">${L("Ändern", "Change")}</span>
        </button>`;
      const featBtn = (k, badge, unit, title, text) => CATS[k] ? `<button class="feature" style="--c:${CATS[k].color}" data-a="focusPlay" data-v="${k}">
          <span class="feat-top"><span class="feat-badge">${badge}</span><span class="feat-n">${CARDS.filter((c) => c.cat === k).length} ${unit}</span></span>
          <b>${title}</b>
          <small>${text}</small>
          <span class="feat-cta">${L("Nur dieses Thema spielen", "Play only this topic")} <span aria-hidden="true">›</span></span>
        </button>` : "";
      const feature = featBtn("denkfallen", L("Neu · Themenabend", "New · Theme night"), L("Fallen", "traps"), L("Denkfallen", "Thinking traps"),
          L("Fragen, bei denen dein Kopf dich austrickst. Erst einordnen und reden, dann deckt die Karte die Falle auf.", "Questions where your mind tricks you. Vote and talk first, then the card reveals the trap."))
        + featBtn("gerechtigkeit", L("Themenabend", "Theme night"), L("Fälle", "cases"), L("Knifflige Fälle", "Tricky cases"),
          L("Was ist gerecht? Gedankenexperimente mit Gesprächsleitfaden: vom Fall zum Prinzip, und zurück.", "What is fair? Thought experiments with a discussion guide: from the case to the principle, and back."));
      const hideBtn = `<button data-a="hideInstall" aria-label="${L("Ausblenden", "Hide")}">×</button>`;
      const install = isNative || isStandalone || store.hideInstall ? ""
        : installPrompt ? `<div class="banner"><div>📲 <b>${L("Als App installieren:", "Install as an app:")}</b> ${L("läuft dann auch offline.", "then it works offline too.")} <button class="link-btn inline" data-a="installApp">${L("Installieren", "Install")}</button></div>${hideBtn}</div>`
        : isIOS ? `<div class="banner"><div>📲 <b>${L("Wie eine App nutzen:", "Use it like an app:")}</b> ${L("Teilen-Symbol → „Zum Home-Bildschirm“.", "Share icon → “Add to Home Screen”.")}</div>${hideBtn}</div>` : "";
      const R = resumable;
      let resumeCard = "";
      if (R) {
        const mins = Math.round((Date.now() - R.t) / 60000);
        const ago = mins < 1 ? L("gerade eben", "just now") : mins < 60 ? L(`vor ${mins} Min.`, `${mins} min ago`) : L(`vor ${Math.round(mins / 60)} Std.`, `${Math.round(mins / 60)} h ago`);
        const where = L({ card: "bei der Frage", handoff: "beim Einordnen", input: "beim Einordnen", ready: "kurz vor der Auflösung", countdown: "kurz vor der Auflösung", reveal: "bei der Auflösung", talk: "mitten im Gespräch", final: "beim Ergebnis", score: "bei der Abendwertung" },
          { card: "at the question", handoff: "while voting", input: "while voting", ready: "just before the reveal", countdown: "just before the reveal", reveal: "at the reveal", talk: "in the middle of talking", final: "at the result", score: "at the final scores" })[R.screen] || "";
        const card = R.customCard || (R.cardId && CARDS.find((c) => c.id === R.cardId));
        const pts = R.session.points || [];
        const best = Math.max(0, ...pts);
        const leaders = best > 0 ? pts.map((v, i) => (v === best ? i : -1)).filter((i) => i >= 0).map((i) => esc((R.players[i] || "").trim() || `${L("Spieler", "Player")} ${i + 1}`)) : [];
        const r = R.session.rounds;
        resumeCard = `<div class="resume">
          <div class="resume-head"><span class="live-dot"></span>${L("Euer Abend läuft noch", "Your game is still running")}</div>
          ${card && R.screen !== "score" ? `<p class="resume-q">${card.q}</p>` : ""}
          <p class="resume-meta">${where ? `${L("Ihr wart", "You were")} ${where} · ` : ""}${ago}</p>
          <div class="resume-stats">
            <span><b>${r}</b> ${r === 1 ? L("Karte gespielt", "card played") : L("Karten gespielt", "cards played")}</span>
            <span><b>${R.players.length}</b> ${L("Spieler", "players")}</span>
            ${R.focusCat && CATS[R.focusCat] ? `<span>${L("Themenabend", "Theme night")}: <b>${CATS[R.focusCat].label}</b></span>` : ""}
            ${leaders.length ? `<span>${L("vorne", "leading")}: <b>${leaders.join(" & ")}</b></span>` : ""}
          </div>
        </div>`;
      }
      return `<section class="screen">
        <div class="hero">
          <h1 class="brand">Stand<span>punkt</span></h1>
          <p class="tagline">${L("Das Gesprächsspiel für eure Runde. Ein Handy reicht.", "The conversation game for your table. One phone is enough.")}</p>
        </div>
        ${R ? resumeCard : `<div class="how">
          <div><b>${L("Verdeckt", "Secretly")}</b>${L("einordnen & schätzen", "vote & guess")}</div>
          <div><b>${L("Auflösen", "Reveal")}</b>${L("und überrascht sein", "and be surprised")}</div>
          <div><b>${L("Reden", "Talk")}</b>${L("Handy weg", "phone down")}</div>
        </div>`}
        ${install}
        ${R ? "" : dailyHTML()}
        <div class="section">
          <h2>${L("Wer spielt?", "Who's playing?")}</h2>
          <div class="stepper">
            <button data-a="players" data-v="-1" aria-label="${L("Weniger Spieler", "Fewer players")}">−</button>
            <span class="val">${n()} ${L("Spieler", "players")}</span>
            <button data-a="players" data-v="1" aria-label="${L("Mehr Spieler", "More players")}">+</button>
          </div>
          <div class="names">${names}<button data-a="sheet" data-v="names">${L("Namen ändern", "Edit names")}</button></div>
          ${n() < 3 ? `<p class="small muted" style="margin:8px 2px 0">${L("Ab 3 Personen bleibt die Einordnung anonym.", "With 3 or more people, votes stay anonymous.")}</p>` : ""}
        </div>
        <div class="section"><h2>${L("Kartenstapel", "Deck")}</h2>${deckRow}</div>
        ${R ? "" : feature}
        <button class="own-entry" data-a="openCustom">
          <span class="own-icon" aria-hidden="true">?</span>
          <span><b>${L("Eigene Frage stellen", "Ask your own question")}</b><small>${L("Ihr habt ein Thema? Spielt es mit derselben Mechanik.", "Got a topic? Play it with the same mechanics.")}</small></span>
          <span class="chev" aria-hidden="true">›</span>
        </button>
        <div class="foot-links">
          <button data-a="replayOnboarding">${L("So geht's", "How it works")}</button>
          <button data-a="shareApp">${L("Weiterempfehlen", "Share the app")}</button>
          <a href="${esc(feedbackHref())}">${L("Feedback", "Feedback")}</a>
          ${isNative && rateUrl ? `<a href="${esc(rateUrl)}">${L("Bewerten", "Rate")}</a>` : ""}
          ${langBtn("")}
          ${showLog ? `<button data-a="sheet" data-v="log">${L("Testprotokoll", "Test log")}</button>` : ""}
        </div>
        <nav class="legal-links" aria-label="${L("Rechtliches", "Legal")}">${legalLinks()}</nav>
        <div class="grow"></div>
        <div class="sticky-cta">
          ${R ? `<button class="btn btn-primary" data-a="resume">${L("Weiterspielen", "Continue")}</button>
          <button class="btn btn-ghost" data-a="discardSession" ${avail.length ? "" : "disabled"}>${L("Neuen Abend starten", "Start a new game")}</button>`
          : `<button class="btn btn-primary" data-a="start" ${avail.length ? "" : "disabled"}>${L("Runde starten", "Start playing")}</button>`}
        </div>
      </section>`;
    },

    card() {
      return `<section class="screen">
        ${topbar(0)}
        ${cardHTML(S.card)}
        <p class="hint">${S.card.custom ? L("Eure eigene Frage. Lest sie laut vor.", "Your own question. Read it out loud.") : L("Lest die Frage laut vor. Nicht euer Thema? Karte zur Seite wischen.", "Read the question out loud. Not your thing? Swipe the card away.")}</p>
        <div class="grow"></div>
        <div class="actions">
          <button class="btn btn-primary" data-a="beginVote">${L("Verdeckt einordnen", "Vote in secret")}</button>
          <div class="btn-row">
            <button class="btn btn-ghost" data-a="skip">${S.card.custom ? L("Karte ziehen", "Draw a card") : L("Andere Karte", "Other card")}</button>
            <button class="btn btn-ghost" data-a="openCustom">${S.card.custom ? L("Bearbeiten", "Edit") : L("Eigene Frage", "Own question")}</button>
          </div>
        </div>
      </section>`;
    },

    custom() {
      const d = S.draft;
      const editing = S.card && S.card.custom && S.customBack === "card";
      const ex = EXAMPLES.map((e, i) => `<button class="chip" data-a="fillExample" data-v="${i}">${esc(e.q)}</button>`).join("");
      const recent = (store.customs || []).filter((c) => c.q !== d.q).slice(0, 4);
      const rec = recent.map((c, i) => `<button class="chip" data-a="useRecent" data-v="${store.customs.indexOf(c)}">${esc(c.q)}</button>`).join("");
      const ok = d.q.trim().length >= 8;
      return `<section class="screen custom">
        <div class="top">
          <button class="icon-btn" data-a="closeCustom" aria-label="${L("Zurück", "Back")}">‹</button>
          <span class="top-title">${editing ? L("Frage bearbeiten", "Edit question") : L("Eigene Frage", "Own question")}</span>
          <span style="width:40px"></span>
        </div>
        <label class="field">
          <span class="field-label">${L("Eure Frage", "Your question")}</span>
          <textarea id="f-q" data-f="q" rows="3" maxlength="140" placeholder="${L("z. B. Ist Pünktlichkeit überbewertet?", "e.g. Is punctuality overrated?")}" enterkeyhint="done">${esc(d.q)}</textarea>
          <span class="field-hint">${L("Am besten eine Frage, bei der man sich zwischen zwei Polen einordnen kann.", "Ideally a question where you can place yourself between two poles.")} <span id="q-count">${d.q.length}</span>/140</span>
        </label>
        <div class="field">
          <span class="field-label">${L("Skala", "Scale")}</span>
          <div class="poles-edit">
            <label><i>0</i><input id="f-l" data-f="l" maxlength="18" placeholder="${L("Dagegen", "Against")}" value="${esc(d.l)}" enterkeyhint="next"></label>
            <label><i>10</i><input id="f-r" data-f="r" maxlength="18" placeholder="${L("Dafür", "For")}" value="${esc(d.r)}" enterkeyhint="next"></label>
          </div>
        </div>
        <label class="field">
          <span class="field-label">${L("Kontext", "Context")} <em>${L("optional", "optional")}</em></span>
          <textarea id="f-ctx" data-f="ctx" rows="2" maxlength="180" placeholder="${L("Ein, zwei Sätze, damit alle vom Gleichen reden.", "One or two sentences so everyone talks about the same thing.")}" enterkeyhint="done">${esc(d.ctx)}</textarea>
        </label>
        ${!d.q ? `<div class="section"><h2>${rec ? L("Zuletzt gestellt", "Recently asked") : L("Ideen zum Loslegen", "Ideas to get started")}</h2><div class="chips stack">${rec || ex}</div></div>` : ""}
        <div class="grow"></div>
        <div class="actions">
          <button class="btn btn-primary" id="play-custom" data-a="playCustom" ${ok ? "" : "disabled"}>${editing ? L("Übernehmen", "Apply") : L("Frage spielen", "Play question")}</button>
        </div>
      </section>`;
    },

    handoff() {
      const total = n();
      return `<section class="screen">
        <div class="top"><button class="icon-btn" data-a="quit" aria-label="${L("Runde verlassen", "Leave round")}">✕</button></div>
        <div class="handoff">
          <div class="eyes">🙈</div>
          <div class="count">${S.phase === "pre" ? L("Einordnen", "Vote") : L("Nochmal einordnen", "Vote again")} · ${S.idx + 1} ${L("von", "of")} ${total}</div>
          <div class="who">${esc(nameOf(S.idx))}</div>
          <div class="sub">${L("Handy nehmen. Alle anderen schauen weg.", "Take the phone. Everyone else looks away.")}</div>
        </div>
        <div class="actions">
          <button class="btn btn-primary" data-a="iam">${L("Ich bin", "I am")} ${esc(nameOf(S.idx))}</button>
        </div>
      </section>`;
    },

    input() {
      const c = S.cur;
      const pre = S.phase === "pre";
      const ready = pre ? c.tp && c.tg : c.tp;
      const prev = !pre ? `<p class="prev">${L(`Vorhin hast du ${S.pre[S.idx].pos} gewählt. Bleiben ist völlig okay.`, `Earlier you picked ${S.pre[S.idx].pos}. Staying put is totally fine.`)}</p>` : "";
      return `<section class="screen">
        <div class="who-tag">${esc(nameOf(S.idx))} · ${L("nur für dich", "just for you")}</div>
        <p class="q-mini">${S.card.q}</p>
        ${sliderHTML("pos", pre ? L("Wo stehst du?", "Where do you stand?") : L("Wo stehst du jetzt?", "Where do you stand now?"), "", 1, c.pos, c.tp)}
        ${prev}
        ${pre ? sliderHTML("guess", L("Wo landet der Schnitt aller?", "Where will the average land?"), L("Du zählst mit. Wer am nächsten dran ist, bekommt einen Punkt.", "You count too. Closest guess gets a point."), 0.5, c.guess, c.tg) : ""}
        <div class="grow"></div>
        <div class="actions">
          <button class="btn btn-primary" id="submit" data-a="submit" ${ready ? "" : "disabled"}>${L("Verdecken & weitergeben", "Hide & pass on")}</button>
        </div>
      </section>`;
    },

    ready() {
      const final = S.phase === "post";
      return `<section class="screen">
        ${topbar(final ? 3 : 1)}
        <div class="center-stack">
          <div style="font-size:54px;margin-bottom:14px">${final ? "🔁" : "🥁"}</div>
          <h1 class="big-msg">${L(`Alle haben ${final ? "nochmal " : ""}gewählt.`, final ? "Everyone has voted again." : "Everyone has voted.")}</h1>
          <p class="lede">${L("Legt das Handy in die Mitte, damit alle es sehen.", "Put the phone in the middle so everyone can see.")}</p>
        </div>
        <div class="actions"><button class="btn btn-primary" data-a="${final ? "showFinal" : "showReveal"}">${L("Auflösen", "Reveal")}</button></div>
      </section>`;
    },

    reveal() {
      const vals = S.pre.map((p) => p.pos);
      const { a, who } = closest();
      if (!S.awarded) { who.forEach((i) => S.session.points[i]++); S.awarded = true; }
      const lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo;
      const head = span >= 6 ? L("Ihr liegt weit auseinander. Perfekter Stoff.", "You're far apart. Perfect material.")
        : span <= 2 ? L("Ziemlich einig. Wer findet trotzdem ein Haar in der Suppe?", "Pretty much agreed. Who can still find a catch?")
        : L("Unterschiedlich genug für ein gutes Gespräch.", "Different enough for a good conversation.");
      const lean = a < 4 ? L(`Der Tisch tendiert zu „${S.card.left}“.`, `The table leans towards “${S.card.left}”.`) : a > 6 ? L(`Der Tisch tendiert zu „${S.card.right}“.`, `The table leans towards “${S.card.right}”.`) : L("Der Tisch steht ungefähr in der Mitte.", "The table is roughly in the middle.");
      const wNames = who.map(nameOf).map(esc).join(" & ");
      const wGuess = who.length === 1 ? ` · ${L("geschätzt", "guessed")} ${fmt(S.pre[who[0]].guess)}` : "";
      return `<section class="screen">
        ${topbar(1)}
        <h1 class="result-head">${head}</h1>
        <p class="lede">${lean}</p>
        <div class="scale-wrap">${scaleHTML(vals, { a })}</div>
        <div class="stat-row">
          <div class="stat"><b>${lo}–${hi}</b><span>${L("Spannweite", "Range")}</span></div>
          <div class="stat"><b>${fmt(a)}</b><span>${L("Durchschnitt", "Average")}</span></div>
        </div>
        <div class="winner"><span class="e">🎯</span><div><b>${wNames} ${who.length > 1 ? L("lagen am nächsten", "were closest") : L("lag am nächsten", "was closest")}</b><span>+1 ${L("Punkt", "point")}${wGuess}</span></div></div>
        ${tip("reveal", L("Ihr seht nur Punkte, keine Namen. Wer mag, verrät selbst, wo er steht.", "You only see dots, no names. Anyone who wants to can say where they stand."))}
        <div class="grow"></div>
        <div class="actions"><button class="btn btn-primary" data-a="talk">${L("Jetzt reden", "Start talking")}</button></div>
      </section>`;
    },

    talk() {
      const c = S.card;
      const h = (k, e, l, dis) => `<button class="helper ${S.used[k] ? "used" : ""}" data-a="sheet" data-v="${k}" ${dis ? "disabled" : ""}><span class="e">${e}</span>${l}</button>`;
      return `<section class="screen talk">
        ${topbar(2)}
        <p class="q-mini">${c.q}</p>
        <div class="talk-center">
          <h1 class="big-msg">${L("Handy weg.<br>Redet.", "Phone down.<br>Talk.")}</h1>
          <p class="lede">${L("Wer mag anfangen? Am besten jemand vom Rand der Skala.", "Who wants to start? Ideally someone from the edge of the scale.")}</p>
          <div class="timer" id="timer">${mmss(S.talkSec)}</div>
        </div>
        ${c.guide
          ? tip("guide", L("Diese Karte hat einen Leitfaden. Eine Person liest Schritt für Schritt vor, der Rest diskutiert. Ihr könnt jederzeit aussteigen.", "This card has a guide. One person reads it step by step, the others discuss. You can stop at any time."))
          : tip("talk", L("Die Karten unten sind Nachschub, kein Pflichtprogramm. Zieht sie nur, wenn das Gespräch stockt oder einseitig wird.", "The cards below are backup, not homework. Only use them if the conversation stalls or gets one-sided."))}
        ${c.guide ? `<button class="guide-btn ${S.used.guide ? "used" : ""}" data-a="openGuide">
            <span class="g-ic" aria-hidden="true">🧭</span>
            <span><b>${L("Gesprächsleitfaden", "Discussion guide")}</b><small>${S.guideStep > 0 ? L(`Weiter bei Schritt ${S.guideStep + 1} von ${GUIDE_LEN}`, `Continue at step ${S.guideStep + 1} of ${GUIDE_LEN}`) : L(`${GUIDE_LEN} kurze Schritte · eine Person liest vor`, `${GUIDE_LEN} short steps · one person reads`)}</small></span>
            <span class="chev" aria-hidden="true">›</span>
          </button>`
          : store.tips.talk ? `<div class="helpers-title">${L("Stockt es oder wird es einseitig? Holt euch Nachschub:", "Stalling or one-sided? Get some backup:")}</div>` : ""}
        <div class="helpers">
          ${h("persp", "⚖️", L("Perspektiven", "Perspectives"))}
          ${h("twist", "🃏", L("Twist-Karte", "Twist card"))}
          ${c.facts ? h("facts", "📌", L("Fakten", "Facts")) : ""}
          ${c.trap ? h("trap", "🧠", L("Die Denkfalle", "The trap")) : ""}
        </div>
        <div class="actions"><button class="btn btn-primary" data-a="beginPost">${L("Nochmal einordnen", "Vote again")}</button></div>
      </section>`;
    },

    final() {
      logRound();
      const pre = S.pre.map((p) => p.pos), post = S.post;
      const a1 = avg(pre), a2 = avg(post), d = a2 - a1;
      const moved = post.filter((v, i) => v !== pre[i]).length;
      const span1 = Math.max(...pre) - Math.min(...pre), span2 = Math.max(...post) - Math.min(...post);
      let head;
      const one = Math.abs(d) < 1.05 && Math.abs(d) >= 0.95;
      if (moved === 0) head = L("Keiner hat sich bewegt. Aber versteht ihr die andere Seite jetzt besser?", "Nobody moved. But do you understand the other side better now?");
      else if (Math.abs(d) < 0.5) head = span2 < span1 ? L("Im Schnitt kaum Bewegung, aber ihr seid näher zusammengerückt.", "Hardly any movement on average, but you've moved closer together.") : L("Im Schnitt kaum Bewegung, aber einzelne haben umgedacht.", "Hardly any movement on average, but some of you changed your minds.");
      else head = L(`Der Tisch hat sich um ${fmt(Math.abs(d))} ${one ? "Punkt" : "Punkte"} Richtung „${d < 0 ? S.card.left : S.card.right}“ bewegt.`, `The table moved ${fmt(Math.abs(d))} ${one ? "point" : "points"} towards “${d < 0 ? S.card.left : S.card.right}”.`);
      const spanTxt = `${Math.min(...pre)}–${Math.max(...pre)} → ${Math.min(...post)}–${Math.max(...post)}`;
      const r = (v, e) => `<button class="${S.rating === v ? "on" : ""}" data-a="rate" data-v="${v}" aria-label="${v === 1 ? L("Gute Karte", "Good card") : L("Schwache Karte", "Weak card")}">${e}</button>`;
      return `<section class="screen">
        ${topbar(3)}
        <h1 class="result-head">${head}</h1>
        <div class="scale-wrap">
          <div class="scale-title">○ ${L("vorher", "before")} Ø ${fmt(a1)} &nbsp;·&nbsp; ● ${L("nachher", "after")} Ø ${fmt(a2)}</div>
          ${scaleHTML(post, { a: a2, ghost: pre, ghostA: a1 })}
        </div>
        <div class="stat-row">
          <div class="stat"><b>${moved} ${L("von", "of")} ${post.length}</b><span>${L("haben ihre Zahl geändert", "changed their number")}</span></div>
          <div class="stat"><b>${spanTxt}</b><span>${L("Spannweite vorher → nachher", "Range before → after")}</span></div>
        </div>
        <p class="small muted center" style="margin:10px 0 0">${mmss(S.talkSec)} ${L("geredet", "talked")}${canShare ? ` · <button class="link-btn inline" data-a="shareRound">${L("Ergebnis teilen", "Share result")}</button>` : ""}</p>
        <div class="rate"><span>${L("Wie war die Karte?", "How was this card?")}</span><div>${r(1, "👍")}${r(-1, "👎")}</div></div>
        <div class="grow"></div>
        <div class="actions">
          <button class="btn btn-primary" data-a="next">${L("Nächste Karte", "Next card")}</button>
          <button class="btn btn-ghost" data-a="endEvening">${L("Abend beenden", "End game")}</button>
        </div>
      </section>`;
    },

    score() {
      const s = S.session || { rounds: 0, points: [], talkSec: 0 };
      const rows = store.players.map((_, i) => ({ i, p: s.points[i] || 0 })).sort((x, y) => y.p - x.p);
      const top = rows.length ? rows[0].p : 0;
      const list = rows.map((r, k) => `<div class="rank-row ${r.p === top && top > 0 ? "first" : ""}">
          <span class="pos">${r.p === top && top > 0 ? "🏆" : k + 1}</span><span class="n">${esc(nameOf(r.i))}</span><span class="p">${r.p} ${r.p === 1 ? L("Punkt", "point") : L("Punkte", "points")}</span></div>`).join("");
      const ag = (v, l) => `<button class="chip ${S.again === v ? "on" : ""}" data-a="again" data-v="${v}">${l}</button>`;
      return `<section class="screen">
        <div class="top"><span></span><span></span><span></span></div>
        <h1 class="big-msg">${L("Euer Abend", "Your game")}</h1>
        <p class="lede">${s.rounds} ${s.rounds === 1 ? L("Karte", "card") : L("Karten", "cards")} · ${s.talkSec < 60 ? L("unter 1 Min.", "under 1 min") : Math.round(s.talkSec / 60) + L(" Min.", " min")} ${L("geredet", "talked")}</p>
        <div class="section"><h2>${L("Beste Schätzer", "Best guessers")}</h2></div>
        <div class="rank" style="margin-top:0">${list}</div>
        <div class="again">
          <p>${L("Würdet ihr das nochmal spielen?", "Would you play this again?")}</p>
          <div class="chips">${ag("ja", L("Ja", "Yes"))}${ag("vielleicht", L("Vielleicht", "Maybe"))}${ag("nein", L("Nein", "No"))}</div>
        </div>
        ${S.again === "ja" ? `<div class="reco">
            <p><b>${L("Schön!", "Great!")}</b> ${L("Kennt ihr noch eine Runde, die das mögen würde?", "Know another group who'd enjoy this?")}</p>
            <button class="btn btn-secondary" data-a="shareApp">${L("Standpunkt weiterempfehlen", "Recommend Standpunkt")}</button>
          </div>`
          : S.again ? `<div class="reco">
            <p>${L("Danke für die Ehrlichkeit. Was hat gefehlt? Zwei Sätze helfen mir sehr.", "Thanks for being honest. What was missing? Two sentences help me a lot.")}</p>
            <a class="btn btn-secondary" href="${esc(feedbackHref())}">${L("Feedback per E-Mail", "Feedback by email")}</a>
          </div>` : ""}
        <div class="grow"></div>
        <div class="actions"><button class="btn btn-primary" data-a="home">${L("Fertig", "Done")}</button></div>
      </section>`;
    },
  };

  // ---------- Sheets ----------
  const sheets = {
    deck() {
      const keys = Object.keys(CATS);
      const all = keys.every((k) => store.cats.includes(k));
      const tiles = keys.map((k) => {
        const v = CATS[k], on = store.cats.includes(k);
        const cnt = CARDS.filter((c) => c.cat === k && store.depths.includes(c.depth)).length;
        return `<button class="cat-tile ${on ? "on" : ""}" style="--c:${v.color}" data-a="toggleCat" data-v="${k}" aria-pressed="${on}">
            <span class="ct-top"><span class="dot"></span><span class="ct-check" aria-hidden="true">${on ? "✓" : ""}</span></span>
            <b>${v.label}</b><small>${v.desc}</small><em>${cnt} ${cnt === 1 ? L("Karte", "card") : L("Karten", "cards")}</em>
          </button>`;
      }).join("");
      const dsub = L({ 1: "zum Warmwerden", 2: "mit Reibung", 3: "geht tiefer" }, { 1: "to warm up", 2: "with friction", 3: "goes deeper" });
      const depths = [1, 2, 3].map((d) => `<button class="seg ${store.depths.includes(d) ? "on" : ""}" data-a="toggleDepth" data-v="${d}" aria-pressed="${store.depths.includes(d)}">
          ${depthDots(d)}<b>${DEPTHS[d]}</b><small>${dsub[d]}</small></button>`).join("");
      const avail = CARDS.filter((c) => store.cats.includes(c.cat) && store.depths.includes(c.depth)).length;
      return `<div class="sheet-head"><h3>${L("Themen", "Topics")}</h3><button class="link-btn" data-a="allCats">${all ? L("Keine", "None") : L("Alle auswählen", "Select all")}</button></div>
        <div class="cat-grid">${tiles}</div>
        <div class="sheet-head" style="margin-top:20px"><h3>${L("Tiefe", "Depth")}</h3></div>
        <div class="segs">${depths}</div>
        <div class="actions sheet-sticky">
          <button class="btn btn-primary" data-a="closeSheet" ${avail ? "" : "disabled"}>${avail ? L(`Fertig · ${avail} Karten im Stapel`, `Done · ${avail} cards in the deck`) : L("Wähle Thema und Tiefe", "Pick a topic and depth")}</button>
        </div>`;
    },
    guide() {
      const steps = guideSteps(S.card), i = S.guideStep, st = steps[i], last = i === steps.length - 1;
      return `<div class="sheet-head"><h3>${L("Gesprächsleitfaden", "Discussion guide")}</h3><button class="link-btn" data-a="closeSheet">${L("Pause", "Pause")}</button></div>
        <div class="g-prog" aria-hidden="true">${steps.map((_, k) => `<i class="${k < i ? "done" : k === i ? "on" : ""}"></i>`).join("")}</div>
        <div class="g-step">
          <span class="g-k">${st.k}</span>
          <h2 class="g-title">${st.t}</h2>
          ${st.h}
        </div>
        <div class="g-nav">
          ${i > 0 ? `<button class="btn btn-secondary" data-a="guideStep" data-v="-1">${L("Zurück", "Back")}</button>` : ""}
          ${last ? `<button class="btn btn-primary" data-a="guideDone">${L("Nochmal einordnen", "Vote again")}</button>`
            : `<button class="btn btn-primary" data-a="guideStep" data-v="1">${i === 0 ? L("Los geht's", "Let's go") : L("Weiter", "Next")}</button>`}
        </div>`;
    },
    confirm() {
      const a = S.ask;
      return `<p class="exit-q" style="margin-bottom:6px">${a.msg}</p><p class="muted" style="margin:0 0 18px">${a.sub}</p>
        <div class="actions" style="margin-top:0">
          <button class="btn btn-primary" data-a="${a.act}">${a.yes}</button>
          <button class="btn btn-ghost" data-a="cancelAsk">${L("Abbrechen", "Cancel")}</button>
        </div>`;
    },
    persp() {
      const c = S.card;
      if (c.custom) {
        return `<h3>${L("Neue Blickwinkel", "New angles")}</h3>
          <p class="muted" style="margin:0 0 14px">${L("Für eure eigene Frage gibt es keine vorbereiteten Perspektiven. Baut sie selbst:", "There are no prepared perspectives for your own question. Build them yourselves:")}</p>
          <div class="persp"><span class="lbl">${L("Perspektive", "Perspective")} A</span><b>${L(`Das stärkste Argument für „${c.left}“`, `The strongest argument for “${c.left}”`)}</b><p>${L("Jemand, der eher auf dieser Seite steht, formuliert es freiwillig in zwei Sätzen.", "Someone leaning towards this side volunteers to put it in two sentences.")}</p></div>
          <div class="persp"><span class="lbl">${L("Perspektive", "Perspective")} B</span><b>${L(`Das stärkste Argument für „${c.right}“`, `The strongest argument for “${c.right}”`)}</b><p>${L("Und jetzt die andere Seite. Dann fragt euch: Welches Argument hat niemand am Tisch bisher genannt?", "Now the other side. Then ask yourselves: which argument has nobody at the table mentioned yet?")}</p></div>`;
      }
      return `<h3>${L("Neue Blickwinkel", "New angles")}</h3>
        ${c.persp.map((p, i) => `<div class="persp"><span class="lbl">${L("Perspektive", "Perspective")} ${"AB"[i]}</span><b>${p.t}</b><p>${p.x}</p></div>`).join("")}
        ${c.third ? `<div class="persp third"><span class="lbl">${L("Ein dritter Weg?", "A third way?")}</span><p>${c.third}</p></div>` : ""}
        <p class="disclaimer">${L("Lest beide vor, auch die, die euch weniger gefällt.", "Read both out loud, including the one you like less.")}</p>`;
    },
    twist() {
      const t = S.card.twist;
      return `<h3>${L("Twist-Karte", "Twist card")}</h3><div class="twist-card"><span class="lbl">${L("Neue Regel für diese Runde", "New rule for this round")}</span><b>${t.t}</b><p>${t.x}</p></div>`;
    },
    trap() {
      const t = S.card.trap;
      return `<h3>${L("Die Denkfalle", "The thinking trap")}</h3><div class="twist-card trap-card"><span class="lbl">${L("Was dahintersteckt", "What's behind it")}</span><b>${t.t}</b><p>${t.x}</p></div>
        <p class="disclaimer">${L("Erst reden, dann aufdecken: Wer die Falle kennt, tappt nicht weniger hinein, aber merkt es öfter.", "Talk first, then reveal: knowing the trap doesn't stop you falling in, but you notice it more often.")}</p>`;
    },
    facts() {
      return `<h3>${L("Hintergrund", "Background")}</h3><ul class="facts">${S.card.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
        <p class="disclaimer">${L("Stand: Dezember 2026, ohne Gewähr. Fakten klären die Lage, entscheiden aber nicht die Wertefrage.", "As of December 2026, without guarantee. Facts clarify the situation, but they don't settle the question of values.")}
          <a href="${esc(reportHref(S.card))}">${L("Fehler melden", "Report an error")}</a></p>`;
    },
    exit() {
      if (!S.exitQ) S.exitQ = pick(EXITS);
      const inGame = S.screen !== "home" && S.screen !== "score";
      return `<h3>${L("Notausgang · kein Grund nötig", "Way out · no reason needed")}</h3>
        <p class="exit-q">${S.exitQ}</p>
        <div class="actions" style="margin-top:0">
          <button class="btn btn-secondary" data-a="exitAnother">${L("Andere Frage", "Another question")}</button>
          ${inGame ? `<button class="btn btn-secondary" data-a="exitSwitch">${L("Thema wechseln", "Change topic")}</button>` : ""}
          <button class="btn btn-ghost" data-a="closeSheet">${L("Zurück zum Thema", "Back to the topic")}</button>
        </div>
        ${inGame && S.card && !S.card.custom ? `<p class="report-line"><a href="${esc(reportHref(S.card))}">${L("Diese Karte ist falsch oder verletzend? Melden", "Is this card wrong or hurtful? Report it")}</a></p>` : ""}
        <nav class="legal-links" aria-label="${L("Rechtliches", "Legal")}">${legalLinks()}</nav>`;
    },
    names() {
      return `<h3>${L("Namen", "Names")}</h3>
        ${store.players.map((p, i) => `<div class="name-row"><span>${i + 1}</span><input type="text" maxlength="16" value="${esc(p)}" data-name="${i}" autocomplete="off" autocorrect="off" enterkeyhint="done" placeholder="${L("Spieler", "Player")} ${i + 1}"></div>`).join("")}
        <p class="disclaimer">${L("In dieser Reihenfolge wird das Handy weitergegeben. Die Namen bleiben nur auf diesem Gerät.", "The phone is passed around in this order. Names stay on this device only.")}</p>
        <div class="actions"><button class="btn btn-primary" data-a="closeSheet">${L("Fertig", "Done")}</button></div>`;
    },
    howto() {
      return L(`<h3>So geht's</h3>
        <ol class="howto-list">
          <li><b>Frage vorlesen</b>Eine Karte, zwei Sätze Kontext, mehr nicht.</li>
          <li><b>Verdeckt einordnen</b>Das Handy geht reihum. Jeder setzt sich auf 0–10 und schätzt den Schnitt des Tisches.</li>
          <li><b>Auflösen</b>Alle sehen die anonyme Verteilung. Wer am besten geschätzt hat, bekommt einen Punkt.</li>
          <li><b>Reden</b>Handy weg. Perspektiven, Twist-Karte und Fakten nur bei Bedarf.</li>
          <li><b>Nochmal einordnen</b>Hat sich der Tisch bewegt? Niemand muss zugeben, dass er umgedacht hat.</li>
        </ol>
        <p class="disclaimer">Notausgang: Jeder darf jederzeit ohne Begründung auf eine leichte Frage wechseln. Karten mit „Leitfaden“ führen euch Schritt für Schritt durch einen kniffligen Fall.</p>
        <p class="disclaimer">Datenschutz: Alles bleibt auf diesem Gerät. Kein Konto, keine Werbung, kein Tracking, es werden keine Daten gesendet.</p>
        <nav class="legal-links" aria-label="Rechtliches">${legalLinks()}</nav>`,
        `<h3>How it works</h3>
        <ol class="howto-list">
          <li><b>Read the question</b>One card, two sentences of context, nothing more.</li>
          <li><b>Vote in secret</b>The phone goes round. Everyone places themselves from 0–10 and guesses the table's average.</li>
          <li><b>Reveal</b>Everyone sees the anonymous spread. The best guess gets a point.</li>
          <li><b>Talk</b>Phone down. Perspectives, twist card and facts only if needed.</li>
          <li><b>Vote again</b>Did the table move? Nobody has to admit they changed their mind.</li>
        </ol>
        <p class="disclaimer">Way out: anyone can switch to a light question at any time, no reason needed. Cards marked “Guide” walk you step by step through a tricky case.</p>
        <p class="disclaimer">Privacy: everything stays on this device. No account, no ads, no tracking, no data is sent anywhere.</p>
        <nav class="legal-links" aria-label="Legal">${legalLinks()}</nav>`);
    },
    log() {
      const LG = store.log;
      const rounds = LG.filter((x) => !x.skip && !x.evening && Array.isArray(x.pre) && Array.isArray(x.post) && x.pre.length);
      const skips = LG.filter((x) => x.skip).length;
      const evenings = LG.filter((x) => x.evening);
      const talkAvg = rounds.length ? avg(rounds.map((r) => r.talk)) : 0;
      const shiftAvg = rounds.filter((r) => r.post.length).length
        ? avg(rounds.filter((r) => r.post.length).map((r) => Math.abs(avg(r.post) - avg(r.pre)))) : 0;
      const ups = rounds.filter((r) => r.rating === 1).length, downs = rounds.filter((r) => r.rating === -1).length;
      const againYes = evenings.filter((e) => e.again === "ja").length;
      const per = CARDS.map((c) => {
        const rs = rounds.filter((r) => r.id === c.id);
        return { c, k: rs.length, up: rs.filter((r) => r.rating === 1).length, dn: rs.filter((r) => r.rating === -1).length,
          sk: LG.filter((x) => x.skip && x.id === c.id).length,
          sh: rs.length ? avg(rs.map((r) => Math.abs(avg(r.post) - avg(r.pre)))) : null };
      }).filter((x) => x.k || x.sk);
      const own = rounds.filter((r) => r.custom && typeof r.custom.q === "string").reverse();
      const stat = (b, s) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`;
      return `<h3>${L("Testprotokoll · nur auf diesem Gerät", "Test log · on this device only")}</h3>
        <div class="log-grid">
          ${stat(rounds.length, L("Runden gespielt", "Rounds played"))}
          ${stat(evenings.length ? `${againYes}/${evenings.length}` : "–", L("Abende mit „nochmal: Ja“", "Games with “again: yes”"))}
          ${stat(mmss(Math.round(talkAvg)), L("Ø Redezeit pro Karte", "Avg talk time per card"))}
          ${stat(fmt(shiftAvg), L("Ø Bewegung (Punkte)", "Avg movement (points)"))}
          ${stat(`${ups} / ${downs}`, "👍 / 👎")}
          ${stat(skips, L("Karten übersprungen", "Cards skipped"))}
        </div>
        ${per.length ? `<table class="log-table"><tr><th>${L("Karte", "Card")}</th><th>${L("Runden", "Rounds")}</th><th>👍/👎</th><th>Skip</th><th>${L("Ø Bew.", "Avg mov.")}</th></tr>
          ${per.map((x) => `<tr><td>${x.c.id}</td><td>${x.k}</td><td>${x.up}/${x.dn}</td><td>${x.sk}</td><td>${x.sh == null ? "–" : fmt(x.sh)}</td></tr>`).join("")}</table>` : ""}
        ${own.length ? `<h3 style="margin-top:6px">${L("Eigene Fragen", "Own questions")} · ${own.length}</h3><p class="disclaimer" style="margin:-6px 0 10px">${L("Zeigt, welche Themen sich Leute selbst wünschen.", "Shows which topics people want themselves.")}</p>
          <ul class="own-list">${own.map((r) => `<li><span>${esc(r.custom.q)}</span><small>${r.rating === 1 ? "👍 · " : r.rating === -1 ? "👎 · " : ""}${L("Ø Bew.", "Avg mov.")} ${fmt(Math.abs(avg(r.post) - avg(r.pre)))} · ${mmss(r.talk)} ${L("geredet", "talked")}</small></li>`).join("")}</ul>` : ""}
        ${!rounds.length ? `<p class="muted">${L("Noch keine Daten. Spielt eine Runde.", "No data yet. Play a round.")}</p>` : ""}
        <div class="actions" style="margin-top:0">
          <button class="btn btn-secondary" data-a="copyLog">${L("Als Text kopieren", "Copy as text")}</button>
          <button class="btn btn-ghost" data-a="resetPlayed">${L("Gespielte Karten zurücksetzen", "Reset played cards")}</button>
          <button class="btn btn-ghost" data-a="clearLog" style="color:#e07a6b">${L("Protokoll löschen", "Delete log")}</button>
        </div>`;
    },
  };

  // ---------- Render ----------
  let timerInt = null, lastScreen = null, lastSheet = null, lastCard = null, cdTimers = [];
  let sheetTop = false, lastSheetBefore = null;

  // 3 – 2 – 1 vor jeder Auflösung: kleiner Spannungsmoment
  function runCountdown() {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 250 : 650;
    [2, 1].forEach((num, k) => cdTimers.push(setTimeout(() => {
      const el = document.getElementById("cd");
      if (!el) return;
      const fresh = el.cloneNode(false); // Animation neu starten
      fresh.textContent = num;
      el.replaceWith(fresh);
    }, step * (k + 1))));
    cdTimers.push(setTimeout(() => { S.screen = S.cdTarget; render(); }, step * 3));
  }

  // Karte zur Seite wischen = andere Karte
  function bindCardSwipe() {
    if (S.screen !== "card") return;
    const card = document.querySelector(".screen .card");
    if (!card) return;
    let x0 = null, dx = 0;
    card.addEventListener("pointerdown", (e) => {
      x0 = e.clientX; dx = 0;
      card.style.animation = "none";
      card.style.transition = "none";
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove", (e) => {
      if (x0 == null) return;
      dx = e.clientX - x0;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`;
    });
    const end = () => {
      if (x0 == null) return;
      x0 = null;
      card.style.transition = "transform .28s ease, opacity .28s ease";
      if (Math.abs(dx) > 90) {
        card.style.transform = `translateX(${Math.sign(dx) * 520}px) rotate(${Math.sign(dx) * 22}deg)`;
        card.style.opacity = "0";
        setTimeout(() => { actions.skip(); render(); }, 220);
      } else {
        card.style.transform = "";
      }
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }
  const CLOSABLE = ["persp", "twist", "facts", "trap", "howto", "log"];
  function render() {
    const html = screens[S.screen]();
    const close = CLOSABLE.includes(S.sheet) ? `<div class="actions"><button class="btn btn-secondary" data-a="closeSheet">${L("Schließen", "Close")}</button></div>` : "";
    const sheet = S.sheet ? `<div class="backdrop" data-a="closeSheet"><div class="sheet sheet-${S.sheet}" data-a="noop" role="dialog" aria-modal="true"><div class="grabber"></div>${sheets[S.sheet]()}${close}</div></div>` : "";
    // Animationen nur beim Wechsel des Screens bzw. beim Öffnen eines Sheets abspielen
    $app.classList.toggle("no-anim", S.screen === lastScreen && S.card === lastCard);
    $app.classList.toggle("sheet-stay", !!S.sheet && S.sheet === lastSheet);
    // Spürbares Feedback in der App: Auflösung und Ergebnis kräftig, neue Karte leicht
    if (S.screen !== lastScreen && (S.screen === "reveal" || S.screen === "final")) haptic("success");
    else if (S.card !== lastCard && S.screen === "card") haptic("tap");
    lastScreen = S.screen; lastSheet = S.sheet; lastCard = S.card;
    // Scrollposition im Sheet behalten (z. B. beim Antippen von Themen), außer bei neuem Leitfaden-Schritt
    const oldSheet = document.querySelector(".sheet");
    const keep = oldSheet && S.sheet && S.sheet === lastSheetBefore && !sheetTop ? oldSheet.scrollTop : 0;
    sheetTop = false; lastSheetBefore = S.sheet;
    $app.innerHTML = html + sheet;
    if (keep) { const ns = document.querySelector(".sheet"); if (ns) ns.scrollTop = keep; }
    bindRanges();
    bindCardSwipe();
    bindOnboardingSwipe();
    cdTimers.forEach(clearTimeout); cdTimers = [];
    if (S.screen === "countdown") runCountdown();
    clearInterval(timerInt);
    if (S.screen === "talk") {
      timerInt = setInterval(() => {
        S.talkSec = Math.floor((Date.now() - S.talkStart) / 1000);
        const el = document.getElementById("timer");
        if (el) el.textContent = mmss(S.talkSec);
        if (S.talkSec % 5 === 0) saveSession();
      }, 1000);
    }
    saveSession();
  }

  function bindRanges() {
    document.querySelectorAll(".range").forEach((r) => {
      const k = r.dataset.k;
      const update = () => {
        const v = parseFloat(r.value);
        if (S.cur[k] !== v) haptic("tick");
        S.cur[k] = v;
        S.cur[k === "pos" ? "tp" : "tg"] = true;
        r.classList.remove("untouched");
        const out = document.getElementById("v-" + k);
        out.textContent = fmtShort(v);
        out.classList.remove("q-mark");
        const pre = S.phase === "pre";
        document.getElementById("submit").disabled = !(pre ? S.cur.tp && S.cur.tg : S.cur.tp);
      };
      r.addEventListener("input", update);
      // Tippen auf die Leiste springt direkt zum Wert (iOS Safari macht das nicht von selbst)
      r.addEventListener("pointerdown", (e) => {
        const rect = r.getBoundingClientRect();
        const inset = 17; // halbe Daumenbreite
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left - inset) / (rect.width - inset * 2)));
        const step = parseFloat(r.step);
        r.value = Math.round((ratio * 10) / step) * step;
        update();
      });
    });
  }

  // ---------- Aktionen ----------
  const actions = {
    noop() {},
    start() { startEvening(); return false; },
    dailyPlay() { const c = dailyCard(); if (c) startEvening(null, c); return false; },
    dailyShare() {
      const c = dailyCard();
      if (!c) return false;
      const url = isNative ? "" : " " + location.origin + location.pathname;
      const text = L(`Frage des Tages: „${c.q}“\n0 = ${c.left}, 10 = ${c.right}. Wo stehst du? Schreib deine Zahl.\n\nAus Standpunkt, dem Gesprächsspiel:${url}`,
        `Question of the day: “${c.q}”\n0 = ${c.left}, 10 = ${c.right}. Where do you stand? Reply with your number.\n\nFrom Standpunkt, the conversation game:${url}`);
      if (isNative) callNative("Share", "share", { title: "Standpunkt", text, dialogTitle: L("Frage des Tages teilen", "Share question of the day") }).catch(() => {});
      else if (navigator.share) navigator.share({ title: "Standpunkt", text }).catch(() => {});
      else fallbackCopy(text);
      return false;
    },
    focusPlay(v) { startEvening(v); return false; },
    allCats() {
      const keys = Object.keys(CATS);
      store.cats = keys.every((k) => store.cats.includes(k)) ? [] : keys.slice();
      save();
    },
    openGuide() { S.sheet = "guide"; S.used.guide = true; },
    guideStep(v) {
      S.guideStep = Math.max(0, Math.min(GUIDE_LEN - 1, S.guideStep + parseInt(v, 10)));
      S.guideMax = Math.max(S.guideMax, S.guideStep);
      sheetTop = true;
    },
    guideDone() { S.sheet = null; actions.beginPost(); },
    home() {
      if (S.session && S.session.rounds > 0) { store.log.push({ evening: true, t: Date.now(), rounds: S.session.rounds, again: S.again }); save(); }
      S.session = null; S.screen = "home"; S.sheet = null;
      clearSession();
    },
    resume() { resumeSession(); },
    openCustom() {
      S.customBack = S.screen;
      const r = S.screen === "card" && S.card && S.card.custom ? S.card.raw : null;
      S.draft = r ? { q: r.q, l: r.l, r: r.r, ctx: r.ctx } : { q: "", l: "", r: "", ctx: "" };
      S.screen = "custom";
    },
    closeCustom() { S.screen = S.customBack === "card" && S.session ? "card" : "home"; },
    fillExample(v) { const e = EXAMPLES[+v]; S.draft = { q: e.q, l: e.l, r: e.r, ctx: "" }; },
    useRecent(v) { const c = store.customs[+v]; if (c) S.draft = { q: c.q, l: c.l, r: c.r, ctx: c.ctx || "" }; },
    playCustom() {
      if (S.draft.q.trim().length < 8) return false;
      const card = buildCustomCard(S.draft);
      // Beim Bearbeiten ersetzt die neue Fassung die alte in „Zuletzt gestellt“
      const replaced = S.customBack === "card" && S.card && S.card.custom ? S.card.raw.q : null;
      store.customs = [card.raw].concat((store.customs || []).filter((c) => c.q !== card.raw.q && c.q !== replaced)).slice(0, 8);
      save();
      if (!S.session) {
        resumable = null; clearSession();
        S.session = { rounds: 0, points: store.players.map(() => 0), talkSec: 0, started: Date.now() };
        S.skipped = []; S.again = null;
      }
      setCard(card);
    },
    discardSession() {
      const r = resumable.session.rounds;
      S.ask = L({ msg: "Neuen Abend starten?", sub: `Der laufende Abend${r ? ` mit ${r} ${r === 1 ? "Karte" : "Karten"}` : ""} und die Punkte werden beendet. Das Testprotokoll bleibt erhalten.`, yes: "Neu starten", act: "doDiscard" },
        { msg: "Start a new game?", sub: `The current game${r ? ` with ${r} ${r === 1 ? "card" : "cards"}` : ""} and its points will end. The test log is kept.`, yes: "Start over", act: "doDiscard" });
      S.sheet = "confirm";
    },
    doDiscard() {
      if (resumable && resumable.session.rounds > 0) { store.log.push({ evening: true, t: Date.now(), rounds: resumable.session.rounds, again: null }); save(); }
      clearSession(); S.sheet = null;
      startEvening();
      return false;
    },
    players(v) {
      const d = parseInt(v, 10);
      if (d > 0 && n() < 10) store.players.push("");
      if (d < 0 && n() > 2) store.players.pop();
      save();
    },
    toggleCat(v) {
      store.cats = store.cats.includes(v) ? store.cats.filter((c) => c !== v) : store.cats.concat(v);
      save();
    },
    toggleDepth(v) {
      const d = parseInt(v, 10);
      store.depths = store.depths.includes(d) ? store.depths.filter((x) => x !== d) : store.depths.concat(d);
      save();
    },
    hideInstall() { store.hideInstall = true; save(); },
    installApp() {
      if (!installPrompt) return false;
      const p = installPrompt;
      installPrompt = null;
      p.prompt();
      p.userChoice.then(() => render(), () => render());
      return false;
    },
    setLang(v) {
      if (v !== "de" && v !== "en") return false;
      store.lang = v; save();
      location.reload();
      return false;
    },
    shareApp() {
      // In der App: App-Store-Link (sobald bekannt), sonst die Web-Version, die auf jedem Handy läuft
      const url = isNative ? (appStoreUrl || APP.web) : (/^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname : APP.web);
      const text = L("Standpunkt – ein Gesprächsspiel für eure Runde. Ein Handy reicht:", "Standpunkt – a conversation game for your table. One phone is enough:");
      if (isNative) callNative("Share", "share", { title: "Standpunkt", text, url, dialogTitle: L("Standpunkt empfehlen", "Recommend Standpunkt") }).catch(() => {});
      else if (navigator.share) navigator.share({ title: "Standpunkt", text, url }).catch(() => {});
      else fallbackCopy(`${text} ${url}`);
      return false;
    },
    sheet(v) {
      S.sheet = v;
      if (v === "exit") S.exitQ = pick(EXITS);
      if (["persp", "twist", "facts", "trap"].includes(v)) S.used[v] = true;
    },
    closeSheet() { S.sheet = null; },
    exitAnother() {
      let q; do { q = pick(EXITS); } while (q === S.exitQ && EXITS.length > 1);
      S.exitQ = q;
    },
    exitSwitch() {
      S.sheet = null;
      if (S.card && !S.logged) store.log.push({ skip: true, exit: true, id: S.card.id, t: Date.now() });
      save();
      if (S.card) S.skipped.push(S.card.id);
      newCard(true);
    },
    // Eigene Bestätigung statt confirm(): funktioniert auch dort, wo Browser-Dialoge blockiert sind
    quit() {
      S.ask = { msg: L("Runde verlassen?", "Leave this round?"), sub: L("Die aktuelle Karte wird nicht gewertet.", "The current card won't be counted."), yes: L("Verlassen", "Leave"), act: "doQuit" };
      S.sheet = "confirm";
    },
    doQuit() {
      S.sheet = null;
      if (S.session && S.session.rounds > 0) { S.screen = "score"; }
      else { S.session = null; S.screen = "home"; clearSession(); }
    },
    skip() {
      store.log.push({ skip: true, id: S.card.id, t: Date.now() });
      save();
      S.skipped.push(S.card.id);
      newCard();
    },
    beginVote() { S.phase = "pre"; S.idx = 0; S.pre = []; S.screen = "handoff"; },
    iam() {
      if (S.phase === "pre") S.cur = { pos: 5, guess: 5, tp: false, tg: false };
      else S.cur = { pos: S.pre[S.idx].pos, tp: true };
      S.screen = "input";
    },
    submit() {
      if (S.phase === "pre") S.pre.push({ pos: S.cur.pos, guess: S.cur.guess });
      else S.post.push(S.cur.pos);
      S.idx++;
      S.screen = S.idx < n() ? "handoff" : "ready";
    },
    showReveal() { S.cdTarget = "reveal"; S.screen = "countdown"; },
    talk() { S.talkStart = Date.now(); S.talkSec = 0; S.screen = "talk"; },
    beginPost() {
      S.talkSec = Math.floor((Date.now() - S.talkStart) / 1000);
      S.phase = "post"; S.idx = 0; S.post = []; S.screen = "handoff";
    },
    showFinal() { S.cdTarget = "final"; S.screen = "countdown"; },
    dismissTip(v) { store.tips[v] = true; save(); },
    obNext() { obGo(S.ob + 1); return false; },
    obSkip() { obGo(OB_LAST); return false; },
    obStart() { store.onboarded = true; save(); S.ob = 0; startEvening(); return false; },
    obClose() { store.onboarded = true; save(); S.ob = 0; S.screen = "home"; },
    replayOnboarding() { S.ob = 0; S.screen = "onboarding"; },
    rate(v) {
      const r = parseInt(v, 10);
      S.rating = S.rating === r ? null : r;
      const last = store.log[store.log.length - 1];
      if (last && last.id === S.card.id && !last.skip) { last.rating = S.rating; save(); }
    },
    shareRound() {
      const pre = S.pre.map((p) => p.pos), a1 = avg(pre), a2 = avg(S.post);
      // Eigene Fragen liegen escapt vor: für den Teilen-Text den Rohtext nehmen
      const c = S.card, q = c.raw ? c.raw.q : c.q, lft = c.raw ? c.raw.l : c.left, rgt = c.raw ? c.raw.r : c.right;
      const text = L(`„${q}“\n\nUnser Tisch: vorher Ø ${fmt(a1)}, nach dem Gespräch Ø ${fmt(a2)} (0 = ${lft}, 10 = ${rgt}).\n\nUnd wo stehst du? Gespielt mit Standpunkt.`,
        `“${q}”\n\nOur table: before Ø ${fmt(a1)}, after talking Ø ${fmt(a2)} (0 = ${lft}, 10 = ${rgt}).\n\nAnd where do you stand? Played with Standpunkt.`);
      const fail = () => fallbackCopy(text);
      if (isNative) callNative("Share", "share", { title: "Standpunkt", text, dialogTitle: L("Ergebnis teilen", "Share result") }).catch(() => {});
      else if (navigator.share) navigator.share({ title: "Standpunkt", text }).catch((e) => { if (e && e.name !== "AbortError") fail(); });
      else fail();
      return false;
    },
    next() { newCard(); },
    endEvening() { S.screen = "score"; },
    again(v) { S.again = v; },
    copyLog() {
      const txt = "Standpunkt – Testprotokoll\n" + JSON.stringify(store.log, null, 1);
      const done = () => toast(L("Kopiert", "Copied"));
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt));
      else fallbackCopy(txt);
    },
    resetPlayed() { store.played = []; save(); toast(L("Alle Karten wieder frisch", "All cards fresh again")); },
    clearLog() {
      S.ask = { msg: L("Testprotokoll löschen?", "Delete test log?"), sub: L("Alle gesammelten Testdaten auf diesem Gerät gehen verloren.", "All collected test data on this device will be lost."), yes: L("Löschen", "Delete"), act: "doClearLog", back: "log" };
      S.sheet = "confirm";
    },
    doClearLog() { store.log = []; save(); S.sheet = "log"; toast(L("Protokoll gelöscht", "Log deleted")); },
    cancelAsk() { S.sheet = (S.ask && S.ask.back) || null; },
  };

  function fallbackCopy(txt) {
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast(L("Kopiert", "Copied")); } catch (e) { toast(L("Kopieren nicht möglich", "Copying not possible")); }
    ta.remove();
  }

  // Einheitliche Klick-Verarbeitung
  $app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-a]");
    if (!el || !$app.contains(el)) return;
    const a = el.dataset.a;
    if (a === "noop") return;
    if (!Object.prototype.hasOwnProperty.call(actions, a)) return;
    if (actions[a](el.dataset.v) !== false) render();
  });

  // Namen live speichern, ohne neu zu rendern (sonst springt die Tastatur weg)
  $app.addEventListener("input", (e) => {
    const f = e.target.dataset && e.target.dataset.f;
    if (f && S.draft) {
      S.draft[f] = e.target.value;
      if (f === "q") {
        const cnt = document.getElementById("q-count");
        if (cnt) cnt.textContent = e.target.value.length;
        const b = document.getElementById("play-custom");
        if (b) b.disabled = e.target.value.trim().length < 8;
      }
      return;
    }
    const i = e.target.dataset && e.target.dataset.name;
    if (i == null) return;
    const idx = +i;
    if (!(idx >= 0 && idx < store.players.length)) return;
    store.players[idx] = String(e.target.value).slice(0, 16);
    save();
  });
  $app.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset && e.target.dataset.name != null) e.target.blur();
    // Eingabe-Taste in den Frage-Feldern: kein Zeilenumbruch, sondern zum nächsten Feld bzw. fertig
    if (e.key === "Enter" && e.target.dataset && e.target.dataset.f) {
      e.preventDefault();
      const next = { q: "f-l", l: "f-r", r: "f-ctx" }[e.target.dataset.f];
      if (next) document.getElementById(next).focus(); else e.target.blur();
    }
  });

  resumable = store.onboarded ? loadSession() : null;
  if (resumable && Date.now() - resumable.t < AUTO_RESUME && resumable.screen !== "score") {
    resumeSession();
    setTimeout(() => toast(L("Weiter geht's, wo ihr wart", "Picking up where you left off")), 300);
  }
  render();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
