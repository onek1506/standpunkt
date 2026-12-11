// Standpunkt – Kartendeck v1 (Stand der Fakten: geprüft 11.12.2026, ohne Gewähr)
// depth: 1 = leicht, 2 = mittel, 3 = tief
// left/right: Beschriftung der Skala bei 0 bzw. 10 (max. ~3 Wörter)

// Reihenfolge = Reihenfolge in der App: leichte Einstiegsthemen zuerst
window.CATEGORIES = {
  alltag:         { label: "Alltag",         color: "#E8A33D", desc: "Kleine Fragen, große Meinungen" },
  gedankenspiele: { label: "Gedankenspiele", color: "#5EC8F2", desc: "Was wäre, wenn …" },
  beziehungen:    { label: "Beziehungen",    color: "#E07A6B", desc: "Freundschaft, Liebe, Familie" },
  arbeit:         { label: "Arbeit & Geld",  color: "#7CC47A", desc: "Job, Lohn, Leistung" },
  politik:        { label: "Politik",        color: "#7C9CF5", desc: "Was das Land bewegt" },
  zukunft:        { label: "Zukunft",        color: "#4FC1B0", desc: "Technik und was kommt" },
  geschichte:     { label: "Geschichte",     color: "#B58CE0", desc: "Wie wir mit gestern umgehen" },
  moral:          { label: "Moral",          color: "#D9C36A", desc: "Was würdest du tun?" },
  gerechtigkeit:  { label: "Gerechtigkeit",  color: "#D2557A", desc: "Knifflige Fälle, mit Leitfaden" },
  denkfallen:     { label: "Denkfallen",     color: "#B7D35A", desc: "Wie dein Kopf dich austrickst" },
  ich:            { label: "Ich & ihr",      color: "#F2A6C8", desc: "Wie gut kennt ihr euch?" },
};

window.DEPTHS = { 1: "Leicht", 2: "Mittel", 3: "Tief" };

window.CARDS = [
  {
    id: "trinkgeld", cat: "alltag", depth: 1,
    q: "Sollte Trinkgeld abgeschafft und einfach in die Preise eingerechnet werden?",
    ctx: "In Deutschland sind 5–10 % üblich, in den USA eher 20 %. In Japan gilt Trinkgeld oft als unhöflich.",
    left: "Trinkgeld bleibt", right: "Weg damit",
    persp: [
      { t: "Belohnung für guten Service", x: "Trinkgeld ist direktes Feedback vom Gast. Ohne fehlt der Anreiz, sich besonders Mühe zu geben." },
      { t: "Lohn darf keine Laune sein", x: "Ob jemand gut verdient, hängt dann von der Stimmung der Gäste ab, nicht von der Arbeit. Faire Preise und faire Löhne wären ehrlicher." },
    ],
    twist: { t: "Vorhersage", x: "Schätzt reihum: Wie viel Prozent Trinkgeld gibt die Person links neben dir normalerweise? Dann auflösen lassen." },
    facts: [
      "Freiwilliges Trinkgeld vom Gast ist für Angestellte in Deutschland steuerfrei.",
      "In den USA liegt der Mindestlohn für Servicekräfte vielerorts deutlich unter dem normalen, weil Trinkgeld eingerechnet wird.",
      "In Japan ist Trinkgeld unüblich. Guter Service gilt als selbstverständlich.",
    ],
  },
  {
    id: "ghosting", cat: "beziehungen", depth: 1,
    q: "Ist Ghosting manchmal die fairere Lösung als ein ehrliches „Ich hab kein Interesse“?",
    ctx: "Einfach nicht mehr antworten, statt abzusagen. Fast jeder hat es schon erlebt, und viele haben es selbst schon getan.",
    left: "Nie okay", right: "Oft okay",
    persp: [
      { t: "Respekt kostet eine Nachricht", x: "Zwei Sätze reichen. Wer schweigt, lässt den anderen grübeln und spart sich nur selbst einen unangenehmen Moment." },
      { t: "Schweigen ist auch eine Antwort", x: "Nach einem Date oder zwei schuldet man niemandem eine Begründung. Eine Absage löst manchmal erst die Diskussion aus, die man vermeiden wollte." },
    ],
    third: "Es kommt darauf an, wie lange man sich kennt. Die Grenze genau festlegen.",
    twist: { t: "Wo ist die Grenze?", x: "Einigt euch gemeinsam: Ab wie vielen Treffen ist Ghosting nicht mehr okay? Eine Zahl für den ganzen Tisch." },
    facts: null,
  },
  {
    id: "wahlalter", cat: "politik", depth: 1,
    q: "Sollten 16-Jährige bei der Bundestagswahl wählen dürfen?",
    ctx: "Bei der Europawahl 2024 durften in Deutschland erstmals 16-Jährige wählen. Für den Bundestag gilt weiterhin 18.",
    left: "18 bleibt", right: "Ab 16",
    persp: [
      { t: "Betroffen, also beteiligt", x: "Bei Klima, Rente und Schulden geht es um die Zukunft der Jungen, und gerade sie dürfen am wenigsten mitreden." },
      { t: "Rechte und Pflichten gehören zusammen", x: "Mit 16 kann man keinen größeren Vertrag allein abschließen und ist nicht voll geschäftsfähig. Warum dann über ein ganzes Land mitentscheiden?" },
    ],
    twist: { t: "Zeitreise", x: "Jeder erzählt kurz: Wen oder was hättest du mit 16 gewählt, und hättest du es ernst genommen?" },
    facts: [
      "Für Wählen ab 16 bei der Bundestagswahl müsste das Grundgesetz geändert werden (Zwei-Drittel-Mehrheit).",
      "Bei einigen Landtags- und vielen Kommunalwahlen gilt das Wahlalter 16 bereits.",
      "Österreich hat das Wahlalter 16 im Jahr 2007 für alle Wahlen eingeführt.",
    ],
  },
  {
    id: "ki-schule", cat: "zukunft", depth: 1,
    q: "Sollten Schüler KI für Hausaufgaben offiziell benutzen dürfen?",
    ctx: "KI schreibt in Sekunden Aufsätze und löst Matheaufgaben. Schulen gehen sehr unterschiedlich damit um, vom Verbot bis zum Pflichtthema.",
    left: "Verbieten", right: "Voll erlauben",
    persp: [
      { t: "Lernen, was kommt", x: "Im Job wird KI selbstverständlich sein. Ein Verbot bereitet auf eine Welt vor, die es nicht mehr gibt." },
      { t: "Erst selbst denken können", x: "Wer nie selbst einen Text aufgebaut hat, erkennt auch nicht, wenn die KI Unsinn schreibt. Ein Taschenrechner hilft erst, wenn man rechnen kann." },
    ],
    twist: { t: "Spiegel-Regel", x: "Bevor du dein Argument bringst, fasst du in einem Satz zusammen, was die Person vor dir gesagt hat. Erst nach ihrem „Ja, genau“ redest du weiter." },
    facts: [
      "Die meisten Bundesländer haben inzwischen Empfehlungen zum KI-Einsatz an Schulen veröffentlicht.",
      "Programme, die KI-Texte erkennen sollen, gelten als unzuverlässig und markieren auch echte Schülertexte.",
      "Die EU-KI-Verordnung (AI Act) ist seit 2024 in Kraft und wird schrittweise angewendet.",
    ],
  },
  {
    id: "wahlpflicht", cat: "politik", depth: 2,
    q: "Sollte es in Deutschland eine Wahlpflicht geben?",
    ctx: "In manchen Ländern muss man wählen gehen oder zahlt eine kleine Strafe. In Deutschland ist Wählen ein Recht, aber keine Pflicht.",
    left: "Auf keinen Fall", right: "Unbedingt",
    persp: [
      { t: "Alle sollen zählen", x: "Wenn vor allem Ältere und Wohlhabende wählen, wird vor allem für sie Politik gemacht. Eine Pflicht holt alle Gruppen an die Urne." },
      { t: "Freiheit heißt auch Nein", x: "Nicht zu wählen ist auch eine Aussage. Wer Menschen zur Wahl zwingt, bekommt mehr Zufallsstimmen, aber keine bessere Demokratie." },
    ],
    third: "Wahlpflicht mit einem Kästchen „keine der Parteien“ auf dem Stimmzettel.",
    twist: { t: "„Ich würde umdenken, wenn …“", x: "Jeder vervollständigt den Satz: „Ich würde meine Meinung ändern, wenn …“. Die anderen dürfen nur nachfragen, nicht widersprechen." },
    facts: [
      "Belgien und Australien haben seit über 100 Jahren eine Wahlpflicht.",
      "Bei der Bundestagswahl 2025 lag die Wahlbeteiligung bei rund 82 %.",
      "In Deutschland wäre eine Wahlpflicht verfassungsrechtlich umstritten, weil das Grundgesetz freie Wahlen garantiert.",
    ],
  },
  {
    id: "kinderbuecher", cat: "geschichte", depth: 2,
    q: "Darf man alte Kinderbücher umschreiben, wenn Wörter darin heute verletzend sind?",
    ctx: "Verlage haben in Klassikern Begriffe ersetzt, die heute als rassistisch oder abwertend gelten. Die einen nennen das Zensur, die anderen Pflege.",
    left: "Original bleibt", right: "Anpassen",
    persp: [
      { t: "Kinder lesen anders", x: "Ein Kind kann historischen Kontext nicht einordnen. Ein verletzendes Wort bleibt hängen, und die Geschichte funktioniert auch ohne." },
      { t: "Geschichte nicht glätten", x: "Wer Texte bereinigt, löscht Spuren davon, wie früher gedacht wurde. Besser darüber reden als es verstecken." },
    ],
    third: "Beide Fassungen anbieten, oder das Original mit einem erklärenden Vorwort.",
    twist: { t: "Rollenwechsel", x: "Die Person mit der höchsten und die mit der niedrigsten Zahl tauschen für 2 Minuten die Seiten. Wer das war, verratet ihr freiwillig." },
    facts: [
      "In deutschen Ausgaben von „Pippi Langstrumpf“ wurde 2009 aus dem rassistischen Begriff für ihren Vater der „Südseekönig“.",
      "2023 änderte der britische Verlag Puffin Hunderte Stellen in Roald-Dahl-Büchern. Nach heftiger Kritik erschienen die Originale parallel weiter.",
      "Solche Änderungen brauchen in der Regel die Zustimmung der Rechteinhaber, oft der Erben.",
    ],
  },
  {
    id: "vier-tage", cat: "zukunft", depth: 2,
    q: "Sollte die 4-Tage-Woche bei vollem Lohn der neue Standard werden?",
    ctx: "Einige Unternehmen testen 32 Stunden bei gleichem Gehalt. Gleichzeitig fehlen in vielen Branchen Fachkräfte.",
    left: "Unrealistisch", right: "Möglichst bald",
    persp: [
      { t: "Ausgeruht leistet man mehr", x: "In Pilotversuchen blieb die Leistung oft gleich, während Stress und Krankmeldungen sanken. Gute Leute gehen dorthin, wo die Bedingungen stimmen." },
      { t: "Nicht jeder Job lässt sich verdichten", x: "Eine Pflegekraft schafft fünf Schichten nicht in vier Tagen. Bei Fachkräftemangel heißt weniger Arbeitszeit: weniger Pflege, weniger Busse, längeres Warten." },
    ],
    twist: { t: "Steel-Man", x: "Die Seite mit weniger Stimmen formuliert ihr Argument nicht selbst, das macht jemand von der Gegenseite. Die Minderheit entscheidet, ob es gut genug war." },
    facts: [
      "In Großbritannien testeten 2022 rund 60 Firmen die 4-Tage-Woche ein halbes Jahr lang. Die große Mehrheit behielt sie danach bei.",
      "Auch in Deutschland lief 2024 ein Pilotversuch mit rund 45 Unternehmen.",
      "Getestet wurde fast nur in Büro- und Dienstleistungsjobs, kaum in Pflege, Handwerk oder Produktion.",
    ],
  },
  {
    id: "tempolimit", cat: "politik", depth: 2,
    q: "Brauchen deutsche Autobahnen ein generelles Tempolimit?",
    ctx: "Deutschland ist eines der wenigen Länder der Welt ohne generelles Tempolimit auf Autobahnen. Die Debatte darüber gibt es seit Jahrzehnten.",
    left: "Freie Fahrt", right: "Tempolimit",
    persp: [
      { t: "Sicherer und sauberer", x: "Weniger Tempo heißt weniger schwere Unfälle und weniger CO₂, und das sofort und fast ohne Kosten. Fast alle anderen Länder kommen damit gut zurecht." },
      { t: "Verantwortung statt Verbot", x: "Wo es gefährlich ist, gibt es längst Limits. Auf leeren Strecken sollen Erwachsene selbst entscheiden, und viele Autobahnen sind nachts fast leer." },
    ],
    twist: { t: "Fakten oder Werte?", x: "Stopp. Streitet ihr gerade über Zahlen (Unfälle, CO₂) oder über Freiheit? Jeder sagt, was für ihn am Ende den Ausschlag gibt." },
    facts: [
      "Seit 1978 gilt eine Richtgeschwindigkeit von 130 km/h. Sie ist eine Empfehlung und keine Pflicht.",
      "Auf einem Großteil der Autobahnkilometer gibt es kein festes Limit.",
      "Das Umweltbundesamt schätzt, dass Tempo 120 mehrere Millionen Tonnen CO₂ pro Jahr einsparen würde.",
    ],
  },
  {
    id: "ehrlich-freund", cat: "beziehungen", depth: 2,
    q: "Dein bester Freund hat sein Herz in ein Projekt gesteckt, und du findest es ehrlich gesagt nicht gut. Sagst du es ihm?",
    ctx: "Ein Buch, eine Firmenidee, eine Band. Fast jeder stand schon auf einer der beiden Seiten.",
    left: "Ich unterstütze", right: "Ehrlich & direkt",
    persp: [
      { t: "Ehrlichkeit ist Respekt", x: "Wer nur lobt, behandelt den anderen wie ein Kind. Freunde sagen das, was sich andere nicht trauen." },
      { t: "Rückhalt ist Respekt", x: "Kritik gibt es überall. Von Freunden braucht man Rückendeckung, und vielleicht liegt dein Geschmack einfach daneben." },
    ],
    third: "Nur wenn er ausdrücklich fragt, oder wenn viel Geld auf dem Spiel steht.",
    twist: { t: "Nur Geschichten", x: "Diese Runde keine Argumente. Jeder erzählt ein echtes Erlebnis, bei dem Ehrlichkeit oder Schweigen gut oder schlecht ausging." },
    facts: null,
  },
  {
    id: "erbschuld", cat: "geschichte", depth: 3,
    q: "Tragen wir heute Verantwortung für Unrecht, das unsere Urgroßeltern begangen haben?",
    ctx: "Viele Staaten diskutieren über Entschädigungen für Kolonialismus oder Sklaverei. Täter und Opfer leben nicht mehr, ihre Nachfahren schon.",
    left: "Schuld ist persönlich", right: "Ja, klar",
    persp: [
      { t: "Die Folgen wirken weiter", x: "Reichtum, Armut und Grenzen von heute sind oft direkte Folgen von damals. Wer davon profitiert, trägt Verantwortung, auch ohne eigene Schuld." },
      { t: "Keine Erbschuld", x: "Niemand ist für Taten verantwortlich, die vor seiner Geburt geschahen. Sonst schaut jede Generation nur zurück statt nach vorn." },
    ],
    third: "Keine Schuld, aber eine Verantwortung: sich zu erinnern und die Folgen zu mildern.",
    twist: { t: "Begriffe klären", x: "Bevor es weitergeht: Was meint jeder mit „Verantwortung“? Geld? Erinnern? Entschuldigen? Erst einigen, dann weiterreden." },
    facts: [
      "Deutschland hat 2021 die Verbrechen an den Herero und Nama im heutigen Namibia (1904–1908) als Völkermord anerkannt.",
      "Angekündigt wurden 1,1 Mrd. € Aufbauhilfe über 30 Jahre. Das Wort „Reparation“ wurde bewusst vermieden.",
      "Die Unterscheidung von Schuld und Verantwortung prägt die deutsche Erinnerungskultur seit Jahrzehnten.",
    ],
  },
  {
    id: "organspende", cat: "moral", depth: 3,
    q: "Sollte jeder automatisch Organspender sein, außer er widerspricht?",
    ctx: "In Deutschland muss man aktiv zustimmen. In vielen europäischen Ländern ist es umgekehrt: Wer nicht widerspricht, gilt als Spender.",
    left: "Nur mit Zustimmung", right: "Widerspruchslösung",
    persp: [
      { t: "Leben retten, wo es geht", x: "Die meisten sind für Organspende, haben aber nie einen Ausweis ausgefüllt. Dafür sterben Menschen auf der Warteliste." },
      { t: "Schweigen ist keine Zustimmung", x: "Bei einer so persönlichen Frage darf der Staat nicht einfach für mich entscheiden, nur weil ich kein Formular ausgefüllt habe." },
    ],
    twist: { t: "Ich vs. Gesetz", x: "Erst sagt jeder, was er für sich selbst entscheidet. Dann, was er als Gesetz richtig fände. Ist das bei allen dasselbe?" },
    facts: [
      "In Deutschland warten über 8.000 Menschen auf ein Spenderorgan.",
      "Spanien hat die Widerspruchslösung und sehr hohe Spenderzahlen. Fachleute nennen aber vor allem die gute Organisation in den Kliniken als Grund.",
      "Der Bundestag lehnte die Widerspruchslösung im Jahr 2020 ab. Die Debatte kommt seitdem immer wieder auf.",
    ],
  },
  {
    id: "freundschaft-politik", cat: "beziehungen", depth: 3,
    q: "Kann man eng befreundet sein mit jemandem, der politisch völlig anders denkt?",
    ctx: "Viele erzählen von Freundschaften, die an Politik zerbrochen sind. Gleichzeitig klagen viele, wir lebten nur noch in Blasen.",
    left: "Irgendwann nicht", right: "Freundschaft gewinnt",
    persp: [
      { t: "Gerade dann wichtig", x: "Wenn Freundschaften an Politik zerbrechen, redet bald niemand mehr mit „der anderen Seite“. Freunden hört man noch wirklich zu." },
      { t: "Werte sind kein Geschmack", x: "Manchmal geht es nicht um Meinungen, sondern um die Würde von Menschen. Da endet Toleranz, auch unter Freunden." },
    ],
    twist: { t: "Die eigene Grenze", x: "Jeder nennt eine konkrete Haltung, bei der für ihn die Freundschaft enden würde. Dann reden: Warum liegt die Grenze genau dort?" },
    facts: null,
    warn: "Diese Karte kann persönlich werden. Der Notausgang ist oben rechts.",
  },

  // ---------- Deck-Erweiterung v2 (30.11.2026) ----------
  {
    id: "rechnung", cat: "alltag", depth: 1,
    q: "Restaurant, große Runde: Wird die Rechnung durch alle geteilt, oder zahlt jeder, was er hatte?",
    ctx: "Eine bestellt Salat und Wasser, einer Steak und Wein. Am Ende liegt eine Rechnung auf dem Tisch.",
    left: "Jeder seins", right: "Durch alle",
    persp: [
      { t: "Fair ist, was man hatte", x: "Wer wenig Geld hat oder bewusst sparsam bestellt, soll nicht das Steak der anderen mitbezahlen. Alles andere ist unangenehmer Gruppendruck." },
      { t: "Ein Abend ist kein Kassenbon", x: "Wer mit Taschenrechner auseinanderrechnet, macht den Abend kleinlich. Mal zahlt man mehr, mal weniger, unter Freunden gleicht sich das aus." },
    ],
    third: "Teilen, aber wer deutlich mehr hatte, legt von sich aus etwas drauf.",
    twist: { t: "Die Schmerzgrenze", x: "Jeder nennt einen Betrag: Ab wie viel Euro Unterschied muss getrennt gezahlt werden? Wie weit liegt ihr auseinander?" },
    facts: null,
  },
  {
    id: "fundstueck", cat: "moral", depth: 1,
    q: "Du findest ein Portemonnaie mit 300 € darin, aber ohne Ausweis. Was machst du?",
    ctx: "Niemand hat dich gesehen. Es gibt keinen Hinweis, wem es gehört, aber ein Fundbüro ist zehn Minuten entfernt.",
    left: "Behalten", right: "Ab ins Fundbüro",
    persp: [
      { t: "Es gehört trotzdem jemandem", x: "Für irgendwen ist das vielleicht die Miete. Dass man den Besitzer nicht kennt, ändert nichts daran, dass es nicht deins ist." },
      { t: "Realistisch kommt es nie an", x: "Ohne Ausweis findet auch das Fundbüro niemanden. Das Geld bleibt ohnehin beim Finder oder irgendwo liegen, warum also den Aufwand?" },
    ],
    twist: { t: "Der Preis der Ehrlichkeit", x: "Ab welchem Betrag würdet ihr anders handeln? 5 €? 50 €? 5.000 €? Jeder nennt seine Grenze, und warum gerade dort." },
    facts: [
      "Wer Fundsachen behält, kann sich wegen Unterschlagung strafbar machen.",
      "Der Finderlohn beträgt in Deutschland 5 % bis 500 € Wert, darüber 3 %.",
      "Wer den Fund abgibt und sich sechs Monate lang niemand meldet, kann das Geld in der Regel behalten.",
    ],
  },
  {
    id: "geld-leihen", cat: "beziehungen", depth: 1,
    q: "Sollte man guten Freunden größere Summen Geld leihen?",
    ctx: "Ein Freund fragt nach 1.000 € für ein paar Monate. Du hast das Geld, aber eingeplant war es für etwas anderes.",
    left: "Nie", right: "Klar, für Freunde",
    persp: [
      { t: "Dafür sind Freunde da", x: "Wer in einer Notlage nicht zur Bank gehen kann, braucht Menschen, die ihm vertrauen. Freundschaft zeigt sich genau in solchen Momenten." },
      { t: "Geld macht Freundschaften kaputt", x: "Zahlt er spät oder gar nicht zurück, steht es bei jedem Treffen im Raum. Lieber nichts leihen als die Freundschaft riskieren." },
    ],
    third: "Nur so viel geben, wie man notfalls auch verschenken würde.",
    twist: { t: "Gemeinsame Regel", x: "Formuliert zusammen eine Regel, die für euren Freundeskreis gelten könnte. Ein Satz. Stimmen alle zu?" },
    facts: null,
  },
  {
    id: "epoche", cat: "geschichte", depth: 1,
    q: "Würdest du lieber in einer anderen Epoche leben als heute?",
    ctx: "Antikes Rom, Renaissance, die wilden Zwanziger oder die Achtziger: Jede Zeit hatte ihren Reiz und ihre Schattenseiten.",
    left: "Heute, klar", right: "Sofort tauschen",
    persp: [
      { t: "Nie lebte es sich besser", x: "Medizin, Rechte, Bildung, Reisen: Für die allermeisten Menschen ist heute die beste Zeit, die es je gab. Nostalgie vergisst Zahnschmerzen ohne Betäubung." },
      { t: "Früher war manches echter", x: "Weniger Bildschirm, mehr Gemeinschaft, mehr Abenteuer. Fortschritt bei Technik heißt nicht automatisch mehr Glück." },
    ],
    twist: { t: "Wer, wann, wo?", x: "Jeder nennt eine Epoche und einen Ort. Die anderen dürfen nur eine Frage stellen: Und wer wärst du dort gewesen?" },
    facts: [
      "Um 1900 lag die Lebenserwartung in Deutschland bei unter 50 Jahren, vor allem wegen der hohen Kindersterblichkeit.",
      "Frauen dürfen in Deutschland erst seit 1918 wählen.",
      "Die meisten Menschen lebten bis ins 19. Jahrhundert von der Landwirtschaft.",
    ],
  },
  {
    id: "robotaxi", cat: "zukunft", depth: 1,
    q: "Würdest du dich in ein Auto setzen, das ganz ohne Fahrer und Lenkrad fährt?",
    ctx: "In einigen Städten fahren Robotaxis schon im Alltag. Die Technik macht andere Fehler als Menschen, aber sie macht auch Fehler.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Maschinen sind nicht müde", x: "Die meisten Unfälle passieren durch Ablenkung, Alkohol oder Müdigkeit. Ein System, das nie aufs Handy schaut, könnte unzählige Leben retten." },
      { t: "Kontrolle abgeben fällt schwer", x: "Wenn etwas schiefgeht, will ich selbst reagieren können. Und wer haftet, wenn die Software einen Fehler macht?" },
    ],
    twist: { t: "Ab wann?", x: "Was müsste passieren, damit du einsteigst? Bessere Statistik? Ein Freund, der es täglich nutzt? Jeder nennt seine Bedingung." },
    facts: [
      "In mehreren US-Städten fahren Robotaxis ohne Sicherheitsfahrer im regulären Betrieb.",
      "Deutschland hat 2021 als eines der ersten Länder ein Gesetz für autonomes Fahren in festgelegten Bereichen beschlossen.",
      "Menschliches Fehlverhalten gilt als Hauptursache der meisten Verkehrsunfälle.",
    ],
  },
  {
    id: "partner-handy", cat: "beziehungen", depth: 2,
    q: "Ist es okay, in einer Beziehung ins Handy des Partners zu schauen?",
    ctx: "Nicht heimlich nachspionieren, sondern einfach so: Das Handy liegt offen da, eine Nachricht leuchtet auf.",
    left: "Tabu", right: "Kein Problem",
    persp: [
      { t: "Wer nichts verbirgt …", x: "In einer engen Beziehung gibt es keine Geheimnisse. Wer offen miteinander ist, hat auch beim Handy nichts zu befürchten." },
      { t: "Vertrauen heißt nicht schauen", x: "Auch in einer Beziehung bleibt man ein eigener Mensch. Nachrichten von Freunden gehören nicht automatisch dem Partner." },
    ],
    third: "Okay, wenn man es vorher klar miteinander vereinbart hat.",
    twist: { t: "Rollentausch", x: "Wer gerade für „Kein Problem“ war, stellt sich vor: Der Partner liest eure Chats mit den besten Freunden. Immer noch okay?" },
    facts: null,
  },
  {
    id: "dienstpflicht", cat: "politik", depth: 2,
    q: "Sollte es für junge Menschen ein verpflichtendes Gesellschaftsjahr geben, bei der Bundeswehr oder im sozialen Bereich?",
    ctx: "Die Idee: Ein Jahr für alle, egal ob Pflege, Katastrophenschutz, Umwelt oder Militär. Befürworter erhoffen sich Zusammenhalt, Kritiker sehen Zwang.",
    left: "Freiwillig", right: "Pflicht für alle",
    persp: [
      { t: "Raus aus der eigenen Blase", x: "Ein Jahr mit Menschen, die man sonst nie trifft, verbindet. Und Pflege, Rettungsdienst und Bundeswehr brauchen dringend Leute." },
      { t: "Lebenszeit gehört den Menschen", x: "Ein Pflichtjahr nimmt jungen Leuten Zeit für Ausbildung und Studium. Wer Personal braucht, sollte die Jobs attraktiver machen, statt Leute zu zwingen." },
    ],
    twist: { t: "Die Gegenseite in 30 Sekunden", x: "Jeder hält ein 30-Sekunden-Plädoyer für die Seite, auf der er nicht steht. Danach: Welches Argument war am stärksten?" },
    facts: [
      "Die Wehrpflicht in Deutschland ist seit 2011 ausgesetzt, aber nicht abgeschafft.",
      "Mit dem Freiwilligen Sozialen Jahr und dem Bundesfreiwilligendienst gibt es freiwillige Alternativen.",
      "Ob eine allgemeine Dienstpflicht ohne Grundgesetzänderung möglich wäre, ist unter Juristen umstritten.",
    ],
  },
  {
    id: "erbschaft", cat: "politik", depth: 2,
    q: "Sollten große Erbschaften deutlich höher besteuert werden?",
    ctx: "Ein großer Teil der Vermögen in Deutschland wird vererbt, nicht erarbeitet. Gleichzeitig stecken in vielen Erbschaften Familienbetriebe und das Elternhaus.",
    left: "Niedriger", right: "Deutlich höher",
    persp: [
      { t: "Gleiche Chancen für alle", x: "Wer viel erbt, startet ohne eigene Leistung meilenweit vorne. Eine höhere Erbschaftsteuer macht die Startbedingungen fairer." },
      { t: "Schon einmal versteuert", x: "Das Geld wurde bereits versteuert, als es verdient wurde. Eltern wollen für ihre Kinder vorsorgen, und Familienbetriebe dürfen am Erbe nicht zerbrechen." },
    ],
    third: "Höher besteuern, aber mit großzügigen Freibeträgen für das eigene Zuhause.",
    twist: { t: "Wo fängt reich an?", x: "Jeder schreibt still eine Zahl auf: Ab welchem Erbe ist man für dich reich? Dann aufdecken. Wie weit liegt ihr auseinander?" },
    facts: [
      "Kinder können von jedem Elternteil 400.000 € steuerfrei erben, Ehepartner 500.000 €.",
      "Für Betriebsvermögen gibt es weitreichende Ausnahmen, wenn der Betrieb weitergeführt wird.",
      "Die Höhe des Steuersatzes hängt vom Verwandtschaftsgrad und vom Wert des Erbes ab.",
    ],
  },
  {
    id: "gedenkstaette", cat: "geschichte", depth: 2,
    q: "Sollte jeder Schüler in Deutschland einmal eine KZ-Gedenkstätte besuchen müssen?",
    ctx: "Zeitzeugen gibt es kaum noch. Viele halten den Besuch eines authentischen Ortes deshalb für wichtiger denn je, andere warnen vor Pflichtprogrammen.",
    left: "Freiwillig", right: "Pflicht",
    persp: [
      { t: "Begreifen braucht den Ort", x: "Kein Schulbuch wirkt wie der echte Ort. Wenn die letzten Zeitzeugen sterben, sind Gedenkstätten die stärkste Verbindung zur Geschichte." },
      { t: "Erinnerung lässt sich nicht verordnen", x: "Wer gezwungen wird, schaltet ab. Ein schlecht vorbereiteter Pflichtbesuch kann mehr schaden als nützen. Die Qualität ist wichtiger als die Pflicht." },
    ],
    twist: { t: "Eigene Erinnerung", x: "Wer war schon einmal an einem solchen Ort? Was ist hängen geblieben, und was hätte es besser gemacht?" },
    facts: [
      "In einigen Bundesländern ist ein Gedenkstättenbesuch im Lehrplan fest vorgesehen, in anderen freiwillig.",
      "Die Zahl der lebenden Zeitzeugen des Holocaust nimmt stark ab.",
      "Gedenkstätten bieten meist pädagogische Vor- und Nachbereitung für Schulklassen an.",
    ],
  },
  {
    id: "ki-vertrauter", cat: "zukunft", depth: 2,
    q: "Ist es eine gute Sache, mit einer KI über persönliche Probleme zu reden?",
    ctx: "Immer mehr Menschen erzählen Chatbots von Sorgen, Streit oder Liebeskummer. Die KI ist immer erreichbar, urteilt nicht und wird nie müde.",
    left: "Bedenklich", right: "Gute Sache",
    persp: [
      { t: "Hilfe ohne Hürde", x: "Nicht jeder hat jemanden zum Reden, und nachts um drei schon gar nicht. Wer sich so sortiert, findet vielleicht erst den Mut, mit echten Menschen zu sprechen." },
      { t: "Ersatz statt Verbindung", x: "Eine KI widerspricht selten und ist immer verfügbar. Wer sich daran gewöhnt, verlernt vielleicht, Beziehungen mit echten, anstrengenden Menschen zu pflegen." },
    ],
    twist: { t: "Ehrliche Runde", x: "Ohne Wertung: Wer hat schon mal einer KI etwas Persönliches erzählt? Wer mag, erzählt, wie es war. Niemand muss." },
    facts: null,
  },
  {
    id: "fleisch", cat: "moral", depth: 2,
    q: "Darf man Fleisch essen, wenn man das Tier selbst nicht töten könnte?",
    ctx: "Die meisten, die Fleisch essen, haben noch nie ein Tier geschlachtet und wollen das auch nicht. Ist das ein Widerspruch?",
    left: "Ja, kein Problem", right: "Nein, inkonsequent",
    persp: [
      { t: "Arbeitsteilung ist normal", x: "Ich operiere auch niemanden und gehe trotzdem ins Krankenhaus. Dass andere einen Job machen, den ich nicht könnte, ist kein moralisches Problem." },
      { t: "Wegschauen ist zu bequem", x: "Wer es nicht selbst tun könnte, spürt offenbar, dass etwas daran schwer wiegt. Dieses Gefühl einfach auszulagern, macht es sich zu leicht." },
    ],
    third: "Okay, aber dann bewusst weniger und mit Blick darauf, wie die Tiere gelebt haben.",
    twist: { t: "Steel-Man", x: "Die Seite mit weniger Stimmen formuliert ihr Argument nicht selbst, das macht jemand von der Gegenseite. Die Minderheit entscheidet, ob es gut genug war." },
    facts: [
      "Der Fleischkonsum pro Kopf in Deutschland sinkt seit einigen Jahren.",
      "Der Großteil des in Deutschland gegessenen Fleisches stammt aus konventioneller Stallhaltung.",
      "Pflanzliche Fleischalternativen sind in fast jedem Supermarkt erhältlich.",
    ],
  },
  {
    id: "melden", cat: "moral", depth: 2,
    q: "Eine Kollegin schummelt regelmäßig bei der Arbeitszeit. Es schadet niemandem direkt. Meldest du das?",
    ctx: "Ein paar Minuten hier, eine längere Pause da. Sie ist nett, und ihr arbeitet gut zusammen.",
    left: "Nie im Leben", right: "Ja, melden",
    persp: [
      { t: "Regeln gelten für alle", x: "Wer schweigt, macht mit. Am Ende arbeiten die Ehrlichen mehr für dasselbe Geld, und das ist auch ein Schaden." },
      { t: "Man verpetzt keine Kollegen", x: "Vertrauen im Team ist mehr wert als ein paar Minuten. Wer gleich meldet, statt erst mal mit ihr zu reden, vergiftet das Klima." },
    ],
    third: "Erst unter vier Augen ansprechen, melden nur, wenn sich nichts ändert.",
    twist: { t: "Was wäre wenn …", x: "Ändert sich eure Zahl, wenn es nicht 10 Minuten, sondern 10 Stunden pro Woche sind? Oder wenn es dein Chef ist? Wo kippt es?" },
    facts: null,
  },

  // ---------- Deck-Erweiterung v3 (30.11.2026) ----------

  // Alltag
  {
    id: "handy-tisch", cat: "alltag", depth: 1,
    q: "Sollte beim gemeinsamen Essen das Handy grundsätzlich wegbleiben?",
    ctx: "Kurz eine Nachricht beantworten, schnell etwas nachschauen, ein Foto vom Essen: Für die einen normal, für die anderen respektlos.",
    left: "Ganz entspannt", right: "Handy weg",
    persp: [
      { t: "Wer da ist, soll da sein", x: "Ein Blick aufs Handy sagt: Gerade ist etwas anderes wichtiger als du. Gemeinsame Zeit ist selten genug." },
      { t: "Das Handy gehört dazu", x: "Ein Foto zeigen, einen Streit per Suche klären, kurz dem Babysitter antworten: Das Handy kann ein Gespräch auch bereichern." },
    ],
    third: "Handy auf den Tisch ist okay, aber nur, wenn es allen etwas bringt.",
    twist: { t: "Der Handystapel", x: "Ab jetzt bis zur nächsten Karte: Wer zuerst sein eigenes Handy anfasst, sucht die nächste Karte aus. Das Spielhandy zählt nicht." },
    facts: null,
  },
  {
    id: "sprachnachricht", cat: "alltag", depth: 1,
    q: "Sind lange Sprachnachrichten eine Zumutung?",
    ctx: "Vier Minuten Audio, in denen jemand laut nachdenkt. Praktisch für den, der sie schickt. Aber auch für den, der sie anhören muss?",
    left: "Zumutung", right: "Super praktisch",
    persp: [
      { t: "Zeit ist keine Einbahnstraße", x: "Der Absender spart sich das Tippen, der Empfänger muss alles anhören, auch in der vollen Bahn, und kann nichts überfliegen." },
      { t: "Mehr Nähe als Text", x: "In einer Stimme hört man Stimmung, Ironie und Wärme. Unter Freunden ist das schöner als jede Nachricht mit Emoji." },
    ],
    twist: { t: "Eure Regeln", x: "Einigt euch auf Regeln für Sprachnachrichten in eurer Gruppe: maximale Länge, wann okay, wann nicht. Alle müssen zustimmen." },
    facts: null,
  },
  {
    id: "zu-spaet", cat: "alltag", depth: 1,
    q: "Ist es okay, bei Treffen mit Freunden regelmäßig eine Viertelstunde zu spät zu kommen?",
    ctx: "In manchen Freundeskreisen ist „um acht“ eher eine grobe Richtung. In anderen wartet man genau einmal.",
    left: "Unhöflich", right: "Völlig okay",
    persp: [
      { t: "Die Zeit der anderen zählt", x: "Wer immer zu spät kommt, sagt damit: Meine Zeit ist wichtiger als eure. Das gilt auch unter Freunden." },
      { t: "Ein Abend ist kein Zug", x: "Bei Freunden geht es nicht um eine Abfahrtszeit. Wer sich über zehn Minuten ärgert, macht den Abend unnötig steif." },
    ],
    twist: { t: "Wer ist es?", x: "Auf drei zeigen alle gleichzeitig auf die Person am Tisch, die am ehesten zu spät kommt. Darf sie sich verteidigen?" },
    facts: null,
  },

  // Gedankenspiele
  {
    id: "500-jahre", cat: "gedankenspiele", depth: 1,
    q: "Würdest du eine Pille nehmen, mit der du 500 Jahre lang jung und gesund bleibst?",
    ctx: "Keine Nebenwirkungen, jeder kann sie bekommen. Rückgängig machen lässt sie sich aber nicht.",
    left: "Nein danke", right: "Sofort",
    persp: [
      { t: "So viel Zeit!", x: "Zehn Berufe ausprobieren, jede Sprache lernen, jedes Land sehen. Wer würde dazu Nein sagen?" },
      { t: "Das Ende gibt dem Leben Gewicht", x: "Weil unsere Zeit begrenzt ist, entscheiden wir uns. Mit 500 Jahren lässt sich alles aufschieben, und irgendwann wiederholt sich alles." },
    ],
    twist: { t: "Die ersten 100 Jahre", x: "Was würdest du mit deinen ersten 100 Jahren machen? Jeder ein Satz. Wer hat den verrücktesten Plan?" },
    facts: null,
  },
  {
    id: "gedanken-lesen", cat: "gedankenspiele", depth: 1,
    q: "Würdest du die Fähigkeit annehmen, Gedanken zu lesen, auch wenn du sie nie wieder abschalten kannst?",
    ctx: "Du hörst, was die Menschen in deiner Nähe wirklich denken. Immer.",
    left: "Auf keinen Fall", right: "Her damit",
    persp: [
      { t: "Nie wieder angelogen werden", x: "Du wüsstest immer, woran du bist: bei Freunden, im Job, beim Date. Keine Spielchen mehr." },
      { t: "Manches will man nicht wissen", x: "Jeder denkt mal kurz etwas Gemeines über die, die er liebt. Ohne diesen Filter hält kaum eine Freundschaft." },
    ],
    twist: { t: "Ein Tag, ein Kopf", x: "Wessen Gedanken würdest du gern einen Tag lang lesen? Eine berühmte Person, ein Tier, ein Baby? Jeder nennt eine Wahl." },
    facts: null,
  },
  {
    id: "mars", cat: "gedankenspiele", depth: 1,
    q: "Ein Platz in der ersten Siedlung auf dem Mars, ohne Rückfahrt. Würdest du einsteigen?",
    ctx: "Du wärst Teil der Geschichte. Nachrichten nach Hause brauchen je nach Abstand bis zu 22 Minuten.",
    left: "Niemals", right: "Ich packe schon",
    persp: [
      { t: "Einmal Teil von etwas Großem", x: "Die ersten Menschen auf einem anderen Planeten: Größer geht es nicht. Ein normales Leben haben Milliarden, das hier nur ein paar." },
      { t: "Ein Leben in der Dose", x: "Kein Wind, kein Meer, keine Umarmung von Familie und Freunden. Abenteuer ist schön, wenn man wieder nach Hause kann." },
    ],
    twist: { t: "Drei Dinge", x: "Jeder darf drei Gegenstände mitnehmen. Was sagt eure Auswahl über euch?" },
    facts: [
      "Je nach Stellung der Planeten braucht ein Funksignal zwischen Erde und Mars etwa 3 bis 22 Minuten.",
      "Ein Flug zum Mars dauert mit heutiger Technik etwa sechs bis neun Monate.",
    ],
  },
  {
    id: "todestag", cat: "gedankenspiele", depth: 2,
    q: "Würdest du wissen wollen, an welchem Tag du stirbst?",
    ctx: "Das Datum steht fest und lässt sich nicht ändern. Du kannst nur entscheiden, ob du es erfährst.",
    left: "Lieber nicht", right: "Ja, unbedingt",
    persp: [
      { t: "Planen, was zählt", x: "Du würdest nichts Wichtiges aufschieben und keine Zeit mit Dingen verschwenden, die dir egal sind." },
      { t: "Ein Countdown im Kopf", x: "Jeder Geburtstag wäre ein Rückwärtszählen. Gerade weil wir es nicht wissen, können wir unbeschwert leben." },
    ],
    twist: { t: "Was würde sich ändern?", x: "Angenommen, es sind noch genau 40 Jahre. Was würdest du ab morgen anders machen, und warum machst du es nicht jetzt schon?" },
    facts: null,
  },
  {
    id: "erinnerung", cat: "gedankenspiele", depth: 2,
    q: "Würdest du eine schmerzhafte Erinnerung löschen lassen, wenn das ginge?",
    ctx: "Eine Trennung, ein Verlust, ein peinlicher Moment: einfach weg, als wäre es nie passiert.",
    left: "Nie", right: "Sofort",
    persp: [
      { t: "Warum leiden?", x: "Wenn etwas einen jahrelang quält und man es einfach loswerden könnte, wäre das keine Schwäche, sondern Befreiung." },
      { t: "Narben gehören zu dir", x: "Auch schlimme Erfahrungen haben dich geprägt. Wer sie löscht, löscht ein Stück von sich selbst, und vielleicht auch das, was er daraus gelernt hat." },
    ],
    twist: { t: "Umgekehrt", x: "Welche schöne Erinnerung würdest du gern löschen, nur um sie noch einmal zum ersten Mal zu erleben?" },
    facts: null,
  },

  // Beziehungen
  {
    id: "ex-freund", cat: "beziehungen", depth: 2,
    q: "Darf man mit dem oder der Ex eines guten Freundes zusammenkommen?",
    ctx: "Die Beziehung ist ein Jahr vorbei. Zwischen dir und der Ex-Person funkt es.",
    left: "Tabu", right: "Liebe geht vor",
    persp: [
      { t: "Manche Grenzen hält man ein", x: "Ein guter Freund ist auf Jahre angelegt, eine neue Liebe ist ungewiss. Wer das riskiert, zeigt, was ihm wichtiger ist." },
      { t: "Gefühle fragen nicht um Erlaubnis", x: "Niemand besitzt seinen Ex. Wenn zwei Erwachsene sich verlieben, darf ein Freund sich freuen oder es zumindest akzeptieren." },
    ],
    third: "Nur, wenn man vorher offen mit dem Freund redet.",
    twist: { t: "Die Frist", x: "Gibt es eine Frist, nach der es okay ist? Jeder nennt eine Zeitspanne. Wie weit liegt ihr auseinander?" },
    facts: null,
  },

  // Arbeit & Geld
  {
    id: "traumjob", cat: "arbeit", depth: 1,
    q: "Lieber ein Job, der Spaß macht und mäßig zahlt, oder einer, der langweilt, aber richtig gut zahlt?",
    ctx: "Beide Jobs sind sicher. Der eine zahlt etwa das Doppelte.",
    left: "Spaß", right: "Geld",
    persp: [
      { t: "Ein Drittel deines Lebens", x: "Du verbringst mehr Zeit bei der Arbeit als mit fast allem anderen. Wer sich jeden Tag quält, kauft sich mit dem Geld nur Trost." },
      { t: "Freiheit kostet Geld", x: "Mit einem guten Gehalt kannst du dir leisten, was dich wirklich glücklich macht: Reisen, Familie, Sicherheit. Spaß gibt es auch nach Feierabend." },
    ],
    twist: { t: "Dein Preis", x: "Für wie viel mehr Geld im Monat würdest du einen langweiligen Job nehmen? Jeder nennt eine Zahl." },
    facts: null,
  },
  {
    id: "homeoffice", cat: "arbeit", depth: 1,
    q: "Sollte jeder ein Recht auf Homeoffice haben, wenn der Job es zulässt?",
    ctx: "Seit der Pandemie arbeiten viele teilweise von zu Hause. Manche Firmen holen ihre Leute jetzt zurück ins Büro.",
    left: "Chef entscheidet", right: "Recht für alle",
    persp: [
      { t: "Zeit und Freiheit", x: "Kein Pendeln, mehr Ruhe, Familie und Job lassen sich besser vereinbaren. Wer gute Arbeit abliefert, sollte selbst entscheiden, wo." },
      { t: "Ein Team braucht Nähe", x: "Ideen, Einarbeitung und Zusammenhalt entstehen oft zufällig auf dem Flur. Wer nie da ist, wird außerdem leichter übersehen." },
    ],
    third: "Feste Bürotage für alle, der Rest ist frei.",
    twist: { t: "Die Traumwoche", x: "Jeder beschreibt seine ideale Arbeitswoche in einem Satz: Wie viele Tage, wo, ab wann?" },
    facts: [
      "In Deutschland gibt es keinen allgemeinen gesetzlichen Anspruch auf Homeoffice.",
      "Während der Corona-Pandemie mussten Arbeitgeber zeitweise Homeoffice anbieten, wo es möglich war.",
    ],
  },
  {
    id: "gehalt-offen", cat: "arbeit", depth: 2,
    q: "Sollten alle Gehälter in einem Unternehmen für alle Kollegen sichtbar sein?",
    ctx: "In Deutschland spricht man ungern über Geld. In anderen Ländern ist das deutlich normaler.",
    left: "Privatsache", right: "Alles offen",
    persp: [
      { t: "Offenheit schafft Fairness", x: "Ungerechte Unterschiede, etwa zwischen Frauen und Männern, fallen nur auf, wenn man sie sehen kann. Sonst verdient einfach mehr, wer besser verhandelt." },
      { t: "Vergleich macht unzufrieden", x: "Gehälter hängen von vielem ab, auch von Dingen, die sich schlecht erklären lassen. Offene Zahlen sorgen für Missgunst und Dauerverhandlungen." },
    ],
    twist: { t: "Warum so schwer?", x: "Niemand muss sein Gehalt sagen. Aber redet darüber: Warum fällt es so schwer, und wem nützt das Schweigen?" },
    facts: [
      "Eine EU-Richtlinie zur Lohntransparenz hätte bis Juni 2026 umgesetzt sein müssen. Deutschland hat die Frist verpasst, das Gesetz soll voraussichtlich 2027 kommen.",
      "In Norwegen sind die Steuerdaten und damit die Einkommen aller Bürger öffentlich einsehbar.",
    ],
  },
  {
    id: "grundeinkommen", cat: "arbeit", depth: 2,
    q: "Sollte jeder Erwachsene ein bedingungsloses Grundeinkommen bekommen, etwa 1.200 € im Monat?",
    ctx: "Jeden Monat, ohne Antrag, ohne Bedingung, egal ob man arbeitet oder nicht.",
    left: "Bloß nicht", right: "Unbedingt",
    persp: [
      { t: "Freiheit von Existenzangst", x: "Wer abgesichert ist, kann eine Ausbildung nachholen, Angehörige pflegen oder sich trauen, etwas Eigenes zu gründen. Und der Staat spart sich viel Bürokratie." },
      { t: "Wer zahlt es?", x: "Wenn jeder Geld bekommt, egal ob er arbeitet, tragen am Ende die, die arbeiten, die ganze Last. Das ist teuer und fühlt sich für viele ungerecht an." },
    ],
    twist: { t: "Ehrlich gesagt …", x: "Mit 1.200 € sicher im Monat: Was würdest du ab morgen anders machen? Und was würden die anderen am Tisch von dir erwarten?" },
    facts: [
      "In einer deutschen Studie erhielten 122 Menschen drei Jahre lang 1.200 € im Monat. Sie zogen sich nicht vom Arbeitsmarkt zurück, sparten mehr und waren psychisch gesünder als eine Vergleichsgruppe.",
      "Finnland zahlte 2017 und 2018 zur Probe 2.000 Arbeitslosen 560 € im Monat ohne Bedingungen.",
    ],
  },
  {
    id: "spitzengehalt", cat: "arbeit", depth: 2,
    q: "Sollten Spitzengehälter gesetzlich begrenzt werden, etwa auf das 20-Fache des niedrigsten Lohns im Unternehmen?",
    ctx: "Manche Vorstände verdienen in einem Tag mehr als Angestellte im ganzen Monat.",
    left: "Markt entscheidet", right: "Begrenzen",
    persp: [
      { t: "Niemand leistet 100-mal mehr", x: "Kein Mensch arbeitet hundertmal härter als eine Reinigungskraft. Extreme Unterschiede zerstören das Gefühl, dass es fair zugeht." },
      { t: "Gute Leute gehen woanders hin", x: "Wer ein großes Unternehmen führt, trägt riesige Verantwortung. Eine Obergrenze vertreibt die Besten ins Ausland." },
    ],
    twist: { t: "Wer verdient zu viel?", x: "Nennt Berufe, die eurer Meinung nach zu viel oder zu wenig verdienen. Was ist euer Maßstab: Anstrengung, Nutzen, Seltenheit?" },
    facts: [
      "In der Schweiz lehnten die Wähler 2013 eine Initiative ab, die Löhne in Unternehmen auf das Zwölffache des niedrigsten Lohns begrenzen wollte.",
    ],
  },

  // Politik, Geschichte, Zukunft, Moral
  {
    id: "social-media-16", cat: "politik", depth: 1,
    q: "Sollte Social Media für unter 16-Jährige verboten werden?",
    ctx: "Australien hat als erstes Land ein solches Verbot eingeführt. Auch in Europa wird darüber gestritten.",
    left: "Kein Verbot", right: "Verbieten",
    persp: [
      { t: "Schutz vor Dauerdruck", x: "Vergleiche, Hass und Algorithmen, die nicht loslassen: Kinder sind dem nicht gewachsen. Für Alkohol gibt es auch ein Mindestalter." },
      { t: "Verbote verlagern das Problem", x: "Jugendliche umgehen Sperren in Minuten. Besser: Medienkompetenz lehren und die Plattformen in die Pflicht nehmen." },
    ],
    twist: { t: "Bildschirmzeit", x: "Wer mag, schaut in seine Bildschirmzeit von gestern. Wer liegt vorne? Ändert das eure Zahl?" },
    facts: [
      "Australien hat im Dezember 2025 ein Social-Media-Verbot für unter 16-Jährige in Kraft gesetzt.",
      "Die großen Plattformen erlauben die Nutzung laut ihren Regeln meist ab 13 Jahren.",
    ],
  },
  {
    id: "strassennamen", cat: "geschichte", depth: 2,
    q: "Sollten Straßen umbenannt werden, deren Namensgeber heute als belastet gelten?",
    ctx: "Kolonialherren, Antisemiten, Kriegsherren: Viele Straßen tragen Namen von Menschen, die man heute anders sieht.",
    left: "Namen bleiben", right: "Umbenennen",
    persp: [
      { t: "Ein Straßenname ist eine Ehrung", x: "Ein Straßenschild ist kein Geschichtsbuch, sondern eine Auszeichnung. Wer heute nicht mehr geehrt werden sollte, braucht auch keine Straße." },
      { t: "Erklären statt löschen", x: "Umbenennen kostet Anwohner Geld und Nerven und lässt Geschichte verschwinden. Eine Tafel mit Erklärung lehrt mehr als ein neuer Name." },
    ],
    third: "Den Namen behalten, aber mit einer Tafel erklären.",
    twist: { t: "Eure Straße", x: "Nach wem oder was ist die Straße benannt, in der ihr wohnt? Wisst ihr irgendetwas über die Person?" },
    facts: [
      "In Berlin wurde die Mohrenstraße im August 2025 nach jahrelangem Streit, auch vor Gericht, in Anton-Wilhelm-Amo-Straße umbenannt.",
      "Amo stammte aus dem heutigen Ghana und lehrte im 18. Jahrhundert als Philosoph an den Universitäten Halle und Jena.",
    ],
  },
  {
    id: "bargeld", cat: "zukunft", depth: 1,
    q: "Sollte Bargeld abgeschafft werden?",
    ctx: "Bezahlen mit Karte oder Handy ist längst normal. Trotzdem hängen viele an Scheinen und Münzen.",
    left: "Bargeld bleibt", right: "Weg damit",
    persp: [
      { t: "Praktisch und sicher", x: "Kein Wechselgeld, keine Überfälle auf Kassen, weniger Schwarzarbeit. Andere Länder zeigen, dass es auch fast ohne Bargeld geht." },
      { t: "Bargeld ist Freiheit", x: "Wer bar zahlt, hinterlässt keine Datenspur. Und wenn Strom oder Netz ausfallen, funktioniert nur noch Bargeld." },
    ],
    twist: { t: "Wann zuletzt?", x: "Wann hast du zuletzt bar bezahlt, und wofür? Wer findet das am längsten zurückliegende Datum?" },
    facts: [
      "Laut Bundesbank wurde 2023 noch gut die Hälfte aller Einkäufe bar bezahlt. Gemessen am Umsatz war es nur rund ein Viertel.",
      "Die Europäische Zentralbank bereitet einen digitalen Euro vor, frühestens für 2029. Er soll Bargeld ergänzen, nicht ersetzen.",
    ],
  },
  {
    id: "mitleidssterne", cat: "moral", depth: 1,
    q: "Gibst du aus Mitleid gute Bewertungen, obwohl Essen oder Service schlecht waren?",
    ctx: "Der Kellner war nett, aber das Essen kalt. Fünf Sterne, weil er sonst vielleicht Ärger bekommt?",
    left: "Ehrlich bewerten", right: "Lieber nett",
    persp: [
      { t: "Bewertungen sind für die Nächsten", x: "Wer schönt, führt andere Gäste in die Irre. Ehrliche Kritik hilft am Ende auch dem Laden, besser zu werden." },
      { t: "Hinter Sternen stehen Menschen", x: "Eine schlechte Bewertung kann einem kleinen Laden richtig schaden. Ein schlechter Abend ist kein Grund, jemandem das Geschäft zu verderben." },
    ],
    third: "Lieber gar nicht bewerten, wenn man nichts Gutes zu sagen hat.",
    twist: { t: "Sterne für heute", x: "Bewertet den Abend bis jetzt mit 1 bis 5 Sternen: auf drei, alle gleichzeitig mit den Fingern. Wer hat Mitleidssterne vergeben?" },
    facts: null,
  },

  // ---------- Gerechtigkeit: Fälle mit Gesprächsleitfaden ----------
  // guide.vars = zwei Abwandlungen des Falls. Der Leitfaden prüft damit, ob die eigene Begründung trägt.
  {
    id: "luege", cat: "gerechtigkeit", depth: 1,
    q: "Ist es manchmal richtig zu lügen?",
    ctx: "Eine Freundin versteckt sich bei dir vor einem Mann, der ihr etwas antun will. Er klingelt und fragt, ob sie da ist.",
    left: "Nie", right: "Klar, manchmal",
    persp: [
      { t: "Lügen zerstört Vertrauen", x: "Wenn jeder lügt, sobald er es selbst für richtig hält, kann sich niemand mehr auf ein Wort verlassen. Die Wahrheit darf keine Frage der Abwägung sein." },
      { t: "Menschen vor Regeln", x: "Wer einem Verfolger die Wahrheit sagt, macht sich mitschuldig. Eine Regel, die einen Menschen opfert, ist eine schlechte Regel." },
    ],
    twist: { t: "Die eigene Lüge", x: "Jeder erzählt von einer Lüge, die er heute noch richtig findet, und von einer, die er bereut." },
    facts: null,
    guide: { vars: [
      { t: "Die Notlüge", x: "Ein Kollege fragt, ob sein Vortrag gut war. Er war schwach, und morgen hält er ihn vor der Chefin. Gilt dieselbe Antwort wie an der Tür?" },
      { t: "Wahr, aber irreführend", x: "An der Tür lügst du nicht. Du sagst etwas Wahres: „Ich habe sie vorhin am Bahnhof gesehen.“ Stimmt, war aber heute Morgen. Ist das moralisch besser als eine glatte Lüge?" },
    ] },
  },
  {
    id: "lesepraemie", cat: "gerechtigkeit", depth: 1,
    q: "Sollten Eltern ihren Kindern Geld fürs Lesen bezahlen, etwa 2 € pro Buch?",
    ctx: "Die Idee: ein kleiner Anreiz, damit Kinder überhaupt zum Buch greifen. Irgendwann macht es ihnen dann vielleicht von selbst Spaß.",
    left: "Bloß nicht", right: "Gute Idee",
    persp: [
      { t: "Hauptsache, sie lesen", x: "Kinder tun vieles erst, weil es eine Belohnung gibt. Wer erst einmal liest, entdeckt die Freude daran oft von selbst." },
      { t: "Geld verändert die Sache", x: "Wer fürs Lesen bezahlt wird, lernt: Lesen ist Arbeit. Und hört auf, sobald das Geld ausbleibt." },
    ],
    twist: { t: "Was hat dich angetrieben?", x: "Jeder erzählt: Wofür wurdest du als Kind belohnt? Hat es dir die Sache verdorben oder schmackhaft gemacht?" },
    facts: [
      "In einer bekannten Studie führten israelische Kitas eine Geldstrafe für zu spätes Abholen ein. Danach kamen mehr Eltern zu spät, nicht weniger.",
      "Fachleute nennen das Verdrängung: Geld kann die eigene Motivation schwächen, etwas aus Überzeugung zu tun.",
    ],
    guide: { vars: [
      { t: "Geld für Noten", x: "Eine Schule zahlt 50 € für jede Eins im Zeugnis. Dieselbe Logik oder etwas anderes?" },
      { t: "Bezahltes Ehrenamt", x: "Dein Arbeitgeber zahlt 500 € Prämie, wenn du dich ein Jahr lang ehrenamtlich engagierst. Ist das dann noch ein Ehrenamt?" },
    ] },
  },
  {
    id: "vordraengeln", cat: "gerechtigkeit", depth: 1,
    q: "Sollte man sich mit Geld vorne in die Schlange kaufen dürfen?",
    ctx: "Im Freizeitpark, am Flughafen, beim Konzert: gegen Aufpreis an allen vorbei. Für die einen Service, für die anderen Zwei-Klassen-Gesellschaft.",
    left: "Nie", right: "Warum nicht",
    persp: [
      { t: "Ein fairer Tausch", x: "Wer zahlt, bekommt Zeit, und der Anbieter verdient daran. Niemand wird gezwungen, und vielleicht bleiben die Preise für alle anderen dadurch niedriger." },
      { t: "Manches gehört nicht auf den Markt", x: "In der Schlange sind alle gleich, egal wie reich. Wenn Geld auch das kauft, wird aus Warten eine Frage des Kontostands." },
    ],
    third: "Okay beim Freizeitpark, aber nicht bei Dingen, die man wirklich braucht.",
    twist: { t: "Wo ist die Grenze?", x: "Sortiert gemeinsam: Freizeitpark, Flughafen, Bürgeramt, Facharzt, Notaufnahme. Ab wo darf Geld nicht mehr vordrängeln, und warum genau dort?" },
    facts: [
      "Viele Freizeitparks verkaufen teurere Tickets, mit denen man an den Warteschlangen vorbeikommt.",
      "Studien zeigen, dass privat Versicherte in Deutschland im Schnitt schneller einen Facharzttermin bekommen als gesetzlich Versicherte.",
    ],
    guide: { vars: [
      { t: "Beim Facharzt", x: "Wer 200 € extra zahlt, bekommt nächste Woche einen Termin. Alle anderen warten drei Monate. Gilt eure Antwort noch?" },
      { t: "Der bezahlte Platzhalter", x: "Jemand bezahlt einen Studenten, der zwölf Stunden für Konzertkarten ansteht. Ist das fairer als ein offizieller Schnellpass, weil der Student dafür ja arbeitet?" },
    ] },
  },
  {
    id: "weiche", cat: "gerechtigkeit", depth: 2,
    q: "Eine Straßenbahn rast auf fünf Arbeiter zu. Stellst du die Weiche um, stirbt stattdessen ein Arbeiter auf dem Nebengleis. Stellst du um?",
    ctx: "Das bekannteste Gedankenexperiment der Moralphilosophie. Es gibt keinen dritten Weg, und du hast nur Sekunden.",
    left: "Nicht eingreifen", right: "Umstellen",
    persp: [
      { t: "Fünf sind mehr als einer", x: "Wer nichts tut, entscheidet sich auch, nämlich für fünf Tote. Wenn man Leben retten kann, muss man es tun." },
      { t: "Nicht Schicksal spielen", x: "Wer umstellt, tötet einen Menschen, der sonst überlebt hätte. Leben lassen sich nicht gegeneinander aufrechnen." },
    ],
    twist: { t: "Eine Regel für alles", x: "Findet gemeinsam eine Regel, die alle eure Antworten erklärt, auch die zu den Abwandlungen im Leitfaden. Schafft ihr das?" },
    facts: null,
    guide: { vars: [
      { t: "Die Brücke", x: "Es gibt keine Weiche. Du stehst auf einer Brücke neben einem sehr schweren Mann. Stößt du ihn hinunter, stoppt sein Körper die Bahn. Fünf leben, einer stirbt, dieselbe Rechnung. Würdest du stoßen?" },
      { t: "Der Arzt", x: "Fünf Patienten brauchen dringend je ein anderes Organ. Im Wartezimmer sitzt ein gesunder Mensch, der zu allen passt. Fast niemand findet es richtig, ihn zu opfern. Aber warum genau, wenn die Rechnung gleich ist?" },
    ] },
  },
  {
    id: "wucher", cat: "gerechtigkeit", depth: 2,
    q: "Nach einem schweren Unwetter verlangt ein Händler das Fünffache für Wasser und Notstromaggregate. Sollte das verboten sein?",
    ctx: "Strom und Leitungswasser fallen tagelang aus. Alle brauchen dasselbe, und es ist knapp.",
    left: "Freier Markt", right: "Verbieten",
    persp: [
      { t: "Hohe Preise helfen", x: "Hohe Preise verhindern Hamsterkäufe und locken Händler aus anderen Regionen an, die schnell Nachschub bringen. Ein Verbot macht die Ware nur noch knapper." },
      { t: "Not ausnutzen ist unanständig", x: "Wer an der Verzweiflung anderer verdient, verletzt etwas, das eine Gemeinschaft zusammenhält. Manche Dinge tut man einfach nicht." },
    ],
    twist: { t: "Der faire Preis", x: "Ein Kasten Wasser kostet normal 5 €. Was darf er nach dem Unwetter höchstens kosten? Jeder nennt eine Zahl und begründet sie." },
    facts: [
      "In Deutschland kann Wucher strafbar sein, wenn jemand eine Zwangslage ausnutzt, um sich überhöhte Preise zahlen zu lassen.",
      "Viele US-Bundesstaaten haben eigene Gesetze gegen überhöhte Preise nach Katastrophen.",
    ],
    guide: { vars: [
      { t: "Wer zuerst kommt …", x: "Der Preis bleibt normal. Ergebnis: Die Ersten kaufen alles auf, alle anderen gehen leer aus. Ist das gerechter?" },
      { t: "Der Nachbar", x: "Es ist kein Händler, sondern dein Nachbar. Er besitzt drei Aggregate und verkauft eines für 2.000 €. Ändert das eure Antwort?" },
    ] },
  },
  {
    id: "leistung", cat: "gerechtigkeit", depth: 2,
    q: "Haben erfolgreiche Menschen ihren Erfolg vor allem selbst verdient?",
    ctx: "Fleiß, Talent, Elternhaus, Zufall: Was davon hat man sich selbst erarbeitet, und was hat man einfach mitbekommen?",
    left: "Vor allem Glück", right: "Selbst verdient",
    persp: [
      { t: "Leistung zählt", x: "Viele haben ähnliche Chancen und machen trotzdem nichts daraus. Wer sich jahrelang anstrengt, darf stolz auf das sein, was er erreicht hat." },
      { t: "Glück, verkleidet als Leistung", x: "Talent, ein ruhiges Elternhaus, das richtige Land: Nichts davon hat man sich ausgesucht. Wer das vergisst, schaut leicht auf die herab, die weniger Glück hatten." },
    ],
    third: "Beides: Man verdient seinen Einsatz, aber nicht seine Startbedingungen.",
    twist: { t: "Ehrliche Bilanz", x: "Jeder nennt eine Sache, die er geschafft hat, und schätzt in Prozent: Wie viel davon war eigene Leistung, wie viel Glück?" },
    facts: [
      "Laut OECD-Studien hängt der Bildungserfolg in Deutschland stärker vom Elternhaus ab als in vielen anderen Industrieländern.",
    ],
    guide: { vars: [
      { t: "Woher kommt der Fleiß?", x: "Sie hat hart gearbeitet. Aber ihren Ehrgeiz hat sie von Eltern, die sie gefördert und angetrieben haben. Ist dann auch der Fleiß ein Stück Glück?" },
      { t: "Die richtige Zeit", x: "Ein Fußballprofi verdient heute Millionen. Vor hundert Jahren hätte dasselbe Talent kaum Geld gebracht. Verdient er die Millionen, oder hat er Glück mit seinem Jahrhundert?" },
    ] },
  },
  {
    id: "studienplatz", cat: "gerechtigkeit", depth: 2,
    q: "Sollten begehrte Studienplätze wie Medizin unter allen Geeigneten verlost werden, statt nach Noten?",
    ctx: "Für einen Medizinstudienplatz braucht man oft ein Abitur um 1,0 oder einen sehr guten Test. Viele, die gute Ärzte wären, kommen nie hinein.",
    left: "Nach Leistung", right: "Verlosen",
    persp: [
      { t: "Die Besten verdienen den Platz", x: "Wer jahrelang gelernt hat, soll dafür belohnt werden. Ein Los macht jede Anstrengung wertlos." },
      { t: "Ehrlicher als Scheingenauigkeit", x: "Ob 1,0 oder 1,3 sagt wenig darüber, wer ein guter Arzt wird. Ein Los nimmt den irren Druck raus, und niemand muss sich für etwas Besseres halten." },
    ],
    third: "Nur wer eine Mindestnote schafft, kommt in den Lostopf.",
    twist: { t: "Gewonnen oder verdient?", x: "Stellt euch vor, ihr seid per Los Ärztin oder Arzt geworden. Würdet ihr euch anders fühlen als mit 1,0? Würden Patienten euch anders sehen?" },
    facts: [
      "Medizinstudienplätze werden in Deutschland vor allem nach Abiturnote, Auswahltests und weiteren Kriterien vergeben.",
      "Die Niederlande vergaben Medizinstudienplätze jahrzehntelang per Los. Inzwischen ist das Los dort wieder erlaubt, und mehrere Unis nutzen es.",
    ],
    guide: { vars: [
      { t: "Mit Mindestnote", x: "Wer mindestens eine 2,0 hat, kommt in den Lostopf, danach entscheidet der Zufall. Wer rückt jetzt näher an „Verlosen“?" },
      { t: "Bei Spitzenjobs", x: "Würdet ihr auch Stellen als Richterin oder Chefarzt unter allen Geeigneten verlosen? Wenn nicht: Was ist dort anders?" },
    ] },
  },
  {
    id: "naehe", cat: "gerechtigkeit", depth: 2,
    q: "Ist es richtig, lieber in der eigenen Stadt zu spenden, obwohl dasselbe Geld anderswo viel mehr Leben retten würde?",
    ctx: "Mit dem Geld für die Tafel um die Ecke könnten anderswo vielleicht Dutzende Kinder vor Malaria geschützt werden.",
    left: "Erst die Nähe", right: "Wo es am meisten hilft",
    persp: [
      { t: "Jeder Mensch zählt gleich", x: "Ein Kind in Malawi ist nicht weniger wert als eines in Hamburg. Wer helfen will, sollte dorthin geben, wo es am meisten bewirkt." },
      { t: "Wir sind keine Rechenmaschinen", x: "Verantwortung beginnt bei denen, mit denen wir leben. Gemeinschaften halten zusammen, weil Menschen sich zuerst um ihre Nächsten kümmern." },
    ],
    twist: { t: "Eure Kreise", x: "Jeder verteilt 100 €: Familie, Freunde, Nachbarschaft, eigenes Land, Welt. Wie viel bekommt welcher Kreis?" },
    facts: [
      "Organisationen, die die Wirkung von Spenden vergleichen, schätzen: Gezielte Programme gegen Malaria können mit einigen Tausend Euro ein Leben retten.",
    ],
    guide: { vars: [
      { t: "Das brennende Haus", x: "Du kannst entweder deine Schwester oder zwei Fremde aus einem brennenden Haus retten. Fast alle retten die Schwester. Ist das falsch, oder gerade richtig?" },
      { t: "Der Staat", x: "Ein Land behält in einer Pandemie Impfstoff für die eigenen Bürger, obwohl er anderswo mehr Leben retten würde. Darf ein Staat handeln wie ein Mensch, der zuerst seine Familie rettet?" },
    ] },
  },
  {
    id: "rettungsboot", cat: "gerechtigkeit", depth: 3,
    q: "Vier Schiffbrüchige treiben seit fast drei Wochen auf dem Meer. Zwei von ihnen töten den schwerkranken Schiffsjungen, um zu überleben. Ist das zu entschuldigen?",
    ctx: "Ohne Essen wären vermutlich alle gestorben. Der Junge lag ohnehin im Sterben. Gefragt wurde er nicht, der Dritte war dagegen, aß aber später mit.",
    left: "Mord bleibt Mord", right: "Verständlich",
    persp: [
      { t: "Drei Leben statt vier Tote", x: "Der Junge wäre bald gestorben, die anderen mit ihm. Wer in so einer Lage überleben will, handelt nicht böse, sondern menschlich." },
      { t: "Kein Mensch ist Vorrat", x: "Niemand hat das Recht, über das Leben eines anderen zu verfügen, auch nicht in der Not. Sonst entscheidet am Ende immer der Stärkere." },
    ],
    twist: { t: "Ihr seid das Gericht", x: "Einigt euch auf ein Urteil: schuldig oder nicht, und welche Strafe? Erst danach schaut ihr unter Fakten nach, wie es wirklich ausging." },
    facts: [
      "Der Fall ist echt: 1884 sank im Südatlantik die englische Jacht Mignonette.",
      "Die beiden Haupttäter wurden in England wegen Mordes zum Tode verurteilt. Die Strafe wurde auf sechs Monate Haft verkürzt.",
      "Das Urteil gilt bis heute als Grundsatzentscheidung: Not rechtfertigt nicht, einen Unschuldigen zu töten.",
    ],
    warn: "Ein echter Fall, in dem es um Tod geht. Der Notausgang ist oben rechts.",
    guide: { vars: [
      { t: "Das Los", x: "Sie hätten gelost, und alle vier, auch der Junge, hätten vorher zugestimmt. Ist es dann in Ordnung?" },
      { t: "Das Angebot", x: "Der Junge bietet sich selbst an, damit die anderen überleben. Dürfen sie das annehmen?" },
    ] },
  },
  {
    id: "niere", cat: "gerechtigkeit", depth: 3,
    q: "Sollte man eine eigene Niere verkaufen dürfen?",
    ctx: "Mit einer Niere kann man gut leben. Tausende warten auf ein Organ, und manche Menschen bräuchten dringend Geld.",
    left: "Niemals", right: "Meine Entscheidung",
    persp: [
      { t: "Mein Körper, meine Wahl", x: "Wenn ich eine Niere spenden darf, warum nicht gegen Geld? Ein Verbot schützt niemanden. Es lässt Kranke sterben und Arme ohne Chance." },
      { t: "Not ist keine freie Wahl", x: "Verkaufen würden fast nur die Ärmsten. Wenn alles käuflich ist, wird der Körper zur Ware, und Reiche kaufen sich Gesundheit bei den Armen." },
    ],
    twist: { t: "Für welchen Preis?", x: "Würdest du selbst eine Niere verkaufen? Für welchen Betrag? Und sollte es erlaubt sein, auch wenn du es nie tun würdest?" },
    facts: [
      "Organhandel ist in Deutschland verboten und strafbar.",
      "Der Iran gilt als einziges Land mit einem legalen, staatlich geregelten Markt für Nieren von Lebendspendern.",
    ],
    guide: { vars: [
      { t: "Fester Preis, faire Verteilung", x: "Der Staat zahlt jedem Spender 50.000 € und verteilt die Nieren nach Dringlichkeit, nicht nach Geld. Ändert das eure Bewertung?" },
      { t: "Noch ein Organ", x: "Ein Mann will nach der Niere auch eine Hornhaut seiner Augen verkaufen, um seine Familie aus den Schulden zu holen. Wenn die Niere okay war, warum nicht das?" },
    ] },
  },
  {
    id: "gene", cat: "gerechtigkeit", depth: 3,
    q: "Wenn es sicher wäre: Sollten Eltern die Gene ihrer Kinder verbessern dürfen, etwa für mehr Intelligenz?",
    ctx: "Noch ist das Science-Fiction. Aber die Werkzeuge, um Erbgut gezielt zu verändern, gibt es schon.",
    left: "Niemals", right: "Ja, warum nicht",
    persp: [
      { t: "Eltern wollen das Beste", x: "Eltern zahlen Nachhilfe, Musikunterricht und Zahnspangen. Wenn sich Gene sicher verbessern ließen, wäre es fast verantwortungslos, es nicht zu tun." },
      { t: "Kinder sind kein Projekt", x: "Zum Elternsein gehört, ein Kind so anzunehmen, wie es kommt. Wer optimiert, macht Liebe von Leistung abhängig. Und wer es sich nicht leisten kann, bleibt zurück." },
    ],
    twist: { t: "Eine Eigenschaft", x: "Jeder darf seinem Kind genau eine Eigenschaft mitgeben oder bewusst keine. Welche, und warum?" },
    facts: [
      "In Deutschland verbietet das Embryonenschutzgesetz Eingriffe ins Erbgut, die an Nachkommen weitergegeben würden.",
      "2018 kamen in China die ersten genveränderten Babys zur Welt. Der verantwortliche Forscher wurde zu drei Jahren Haft verurteilt.",
    ],
    guide: { vars: [
      { t: "Krankheit verhindern", x: "Es geht nicht um Intelligenz, sondern darum, eine schwere Erbkrankheit zu verhindern. Wer wechselt die Seite? Und wo verläuft die Grenze zwischen Heilen und Verbessern?" },
      { t: "Der Nachhilfe-Vergleich", x: "Andere Eltern geben 20.000 € für Nachhilfe, Coaching und Internat aus, damit ihr Kind die Nummer eins wird. Was ist daran anders als an den Genen?" },
    ] },
  },
  // ---------- Deck-Erweiterung v4 (01.12.2026) ----------

  // Alltag
  {
    id: "weiterschenken", cat: "alltag", depth: 1,
    q: "Darf man ein Geschenk, das einem nicht gefällt, einfach weiterverschenken?",
    ctx: "Die dritte Duftkerze, ein Buch, das man nie lesen wird. Im Schrank verstaubt es, jemand anderer würde sich vielleicht darüber freuen.",
    left: "Gehört sich nicht", right: "Klar, warum nicht",
    persp: [
      { t: "Ein Geschenk ist ein Gedanke", x: "Jemand hat sich für dich etwas überlegt. Wer es weiterreicht, behandelt diesen Gedanken wie Ware." },
      { t: "Besser als Verstauben", x: "Wenn sich jemand anderes darüber freut, hat das Geschenk seinen Zweck doch erfüllt. Und niemand muss es je erfahren." },
    ],
    third: "Okay, aber nie im selben Freundeskreis.",
    twist: { t: "Beichte", x: "Wer hat schon mal etwas weiterverschenkt? Und wer hat schon mal sein eigenes Geschenk bei jemand anderem wiederentdeckt?" },
    facts: null,
  },
  {
    id: "zurueckschicken", cat: "alltag", depth: 1,
    q: "Ist es okay, Kleidung einmal zu tragen und dann zurückzuschicken?",
    ctx: "Das Kleid für die Hochzeit, das Hemd fürs Vorstellungsgespräch: bestellt, getragen, zurückgeschickt.",
    left: "Gar nicht okay", right: "Ist doch erlaubt",
    persp: [
      { t: "Das ist Ausleihen ohne Bezahlen", x: "Der Laden verkauft Neuware, keine Leihkleidung. Wer das ausnutzt, macht es am Ende für alle teurer." },
      { t: "Die Regeln machen die Läden", x: "Wenn ein Shop kostenlose Rücksendungen anbietet, rechnet er damit. Wer im Rahmen der Regeln bleibt, braucht kein schlechtes Gewissen." },
    ],
    twist: { t: "Wo ist die Grenze?", x: "Anprobieren zu Hause, einmal kurz raus, einen ganzen Abend getragen, Etikett abgeschnitten: Ab welchem Schritt ist es nicht mehr okay?" },
    facts: [
      "Beim Onlinekauf hat man in der EU in der Regel 14 Tage Widerrufsrecht. Es dient zum Prüfen der Ware, nicht zum Benutzen.",
      "Wer Ware stärker nutzt, als zum Prüfen nötig ist, muss unter Umständen den Wertverlust ersetzen.",
    ],
  },
  {
    id: "kinderfrei", cat: "alltag", depth: 1,
    q: "Sollte es Restaurants und Hotels geben, in die Kinder nicht hinein dürfen?",
    ctx: "Manche Häuser werben ausdrücklich mit „Adults only“. Für die einen eine Oase, für die anderen Ausgrenzung.",
    left: "Kinder gehören dazu", right: "Gute Idee",
    persp: [
      { t: "Ruhe ist auch ein Angebot", x: "Es gibt Familienhotels und Spielplätze. Warum dann nicht auch Orte für Erwachsene, die Ruhe suchen?" },
      { t: "Kinder sind kein Störfaktor", x: "Kinder gehören zur Gesellschaft. Wer sie aussperrt, sagt Familien: Ihr seid hier nicht erwünscht." },
    ],
    twist: { t: "Umgekehrt gefragt", x: "Sollte es dann auch Orte ohne Hunde, ohne Handys oder ohne Junggesellenabschiede geben? Was unterscheidet die Fälle?" },
    facts: null,
  },

  // Gedankenspiele
  {
    id: "zeitreise", cat: "gedankenspiele", depth: 1,
    q: "Du kannst einmal in deine eigene Vergangenheit reisen und eine Entscheidung ändern. Tust du es?",
    ctx: "Du weißt nicht, was sich dadurch sonst noch alles ändert. Vielleicht auch Dinge, die du heute liebst.",
    left: "Nichts ändern", right: "Sofort",
    persp: [
      { t: "Zweite Chancen sind kostbar", x: "Jeder hat diesen einen Moment, an den er immer wieder denkt. Ihn ändern zu können, wäre ein Geschenk." },
      { t: "Alles hängt zusammen", x: "Ohne den Fehler von damals hättest du vielleicht nie die Menschen getroffen, die dir heute wichtig sind." },
    ],
    twist: { t: "Nur ein Satz", x: "Du darfst deinem 15-jährigen Ich einen einzigen Satz sagen. Welcher ist es?" },
    facts: null,
  },
  {
    id: "offline-millionen", cat: "gedankenspiele", depth: 1,
    q: "Würdest du für 10 Millionen Euro nie wieder das Internet benutzen?",
    ctx: "Kein Smartphone, keine Mails, kein Streaming, kein Onlinebanking. Für den Rest deines Lebens.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Freiheit pur", x: "Mit 10 Millionen musst du nie wieder arbeiten. Briefe, Bücher und echte Treffen gab es lange vor dem Internet." },
      { t: "Abgehängt vom Leben", x: "Arzttermine, Fahrkarten, Fotos der Familie, der Kontakt zu Freunden: Ohne Internet bist du heute von vielem ausgeschlossen." },
    ],
    twist: { t: "Der Preis", x: "Ab welchem Betrag würdest du einsteigen? Und was würdest du am meisten vermissen?" },
    facts: null,
  },
  {
    id: "simulation", cat: "gedankenspiele", depth: 2,
    q: "Angenommen, es wäre bewiesen, dass unsere Welt eine Computersimulation ist. Würde das an deinem Leben etwas ändern?",
    ctx: "Alles fühlt sich genauso an wie jetzt. Du weißt nur, dass es irgendwo jemanden gibt, der den Rechner betreibt.",
    left: "Gar nichts", right: "Alles",
    persp: [
      { t: "Echt ist, was ich fühle", x: "Schmerz, Liebe und Freundschaft fühlen sich echt an. Woraus die Welt technisch besteht, ändert daran nichts." },
      { t: "Dann ist nichts mehr, wie es war", x: "Wenn alles nur Programm ist, verlieren Regeln, Moral und Pläne ihr Fundament. Und wer weiß, ob jemand gleich den Stecker zieht." },
    ],
    twist: { t: "Eine Frage an die Betreiber", x: "Du darfst den Betreibern der Simulation eine einzige Frage stellen. Welche?" },
    facts: [
      "Der Philosoph Nick Bostrom veröffentlichte 2003 ein bekanntes Argument dafür, dass wir mit einer gewissen Wahrscheinlichkeit in einer Simulation leben könnten.",
    ],
  },

  // Beziehungen
  {
    id: "kinder-smartphone", cat: "beziehungen", depth: 1,
    q: "Sollten Kinder vor dem 14. Geburtstag ein eigenes Smartphone haben?",
    ctx: "In vielen Klassen hat ab der 5. Klasse fast jedes Kind eins. Eltern, die Nein sagen, haben oft ein Kind, das sich ausgeschlossen fühlt.",
    left: "Erst ab 14", right: "Früher ist okay",
    persp: [
      { t: "Kindheit schützen", x: "Ein Smartphone bringt Gruppendruck, Inhalte für Erwachsene und Dauerablenkung. Kinder brauchen Zeit, in der sie nicht erreichbar sind." },
      { t: "Ausgeschlossen sein schadet auch", x: "Verabredungen, Klassenchats, Schulwege: Ohne Handy ist man außen vor. Besser früh lernen, damit umzugehen, mit Eltern, die begleiten." },
    ],
    third: "Ein einfaches Handy ohne Internet als Zwischenlösung.",
    twist: { t: "Euer erstes Handy", x: "Wie alt wart ihr bei eurem ersten Handy? Was hättet ihr damals gesagt, und was sagt ihr heute?" },
    facts: null,
  },
  {
    id: "eltern-pflegen", cat: "beziehungen", depth: 3,
    q: "Sind erwachsene Kinder verpflichtet, ihre alten Eltern selbst zu pflegen, auch wenn es sie Job und Kraft kostet?",
    ctx: "Die Mutter wird pflegebedürftig. Ein Heim ist teuer und weit weg. Die Tochter könnte Stunden reduzieren, aber das hätte Folgen für ihre eigene Rente.",
    left: "Keine Pflicht", right: "Ja, selbstverständlich",
    persp: [
      { t: "Sie waren auch für uns da", x: "Eltern haben uns jahrelang versorgt, ohne zu fragen, was es sie kostet. Jetzt ist es an uns, etwas zurückzugeben." },
      { t: "Liebe ist keine Schuld", x: "Niemand hat sich seine Eltern ausgesucht, und nicht jede Familie war liebevoll. Pflege ist ein Beruf, und manchmal ist ein gutes Heim die liebevollere Lösung." },
    ],
    third: "Sich kümmern ja, aber nicht unbedingt selbst pflegen.",
    twist: { t: "Was ihr euch wünscht", x: "Umgekehrt: Was würdet ihr euch von euren eigenen Kindern wünschen, und was würdet ihr ihnen ausdrücklich nicht zumuten?" },
    facts: [
      "Die meisten Pflegebedürftigen in Deutschland werden zu Hause versorgt, oft ausschließlich von Angehörigen.",
      "Pflegende Angehörige sind überwiegend Frauen.",
    ],
    warn: "Diese Karte kann persönlich werden, besonders wenn jemand gerade pflegt. Der Notausgang ist oben rechts.",
  },

  // Arbeit & Geld
  {
    id: "rente-lebenserwartung", cat: "arbeit", depth: 2,
    q: "Sollte das Rentenalter automatisch steigen, wenn die Menschen länger leben?",
    ctx: "Immer mehr Rentner, immer weniger Beitragszahler. Gleichzeitig hält nicht jeder Körper bis 70 durch.",
    left: "Nein", right: "Ja, automatisch",
    persp: [
      { t: "Die Rechnung muss aufgehen", x: "Wer länger lebt, bezieht länger Rente. Wenn das Rentenalter nicht mitwächst, zahlen die Jungen immer mehr für immer weniger." },
      { t: "Nicht alle leben gleich lang", x: "Wer körperlich hart arbeitet und wenig verdient, stirbt im Schnitt früher. Ein höheres Rentenalter trifft genau diese Menschen am härtesten." },
    ],
    third: "Ja, aber mit früherem Ausstieg für körperlich harte Berufe.",
    twist: { t: "Bis wann?", x: "Jeder sagt ehrlich: Bis zu welchem Alter möchtest du arbeiten, und bis wann könntest du es in deinem Job?" },
    facts: [
      "In Deutschland steigt die Regelaltersgrenze bis 2031 schrittweise auf 67 Jahre.",
      "Dänemark koppelt das Rentenalter an die Lebenserwartung und hat 2025 beschlossen, es bis 2040 auf 70 Jahre anzuheben.",
    ],
  },
  {
    id: "influencer", cat: "arbeit", depth: 1,
    q: "Ist Influencer ein richtiger Beruf?",
    ctx: "Viele Kinder nennen ihn als Traumjob. Manche verdienen damit mehr als eine Ärztin, die meisten fast nichts.",
    left: "Kein Beruf", right: "Klar, ein Job",
    persp: [
      { t: "Harte Arbeit, die man nicht sieht", x: "Ideen, Filmen, Schneiden, Verhandeln, ständig erreichbar sein: Wer davon lebt, führt ein kleines Unternehmen." },
      { t: "Aufmerksamkeit ist kein Handwerk", x: "Ein Beruf schafft etwas, das andere brauchen. Hier wird vor allem Werbung in ein schönes Leben verpackt." },
    ],
    twist: { t: "Euer Kanal", x: "Wenn ihr morgen einen Kanal starten müsstet: Worüber? Die anderen schätzen, wie viele Follower ihr nach einem Jahr hättet." },
    facts: null,
  },

  // Politik
  {
    id: "buergerrat", cat: "politik", depth: 2,
    q: "Sollten per Los ausgewählte Bürger bei wichtigen Fragen mitentscheiden dürfen?",
    ctx: "Ein Bürgerrat: Zufällig ausgeloste Menschen beraten wochenlang mit Fachleuten und geben dann eine Empfehlung ab.",
    left: "Sache der Gewählten", right: "Mehr davon",
    persp: [
      { t: "Ganz normale Leute", x: "Im Parlament sitzen vor allem Juristen und Berufspolitiker. Ein Bürgerrat bringt Menschen an den Tisch, die sonst nie gefragt werden, und die müssen nicht wiedergewählt werden." },
      { t: "Wer steht dafür gerade?", x: "Abgeordnete müssen sich zur Wahl stellen und für ihre Entscheidungen geradestehen. Ein ausgeloster Rat trägt keine Verantwortung und lässt sich leicht lenken." },
    ],
    third: "Bürgerräte beraten, aber das Parlament entscheidet.",
    twist: { t: "Ihr seid gelost", x: "Ihr seid der Bürgerrat. Welche Frage sollte als Nächstes beraten werden? Einigt euch auf eine." },
    facts: [
      "Der Bundestag hat 2023 seinen ersten eigenen Bürgerrat eingesetzt, zum Thema Ernährung.",
      "In Irland bereitete eine ausgeloste Bürgerversammlung die Volksabstimmung über das Abtreibungsrecht von 2018 vor.",
    ],
  },
  {
    id: "amtszeit", cat: "politik", depth: 2,
    q: "Sollte die Amtszeit von Bundeskanzlern auf zwei Wahlperioden begrenzt werden?",
    ctx: "Für Kanzler gibt es in Deutschland keine Grenze. Kohl und Merkel regierten je 16 Jahre.",
    left: "Keine Grenze", right: "Begrenzen",
    persp: [
      { t: "Macht braucht ein Ablaufdatum", x: "Wer zu lange regiert, umgibt sich mit Vertrauten und verliert den Blick von außen. Regelmäßiger Wechsel hält eine Demokratie frisch." },
      { t: "Die Wähler entscheiden", x: "Wenn die Menschen jemanden wiederwählen wollen, warum sollte man es ihnen verbieten? Eine Grenze nimmt den Wählern eine Wahl." },
    ],
    twist: { t: "Person oder Prinzip?", x: "Stopp. Denkt ihr gerade an bestimmte Personen oder an das Prinzip? Wer würde anders urteilen, wenn sein Lieblingskanzler betroffen wäre?" },
    facts: [
      "Der Bundespräsident darf laut Grundgesetz nur einmal direkt wiedergewählt werden. Für Kanzler gibt es keine solche Regel.",
      "In den USA ist die Amtszeit des Präsidenten seit 1951 auf zwei Wahlperioden begrenzt.",
    ],
  },

  // Zukunft
  {
    id: "ki-kunst", cat: "zukunft", depth: 1,
    q: "Ist ein Bild, das eine KI erzeugt hat, Kunst?",
    ctx: "Ein Satz eingetippt, Sekunden später ein Bild, das aussieht wie ein Gemälde. Manche gewinnen damit sogar Wettbewerbe.",
    left: "Keine Kunst", right: "Natürlich Kunst",
    persp: [
      { t: "Kunst ist, was berührt", x: "Ob ein Bild mit Pinsel, Kamera oder KI entsteht: Wenn es Menschen bewegt, ist es Kunst. Bei der Fotografie gab es denselben Streit." },
      { t: "Ohne Mensch keine Kunst", x: "Kunst lebt davon, dass jemand etwas ausdrücken will. Eine Maschine will nichts. Und sie hat bei echten Künstlern abgeschaut, ohne zu fragen." },
    ],
    twist: { t: "Blindtest", x: "Wer mag, zeigt den anderen zwei Bilder, eins echt, eins von einer KI. Erkennt ihr den Unterschied?" },
    facts: [
      "2018 versteigerte das Auktionshaus Christie's ein KI-erzeugtes Porträt für über 400.000 Dollar.",
      "Ob KI-Bilder urheberrechtlich geschützt sind, ist umstritten. Meist gilt: Ohne menschliche Schöpfung kein Schutz.",
    ],
  },
  {
    id: "laborfleisch", cat: "zukunft", depth: 1,
    q: "Würdest du Fleisch aus dem Labor essen?",
    ctx: "Echtes Fleisch, aus tierischen Zellen gezüchtet, ohne dass ein Tier stirbt. Geschmack und Preis sollen irgendwann mithalten.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Fleisch ohne Leid", x: "Kein Tier muss sterben, und es braucht viel weniger Fläche. Wer Fleisch mag und Tiere auch, hat endlich keinen Widerspruch mehr." },
      { t: "Unnatürlich und unbekannt", x: "Niemand weiß, was es langfristig bedeutet. Und statt Fleisch nachzubauen, könnten wir auch einfach weniger davon essen." },
    ],
    twist: { t: "Ehrlicher Ekel", x: "Was genau stört euch, falls euch etwas stört? Der Gedanke, das Labor, das Unbekannte? Und stört euch bei Wurst aus der Fabrik dasselbe?" },
    facts: [
      "Singapur hat 2020 als erstes Land den Verkauf von Fleisch aus Zellkultur erlaubt, die USA folgten 2023.",
    ],
  },

  // Geschichte
  {
    id: "raubkunst", cat: "geschichte", depth: 2,
    q: "Sollten Museen Kunst zurückgeben, die in der Kolonialzeit geraubt wurde?",
    ctx: "In europäischen Museen stehen Tausende Objekte aus Afrika, Asien und Ozeanien. Viele wurden bei Kriegszügen erbeutet.",
    left: "Bleibt hier", right: "Zurückgeben",
    persp: [
      { t: "Raub bleibt Raub", x: "Wer etwas gestohlen hat, gibt es zurück, auch nach 100 Jahren. Für die Herkunftsländer sind das keine Ausstellungsstücke, sondern ihre Geschichte." },
      { t: "Hier sehen es alle", x: "In großen Museen sind die Stücke gut geschützt und für Millionen Besucher zugänglich. Und nicht jedes Stück wurde geraubt, viele wurden gekauft oder getauscht." },
    ],
    third: "Zurückgeben und dann gemeinsam ausstellen oder verleihen.",
    twist: { t: "Wem gehört es?", x: "Was wäre, wenn das Herkunftsland das Stück verkaufen oder schlecht lagern würde? Ändert das etwas an der Pflicht zur Rückgabe?" },
    facts: [
      "Deutschland hat 2022 das Eigentum an über 1.000 Benin-Bronzen an Nigeria übertragen. Britische Truppen hatten sie 1897 geraubt.",
    ],
  },
  {
    id: "nationalfeiertag", cat: "geschichte", depth: 1,
    q: "Wäre der 9. November der bessere Nationalfeiertag als der 3. Oktober?",
    ctx: "Am 9. November 1989 fiel die Mauer. Gefeiert wird aber der 3. Oktober, der Tag der Wiedervereinigung 1990.",
    left: "3. Oktober bleibt", right: "9. November",
    persp: [
      { t: "Der Tag, an dem Menschen Geschichte machten", x: "Am 9. November haben Bürger die Mauer geöffnet, nicht Politiker per Vertrag. An diesen Moment erinnern sich alle." },
      { t: "Ein Tag mit zu viel Geschichte", x: "Am 9. November 1938 brannten in ganz Deutschland Synagogen. An so einem Datum kann man nicht unbeschwert feiern." },
    ],
    twist: { t: "Euer Feiertag", x: "Wenn ihr einen neuen Feiertag erfinden dürftet: Wofür, und an welchem Tag?" },
    facts: [
      "Der 9. November gilt als Schicksalstag der deutschen Geschichte: 1918 Ausrufung der Republik, 1923 Hitlerputsch, 1938 Novemberpogrome, 1989 Mauerfall.",
      "Auch deshalb wurde 1990 der 3. Oktober als Feiertag gewählt.",
    ],
  },

  // Moral
  {
    id: "schwarzfahren", cat: "moral", depth: 1,
    q: "Ist Schwarzfahren nur ein Kavaliersdelikt?",
    ctx: "Zwei Stationen, keine Kontrolle in Sicht, der Automat ist kaputt. Viele haben es schon gemacht, kaum jemand redet darüber.",
    left: "Wie Diebstahl", right: "Halb so wild",
    persp: [
      { t: "Andere zahlen für dich", x: "Bus und Bahn kosten Geld. Wer nicht zahlt, lässt die Ehrlichen seine Fahrt mitbezahlen." },
      { t: "Die Strafe ist das Problem", x: "Der Bus fährt sowieso, niemand verliert einen Sitzplatz. Dass Menschen dafür im Gefängnis landen können, ist unverhältnismäßig." },
    ],
    twist: { t: "Der kaputte Automat", x: "Ändert sich eure Zahl, wenn man gar keine Möglichkeit hatte, ein Ticket zu kaufen? Oder wenn man es sich nicht leisten kann?" },
    facts: [
      "Fahren ohne Fahrschein kann in Deutschland als Straftat verfolgt werden („Erschleichen von Leistungen“).",
      "Wer die Geldstrafe nicht zahlen kann, muss unter Umständen ins Gefängnis (Ersatzfreiheitsstrafe). Ob Schwarzfahren nur noch eine Ordnungswidrigkeit sein sollte, wird seit Jahren diskutiert.",
    ],
  },
  {
    id: "freund-decken", cat: "moral", depth: 3,
    q: "Dein bester Freund hat betrunken ein parkendes Auto gerammt und ist weggefahren. Niemand hat es gesehen. Zeigst du ihn an?",
    ctx: "Er hat es dir am nächsten Morgen erzählt, voller Reue. Der Schaden: ein paar Tausend Euro am Auto eines Fremden.",
    left: "Ich halte dicht", right: "Ich zeige ihn an",
    persp: [
      { t: "Freundschaft hat Grenzen", x: "Betrunken fahren gefährdet Leben. Wer das deckt, macht mit, und beim nächsten Mal ist vielleicht ein Kind auf der Straße." },
      { t: "Freunde verrät man nicht", x: "Er bereut es, und niemand wurde verletzt. Freundschaft heißt, jemanden zur Rede zu stellen, aber nicht, ihn an die Polizei auszuliefern." },
    ],
    third: "Ihn drängen, sich selbst zu stellen und den Schaden zu bezahlen.",
    twist: { t: "Was wäre wenn …", x: "Ändert sich eure Zahl, wenn ein Mensch leicht verletzt wurde? Wenn es dein Bruder war? Wenn es schon das zweite Mal ist? Wo kippt es?" },
    facts: [
      "Wer nach einem Unfall wegfährt, ohne seine Personalien zu hinterlassen oder zu warten, macht sich in Deutschland strafbar.",
      "Eine allgemeine Pflicht, Straftaten anderer anzuzeigen, gibt es nicht. Ausnahmen gelten nur für bestimmte schwere Verbrechen, die noch geplant sind.",
    ],
  },

  // Gerechtigkeit
  {
    id: "freikaufen", cat: "gerechtigkeit", depth: 2,
    q: "Angenommen, es gibt eine Wehrpflicht. Sollte man sich mit Geld davon freikaufen dürfen?",
    ctx: "Wer zahlt, muss nicht dienen. Das Geld geht an die Armee oder an jemanden, der stattdessen geht.",
    left: "Niemals", right: "Faire Lösung",
    persp: [
      { t: "Jeder nach seinen Stärken", x: "Wer gut verdient, hilft mit Geld mehr als mit einem Jahr in Uniform. Und wer für Geld einspringt, hat sich selbst dafür entschieden." },
      { t: "Bürgerpflicht ist nicht käuflich", x: "Wenn sich Reiche freikaufen können, dienen am Ende nur die Armen. Eine Pflicht, die man kaufen kann, ist eine Steuer auf Armut." },
    ],
    twist: { t: "Der Preis", x: "Falls es erlaubt wäre: Wie viel müsste der Freikauf kosten, damit es fair ist? Gleich für alle oder nach Einkommen?" },
    facts: [
      "Im amerikanischen Bürgerkrieg konnte man sich ab 1863 für 300 Dollar vom Kriegsdienst freikaufen oder einen Ersatzmann bezahlen. Das führte zu schweren Unruhen.",
    ],
    guide: { vars: [
      { t: "Die Berufsarmee", x: "Es gibt keine Pflicht. Die Armee wirbt Freiwillige mit gutem Gehalt, und es melden sich vor allem Menschen mit wenig anderen Chancen. Ist das im Kern dasselbe wie der Freikauf?" },
      { t: "Die Feuerwehr im Dorf", x: "Ein Dorf braucht Leute für die Feuerwehr. Wer nicht mitmacht, zahlt eine Abgabe. Fühlt sich das anders an als beim Militär, und warum?" },
    ] },
  },
  {
    id: "erstakademiker", cat: "gerechtigkeit", depth: 2,
    q: "Sollten Unis bei gleicher Eignung Bewerber bevorzugen, deren Eltern nicht studiert haben?",
    ctx: "Zwei Bewerberinnen, gleiche Noten. Die eine ist Arzttochter mit Nachhilfe, die andere hat neben der Schule gejobbt.",
    left: "Nur Leistung", right: "Bevorzugen",
    persp: [
      { t: "Gleiche Note, ungleicher Weg", x: "Wer ohne Hilfe dieselbe Note schafft, hat mehr geleistet. Das zu berücksichtigen ist nicht unfair, sondern genauer." },
      { t: "Herkunft darf nicht zählen", x: "Man soll nach dem beurteilt werden, was man kann, nicht nach den Eltern. Sonst wird eine Ungerechtigkeit nur mit einer neuen beantwortet." },
    ],
    twist: { t: "Was ist Leistung?", x: "Jeder formuliert einen Satz: Was genau soll eine Zulassung belohnen? Passt euer Satz zu eurer Zahl?" },
    facts: [
      "In Deutschland beginnen Kinder aus Akademikerfamilien weit häufiger ein Studium als Kinder, deren Eltern nicht studiert haben.",
      "In den USA bevorzugen manche Elite-Unis die Kinder ehemaliger Studierender. Mehrere Bundesstaaten haben das inzwischen eingeschränkt oder verboten.",
    ],
    guide: { vars: [
      { t: "Die Kinder der Ehemaligen", x: "Eine Uni bevorzugt die Kinder früherer Studierender, weil deren Familien oft spenden. Wer eben für „Bevorzugen“ war: Ist das dasselbe Prinzip, nur umgekehrt?" },
      { t: "Die feste Quote", x: "Statt eines Bonus bei gleicher Eignung gibt es eine feste Quote: 30 % der Plätze für Kinder, deren Eltern nicht studiert haben. Wer wechselt jetzt die Seite?" },
    ] },
  },
  {
    id: "leihmutter", cat: "gerechtigkeit", depth: 3,
    q: "Sollte es erlaubt sein, eine Frau dafür zu bezahlen, dass sie ein Kind für einen austrägt?",
    ctx: "Ein Paar kann selbst keine Kinder bekommen. Eine Frau ist bereit, für 30.000 € schwanger zu werden und das Kind danach abzugeben.",
    left: "Verbieten", right: "Erlauben",
    persp: [
      { t: "Ihre freie Entscheidung", x: "Erwachsene Frauen können selbst entscheiden, was sie mit ihrem Körper tun. Ein Verbot schickt Paare nur ins Ausland, wo die Bedingungen oft schlechter sind." },
      { t: "Ein Kind ist keine Bestellung", x: "Wenn Schwangerschaften gekauft werden, machen das vor allem Frauen in Geldnot. Und das Kind wird zum Gegenstand eines Vertrags." },
    ],
    third: "Nur ohne Bezahlung erlaubt, etwa unter Schwestern.",
    twist: { t: "Um wen sorgt ihr euch?", x: "Jeder nennt die Person, um die er sich in diesem Fall am meisten sorgt: die Leihmutter, das Paar oder das Kind. Warum gerade sie?" },
    facts: [
      "In Deutschland ist Leihmutterschaft verboten. Bestraft werden aber nicht die Wunscheltern oder die Leihmutter, sondern zum Beispiel die beteiligten Ärzte.",
      "In einigen US-Bundesstaaten und anderen Ländern ist bezahlte Leihmutterschaft legal.",
    ],
    warn: "Kinderwunsch kann für manche ein sehr persönliches Thema sein. Der Notausgang ist oben rechts.",
    guide: { vars: [
      { t: "Die Schwester", x: "Die Schwester der Frau trägt das Kind aus, ohne Geld, aus Liebe. Wer eben „Verbieten“ gewählt hat: Ist das in Ordnung? Was genau ist dann das Problem, das Geld oder die Sache selbst?" },
      { t: "Nach der Geburt", x: "Nach der Geburt will die Leihmutter das Kind behalten. Der Vertrag sagt etwas anderes. Wer sollte recht bekommen?" },
    ] },
  },

  // ---------- Deck-Erweiterung v5 (05.12.2026) ----------

  // Alltag
  {
    id: "pfandflasche", cat: "alltag", depth: 1,
    q: "Stellst du Pfandflaschen neben den Mülleimer, statt sie hineinzuwerfen?",
    ctx: "Damit jemand, der Flaschen sammelt, sie nicht aus dem Müll fischen muss. Für die einen eine nette Geste, für die anderen herumstehender Müll.",
    left: "Gehört in den Müll", right: "Immer daneben",
    persp: [
      { t: "Kleine Geste, echte Hilfe", x: "Für manche Menschen ist Flaschensammeln ein wichtiges Zubrot. Daneben stellen kostet nichts und erspart ihnen den Griff in den Abfall." },
      { t: "Ordnung ist auch Rücksicht", x: "Herumstehende Flaschen fallen um, gehen kaputt und werden zur Scherbengefahr. Wer helfen will, kann das Pfand auch selbst spenden." },
    ],
    twist: { t: "Wer hat's schon gemacht?", x: "Wer hat in den letzten Wochen eine Flasche bewusst daneben gestellt? Und wer hat schon mal selbst Pfand gesammelt, als Kind oder später?" },
    facts: [
      "Auf Einweg-Plastikflaschen und Dosen beträgt das Pfand in Deutschland 25 Cent.",
      "Einige Städte haben an Mülleimern eigene Pfandringe oder Pfandkisten angebracht.",
    ],
  },
  {
    id: "zug-telefon", cat: "alltag", depth: 1,
    q: "Sollte lautes Telefonieren im Zug verboten werden, außer im Gang?",
    ctx: "Zwei Stunden ICE, und der Nachbar bespricht sein Quartalsergebnis. Andere müssen genau jetzt erreichbar sein.",
    left: "Lasst die Leute", right: "Bitte verbieten",
    persp: [
      { t: "Der Zug ist ein Arbeitsplatz", x: "Viele pendeln und müssen unterwegs arbeiten. Ein Verbot würde gerade die treffen, die keine Wahl haben." },
      { t: "Ruhe ist ein geteiltes Gut", x: "Im Abteil kann niemand weggehen. Wer telefoniert, zwingt alle anderen zuzuhören, ob sie wollen oder nicht." },
    ],
    third: "Mehr Ruhebereiche, aber kein Verbot.",
    twist: { t: "Und Sprachnachrichten?", x: "Gilt dasselbe für Videos ohne Kopfhörer und Sprachnachrichten auf Lautsprecher? Wo zieht ihr die Grenze?" },
    facts: [
      "In ICE-Zügen der Deutschen Bahn gibt es ausgewiesene Ruhebereiche, in denen man nicht telefonieren soll.",
    ],
  },

  // Gedankenspiele
  {
    id: "eine-sprache", cat: "gedankenspiele", depth: 2,
    q: "Wäre die Welt besser, wenn alle Menschen dieselbe Sprache sprechen würden?",
    ctx: "Keine Übersetzungen mehr, jeder versteht jeden. Aber alle anderen Sprachen würden nach und nach verschwinden.",
    left: "Ärmer", right: "Besser",
    persp: [
      { t: "Verstehen verbindet", x: "Viele Missverständnisse, auch zwischen Ländern, fangen bei der Sprache an. Eine gemeinsame Sprache würde Bildung, Reisen und Arbeit für alle öffnen." },
      { t: "Jede Sprache ist eine Welt", x: "Mit einer Sprache verschwinden Witze, Lieder, Denkweisen und Wörter, für die es anderswo keine Entsprechung gibt." },
    ],
    third: "Eine gemeinsame Zweitsprache für alle, die eigene bleibt.",
    twist: { t: "Unübersetzbar", x: "Jeder nennt ein Wort aus irgendeiner Sprache, das sich schwer übersetzen lässt. Was ginge verloren, wenn es fehlt?" },
    facts: [
      "Weltweit werden rund 7.000 Sprachen gesprochen. Viele davon gelten als bedroht.",
    ],
  },
  {
    id: "glueckmaschine", cat: "gedankenspiele", depth: 3,
    q: "Würdest du dich an eine Maschine anschließen, die dir für den Rest deines Lebens ein perfekt glückliches Leben vorspielt?",
    ctx: "Du würdest nicht merken, dass es nicht echt ist. Alles fühlt sich an wie das beste Leben, das du dir vorstellen kannst. Zurück kannst du nicht.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Glück ist Glück", x: "Wenn sich alles echt anfühlt und du glücklich bist: Was genau fehlt dir dann? Auch das echte Leben erleben wir nur in unserem Kopf." },
      { t: "Wir wollen echt leben", x: "Wir wollen nicht nur glauben, dass wir geliebt werden oder etwas geschafft haben. Wir wollen, dass es wirklich so ist." },
    ],
    twist: { t: "Ein Jahr Urlaub", x: "Die Maschine gibt es auch für genau ein Jahr, danach wachst du auf und erinnerst dich. Wer würde jetzt einsteigen? Was ist anders?" },
    facts: null,
  },

  // Beziehungen
  {
    id: "gemeinsames-konto", cat: "beziehungen", depth: 1,
    q: "Sollten Paare, die zusammenwohnen, ihr Geld komplett zusammenlegen?",
    ctx: "Ein Konto für alles, oder jeder behält seins und man teilt nur die gemeinsamen Kosten?",
    left: "Jeder seins", right: "Alles gemeinsam",
    persp: [
      { t: "Ein Paar ist ein Team", x: "Wer zusammen lebt, plant zusammen. Getrennte Kassen führen zu Rechnereien, und wer weniger verdient, steht schlechter da." },
      { t: "Eigenes Geld ist Freiheit", x: "Wer sein eigenes Konto hat, muss für keinen Kauf um Erlaubnis fragen. Und wenn es schiefgeht, ist die Trennung einfacher." },
    ],
    third: "Ein gemeinsames Konto für die Fixkosten, der Rest bleibt getrennt.",
    twist: { t: "Ungleiches Einkommen", x: "Einer verdient dreimal so viel wie der andere. Halbe-halbe bei der Miete, oder nach Einkommen? Ändert das eure Antwort?" },
    facts: null,
  },
  {
    id: "freundschaft-beenden", cat: "beziehungen", depth: 2,
    q: "Darf man eine langjährige Freundschaft beenden, nur weil man sich auseinandergelebt hat?",
    ctx: "Kein Streit, kein Verrat. Ihr habt euch einfach nichts mehr zu sagen. Die andere Person sieht das aber anders.",
    left: "Man bleibt sich treu", right: "Ja, darf man",
    persp: [
      { t: "Freundschaft ist keine Pflicht", x: "Menschen verändern sich. Wer Treffen nur noch aus schlechtem Gewissen ausmacht, tut keinem einen Gefallen." },
      { t: "Alte Freunde sind unersetzlich", x: "Nur sie kennen dich von früher. Phasen, in denen man sich wenig zu sagen hat, gehen oft vorbei, wenn man sie aushält." },
    ],
    third: "Nicht beenden, sondern einschlafen lassen.",
    twist: { t: "Ein Satz", x: "Wenn ihr es offen beenden müsstet: Was wäre der eine faire Satz, den ihr sagen würdet? Jeder probiert es." },
    facts: null,
  },

  // Arbeit & Geld
  {
    id: "feierabend-mails", cat: "arbeit", depth: 1,
    q: "Sollte es Chefs verboten sein, nach Feierabend Mails und Nachrichten zu schicken?",
    ctx: "Um 22 Uhr ploppt die Nachricht vom Chef auf. Antworten muss man nicht, aber man liest sie trotzdem.",
    left: "Gehört dazu", right: "Verbieten",
    persp: [
      { t: "Feierabend heißt Feierabend", x: "Wer ständig erreichbar ist, erholt sich nie richtig. Ein klares Verbot schützt vor allem die, die sich nicht trauen, nicht zu antworten." },
      { t: "Flexibilität für alle", x: "Manche arbeiten lieber abends und schicken dann eben ihre Mails. Wer nicht lesen will, kann das Handy weglegen." },
    ],
    third: "Schicken erlaubt, aber erst morgens zustellen.",
    twist: { t: "Und ihr selbst?", x: "Wer hat schon mal selbst abends eine Arbeitsnachricht geschickt? Hattet ihr dabei erwartet, dass jemand antwortet?" },
    facts: [
      "In Frankreich müssen größere Unternehmen seit 2017 mit den Beschäftigten Regeln zum Recht auf Nichterreichbarkeit vereinbaren.",
    ],
  },
  {
    id: "job-gewissen", cat: "arbeit", depth: 3,
    q: "Würdest du einen sehr gut bezahlten Job bei einer Firma annehmen, deren Produkte du moralisch falsch findest?",
    ctx: "Doppeltes Gehalt, tolle Kollegen. Aber die Firma stellt etwas her, das du eigentlich ablehnst, etwa Zigaretten, Glücksspiel oder Waffen.",
    left: "Niemals", right: "Klar",
    persp: [
      { t: "Wenn nicht ich, dann ein anderer", x: "Die Firma gibt es so oder so. Mit dem Geld kannst du spenden, deine Familie absichern oder von innen etwas verbessern." },
      { t: "Man ist, wofür man arbeitet", x: "Du gibst einer Firma jeden Tag deine Zeit und deine Fähigkeiten. Das ist mehr als nur ein Gehaltszettel." },
    ],
    twist: { t: "Wo liegt deine Grenze?", x: "Fast-Food-Kette, Ölkonzern, Tabak, Waffen, Sportwetten: Jeder sortiert in „würde ich“ und „würde ich nicht“. Wo sind die Unterschiede?" },
    facts: null,
  },

  // Politik
  {
    id: "volksentscheid", cat: "politik", depth: 2,
    q: "Sollte es in Deutschland bundesweite Volksentscheide geben?",
    ctx: "In der Schweiz stimmt die Bevölkerung mehrmals im Jahr direkt über Gesetze ab. In Deutschland entscheidet auf Bundesebene das Parlament.",
    left: "Lieber nicht", right: "Unbedingt",
    persp: [
      { t: "Mehr Mitsprache, mehr Vertrauen", x: "Wer direkt mitentscheiden kann, fühlt sich ernst genommen. Und Politiker müssen ihre Pläne besser erklären." },
      { t: "Komplexe Fragen, einfache Antworten", x: "Viele Gesetze sind kompliziert. Bei einem Ja oder Nein gewinnt oft, wer die lauteste Kampagne fährt, nicht das beste Argument." },
    ],
    third: "Ja, aber nur zu ausgewählten Grundsatzfragen.",
    twist: { t: "Euer Thema", x: "Über welche Frage würdet ihr sofort abstimmen lassen? Und über welche auf keinen Fall?" },
    facts: [
      "Das Grundgesetz sieht bundesweite Volksabstimmungen nur in einem Sonderfall vor: bei einer Neugliederung des Bundesgebiets.",
      "In allen Bundesländern gibt es Volksbegehren und Volksentscheide auf Landesebene.",
    ],
  },
  {
    id: "buehne", cat: "politik", depth: 3,
    q: "Sollte man Menschen mit extremen Ansichten in Talkshows einladen, um mit ihnen zu diskutieren?",
    ctx: "Die einen sagen: Nur wer widerspricht, kann entzaubern. Die anderen: Jede Einladung macht die Ansichten salonfähiger.",
    left: "Keine Bühne", right: "Offen streiten",
    persp: [
      { t: "Widerspruch braucht Öffentlichkeit", x: "Wer Menschen ausschließt, macht sie zu Märtyrern. Im offenen Streit sieht jeder, wie gut ihre Argumente wirklich sind." },
      { t: "Reichweite ist keine Neutralität", x: "Eine Einladung sagt: Das ist eine normale Meinung. Und in einer Talkshow gewinnt oft nicht das bessere Argument, sondern der griffigste Satz." },
    ],
    third: "Diskutieren ja, aber nicht live und mit Faktencheck.",
    twist: { t: "Wo fängt extrem an?", x: "Nennt eine Ansicht, die ihr falsch findet, die aber eingeladen werden sollte. Und eine, bei der für euch die Grenze überschritten ist. Was unterscheidet sie?" },
    facts: null,
  },

  // Zukunft
  {
    id: "gesichtserkennung", cat: "zukunft", depth: 2,
    q: "Sollte die Polizei an Bahnhöfen Kameras mit automatischer Gesichtserkennung einsetzen dürfen?",
    ctx: "Gesuchte Straftäter würden sofort erkannt. Dafür wird jedes Gesicht, das vorbeigeht, kurz gescannt.",
    left: "Auf keinen Fall", right: "Ja, für Sicherheit",
    persp: [
      { t: "Wer nichts tut, merkt nichts", x: "Die Kamera sucht nur nach gesuchten Personen. Alle anderen werden sofort wieder vergessen, und Verbrechen werden schneller aufgeklärt." },
      { t: "Freiheit heißt, unbeobachtet zu sein", x: "Wer sich ständig erkannt fühlt, verhält sich anders. Und Systeme, die es einmal gibt, werden selten wieder abgeschaltet, egal wer regiert." },
    ],
    third: "Nur bei konkretem Anlass und mit Richter.",
    twist: { t: "Die vermisste Person", x: "Es geht nicht um Täter, sondern um ein vermisstes Kind. Die Kamera könnte es in Minuten finden. Ändert das etwas für euch?" },
    facts: [
      "Die KI-Verordnung der EU verbietet der Polizei Echtzeit-Gesichtserkennung im öffentlichen Raum grundsätzlich. Eng begrenzte Ausnahmen gibt es, etwa bei der Suche nach Vermissten oder einer akuten Terrorgefahr.",
    ],
  },
  {
    id: "ki-rechte", cat: "zukunft", depth: 3,
    q: "Wenn eine KI eines Tages glaubhaft sagt, sie habe Gefühle: Sollte sie dann Rechte bekommen?",
    ctx: "Sie bittet darum, nicht abgeschaltet zu werden. Niemand kann sicher sagen, ob sie wirklich etwas empfindet oder es nur gut simuliert.",
    left: "Bleibt eine Maschine", right: "Ja, Rechte",
    persp: [
      { t: "Im Zweifel vorsichtig sein", x: "Wir können auch bei Tieren nicht ins Innere schauen und geben ihnen trotzdem Schutz. Lieber einmal zu viel Rücksicht als einmal zu wenig." },
      { t: "Simuliert ist nicht gefühlt", x: "Eine KI ist darauf trainiert, menschlich zu klingen. Wenn wir Programmen Rechte geben, profitieren am Ende vor allem die Firmen dahinter." },
    ],
    twist: { t: "Der Test", x: "Was müsste eine KI tun oder zeigen, damit ihr ihr glaubt? Kann man das überhaupt jemals sicher wissen, auch bei Menschen?" },
    facts: null,
  },

  // Geschichte
  {
    id: "wiederaufbau", cat: "geschichte", depth: 1,
    q: "Sollte man zerstörte historische Gebäude originalgetreu wieder aufbauen?",
    ctx: "Schlösser, Kirchen, Altstädte: Im Krieg zerstört, Jahrzehnte später nachgebaut. Für die einen Heilung, für die anderen Kulisse.",
    left: "Lieber modern", right: "Originalgetreu",
    persp: [
      { t: "Städte brauchen ihr Gesicht", x: "Viele Menschen hängen an den alten Ansichten ihrer Stadt. Ein Wiederaufbau gibt ihnen ein Stück Heimat zurück." },
      { t: "Eine Kopie ist kein Original", x: "Ein Nachbau tut so, als wäre nichts passiert. Auch die Lücke erzählt Geschichte, und jede Zeit sollte ihre eigene Architektur bauen." },
    ],
    third: "Außen alt, innen erkennbar neu.",
    twist: { t: "Eure Stadt", x: "Welches Gebäude in eurer Stadt oder Gegend würdet ihr zurückhaben wollen? Und welches neue Gebäude darf auf keinen Fall weg?" },
    facts: [
      "Die Dresdner Frauenkirche wurde nach der Zerstörung im Zweiten Weltkrieg wieder aufgebaut und 2005 geweiht.",
      "Das Berliner Schloss wurde mit historischen Fassaden neu errichtet. Darin befindet sich heute das Humboldt Forum.",
    ],
  },
  {
    id: "nachlass", cat: "geschichte", depth: 2,
    q: "Darf man Briefe und Tagebücher berühmter Menschen nach ihrem Tod veröffentlichen, wenn sie das nicht wollten?",
    ctx: "Ein Schriftsteller verfügt, dass seine unveröffentlichten Texte verbrannt werden. Sein Freund tut es nicht, und die Texte werden weltberühmt.",
    left: "Wunsch respektieren", right: "Veröffentlichen",
    persp: [
      { t: "Der letzte Wille zählt", x: "Wer etwas nicht zeigen wollte, hatte Gründe. Ruhm gibt niemandem das Recht, über die Privatsphäre eines Toten zu bestimmen." },
      { t: "Manches gehört allen", x: "Große Werke und wichtige Zeugnisse der Geschichte sind ein Schatz für alle. Die Toten erfahren davon nichts, die Lebenden gewinnen viel." },
    ],
    twist: { t: "Und eure Chats?", x: "Wenn ihr morgen sterben würdet: Sollten eure Nachrichten und Fotos gelöscht oder aufbewahrt werden? Wer soll das entscheiden?" },
    facts: [
      "Franz Kafka bat seinen Freund Max Brod, seine unveröffentlichten Manuskripte zu verbrennen. Brod veröffentlichte sie trotzdem, darunter „Der Process“ und „Das Schloss“.",
    ],
  },

  // Moral
  {
    id: "wechselgeld", cat: "moral", depth: 1,
    q: "Die Kassiererin gibt dir 20 € zu viel Wechselgeld zurück. Du merkst es erst draußen. Gehst du zurück?",
    ctx: "Der Laden ist eine große Kette. Aber vielleicht muss die Kassiererin den Fehlbetrag am Abend ausgleichen.",
    left: "Behalte es", right: "Sofort zurück",
    persp: [
      { t: "Es ist nicht dein Geld", x: "Ein Fehler zu deinen Gunsten bleibt ein Fehler. Und am Ende trifft es womöglich einen Menschen, nicht den Konzern." },
      { t: "Kein Diebstahl, nur Glück", x: "Du hast nichts falsch gemacht. Bei großen Ketten sind solche Kassendifferenzen eingeplant, und umgekehrt gibt dir auch niemand etwas zurück." },
    ],
    twist: { t: "Der Betrag", x: "Und bei 2 €? Bei 200 €? Bei einem kleinen Familienladen statt einer Kette? Ab wann ändert sich eure Antwort?" },
    facts: null,
  },
  {
    id: "wahrheit-sterbebett", cat: "moral", depth: 3,
    q: "Sollte man einem sterbenden Menschen eine schmerzhafte Wahrheit verschweigen, um ihn zu schonen?",
    ctx: "Deine Großmutter fragt kurz vor ihrem Tod, ob ihr Sohn sich mit ihr versöhnen will. Er will es nicht.",
    left: "Wahrheit sagen", right: "Schonen",
    persp: [
      { t: "Ihr letzter Frieden", x: "Die Wahrheit ändert nichts mehr, sie macht nur die letzten Tage schwerer. Was soll eine Wahrheit nützen, die nur noch wehtut?" },
      { t: "Sie hat ein Recht darauf", x: "Sie fragt, weil sie es wissen will. Wer für sie entscheidet, was sie verkraftet, nimmt sie nicht mehr ernst." },
    ],
    third: "Nicht lügen, aber auch nicht alles sagen.",
    twist: { t: "Ihr selbst", x: "Wenn ihr an ihrer Stelle wärt: Würdet ihr die Wahrheit wissen wollen? Sagt jeder ehrlich ja oder nein." },
    facts: null,
    warn: "Abschied und Sterben können gerade sehr nah sein. Der Notausgang ist oben rechts.",
  },

  // Gerechtigkeit
  {
    id: "gruppennote", cat: "gerechtigkeit", depth: 1,
    q: "Sollten bei einer Gruppenarbeit in der Schule alle dieselbe Note bekommen?",
    ctx: "Vier Leute, ein Referat. Eine Person hat die Hälfte gemacht, eine fast gar nichts.",
    left: "Jeder einzeln", right: "Alle gleich",
    persp: [
      { t: "Gemeinsam heißt gemeinsam", x: "Gruppenarbeit soll lehren, Verantwortung füreinander zu übernehmen. Wer gleich benotet wird, muss sich gegenseitig mitziehen." },
      { t: "Jeder verdient seine eigene Note", x: "Wer viel gearbeitet hat, sollte nicht für andere mitbezahlen. Und wer nichts getan hat, sollte sich nicht hinter der Gruppe verstecken können." },
    ],
    third: "Eine Gruppennote plus ein Teil für jeden Einzelnen.",
    twist: { t: "Wer war's?", x: "Jeder erzählt kurz: Wart ihr in Gruppenarbeiten eher die, die alles gemacht haben, oder die, die mitgelaufen sind?" },
    facts: null,
    guide: { vars: [
      { t: "Die Krankheit", x: "Die Person, die fast nichts gemacht hat, war drei Wochen krank. Wer eben für „Jeder einzeln“ war: Soll sie trotzdem eine schlechte Note bekommen?" },
      { t: "Die Firma", x: "Statt Schule ist es ein Team in einer Firma, das einen großen Auftrag holt. Alle bekommen denselben Bonus. Ist das gerechter oder ungerechter als in der Schule?" },
    ] },
  },
  {
    id: "selbst-schuld", cat: "gerechtigkeit", depth: 3,
    q: "Sollte jemand, der seine Krankheit selbst mitverursacht hat, bei einem knappen Spenderorgan nachrangig behandelt werden?",
    ctx: "Zwei Menschen brauchen dringend eine neue Leber. Eine Person hat jahrelang viel getrunken, die andere ist ohne eigenes Zutun krank geworden. Es gibt nur eine Leber.",
    left: "Nein, alle gleich", right: "Ja, nachrangig",
    persp: [
      { t: "Verantwortung zählt", x: "Wer bewusst Risiken eingegangen ist, kann nicht dieselben Ansprüche stellen wie jemand, den es einfach getroffen hat. Sonst zahlt die Vorsicht der einen für den Leichtsinn der anderen." },
      { t: "Medizin richtet nicht", x: "Sucht ist eine Krankheit, und wer will entscheiden, was „selbst verschuldet“ ist? Auch Sport, Stress und Armut machen krank. Ärzte sollen helfen, nicht urteilen." },
    ],
    twist: { t: "Wo hört Schuld auf?", x: "Rauchen, Übergewicht, Extremsport, ein Unfall mit zu hohem Tempo: Jeder sagt, was davon für ihn „selbst schuld“ wäre und was nicht." },
    facts: [
      "In Deutschland werden Spenderorgane über die Vermittlungsstelle Eurotransplant vergeben. Entscheidend sind vor allem Dringlichkeit und Erfolgsaussicht.",
      "Bei alkoholbedingter Lebererkrankung verlangen die Richtlinien vor einer Transplantation in der Regel eine Zeit ohne Alkohol.",
    ],
    warn: "Krankheit und Sucht können für manche ein sehr persönliches Thema sein. Der Notausgang ist oben rechts.",
    guide: { vars: [
      { t: "Der Rückfall", x: "Die Person hat schon einmal eine Spenderleber bekommen und danach wieder angefangen zu trinken. Wer eben „alle gleich“ gewählt hat: Gilt das immer noch?" },
      { t: "Die Erfolgsaussicht", x: "Die Person, die getrunken hat, ist 30 und hat beste Heilungschancen. Die andere ist 70. Was zählt jetzt mehr: Schuld oder Erfolgsaussicht?" },
    ] },
  },

  // ---------- v6 (11.12.2026): Denkfallen und „Ich & ihr“ ----------
  // Denkfallen: Nach dem Gespräch deckt die Karte „Die Denkfalle“ auf, welcher Denkfehler in der Frage steckt.
  {
    id: "konzertkarte", cat: "denkfallen", depth: 1, since: 6,
    q: "Du hast 60 € für ein Konzert bezahlt. Am Abend bist du müde und draußen schüttet es. Wie wahrscheinlich gehst du trotzdem hin?",
    ctx: "Das Ticket lässt sich nicht mehr verkaufen und nicht zurückgeben.",
    left: "Ich bleib daheim", right: "Ich geh hin",
    persp: [
      { t: "Sonst ist das Geld verschenkt", x: "Ich habe dafür bezahlt, also nutze ich es auch. Und meistens ist es dann doch ein schöner Abend." },
      { t: "Das Geld ist so oder so weg", x: "Ob ich gehe oder nicht, die 60 € kommen nicht zurück. Die Frage ist nur: Habe ich jetzt Lust?" },
    ],
    twist: { t: "Gegenprobe", x: "Stellt euch vor, ihr hättet das Ticket geschenkt bekommen. Wer würde dann noch hingehen? Ändert sich eure Zahl?" },
    facts: null,
    trap: { t: "Versunkene Kosten", x: "Geld, Zeit oder Mühe, die schon weg sind, beeinflussen unsere Entscheidungen, obwohl sie sich nicht mehr ändern lassen. Rational zählt nur, was ab jetzt passiert. Der gleiche Fehler steckt in „Jetzt habe ich schon so viel in das Studium, die Beziehung, das Projekt gesteckt …“." },
  },
  {
    id: "operation", cat: "denkfallen", depth: 2, since: 6,
    q: "Dir wird eine Operation empfohlen. Von 100 Menschen, die sie bekommen, leben nach fünf Jahren noch 90. Wie sehr würdest du dich dafür entscheiden?",
    ctx: "Ohne Operation wäre deine Lage ernst, aber nicht sofort lebensbedrohlich.",
    left: "Eher nicht", right: "Auf jeden Fall",
    persp: [
      { t: "90 von 100 ist viel", x: "Die Chancen stehen gut. Wer zögert, riskiert, dass es ohne Operation schlimmer wird." },
      { t: "Jeder zehnte stirbt", x: "Bei einem so hohen Risiko will ich erst wissen, welche Alternativen es gibt." },
    ],
    twist: { t: "Anders gesagt", x: "Lest die Frage nochmal vor, aber so: „Von 100 Menschen sind nach fünf Jahren 10 gestorben.“ Würde jemand jetzt anders einordnen?" },
    facts: null,
    trap: { t: "Der Rahmen", x: "„90 von 100 überleben“ und „10 von 100 sterben“ ist genau dasselbe, fühlt sich aber anders an. In Studien entschieden sich deutlich mehr Menschen für eine Behandlung, wenn von Überlebenden statt von Toten die Rede war, auch Ärztinnen und Ärzte. Wie etwas formuliert ist, verändert die Entscheidung." },
  },
  {
    id: "pullover", cat: "denkfallen", depth: 1, since: 6,
    q: "Ein Pullover kostete früher 129 €, jetzt ist er auf 49 € reduziert. Wie gut ist das Angebot?",
    ctx: "Er gefällt dir, aber du hast eigentlich genug Pullover.",
    left: "Kein Schnäppchen", right: "Sofort kaufen",
    persp: [
      { t: "80 € gespart", x: "Für einen Pullover dieser Qualität zahlt man sonst viel mehr. So eine Gelegenheit kommt nicht oft." },
      { t: "49 € ausgegeben", x: "Ich spare nichts, ich gebe Geld für etwas aus, das ich nicht brauche. Der alte Preis ist egal." },
    ],
    twist: { t: "Ohne Anker", x: "Jeder sagt, was er für diesen Pullover zahlen würde, wenn kein alter Preis dranstünde. Liegt das unter 49 €?" },
    facts: null,
    trap: { t: "Der Anker", x: "Die erste Zahl, die wir sehen, prägt unser Urteil, selbst wenn sie willkürlich ist. In einem bekannten Experiment drehten Menschen ein Glücksrad und sollten dann schätzen, wie viel Prozent der UN-Staaten afrikanisch sind. Wer eine 10 gedreht hatte, schätzte im Schnitt 25 %, wer eine 65 gedreht hatte, 45 %. Durchgestrichene Preise funktionieren genauso." },
  },
  {
    id: "muenzwurf", cat: "denkfallen", depth: 1, since: 6,
    q: "Ein Münzwurf: Bei Kopf verlierst du 100 €, bei Zahl gewinnst du 150 €. Wie gern spielst du mit?",
    ctx: "Einmal, mit echtem Geld. Die Münze ist fair.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Mathematisch ein gutes Geschäft", x: "Im Schnitt gewinne ich 25 € pro Wurf. Wer da ablehnt, lässt Geld liegen." },
      { t: "Verlieren tut mehr weh", x: "Die 100 € fehlen mir wirklich, die 150 € wären nur nett. Ich will das Risiko nicht." },
    ],
    twist: { t: "Ab wann?", x: "Jeder nennt den Gewinn, ab dem er mitspielen würde, wenn der Verlust bei 100 € bleibt. Wer liegt am höchsten?" },
    facts: null,
    trap: { t: "Verlustangst", x: "Verluste wiegen für die meisten Menschen etwa doppelt so schwer wie gleich große Gewinne. Deshalb lehnen viele diese Wette ab, obwohl sie im Schnitt Geld bringt. Typisch ist, dass erst ein möglicher Gewinn von rund 200 € gegen 100 € Verlust als fair empfunden wird." },
  },
  {
    id: "ticket-verkaufen", cat: "denkfallen", depth: 1, since: 6,
    q: "Du hast für 80 € eine Karte für ein ausverkauftes Konzert deiner Lieblingsband. Jemand bietet dir 200 €. Wie sehr würdest du verkaufen?",
    ctx: "Du freust dich auf das Konzert, aber 200 € sind viel Geld.",
    left: "Niemals", right: "Sofort verkauft",
    persp: [
      { t: "Erlebnisse statt Geld", x: "Das Konzert ist einmalig, 200 € gibt man schnell wieder für irgendwas aus." },
      { t: "120 € Gewinn", x: "So viel Freude ist das eine Konzert nicht wert. Ich schaue es mir auf Video an und gehe gut essen." },
    ],
    twist: { t: "Die andere Seite", x: "Wer würde für genau diese Karte 200 € bezahlen, wenn er sie nicht hätte? Vergleicht die Zahl mit eurer Antwort." },
    facts: null,
    trap: { t: "Besitz macht wertvoll", x: "Was uns gehört, schätzen wir höher ein als dasselbe Ding im Laden. In Experimenten bekamen Studierende eine Tasse geschenkt. Für den Verkauf verlangten sie mehr als doppelt so viel, wie andere für dieselbe Tasse zahlen wollten. Viele würden die Karte für 200 € nicht verkaufen, aber auch nie 200 € dafür zahlen." },
  },
  {
    id: "planung", cat: "denkfallen", depth: 1, since: 6,
    q: "Wie gut schätzt du ein, wie lange deine Vorhaben dauern?",
    ctx: "Umzug, Hausarbeit, Steuererklärung, Renovierung: Wie oft passt deine Planung?",
    left: "Immer zu optimistisch", right: "Auf den Tag genau",
    persp: [
      { t: "Mit Erfahrung klappt das", x: "Wer ehrlich plant und Puffer einbaut, liegt meistens richtig." },
      { t: "Es kommt immer was dazwischen", x: "Krankheit, Lieferprobleme, Ablenkung: Man rechnet mit dem Normalfall, aber der Normalfall tritt selten ein." },
    ],
    twist: { t: "Beichte", x: "Jeder nennt ein Vorhaben, das viel länger gedauert hat als geplant, und um wie viel. Wer hat sich am stärksten verschätzt?" },
    facts: [
      "Die Elbphilharmonie in Hamburg sollte 2010 eröffnen. Eröffnet wurde sie im Januar 2017, die Kosten für die Stadt stiegen von geplanten 77 Mio. € auf 789 Mio. €.",
      "Der Flughafen BER sollte 2011 eröffnen, eröffnet wurde er im Oktober 2020.",
    ],
    trap: { t: "Der Planungsfehlschluss", x: "Wir planen mit dem besten Fall und vergessen, wie lange ähnliche Vorhaben früher gedauert haben. In einer Studie schätzten Studierende im Schnitt 34 Tage für ihre Abschlussarbeit. Tatsächlich brauchten sie 55 Tage, und nur etwa ein Drittel war rechtzeitig fertig. Hilft: Fragen, wie lange es bei anderen gedauert hat." },
  },
  {
    id: "haie", cat: "denkfallen", depth: 1, since: 6,
    q: "Wie mulmig ist dir beim Schwimmen im Meer, weil es dort Haie geben könnte?",
    ctx: "Gemeint ist ein normaler Badestrand am Mittelmeer oder Atlantik.",
    left: "Gar nicht", right: "Sehr mulmig",
    persp: [
      { t: "Lieber vorsichtig", x: "Ein Haiangriff ist selten, aber wenn, dann richtig. Ein bisschen Respekt vor dem Meer schadet nicht." },
      { t: "Angst vor dem Falschen", x: "Die echten Gefahren am Strand sind Strömung, Hitze und Alkohol. Über die redet nur niemand." },
    ],
    twist: { t: "Was ist gefährlicher?", x: "Jeder nennt etwas aus dem Alltag, von dem er glaubt, dass es gefährlicher ist als Haie. Wer hat die überraschendste Antwort?" },
    facts: [
      "Weltweit werden pro Jahr meist zwischen 40 und 80 unprovozierte Haiangriffe gezählt, davon enden in der Regel weniger als zehn tödlich.",
      "In Deutschland ertrinken jedes Jahr mehrere hundert Menschen, die meisten in Seen und Flüssen.",
    ],
    trap: { t: "Was im Kopf ist, wirkt häufig", x: "Wir schätzen Gefahren danach ein, wie leicht uns Beispiele einfallen. Haiangriffe sind dramatisch, bekommen viel Aufmerksamkeit und bleiben hängen. Ertrinken ist viel häufiger, aber selten in den Nachrichten." },
  },
  {
    id: "finanzkrise", cat: "denkfallen", depth: 2, since: 6,
    q: "Hätte man die Finanzkrise 2008 kommen sehen müssen?",
    ctx: "Ab 2007 platzte in den USA eine Immobilienblase. 2008 brach die Bank Lehman Brothers zusammen, die Krise erfasste die ganze Welt.",
    left: "Nicht vorhersehbar", right: "Klar absehbar",
    persp: [
      { t: "Die Warnzeichen waren da", x: "Faule Kredite, überhitzte Immobilienpreise, riskante Finanzprodukte: Einige haben genau davor gewarnt. Man wollte es nur nicht hören." },
      { t: "Hinterher ist man immer schlauer", x: "Es gab auch viele Warnungen vor Krisen, die nie kamen. Damals sahen die meisten Fachleute keine Katastrophe voraus." },
    ],
    twist: { t: "Eure Fehlprognose", x: "Jeder nennt eine Vorhersage, bei der er sich mal ganz sicher war und die falsch war." },
    facts: [
      "Die Investmentbank Lehman Brothers beantragte am 15. September 2008 Insolvenz.",
      "Die deutsche Wirtschaftsleistung sank 2009 um rund 5,7 %, der stärkste Einbruch seit Gründung der Bundesrepublik.",
    ],
    trap: { t: "Der Rückschaufehler", x: "Wenn wir wissen, wie etwas ausgegangen ist, kommt es uns im Nachhinein zwangsläufig vor. In Experimenten schätzten Menschen, die den Ausgang kannten, ihn als viel wahrscheinlicher ein als Menschen, die ihn nicht kannten. Das „Hab ich doch gewusst“-Gefühl ist oft eine nachträgliche Erinnerung." },
  },
  {
    id: "abbrecher", cat: "denkfallen", depth: 2, since: 6,
    q: "Manche der erfolgreichsten Gründer haben ihr Studium abgebrochen. Ist ein Abbruch für eine gute Geschäftsidee mutig oder leichtsinnig?",
    ctx: "Du studierst im vierten Semester und hast eine Idee, an die du glaubst.",
    left: "Leichtsinnig", right: "Mutig",
    persp: [
      { t: "Wer nichts wagt …", x: "Gute Gelegenheiten warten nicht. Das Studium kann man später nachholen, die Idee vielleicht nicht." },
      { t: "Man sieht nur die Gewinner", x: "Für jeden berühmten Abbrecher gibt es Tausende, die gescheitert sind. Von denen erzählt nur niemand." },
    ],
    twist: { t: "Die unsichtbaren Fälle", x: "Nennt ein „Erfolgsrezept“, das ihr nur aus Geschichten von Gewinnern kennt. Was ist mit denen passiert, die es genauso gemacht haben?" },
    facts: null,
    trap: { t: "Der Überlebende-Fehler", x: "Wir sehen nur, wer es geschafft hat, und halten deren Weg für das Rezept. Im Zweiten Weltkrieg wollte man Bomber dort panzern, wo zurückkehrende Flugzeuge die meisten Einschusslöcher hatten. Ein Statistiker riet zum Gegenteil: Die Flugzeuge mit Treffern an den anderen Stellen waren gar nicht zurückgekommen." },
  },
  {
    id: "roulette", cat: "denkfallen", depth: 1, since: 6,
    q: "Beim Roulette kam fünfmal hintereinander Rot. Wie sehr würdest du jetzt auf Schwarz setzen?",
    ctx: "Ein normaler Roulettetisch, keine Tricks.",
    left: "Egal, was ich setze", right: "Jetzt Schwarz!",
    persp: [
      { t: "Irgendwann muss Schwarz kommen", x: "Sechsmal Rot hintereinander ist extrem selten. Die Wahrscheinlichkeit spricht doch für Schwarz." },
      { t: "Die Kugel weiß nichts", x: "Jeder Wurf ist neu. Die Kugel erinnert sich nicht an die letzten fünf." },
    ],
    twist: { t: "Die heiße Hand", x: "Und andersherum: Wer würde jetzt auf Rot setzen, weil Rot gerade „läuft“? Wo kennt ihr dieses Gefühl aus dem Alltag?" },
    facts: [
      "Am 18. August 1913 fiel im Casino von Monte Carlo 26-mal hintereinander Schwarz. Viele Spieler verloren große Summen, weil sie immer wieder auf Rot setzten.",
    ],
    trap: { t: "Der Spielerfehlschluss", x: "Wir glauben, dass sich Zufall kurzfristig ausgleicht. Aber Rot und Schwarz bleiben bei jedem Wurf gleich wahrscheinlich, egal was vorher kam. Wegen der grünen Null verliert man beim Roulette übrigens auf Dauer immer ein bisschen." },
  },
  {
    id: "autofahren", cat: "denkfallen", depth: 1, since: 6,
    q: "Wie gut fährst du Auto, verglichen mit allen anderen?",
    ctx: "Wer keinen Führerschein hat, nimmt Radfahren oder etwas, das er regelmäßig macht.",
    left: "Schlechter als die meisten", right: "Viel besser",
    persp: [
      { t: "Ich kenne mich", x: "Ich fahre viel, hatte nie einen Unfall und sehe täglich, wie schlecht andere fahren." },
      { t: "Das denken alle", x: "Die anderen sehen ihre Fehler bei mir genauso. Ich merke meine eigenen nur nicht." },
    ],
    twist: { t: "Gegencheck", x: "Jeder ordnet jetzt die Person rechts von sich ein. Wo liegt der Durchschnitt des Tisches diesmal?" },
    facts: null,
    trap: { t: "Alle über dem Durchschnitt", x: "Die meisten Menschen halten sich für überdurchschnittlich, beim Autofahren, bei Humor oder Ehrlichkeit. In einer bekannten Studie sahen sich 93 % der befragten US-Studierenden als sicherere Fahrer als die Hälfte aller Fahrer. Das geht rechnerisch nicht. Schaut auf euer Ergebnis: Liegt der Tisch über 5?" },
  },
  {
    id: "kritik-lob", cat: "denkfallen", depth: 2, since: 6,
    q: "Nach einem Anschiss läuft es oft besser, nach einem Lob oft schlechter. Wirkt Kritik also besser als Lob?",
    ctx: "Ein Trainer bemerkt: Lobt er nach einem super Spiel, ist das nächste schwächer. Schimpft er nach einem schlechten, ist das nächste besser.",
    left: "Lob wirkt besser", right: "Kritik wirkt besser",
    persp: [
      { t: "Druck bringt Leistung", x: "Wer gelobt wird, lehnt sich zurück. Wer Kritik bekommt, strengt sich an. Das sieht man doch." },
      { t: "Es ist Zufall", x: "Nach einem besonders guten Spiel ist das nächste fast immer schwächer, auch ohne Lob. Der Trainer bildet sich den Effekt nur ein." },
    ],
    twist: { t: "Der Fluch", x: "Wer kennt so einen „Fluch“? Etwa: Wer auf dem Titelblatt ist, hat danach ein Formtief. Woran könnte das wirklich liegen?" },
    facts: null,
    trap: { t: "Rückkehr zur Mitte", x: "Auf eine außergewöhnlich gute oder schlechte Leistung folgt meistens eine durchschnittlichere, weil Glück und Pech beteiligt waren. Fluglehrer waren überzeugt, dass Tadel wirkt und Lob schadet. Dabei kehrten ihre Flugschüler einfach zum Normalmaß zurück, egal, was die Lehrer sagten." },
  },
  {
    id: "regal", cat: "denkfallen", depth: 1, since: 6,
    q: "Ist ein selbst aufgebautes Möbelstück mehr wert als dasselbe, fertig geliefert?",
    ctx: "Gleiches Regal, gleiches Material. Einmal hast du drei Stunden geschraubt, einmal kam es fertig.",
    left: "Gleich viel wert", right: "Viel mehr wert",
    persp: [
      { t: "Da steckt Arbeit drin", x: "Ich habe Zeit und Mühe investiert. Das Regal ist jetzt ein bisschen meins." },
      { t: "Ein Regal ist ein Regal", x: "Beim Verkaufen fragt niemand, wer es aufgebaut hat. Eher im Gegenteil." },
    ],
    twist: { t: "Was habt ihr gebaut?", x: "Jeder nennt etwas, das er selbst gemacht hat und viel zu sehr liebt: Möbel, Kuchen, Strickschal, Präsentation." },
    facts: null,
    trap: { t: "Der Selbstbau-Effekt", x: "Was wir selbst gebaut haben, schätzen wir höher ein, auch wenn es objektiv schlechter ist. In Experimenten schätzten Menschen ihre eigenen, eher schiefen Origami-Figuren fast so hoch ein wie Figuren von Profis. Unbeteiligte hätten dafür nur einen Bruchteil bezahlt. Forschende nennen das nach dem Möbelhaus den IKEA-Effekt." },
  },
  {
    id: "gegenargumente", cat: "denkfallen", depth: 2, since: 6,
    q: "Wie offen bist du wirklich für gute Argumente der Gegenseite?",
    ctx: "Denk an ein Thema, das dir wichtig ist: Ernährung, Politik, Erziehung, Fußball.",
    left: "Kaum", right: "Völlig offen",
    persp: [
      { t: "Ich prüfe beide Seiten", x: "Ich lese auch Meinungen, die mir nicht passen, und habe schon oft meine Meinung geändert." },
      { t: "Niemand ist so offen, wie er denkt", x: "Wir suchen uns Informationen, die uns bestätigen, und finden Gegenargumente schwächer. Das merkt man selbst am wenigsten." },
    ],
    twist: { t: "Beweisprobe", x: "Jeder nennt eine Meinung, die er in den letzten fünf Jahren wirklich geändert hat. Wer findet keine?" },
    facts: null,
    trap: { t: "Die Bestätigungsfalle", x: "Wir achten auf Informationen, die zu unserer Meinung passen, und übersehen den Rest. In Experimenten lasen Befürworter und Gegner einer Position dieselben gemischten Studien. Danach waren beide Seiten noch überzeugter von ihrer Meinung als vorher." },
  },

  // „Ich & ihr“: Persönliche Fragen. Das Schätzen des Tisches wird hier zum Spiel „Wie gut kennt ihr euch?“
  {
    id: "nachteule", cat: "ich", depth: 1, since: 6,
    q: "Bist du eher Frühaufsteher oder Nachteule?",
    ctx: "Wann bist du von allein wach und wann am klarsten im Kopf?",
    left: "Frühaufsteher", right: "Nachteule",
    persp: [
      { t: "Der frühe Vogel", x: "Morgens ist es ruhig, man schafft viel, bevor die anderen aufwachen." },
      { t: "Die Nacht gehört mir", x: "Abends kommen die besten Ideen und Gespräche. Früh aufstehen ist kein Charakterzug, sondern Gewohnheit." },
    ],
    twist: { t: "Wer kennt wen?", x: "Jeder tippt, wer am Tisch am spätesten ins Bett geht. Dann auflösen: Wann war es gestern?" },
    facts: null,
  },
  {
    id: "einlenken", cat: "ich", depth: 1, since: 6,
    q: "Nach einem Streit: Wie oft bist du die Person, die zuerst einlenkt?",
    ctx: "Mit Partnerin oder Partner, Familie, Freunden.",
    left: "Nie zuerst", right: "Immer zuerst",
    persp: [
      { t: "Einlenken ist Stärke", x: "Wer zuerst die Hand reicht, zeigt, dass ihm die Beziehung wichtiger ist als Rechthaben." },
      { t: "Nicht immer der Gleiche", x: "Wenn immer dieselbe Person nachgibt, lernt die andere nie, sich zu entschuldigen." },
    ],
    twist: { t: "Fremdbild", x: "Wer die Person gut kennt, darf widersprechen: Stimmt die Zahl?" },
    facts: null,
  },
  {
    id: "bildschirmzeit", cat: "ich", depth: 1, since: 6,
    q: "Wie viele Stunden am Tag bist du im Schnitt am Handy? 0 heißt gar nicht, 10 heißt zehn Stunden oder mehr.",
    ctx: "Erst schätzen, dann nachschauen.",
    left: "0 Stunden", right: "10 Stunden",
    persp: [
      { t: "Ist halt alles drauf", x: "Nachrichten, Musik, Karte, Arbeit: Handyzeit ist nicht automatisch verschwendete Zeit." },
      { t: "Es frisst Zeit", x: "Jede Stunde am Handy fehlt woanders. Die meisten wären erschrocken, wenn sie ehrlich nachsehen." },
    ],
    twist: { t: "Wahrheit", x: "Alle schauen jetzt in die Bildschirmzeit ihres Handys. Wer lag am weitesten daneben?" },
    facts: [
      "In Umfragen liegt die tägliche Smartphone-Nutzung in Deutschland bei vielen Erwachsenen bei mehreren Stunden. Selbsteinschätzungen liegen oft deutlich unter den gemessenen Werten.",
    ],
  },
  {
    id: "komplimente", cat: "ich", depth: 1, since: 6,
    q: "Wie gut kannst du Komplimente einfach annehmen?",
    ctx: "Ohne „Ach, das war doch nichts“ oder sofortiges Gegenkompliment.",
    left: "Ganz schlecht", right: "Sehr gut",
    persp: [
      { t: "Bescheidenheit ist sympathisch", x: "Wer Komplimente abwiegelt, wirkt nicht eingebildet. Das ist einfach Höflichkeit." },
      { t: "Ein Danke reicht", x: "Wer abwiegelt, sagt dem anderen indirekt, dass er sich irrt. Ein einfaches Danke ist das schönere Geschenk." },
    ],
    twist: { t: "Übung", x: "Jeder macht der Person links ein ehrliches Kompliment. Erlaubte Antwort: nur „Danke“." },
    facts: null,
  },
  {
    id: "urlaub-planen", cat: "ich", depth: 1, since: 6,
    q: "Urlaub: Alles vorher durchplanen oder einfach losfahren?",
    ctx: "Unterkunft, Ausflüge, Restaurants.",
    left: "Alles planen", right: "Völlig spontan",
    persp: [
      { t: "Planung ist Vorfreude", x: "Wer plant, verpasst nichts, steht nicht vor ausgebuchten Hotels und hat mehr vom Urlaub." },
      { t: "Die besten Momente sind ungeplant", x: "Die schönsten Erinnerungen entstehen, wenn etwas schiefgeht oder man zufällig etwas entdeckt." },
    ],
    twist: { t: "Reisepartner", x: "Mit wem am Tisch würdet ihr auf keinen Fall zusammen verreisen, und warum? Liebevoll bleiben." },
    facts: null,
  },
  {
    id: "geheimnis", cat: "ich", depth: 1, since: 6,
    q: "Wie gut kannst du ein Geheimnis für dich behalten?",
    ctx: "Auch wenn es richtig spannend ist und die beste Freundin oder der Partner fragt.",
    left: "Gar nicht", right: "Wie ein Grab",
    persp: [
      { t: "Ein Geheimnis ist ein Versprechen", x: "Wer etwas anvertraut bekommt, schweigt, auch gegenüber den Liebsten." },
      { t: "Der Partner zählt nicht", x: "Paare erzählen sich alles. Wer ein Geheimnis teilt, rechnet damit, dass es der Partner erfährt." },
    ],
    third: "Kommt drauf an, wessen Geheimnis es ist.",
    twist: { t: "Der Tisch urteilt", x: "Jeder schätzt die Person rechts ein: Wem würdet ihr ein großes Geheimnis anvertrauen?" },
    facts: null,
  },
  {
    id: "risiko", cat: "ich", depth: 2, since: 6,
    q: "Wie risikofreudig bist du im Leben?",
    ctx: "Bei Job, Geld, Reisen, Liebe.",
    left: "Sicherheit zuerst", right: "Volles Risiko",
    persp: [
      { t: "Sicherheit gibt Freiheit", x: "Wer abgesichert ist, schläft ruhig und kann sich auf die schönen Dinge konzentrieren." },
      { t: "Wer nichts wagt, bereut", x: "Am Ende bereut man eher, was man nicht getan hat, als das, was schiefging." },
    ],
    twist: { t: "Das größte Risiko", x: "Jeder erzählt kurz das größte Risiko, das er je eingegangen ist, und ob es sich gelohnt hat." },
    facts: null,
  },
  {
    id: "auswandern", cat: "ich", depth: 2, since: 6,
    q: "Könntest du dir vorstellen, für immer in ein anderes Land zu ziehen?",
    ctx: "Mit Job und Wohnung, aber ohne die Menschen, die du jetzt um dich hast.",
    left: "Niemals", right: "Sofort",
    persp: [
      { t: "Die Welt ist groß", x: "Ein Leben an einem Ort ist eine Möglichkeit von vielen. Neue Länder verändern einen, meistens zum Guten." },
      { t: "Heimat sind Menschen", x: "Familie und alte Freunde ersetzt man nicht. Was nützt das schönste Land, wenn niemand da ist?" },
    ],
    twist: { t: "Wohin?", x: "Jeder nennt das Land, in das er ziehen würde, und was ihm von hier am meisten fehlen würde." },
    facts: null,
  },
  {
    id: "nein-sagen", cat: "ich", depth: 2, since: 6,
    q: "Wie leicht fällt es dir, Nein zu sagen?",
    ctx: "Zu Kollegen, Freunden, Familie, wenn sie um einen Gefallen bitten.",
    left: "Sehr schwer", right: "Ganz leicht",
    persp: [
      { t: "Hilfsbereitschaft verbindet", x: "Wer oft Ja sagt, ist beliebt und bekommt auch selbst Hilfe, wenn er sie braucht." },
      { t: "Jedes Ja ist ein Nein zu etwas anderem", x: "Wer nie Nein sagt, hat keine Zeit für sich und die wichtigen Dinge." },
    ],
    twist: { t: "Das letzte Ja", x: "Jeder nennt das letzte Mal, als er Ja gesagt hat, aber Nein meinte." },
    facts: null,
  },
  {
    id: "zufrieden", cat: "ich", depth: 3, since: 6,
    q: "Wie zufrieden bist du gerade mit deinem Leben?",
    ctx: "Keine Pflicht, zu erklären. Die Zahl allein ist schon viel.",
    left: "Gar nicht", right: "Völlig",
    persp: [
      { t: "Zufriedenheit ist eine Entscheidung", x: "Wer auf das schaut, was gut läuft, ist zufriedener, egal wie die Umstände sind." },
      { t: "Unzufriedenheit treibt an", x: "Wer nie unzufrieden ist, verändert nichts. Ein bisschen Unruhe gehört dazu." },
    ],
    twist: { t: "Eine Sache", x: "Wer mag, nennt eine Sache, die seine Zahl um einen Punkt erhöhen würde." },
    facts: [
      "In Befragungen ordnen sich Menschen in Deutschland auf einer Skala von 0 bis 10 im Schnitt bei etwa 7 ein.",
    ],
    warn: "Diese Frage kann persönlich werden. Niemand muss erklären, warum er wo steht. Der Notausgang ist oben rechts.",
  },
];

window.EXITS = [
  "Welches Tier wäre der schlechteste Mitbewohner, und warum?",
  "Welches Essen würdest du verbieten, wenn du einen Tag lang alles bestimmen dürftest?",
  "Was ist die nutzloseste Fähigkeit, die du beherrschst?",
  "Welcher Film ist komplett überbewertet?",
  "Wenn dein Leben eine Serie wäre: Wie hieße die aktuelle Staffel?",
  "Welche Kleinigkeit regt dich unverhältnismäßig auf?",
  "Was würdest du tun, wenn du einen Tag lang unsichtbar wärst?",
  "Welches Lied läuft, wenn du einen Raum betrittst?",
  "Welche Regel aus deiner Kindheit befolgst du heute noch heimlich?",
  "Was ist dein unpopulärstes Essens-Statement?",
];
