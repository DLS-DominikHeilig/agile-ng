/* Language pack: English. Same structure as lang/de.js. */
window.AGILE_I18N = window.AGILE_I18N || {};
window.AGILE_I18N.en = {
  label: "EN",
  meta: { title: "Agile Next Generation" },

  ui: {
    "nav.aria": "Main navigation",
    "nav.principles": "What changes",
    "nav.cycle": "Cycle",
    "nav.discuss": "Discussion",
    "nav.lang": "Choose language",

    "hero.eyebrow": "Agile Next Generation · Open draft",
    "hero.title": "Is the new agile an <em>Agile Waterfall</em>?",
    "hero.lead": "How agile does agile really stay when people and AI build together and bottlenecks shift?",
    "hero.thesis": "<b>Thesis:</b> One pass is a waterfall. Many fast passes that learn from each other are agile.",
    "hero.cta2": "Join the discussion",

    "pr.title": "Do the agile values need a new foundation?",
    "pr.lead": "A framework built on the idea that building is expensive increasingly misses its purpose with AI. But frameworks still help bring stakeholders, goals and results together within an organisation. So we ask: what does an agile framework need to cover with AI?",
    "pr.over": "over",
    "pr.carries": "Foundation",
    "wf.aria": "The flow as a waterfall: discovery, goals, build, review. The review leads to the increment, then it starts again",
    "wf.steps": ["Discovery", "Goals", "Build", "Review"],
    "wf.increment": "Increment",
    "pr.more": "Further reading:",
    "pr.discuss": "Discuss this",

    "aco.title": "How can agile learn from ants?",
    "aco.lead": "Computer science has studied since the 90s how many agents find good solutions without central control: Ant Colony Optimization, or ACO.",
    "aco.algo": "In the algorithm",
    "aco.agile": "In the team",
    "aco.limitTitle": "Where the comparison ends",
    "aco.limit": "In one experiment, ants had two paths of equal length. In the end all of them took the same one, by chance (Dorigo and Stützle, “Ant Colony Optimization”). Teams, too, easily mistake habit for the best solution. And the algorithm knows its goal exactly, while you have to define yours first.",
    "cy.title": "The agile waterfall in a sprint",
    "cy.lead": "Click a step.",
    "cy.ask": "Ask your team",
    "cy.aria": "Cycle diagram",
    "cy.sprint": "SPRINT · 1 TO 2 WEEKS",
    "cy.flowcheck": "Daily: what is waiting to be checked?",
    "cy.pillAppetite": "Appetite Points",
    "cy.pillNone": "no points",
    "cy.pillRP": "Review Points",

    "q2.text": "Are sprints still helpful when software can be developed and deployed in a few hours?",
    "q2.by": '<b>Roman Pichler</b>, “Is Scrum Still Relevant for Product Managers?”, December 2026. <a href="https://www.romanpichler.com/blog/">Visit his blog</a>',

    "di.title": "What do you see differently?",
    "di.lead": "Each topic has a public thread on GitHub.",
    "di.topicsAria": "Discussion topics",
    "di.alt": "Prefer to comment right on the text?",
    "di.hypo": "Turn on inline comments",
    "di.hypoNote": "Loads the Hypothesis annotation sidebar. Then highlight a sentence and comment on it publicly.",
    "di.hypoOn": "Inline comments on",
    "di.hypoOnNote": "The sidebar appears on the right edge of the screen. Highlight text and choose “Annotate”.",
    "di.setup": "Comments will open soon. Until then, think about your answer to the question above.",

    "ft.left": "Agile Next Generation · open draft, December 2026"
  },

  principles: [
    { left: "Individuals and interactions", right: "processes and tools", base: "A few clear processes",
      text: "The board and the docs are your shared trails: everyone sees who is working on what, and with which agent." },
    { left: "Working software", right: "comprehensive documentation", base: "Living documentation",
      text: "Agents keep it up to date, you check the changes and throw out what is outdated. That gives AI the context it needs to build." },
    { left: "Customer collaboration", right: "contract negotiation", now: "Stakeholder collaboration", base: "Discovery with Appetite Points",
      text: "You talk to users, clients and experts. Requests, analytics, the market and your own ideas keep flowing in. With shared *Appetite Points* you explain where you expect the biggest opportunities.",
      note: "“Appetite” comes from [Shape Up](https://basecamp.com/shapeup), the way Basecamp works. There, a team decides up front how much time an idea gets at most. Here it means: the more important an assumption, the more points." },
    { left: "Responding to change", right: "following a plan", base: "Knowing your room to move",
      text: "This stays and matters even more, because AI models, laws and markets keep changing. How far can you change within your own context, and when do you have to go beyond it?" }
  ],

  aco: [
    { title: "Only the full path counts", algo: "A trail is laid only after the complete path. The better the result, the stronger the trail.",
      agile: "Judge only after the full pass, and by the goal. What worked goes into the docs." },
    { title: "Many search at once", algo: "Many simple agents try different paths, and some deviate on purpose. That is how new paths are found.",
      agile: "Let agents build two or three variants. Tests filter them, you check the best one." },
    { title: "Old trails fade", algo: "Paths nobody uses any more lose weight.",
      agile: "Whatever nobody confirms in the docs any more, you check again or delete." }
  ],
  acoLinks: [["The 1991 paper (PDF)", "https://faculty.washington.edu/paymana/swarm/colorni92-ecal.pdf"], ["Fast Company: ants and meetings", "https://www.fastcompany.com/2681400/ditch-time-wasting-meetings-by-turning-your-office-into-an-ant-colony"]],

  flow: {
    backlog: { t: "Backlog", sub: "with discovery",
      d: "This holds assumptions that you test in discovery before anything is built. Appetite Points show which of them matter most to you. You keep checking the strategy too: anything that no longer fits the product goal goes out.",
      ask: "Which assumption do we test first?" },
    planning: { t: "Planning", sub: "goals and outcomes",
      d: "You set goals and outcomes, whether for a single feature or a whole release: what do you want to achieve, and what will change for users as a result? Add the tests you check the result against, called evals for AI features. You estimate the checking effort in Review Points.",
      ask: "How will we know that it works?" },
    build: { t: "Build", sub: "AI builds",
      d: "The AI builds in small steps, the developers decide on the technology. When checking piles up, you start nothing new.",
      ask: "What is waiting to be checked right now?" },
    verify: { t: "Verify", sub: "check and test",
      d: "You check each step against the test criteria, and A/B tests run here too. If a result is too big to check, split it.",
      ask: "Would we give this to customers as it is?" },
    review: { t: "Review", sub: "decide",
      d: "Support and sales are in the room, AI provides the analysis. The team decides: keep, improve or discard. If it cannot agree, the person in charge of the product decides.",
      ask: "Who is allowed to say no here?" },
    retro: { t: "Retro", sub: "what slowed us?",
      d: "With AI, building is fast, and work often piles up at checking. You look at what slowed you down and change one thing for the next sprint, for example with an automated test.",
      ask: "Where did the AI fool us?" },
    next: { t: "Next sprint", sub: "",
      d: "What worked goes into the docs. What is still open goes into the backlog.",
      ask: "What do we know now that we did not know two weeks ago?" }
  },

  topics: {
    allgemein: ["General", "How much longer does classic agile make sense when agents build with us?"],
    p1: ["A few clear processes", "How do you keep people from building past each other with AI?"],
    p2: ["Living documentation", "Who in your team checks what agents write into the documentation?"],
    p3: ["Discovery with Appetite Points", "How do you agree on which assumptions matter most?"],
    p4: ["Knowing your room to move", "Which change did you last ignore on purpose?"],
    zyklus: ["The cycle", "Building never stops. Do you still need the sprint as a shared rhythm?"]
  }
};
