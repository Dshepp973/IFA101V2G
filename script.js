const seasons = [
  {
    id: "body",
    label: "Body / Health",
    desc: "Energy, rest, illness, pain, food, movement, and how your body is holding your story."
  },
  {
    id: "mind",
    label: "Mind / Clarity",
    desc: "Thought patterns, focus, anxiety, overthinking, and the stories you tell yourself."
  },
  {
    id: "work",
    label: "Work / Resources",
    desc: "Money, job, creativity, time, projects, and the pressure to produce."
  },
  {
    id: "heart",
    label: "Heart / Relationships",
    desc: "Love, family, friends, romance, conflict, and attachment wounds."
  },
  {
    id: "path",
    label: "Path / Purpose",
    desc: "Direction, calling, life decisions, and the sense of why you are here."
  }
];

const challenges = [
  {
    id: "fear",
    label: "Fear & Second-Guessing",
    desc: "You know steps you could take, but fear, doubt, or shame keep pulling you back."
  },
  {
    id: "overload",
    label: "Overwhelm & Burnout",
    desc: "Too many demands, too many tabs open, not enough rest or focus."
  },
  {
    id: "stuck",
    label: "Stuck & Delayed",
    desc: "You feel like you’re pacing in place; things move around you but not inside you."
  },
  {
    id: "loss",
    label: "Loss & Grief",
    desc: "Something or someone important has been lost, or a chapter is clearly over."
  },
  {
    id: "conflict",
    label: "Conflict & Friction",
    desc: "Arguments, misalignment, tension, or unspoken resentment are clouding the air."
  }
];

const forces = [
  {
    id: "fire",
    name: "Fire",
    keywords: "heat, urgency, courage, anger, transformation",
    pattern: "Fire heats up whatever it touches. In this pattern, things move quickly, emotions flare, and delayed decisions demand an answer."
  },
  {
    id: "water",
    name: "Water",
    keywords: "feelings, intuition, flow, avoidance, cleansing",
    pattern: "Water rises. Feelings spill over or go underground. Avoidance and flow fight for the same space."
  },
  {
    id: "earth",
    name: "Earth",
    keywords: "stability, patience, heaviness, responsibility",
    pattern: "Earth settles and holds. There is weight, duty, and the need for grounded, slow choices."
  },
  {
    id: "air",
    name: "Air",
    keywords: "thoughts, ideas, distraction, communication",
    pattern: "Air spins. Thoughts loop, conversations multiply, and clarity depends on what you choose to breathe in."
  },
  {
    id: "metal",
    name: "Metal",
    keywords: "boundaries, tools, surgery, precision",
    pattern: "Metal cuts and shapes. Something needs a clear yes/no, a clean cut, or a sharper tool."
  },
  {
    id: "shadow",
    name: "Shadow",
    keywords: "unseen motives, shame, secrecy, avoidance",
    pattern: "Shadow moves where light has not yet been invited. Old stories, unspoken fears, or hidden motives stir."
  },
  {
    id: "light",
    name: "Light",
    keywords: "truth, revelation, timing, exposure",
    pattern: "Light reveals what it touches. Timing matters, and truth comes out, whether gently or suddenly."
  },
  {
    id: "threshold",
    name: "Threshold",
    keywords: "doorways, edges, initiation, change",
    pattern: "Thresholds mark the line between old and new. You are at a doorway; crossing requires a conscious choice."
  },
  {
    id: "echo",
    name: "Echo",
    keywords: "repeating patterns, déjà vu, cycles",
    pattern: "Echo brings the same lesson back in a new outfit. What repeats now has likely visited you before."
  }
];

const warnings = [
  "If you rush without listening, you may repeat a chapter you promised yourself you were done with.",
  "If you keep carrying this alone, your body may speak louder than your mouth.",
  "If you refuse to name the real issue, smaller conflicts will multiply around it.",
  "If you stay on autopilot, you might miss the quiet doorway opening beside you.",
  "If you treat survival as your only goal, joy will start to feel suspicious instead of sacred."
];

const invitations = [
  "Slow down enough to tell the full truth to yourself, even if no one else hears it yet.",
  "Let one trustworthy person witness what you’re carrying so it doesn’t live only in your head.",
  "Choose one small boundary or habit that signals to Orí that you are ready for a different pattern.",
  "Return to a practice that used to ground you before everything got this loud.",
  "Define what ‘enough’ looks like in this season so you can stop chasing ghosts."
];

const actions = [
  "Name the season, challenge, and one force you feel most strongly. Write them down and date the page.",
  "Choose one commitment you can gently release this week to make space for recovery.",
  "Send one message that repairs or clarifies something you’ve been avoiding.",
  "Drink water, stretch, and breathe with intention for five minutes while repeating one sentence of truth that comforts you.",
  "List three ways you handled a similar pattern in the past — and circle the one you are most proud of."
];

const questions = [
  "What is Orí asking you to stop pretending about?",
  "Where does your body tighten when you think about this season, and what might that tightness be saying?",
  "If you trusted that your path is allowed to look different from other people’s, what boundary would you set?",
  "What would it look like to choose repair over being right in this situation?",
  "What is one small promise you can make to yourself today that you know you can keep?"
];

let selectedSeason = null;
let selectedChallenge = null;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

document.addEventListener("DOMContentLoaded", () => {
  const seasonGrid = $("#seasonGrid");
  const challengeGrid = $("#challengeGrid");

  seasons.forEach((s) => {
    const card = document.createElement("div");
    card.className = "choice-card";
    card.dataset.id = s.id;
    card.dataset.type = "season";
    card.innerHTML = `
      <div class="choice-label">Season</div>
      <div class="choice-title">${s.label}</div>
      <div class="choice-desc">${s.desc}</div>
    `;
    seasonGrid.appendChild(card);
  });

  challenges.forEach((c) => {
    const card = document.createElement("div");
    card.className = "choice-card";
    card.dataset.id = c.id;
    card.dataset.type = "challenge";
    card.innerHTML = `
      <div class="choice-label">Challenge</div>
      <div class="choice-title">${c.label}</div>
      <div class="choice-desc">${c.desc}</div>
    `;
    challengeGrid.appendChild(card);
  });

  $("#startBtn").addEventListener("click", () => {
    $("#game").classList.remove("hidden");
    goToPanel(1);
    const rect = $("#game").getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    window.scrollTo({ top: rect.top + scrollTop - 20, behavior: "smooth" });
  });

  $("#howBtn").addEventListener("click", () => {
    $("#howModal").classList.remove("hidden");
  });
  $("#closeHow").addEventListener("click", () => {
    $("#howModal").classList.add("hidden");
  });

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".choice-card");
    if (!card) return;
    const type = card.dataset.type;
    if (type === "season") {
      selectCard(card, "season");
      selectedSeason = seasons.find((s) => s.id === card.dataset.id);
      if (selectedSeason) {
        goToPanel(2);
      }
    } else if (type === "challenge") {
      selectCard(card, "challenge");
      selectedChallenge = challenges.find((c) => c.id === card.dataset.id);
      if (selectedSeason && selectedChallenge) {
        generateResult();
        goToPanel(3);
      }
    }
  });

  $$("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = parseInt(btn.dataset.back, 10);
      goToPanel(step);
    });
  });

  $("#playAgainBtn").addEventListener("click", () => {
    selectedSeason = null;
    selectedChallenge = null;
    $$(".choice-card.selected").forEach((c) => c.classList.remove("selected"));
    goToPanel(1);
  });

  const hero = document.querySelector(".hero-inner");
  if (hero) {
    document.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      hero.style.transform = `translate3d(${x * 10}px, ${y * 8}px, 0)`;
    });
  }
});

function selectCard(card, type) {
  $$(`.choice-card[data-type="${type}"]`).forEach((c) =>
    c.classList.remove("selected")
  );
  card.classList.add("selected");
}

function goToPanel(step) {
  $$(".panel").forEach((p) => {
    const n = parseInt(p.dataset.panel, 10);
    p.classList.toggle("hidden", n !== step);
  });
  $$(".step-dot").forEach((d) => {
    const n = parseInt(d.dataset.step, 10);
    d.classList.toggle("active", n === step);
  });
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateResult() {
  if (!selectedSeason || !selectedChallenge) return;
  const [f1, f2] = pickTwoForces();

  const patternText = buildPatternText(selectedSeason, selectedChallenge, f1, f2);
  const warning = randomItem(warnings);
  const invite = randomItem(invitations);
  const action = randomItem(actions);
  const question = randomItem(questions);

  const container = document.getElementById("resultContainer");
  container.innerHTML = `
    <div class="result-tagline">Pattern Detected</div>
    <div class="result-heading">${selectedSeason.label} × ${selectedChallenge.label}</div>
    <div class="result-meta">
      Forces in motion: <strong>${f1.name}</strong> (${f1.keywords}) &middot;
      <strong>${f2.name}</strong> (${f2.keywords})
    </div>

    <div class="result-section">
      <div class="result-section-title">Pattern</div>
      <p>${patternText}</p>
    </div>

    <div class="result-section">
      <div class="result-section-title">Warning</div>
      <p>${warning}</p>
    </div>

    <div class="result-section">
      <div class="result-section-title">Invitation</div>
      <p>${invite}</p>
    </div>

    <div class="result-section">
      <div class="result-section-title">Suggested Action</div>
      <p>${action}</p>
    </div>

    <div class="result-section">
      <div class="result-section-title">Question for Orí</div>
      <p>${question}</p>
    </div>
  `;
}

function pickTwoForces() {
  const copy = [...forces];
  const first = copy.splice(Math.floor(Math.random() * copy.length), 1)[0];
  const second = copy[Math.floor(Math.random() * copy.length)];
  return [first, second];
}

function buildPatternText(season, challenge, f1, f2) {
  const baseIntro = `In the realm of ${season.label.toLowerCase()}, Orí is walking through a chapter of ${challenge.label.toLowerCase()}.`;
  const f1Line = f1.pattern;
  const f2Line = f2.pattern.replace("In this pattern, ", "").replace("In this pattern ", "");
  const connector = " Together, they suggest that this is not random, but a repetition with a chance to be rewritten.";
  return `${baseIntro} ${f1Line} ${f2Line} ${connector}`;
}
