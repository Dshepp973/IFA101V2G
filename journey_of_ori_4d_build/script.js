// Journey of Orí – 4D Build Script
// Reflection Game (not divination). Orí is sovereign.

const seasons = [
  {
    id: "body",
    label: "Body / Health",
    tagline: "Energy, rest, nourishment, and the way your body speaks.",
  },
  {
    id: "mind",
    label: "Mind / Clarity",
    tagline: "Thoughts, focus, doubts, ideas, and mental fog.",
  },
  {
    id: "work",
    label: "Work / Resources",
    tagline: "Money, work, school, responsibilities, and support.",
  },
  {
    id: "heart",
    label: "Heart / Relationships",
    tagline: "Family, friends, love, boundaries, and care.",
  },
  {
    id: "path",
    label: "Path / Purpose",
    tagline: "Direction, calling, meaning, and long-term rhythm.",
  },
];

const challenges = [
  {
    id: "fear",
    label: "Fear",
    tagline: "Worry about what might happen next.",
  },
  {
    id: "overwhelm",
    label: "Overwhelm",
    tagline: "Too many plates spinning at once.",
  },
  {
    id: "stuck",
    label: "Feeling Stuck",
    tagline: "Knowing you need movement, not sure where.",
  },
  {
    id: "loss",
    label: "Loss",
    tagline: "Something or someone important has shifted or gone.",
  },
  {
    id: "conflict",
    label: "Conflict",
    tagline: "Tension with others or within yourself.",
  },
];

const forces = [
  {
    id: "fire",
    name: "Fire",
    essence: "activation, courage, transformation",
    shadow: "rushing, burnout, reacting before breathing",
  },
  {
    id: "water",
    name: "Water",
    essence: "emotion, softness, cleansing",
    shadow: "flooding, drowning in feelings, avoidance",
  },
  {
    id: "earth",
    name: "Earth",
    essence: "stability, patience, grounded routines",
    shadow: "stuckness, heaviness, refusing change",
  },
  {
    id: "air",
    name: "Air",
    essence: "ideas, communication, perspective",
    shadow: "scattered thoughts, overthinking, gossip",
  },
  {
    id: "metal",
    name: "Metal",
    essence: "structure, boundaries, discipline",
    shadow: "rigidity, harshness, cold distance",
  },
  {
    id: "shadow",
    name: "Shadow",
    essence: "hidden patterns, unspoken truths",
    shadow: "fear of being seen, self-sabotage",
  },
  {
    id: "light",
    name: "Light",
    essence: "hope, clarity, insight",
    shadow: "spiritual bypassing, ignoring real pain",
  },
  {
    id: "echo",
    name: "Echo",
    essence: "old stories returning, lessons repeating",
    shadow: "getting stuck replaying the past",
  },
  {
    id: "threshold",
    name: "Threshold",
    essence: "doorways, choice points, new chapters",
    shadow: "indecision, fear of stepping through",
  },
];

const state = {
  season: null,
  challenge: null,
  forces: [],
  reflection: null,
  step: 1,
};

document.addEventListener("DOMContentLoaded", () => {
  buildOptions("season-options", seasons, "season");
  buildOptions("challenge-options", challenges, "challenge");
  wireNavigation();
  initParallax();
  initAudioToggle();
});

/**
 * Build dynamic option cards.
 */
function buildOptions(containerId, items, type) {
  const container = document.getElementById(containerId);
  if (!container) return;

  items.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "option-card";
    card.dataset.id = item.id;
    card.dataset.type = type;

    const title = document.createElement("div");
    title.className = "option-title";
    title.textContent = item.label;

    const tagline = document.createElement("div");
    tagline.className = "option-tagline";
    tagline.textContent = item.tagline;

    const pill = document.createElement("span");
    pill.className = "option-pill";
    pill.textContent = type === "season" ? "Season" : "Challenge";

    card.appendChild(title);
    card.appendChild(tagline);
    card.appendChild(pill);

    card.addEventListener("click", () => {
      handleSelection(type, item.id, card);
    });

    container.appendChild(card);
  });
}

function handleSelection(type, id, cardEl) {
  // clear selection in that group
  const groupSelector = `[data-type="${type}"]`;
  document.querySelectorAll(groupSelector).forEach((node) => {
    node.classList.remove("selected");
  });

  cardEl.classList.add("selected");

  if (type === "season") {
    state.season = seasons.find((s) => s.id === id) || null;
    const nextBtn = document.getElementById("to-step-2");
    if (nextBtn) nextBtn.disabled = !state.season;
  } else if (type === "challenge") {
    state.challenge = challenges.find((c) => c.id === id) || null;
    const nextBtn = document.getElementById("to-step-3");
    if (nextBtn) nextBtn.disabled = !state.challenge;
  }
}

/**
 * Navigation / Steps
 */
function wireNavigation() {
  const toStep2 = document.getElementById("to-step-2");
  const toStep3 = document.getElementById("to-step-3");
  const toStep4 = document.getElementById("to-step-4");
  const revealBtn = document.getElementById("reveal-pattern");
  const restartBtn = document.getElementById("restart-journey");

  if (toStep2) {
    toStep2.addEventListener("click", () => {
      if (!state.season) return;
      goToStep(2);
    });
  }

  if (toStep3) {
    toStep3.addEventListener("click", () => {
      if (!state.challenge) return;
      goToStep(3);
    });
  }

  if (toStep4) {
    toStep4.addEventListener("click", () => {
      if (!state.reflection) {
        // if pattern hasn't been revealed, auto-generate
        revealPattern();
      }
      goToStep(4);
    });
  }

  if (revealBtn) {
    revealBtn.addEventListener("click", () => {
      revealPattern();
      const toStep4Btn = document.getElementById("to-step-4");
      if (toStep4Btn) toStep4Btn.disabled = false;
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => resetJourney());
  }

  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = parseInt(btn.getAttribute("data-back") || "1", 10);
      goToStep(target);
    });
  });
}

function goToStep(stepNumber) {
  state.step = stepNumber;

  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.remove("step-panel-active");
  });
  const activePanel = document.getElementById(`step-${stepNumber}`);
  if (activePanel) activePanel.classList.add("step-panel-active");

  document.querySelectorAll(".step-node").forEach((node) => {
    const nodeStep = parseInt(node.getAttribute("data-step") || "0", 10);
    node.classList.remove("step-active", "step-complete");
    if (nodeStep < stepNumber) {
      node.classList.add("step-complete");
    } else if (nodeStep === stepNumber) {
      node.classList.add("step-active");
    }
  });
}

/**
 * Generate pattern of Forces + reflection.
 */
function revealPattern() {
  if (!state.season || !state.challenge) {
    alert("First choose a Season and a Challenge before revealing the pattern.");
    return;
  }

  // pick 3 unique forces (2 primary + 1 echo/threshold style)
  const shuffled = [...forces].sort(() => Math.random() - 0.5);
  const selectedForces = shuffled.slice(0, 3);

  state.forces = selectedForces;
  state.reflection = buildReflection(state.season, state.challenge, selectedForces);

  renderPatternPreview(selectedForces);
  renderReflectionOutput(state.reflection, selectedForces);
}

/**
 * Build textual reflection object.
 */
function buildReflection(season, challenge, forcesPicked) {
  const names = forcesPicked.map((f) => f.name);
  const first = forcesPicked[0];
  const second = forcesPicked[1];
  const third = forcesPicked[2];

  const seasonLabel = season.label;
  const challengeLabel = challenge.label;

  const pattern = [
    `In the season of ${seasonLabel}, the Challenge of ${challengeLabel} is surrounded by the Forces of ${names.join(
      ", "
    )}.`,
    `${first.name} brings the lesson of ${first.essence}.`,
    `${second.name} adds a note of ${second.essence}.`,
    `${third.name} whispers in the background as a quiet pattern repeating.`,
  ].join(" ");

  const warning = [
    `If these Forces move without your awareness, ${challengeLabel.toLowerCase()} may feel even heavier.`,
    `${first.name} can slide into ${first.shadow}.`,
    `${second.name} might tilt toward ${second.shadow}.`,
    `Ignoring ${third.name} may cause the same story to replay again and again.`,
  ].join(" ");

  const invitation = [
    `Orí is inviting you to notice one small place in your ${seasonLabel.toLowerCase()} where you can co-operate with these Forces instead of fighting them.`,
    `Let ${first.name.toLowerCase()} guide a brave but gentle adjustment.`,
    `Let ${second.name.toLowerCase()} bring a new perspective or softness.`,
    `Let ${third.name.toLowerCase()} remind you that you are allowed to choose a different rhythm this time.`,
  ].join(" ");

  const action = [
    `Choose one simple action you can take this week in ${seasonLabel.toLowerCase()}.`,
    `It should be small enough to do without stress, but meaningful enough that you will feel a real shift.`,
    `Name it clearly, schedule it, and give yourself credit when it is done.`,
  ].join(" ");

  const questionForOri = [
    `“Orí, what are you trying to teach me through ${challengeLabel.toLowerCase()} in this season of ${seasonLabel.toLowerCase()}?`,
    `Show me one next step that is honest, kind to my body, and aligned with who I am becoming.”`,
  ].join(" ");

  return {
    pattern,
    warning,
    invitation,
    action,
    questionForOri,
  };
}

function renderPatternPreview(forcesPicked) {
  const preview = document.getElementById("pattern-preview");
  if (!preview) return;

  const names = forcesPicked.map((f) => f.name).join(" · ");

  preview.innerHTML = `
    <p>
      You are currently dancing with:
      <strong>${names}</strong>.
    </p>
    <p style="margin-top:4px;font-size:12px;color:rgba(245,242,255,0.8);">
      Read the next page like a story about energy &mdash; not a rule about your life.
    </p>
  `;
}

function renderReflectionOutput(reflection, forcesPicked) {
  const forcesSummary = document.getElementById("forces-summary");
  const outPattern = document.getElementById("out-pattern");
  const outWarning = document.getElementById("out-warning");
  const outInvitation = document.getElementById("out-invitation");
  const outAction = document.getElementById("out-action");
  const outQuestion = document.getElementById("out-question");

  if (!reflection || !forcesSummary) return;

  forcesSummary.innerHTML = "";

  const intro = document.createElement("p");
  intro.innerHTML =
    "<strong>Today’s Forces:</strong> " +
    forcesPicked.map((f) => f.name).join(" · ") +
    ".";
  forcesSummary.appendChild(intro);

  const chipsWrap = document.createElement("div");
  chipsWrap.className = "force-chip-wrap";

  forcesPicked.forEach((f) => {
    const chip = document.createElement("span");
    chip.className = "force-chip";
    chip.textContent = `${f.name} · ${f.essence}`;
    chipsWrap.appendChild(chip);
  });

  forcesSummary.appendChild(chipsWrap);

  if (outPattern) outPattern.textContent = reflection.pattern;
  if (outWarning) outWarning.textContent = reflection.warning;
  if (outInvitation) outInvitation.textContent = reflection.invitation;
  if (outAction) outAction.textContent = reflection.action;
  if (outQuestion) outQuestion.textContent = reflection.questionForOri;
}

/**
 * Reset everything for a fresh journey.
 */
function resetJourney() {
  state.season = null;
  state.challenge = null;
  state.forces = [];
  state.reflection = null;

  document.querySelectorAll(".option-card").forEach((card) => {
    card.classList.remove("selected");
  });

  const to2 = document.getElementById("to-step-2");
  const to3 = document.getElementById("to-step-3");
  const to4 = document.getElementById("to-step-4");
  if (to2) to2.disabled = true;
  if (to3) to3.disabled = true;
  if (to4) to4.disabled = true;

  const preview = document.getElementById("pattern-preview");
  if (preview) {
    preview.innerHTML = `
      <p class="placeholder">
        When you are ready, breathe in slowly and click <strong>Reveal Pattern</strong>.
      </p>
    `;
  }

  const forcesSummary = document.getElementById("forces-summary");
  if (forcesSummary) {
    forcesSummary.innerHTML = "";
  }

  ["out-pattern", "out-warning", "out-invitation", "out-action", "out-question"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    }
  );

  goToStep(1);
}

/**
 * 4D-style Parallax
 */
function initParallax() {
  const bg = document.getElementById("cosmic-bg");
  if (!bg) return;

  const orbs = document.querySelectorAll(".orb");
  const geometries = document.querySelectorAll(".geometry");

  function handleMove(event) {
    const rect = bg.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const centerX = x - 0.5;
    const centerY = y - 0.5;

    orbs.forEach((orb, index) => {
      const depth = (index + 1) * 8;
      const translateX = centerX * depth;
      const translateY = centerY * depth;
      orb.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
    });

    geometries.forEach((geo, index) => {
      const depth = (index + 1) * -6;
      const translateX = centerX * depth;
      const translateY = centerY * depth;
      geo.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotate(${index *
        35}deg)`;
    });
  }

  bg.addEventListener("mousemove", handleMove);
}

/**
 * Cosmic Audio Toggle
 */
function initAudioToggle() {
  const audio = document.getElementById("cosmic-audio");
  const toggle = document.getElementById("audio-toggle");
  if (!audio || !toggle) return;

  let playing = false;

  toggle.addEventListener("click", async () => {
    try {
      if (!playing) {
        await audio.play();
        playing = true;
        toggle.textContent = "🔊 Cosmic Ambience: On";
      } else {
        audio.pause();
        playing = false;
        toggle.textContent = "🔊 Cosmic Ambience: Off";
      }
    } catch (err) {
      console.warn("Unable to start audio automatically:", err);
    }
  });
}
