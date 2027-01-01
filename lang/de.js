/* Sprachpaket Deutsch.
   Neue Sprache anlegen: Datei kopieren (z. B. lang/fr.js), den Schlüssel unten auf "fr" ändern,
   alle Texte übersetzen und die Datei in index.html einbinden. Die Struktur muss gleich bleiben. */
window.AGILE_I18N = window.AGILE_I18N || {};
window.AGILE_I18N.de = {
  label: "DE",
  meta: { title: "Agile Next Generation" },

  ui: {
    "nav.aria": "Hauptnavigation",
    "nav.principles": "Was sich ändert",
    "nav.cycle": "Zyklus",
    "nav.discuss": "Diskussion",
    "nav.lang": "Sprache wählen",

    "hero.eyebrow": "Agile Next Generation · Offener Entwurf",
    "hero.title": "Is the new agile an <em>Agile Waterfall</em>?",
    "hero.lead": "Wie agil bleibt Agile wirklich, wenn Menschen und KI zusammen bauen und sich Bottlenecks verschieben?",
    "hero.thesis": "<b>These:</b> Ein Durchlauf ist ein Wasserfall. Viele schnelle Durchläufe, die voneinander lernen, sind agil.",
    "hero.cta2": "Mitdiskutieren",

    "pr.title": "Brauchen die agilen Werte ein neues Fundament?",
    "pr.lead": "Ein Framework, das darauf basiert, dass Bauen teuer ist, verfehlt mit KI zunehmend seinen Zweck. Frameworks helfen aber nach wie vor, Stakeholder, Ziele und Ergebnisse in einer Organisation zusammenzubringen. Wir fragen uns: Was muss ein agiles Framework mit KI abbilden?",
    "pr.over": "mehr als",
    "pr.carries": "Fundament",
    "wf.aria": "Ablauf als Wasserfall: Discovery, Goals, Build, Review. Aus dem Review entsteht das Increment, danach geht es von vorn los",
    "wf.steps": ["Discovery", "Goals", "Build", "Review"],
    "wf.increment": "Increment",
    "pr.more": "Zum Weiterlesen (Englisch):",
    "pr.discuss": "Dazu diskutieren",

    "aco.title": "Wie kann Agile von Ameisen lernen?",
    "aco.lead": "Wie viele Agenten ohne zentrale Steuerung gute Lösungen finden, erforscht die Informatik seit den 90ern: Ant Colony Optimization, kurz ACO.",
    "aco.algo": "Im Algorithmus",
    "aco.agile": "Im Team",
    "aco.limitTitle": "Wo der Vergleich aufhört",
    "aco.limit": "In einem Experiment hatten Ameisen zwei gleich lange Wege. Am Ende liefen alle denselben, aus Zufall (Dorigo und Stützle, „Ant Colony Optimization“). Auch Teams halten Gewohnheit leicht für die beste Lösung. Und der Algorithmus kennt sein Ziel genau, ihr müsst eures erst definieren.",
    "cy.title": "Der agile Wasserfall im Sprint",
    "cy.lead": "Klick auf einen Schritt.",
    "cy.ask": "Frage an euer Team",
    "cy.aria": "Zyklus-Diagramm",
    "cy.sprint": "SPRINT · 1 BIS 2 WOCHEN",
    "cy.flowcheck": "Daily: Was wartet auf Prüfung?",
    "cy.pillAppetite": "Appetite Points",
    "cy.pillNone": "keine Punkte",
    "cy.pillRP": "Review Points",

    "q2.text": "Sind Sprints noch hilfreich, wenn Software in wenigen Stunden entwickelt und ausgeliefert werden kann?",
    "q2.by": '<b>Roman Pichler</b>, „Is Scrum Still Relevant for Product Managers?“, Dezember 2026 (eigene Übersetzung). <a href="https://www.romanpichler.com/blog/">Zu seinem Blog</a>',

    "di.title": "Was seht ihr anders?",
    "di.lead": "Jedes Thema hat einen öffentlichen Thread auf GitHub.",
    "di.topicsAria": "Diskussionsthemen",
    "di.alt": "Lieber direkt am Text kommentieren?",
    "di.hypo": "Inline-Kommentare einschalten",
    "di.hypoNote": "Lädt die Annotations-Leiste von Hypothesis. Markiere dann einen Satz und kommentiere ihn öffentlich.",
    "di.hypoOn": "Inline-Kommentare aktiv",
    "di.hypoOnNote": "Die Leiste erscheint rechts am Bildschirmrand. Text markieren und „Annotate“ wählen.",
    "di.setup": "Die Kommentare sind bald freigeschaltet. Überlegt euch bis dahin schon mal eure Antwort auf die Frage oben.",

    "ft.left": "Agile Next Generation · offener Entwurf, Stand Dezember 2026"
  },

  principles: [
    { left: "Individuen und Interaktionen", right: "Prozesse und Werkzeuge", base: "Wenige klare Prozesse",
      text: "Board und Doku sind eure gemeinsamen Spuren: Alle sehen, wer mit welchem Agenten woran arbeitet." },
    { left: "Funktionierende Software", right: "umfassende Dokumentation", base: "Lebende Dokumentation",
      text: "Agenten halten sie aktuell, ihr prüft die Änderungen und werft Veraltetes raus. So hat die KI den Kontext, den sie zum Bauen braucht." },
    { left: "Zusammenarbeit mit dem Kunden", right: "Vertragsverhandlung", now: "Zusammenarbeit mit Stakeholdern", base: "Discovery mit Appetite Points",
      text: "Ihr sprecht mit Nutzer:innen, Auftraggeber:innen und Expert:innen. Anfragen, Analytics, Markt und eigene Ideen fließen laufend dazu. Mit gemeinsamen *Appetite Points* begründet ihr, wo ihr die größten Opportunities vermutet.",
      note: "„Appetite“ kommt aus [Shape Up](https://basecamp.com/shapeup), der Arbeitsweise von Basecamp. Dort legt ein Team vorab fest, wie viel Zeit eine Idee höchstens bekommt. Hier heißt es: Je wichtiger eine Vermutung, desto mehr Points." },
    { left: "Reagieren auf Veränderung", right: "das Befolgen eines Plans", base: "Den eigenen Spielraum kennen",
      text: "Das bleibt und wird noch wichtiger, denn KI-Modelle, Gesetze und Markt ändern sich ständig. Wie weit könnt ihr euch im eigenen Umfeld verändern, und wann müsst ihr darüber hinaus?" }
  ],

  aco: [
    { title: "Erst der ganze Weg zählt", algo: "Eine Spur entsteht erst nach dem kompletten Weg. Je besser das Ergebnis, desto stärker die Spur.",
      agile: "Bewertet erst nach dem ganzen Durchlauf, und zwar am Ziel. Was funktioniert hat, kommt in die Doku." },
    { title: "Viele suchen gleichzeitig", algo: "Viele einfache Agenten probieren verschiedene Wege, und manche weichen bewusst ab. So werden neue Wege erschlossen.",
      agile: "Lasst Agenten zwei bis drei Varianten bauen. Tests sortieren aus, ihr prüft die beste." },
    { title: "Alte Spuren verblassen", algo: "Wege, die niemand mehr nutzt, verlieren an Gewicht.",
      agile: "Was in der Doku niemand mehr bestätigt, prüft ihr neu oder löscht es." }
  ],
  acoLinks: [["Das Paper von 1991 (PDF)", "https://faculty.washington.edu/paymana/swarm/colorni92-ecal.pdf"], ["Fast Company: Ameisen und Meetings", "https://www.fastcompany.com/2681400/ditch-time-wasting-meetings-by-turning-your-office-into-an-ant-colony"]],

  flow: {
    backlog: { t: "Backlog", sub: "mit Discovery",
      d: "Hier stehen Vermutungen, die ihr in der Discovery testet, bevor gebaut wird. Appetite Points zeigen, welche davon euch am wichtigsten sind. Die Strategie prüft ihr laufend mit: Was nicht mehr zum Produktziel passt, fliegt raus.",
      ask: "Welche Vermutung prüfen wir zuerst?" },
    planning: { t: "Planning", sub: "Goals und Outcomes",
      d: "Ihr legt Goals und Outcomes fest, egal ob für ein einzelnes Feature oder ein ganzes Release: Was wollt ihr erreichen, und was ändert sich dadurch für die Nutzer:innen? Dazu kommen die Tests, an denen ihr das Ergebnis prüft, bei KI-Funktionen Evals genannt. Den Prüfaufwand schätzt ihr in Review Points.",
      ask: "Woran erkennen wir, dass es funktioniert?" },
    build: { t: "Build", sub: "KI baut",
      d: "Die KI baut in kleinen Teilschritten, die Devs entscheiden über die Technik. Wenn sich die Prüfung staut, fangt ihr nichts Neues an.",
      ask: "Was wartet gerade auf Prüfung?" },
    verify: { t: "Verify", sub: "prüfen und testen",
      d: "Ihr prüft jeden Teilschritt gegen die Testkriterien, auch A/B-Tests laufen hier. Ist ein Ergebnis zu groß zum Prüfen, teilt es auf.",
      ask: "Würden wir das so an Kund:innen geben?" },
    review: { t: "Review", sub: "entscheiden",
      d: "Support und Vertrieb sitzen dabei, die KI liefert die Auswertung. Das Team entscheidet: behalten, nachbessern oder verwerfen. Ohne Einigung entscheidet die produktverantwortliche Person.",
      ask: "Wer darf bei uns Nein sagen?" },
    retro: { t: "Retro", sub: "Was hat gebremst?",
      d: "Mit KI geht das Bauen schnell, oft staut es sich beim Prüfen. Ihr schaut, was euch gebremst hat, und ändert eine Sache für den nächsten Sprint, zum Beispiel mit einem automatischen Test.",
      ask: "Wo hat uns die KI getäuscht?" },
    next: { t: "Nächster Sprint", sub: "",
      d: "Was funktioniert hat, kommt in die Doku. Was offen ist, kommt in den Backlog.",
      ask: "Was wissen wir jetzt, das wir vor zwei Wochen nicht wussten?" }
  },

  topics: {
    allgemein: ["Allgemein", "Wie lange ergibt klassisches Agile noch Sinn, wenn Agenten mitbauen?"],
    p1: ["Wenige klare Prozesse", "Wie verhindert ihr, dass ihr mit KI aneinander vorbeibaut?"],
    p2: ["Lebende Dokumentation", "Wer prüft bei euch, was Agenten in die Dokumentation schreiben?"],
    p3: ["Discovery mit Appetite Points", "Wie einigt ihr euch darauf, welche Vermutungen am wichtigsten sind?"],
    p4: ["Den eigenen Spielraum kennen", "Welche Veränderung habt ihr zuletzt bewusst ignoriert?"],
    zyklus: ["Der Zyklus", "Gebaut wird laufend. Braucht ihr den Sprint noch als gemeinsamen Takt?"]
  }
};
