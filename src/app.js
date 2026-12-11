import {
  WORLDS,
  LAB_TEMPLATES,
  LESSONS,
  getLessonByDay,
  getWorldById,
} from "./data/curriculum.js";
import { ANALOGIES } from "./data/analogies.js";
import { SFX } from "./engine/sound.js";
import { loadState, saveState, getLevelInfo, getNextPlayableDay, recordPlay, activeStreak } from "./engine/storage.js";
import { renderLiveIframe, checkLiveWeb, runJsTests, runBugHunter, launchConfetti } from "./engine/sandbox.js";

const UI_TEXT = {
  hi: {
    subtitle: "150-Din ka Full-Stack Course",
    navMap: "Course",
    navLab: "Practice Lab",
    navHero: "Progress",
    eyebrow: "150-DAY FULL-STACK COURSE",
    mapHeading: "Zero se Full-Stack Developer Bano",
    bannerDesc: "HTML se React, Node.js, Databases, Docker, SaaS aur Freelancing tak — har roz ek lesson, simple examples ke saath.",
    analogyLabel: "🔗 Aise Samjho",
    storyLabel: "📖 Kahani aur Real-Life Example",
    learnLabel: "🎯 Aaj Kya Seekhenge",
    whyLabel: "💡 Kyu Important Hai",
    mistakeLabel: "⚠️ Common Mistake",
    complete: "Poora",
    rankLabel: "Rank:",
    streakLabel: "Streak:",
  },
  en: {
    subtitle: "150-Day Full-Stack Course",
    navMap: "Course",
    navLab: "Practice Lab",
    navHero: "Progress",
    eyebrow: "150-DAY FULL-STACK COURSE",
    mapHeading: "Go from Zero to Full-Stack Developer",
    bannerDesc: "From HTML to React, Node.js, databases, Docker, SaaS and freelancing — one lesson a day, taught with simple examples.",
    analogyLabel: "🔗 Think of it like this",
    storyLabel: "📖 Story & Real-Life Example",
    learnLabel: "🎯 Today's Goal",
    whyLabel: "💡 Why It Matters",
    mistakeLabel: "⚠️ Common Mistake",
    complete: "Complete",
    rankLabel: "Rank:",
    streakLabel: "Streak:",
  },
};

let state = loadState();
let activeWorldFilter = "all";
let searchQuery = "";
let activeLesson = null;
let hintUsedForLesson = false;

// Duel / Block runtime state
let duelIndex = 0;
let selectedOption = null;
let placedBlocks = [];
let availableBlocks = [];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function t(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] || obj.en || obj.hi || "";
}

function applyThemeAndPrefs() {
  document.body.dataset.theme = "arcade";
  SFX.enabled = false;
  $("#lang-label").textContent = state.lang === "hi" ? "Hinglish" : "English";
  $("#unlock-label").textContent = state.unlockAll ? "Sab lessons: ON" : "Sab lessons: OFF";
  $("#btn-unlock-all").classList.toggle("on", Boolean(state.unlockAll));

  const copy = UI_TEXT[state.lang] || UI_TEXT.hi;
  $("#hud-subtitle").textContent = copy.subtitle;
  $("#banner-eyebrow").textContent = copy.eyebrow;
  $("#map-heading").textContent = copy.mapHeading;
  $("#banner-desc").textContent = copy.bannerDesc;
  $("#label-analogy").textContent = copy.analogyLabel;
  $("#label-story").textContent = copy.storyLabel;
  $("#label-learn").textContent = copy.learnLabel;
  $("#label-why").textContent = copy.whyLabel;
  $("#label-mistake").textContent = copy.mistakeLabel;
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (copy[key]) el.textContent = copy[key];
  });
}

function renderHud() {
  const { level, currentXp, xpPerLevel, rank } = getLevelInfo(state.xp);
  $("#hud-level").textContent = `Lv. ${level}`;
  $("#hud-xp-text").textContent = `${currentXp} / ${xpPerLevel} XP`;
  $("#hud-xp-fill").style.width = `${Math.min(100, (currentXp / xpPerLevel) * 100)}%`;
  $("#hud-days").textContent = `${state.completedDays.length}/150`;

  const pct = Math.round((state.completedDays.length / 150) * 100);
  $("#overall-pct").textContent = `${pct}%`;
  const circ = 2 * Math.PI * 52;
  $("#overall-ring").style.strokeDashoffset = circ * (1 - pct / 100);
  $("#hero-rank").textContent = rank;
  const streakNow = activeStreak(state);
  $("#hero-streak").textContent = `${streakNow} 🔥`;
  $("#hud-streak").textContent = streakNow;
  $("#next-day-num").textContent = getNextPlayableDay(state.completedDays);
}

function switchView(viewName) {
  $$(".view").forEach((v) => v.classList.remove("active"));
  $(`#view-${viewName}`).classList.add("active");
  $$(".nav-pill").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
  if (viewName === "map") renderWorldMap();
  if (viewName === "hero") renderHeroAndShop();
}

function renderFilterPills() {
  const wrap = $("#world-filter-pills");
  wrap.innerHTML = `<button class="filter-pill ${activeWorldFilter === "all" ? "active" : ""}" data-world="all" type="button">All 8 Modules</button>`;
  WORLDS.forEach((w) => {
    const btn = document.createElement("button");
    btn.className = `filter-pill ${Number(activeWorldFilter) === w.id ? "active" : ""}`;
    btn.type = "button";
    btn.dataset.world = String(w.id);
    btn.textContent = `${w.emoji} M${w.id}`;
    wrap.appendChild(btn);
  });
}

function renderWorldMap() {
  renderFilterPills();
  const container = $("#worlds-container");
  container.innerHTML = "";
  const doneSet = new Set(state.completedDays);
  const nextDay = getNextPlayableDay(state.completedDays);
  const q = searchQuery.trim().toLowerCase();

  WORLDS.forEach((w) => {
    if (activeWorldFilter !== "all" && Number(activeWorldFilter) !== w.id) return;
    const worldLessons = LESSONS.filter((l) => {
      if (l.world !== w.id) return false;
      if (!q) return true;
      return (
        `day ${l.day}`.includes(q) ||
        t(l.title).toLowerCase().includes(q) ||
        t(l.learn).toLowerCase().includes(q) ||
        t(l.story).toLowerCase().includes(q)
      );
    });
    if (!worldLessons.length) return;

    const totalInWorld = LESSONS.filter((l) => l.world === w.id).length;
    const doneInWorld = LESSONS.filter((l) => l.world === w.id && doneSet.has(l.day)).length;

    const card = document.createElement("article");
    card.className = "world-card";
    card.innerHTML = `
      <div class="world-header">
        <div class="world-title-row">
          <div class="world-icon">${w.emoji}</div>
          <div>
            <h2>${t(w.name)} (Days ${w.range[0]}–${w.range[1]})</h2>
            <p>${t(w.desc)}</p>
          </div>
        </div>
        <div class="world-progress-pill">${doneInWorld} / ${totalInWorld} Complete</div>
      </div>
      <div class="days-grid"></div>
    `;

    const grid = card.querySelector(".days-grid");
    worldLessons.forEach((lesson) => {
      const isDone = doneSet.has(lesson.day);
      const isUnlocked = state.unlockAll || isDone || lesson.day <= nextDay;
      const node = document.createElement("button");
      node.type = "button";
      node.className = `day-node ${isDone ? "completed" : ""} ${lesson.day === nextDay ? "current" : ""} ${lesson.isBoss ? "boss" : ""}`;
      node.disabled = !isUnlocked;

      const statusIcon = isDone ? "✅" : isUnlocked ? (lesson.isBoss ? "📝" : "▶️") : "🔒";
      const typeTag = lesson.isBoss ? "MODULE TEST" : lesson.isMiniProject ? "PROJECT" : "LESSON";
      node.innerHTML = `
        <div class="day-node-top">
          <span>Day ${lesson.day}</span>
          <span>${statusIcon}</span>
        </div>
        <div class="day-node-title">${lesson.emoji} ${t(lesson.title)}</div>
        <div class="day-node-meta">
          <span>${typeTag}</span>
          <span>+${lesson.xp} XP</span>
        </div>
      `;
      node.addEventListener("click", () => {
        SFX.click();
        openLesson(lesson.day);
      });
      grid.appendChild(node);
    });

    container.appendChild(card);
  });
}

function openLesson(day) {
  activeLesson = getLessonByDay(day);
  hintUsedForLesson = false;
  duelIndex = 0;
  selectedOption = null;

  const world = getWorldById(activeLesson.world);
  $("#quest-world-badge").textContent = `${world.emoji} Module ${world.id}`;
  $("#quest-day-badge").textContent = `Day ${activeLesson.day} / 150`;
  $("#quest-mode-badge").textContent = activeLesson.gameType.toUpperCase();
  $("#quest-emoji").textContent = activeLesson.emoji;
  $("#quest-title").textContent = `Day ${activeLesson.day}: ${t(activeLesson.title)}`;
  $("#quest-xp").textContent = activeLesson.xp;
  $("#quest-analogy").textContent = t(ANALOGIES[activeLesson.day]);
  $("#quest-story").textContent = t(activeLesson.story);
  $("#quest-learn").textContent = t(activeLesson.learn);
  $("#quest-why").textContent = t(activeLesson.why);
  $("#quest-mistake").textContent = t(activeLesson.mistake);
  $("#quest-hint-text").textContent = activeLesson.hint;
  $("#hint-box").classList.add("hidden");

  $("#battle-feedback").classList.add("hidden");

  renderChallengeBody();
  switchView("quest");
}

function renderChallengeBody() {
  const arena = $("#arena-body");
  const runBtn = $("#btn-run-code");
  const submitBtn = $("#btn-submit-quest");
  const ch = activeLesson.challenge;
  arena.innerHTML = "";

  if (activeLesson.gameType === "live-web") {
    $("#challenge-prompt").textContent = ch.prompt;
    runBtn.classList.remove("hidden");
    submitBtn.textContent = "✅ Check my answer";
    arena.innerHTML = `
      <div class="split-arena">
        <textarea id="quest-editor" class="code-area" spellcheck="false" aria-label="HTML CSS JS Code Editor"></textarea>
        <div>
          <iframe id="quest-iframe" class="live-iframe" sandbox="allow-scripts" title="Live Quest Preview"></iframe>
        </div>
      </div>
    `;
    const ed = $("#quest-editor");
    ed.value = ch.starter;
    enableTabKey(ed);
    renderLiveIframe($("#quest-iframe"), ed.value, false);
  } else if (activeLesson.gameType === "js-runner" || activeLesson.gameType === "bug-hunter") {
    $("#challenge-prompt").textContent = ch.prompt;
    runBtn.classList.add("hidden");
    submitBtn.textContent = activeLesson.gameType === "bug-hunter" ? "🩹 Squash Bug!" : "🧪 Run Tests & Attack!";
    arena.innerHTML = `
      <textarea id="quest-editor" class="code-area" spellcheck="false" aria-label="Code Editor"></textarea>
      <div id="quest-console" class="console-box">Test console ready. Edit code above and click battle!</div>
    `;
    const ed = $("#quest-editor");
    ed.value = ch.starter;
    enableTabKey(ed);
  } else if (activeLesson.gameType === "block-builder") {
    $("#challenge-prompt").textContent = ch.prompt;
    runBtn.classList.add("hidden");
    submitBtn.textContent = "🧱 Verify Order & Attack!";
    placedBlocks = [];
    const pool = [...ch.blocks, ...(ch.distractors || [])].map((text, idx) => ({ id: idx, text }));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    availableBlocks = pool;
    renderBlockBuilder();
  } else if (activeLesson.gameType === "architect-duel") {
    const qObj = ch.questions[duelIndex];
    $("#challenge-prompt").textContent = `Question ${duelIndex + 1} of ${ch.questions.length}`;
    runBtn.classList.add("hidden");
    submitBtn.textContent = "✅ Check my answer";
    selectedOption = null;
    arena.innerHTML = `
      <div class="duel-card">
        <div class="duel-q">${qObj.q}</div>
        <div class="duel-options">
          ${qObj.options
            .map(
              (opt, idx) =>
                `<button class="duel-opt" data-idx="${idx}" type="button">${String.fromCharCode(65 + idx)}. ${opt}</button>`
            )
            .join("")}
        </div>
      </div>
    `;
    $$(".duel-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        SFX.click();
        selectedOption = Number(btn.dataset.idx);
        $$(".duel-opt").forEach((b) => b.classList.toggle("selected", b === btn));
      });
    });
  }
}

function renderBlockBuilder() {
  const arena = $("#arena-body");
  arena.innerHTML = `
    <p class="muted" style="margin:0 0 6px;">Tap blocks below in the right order to build the solution:</p>
    <div id="dropzone" class="blocks-dropzone" aria-label="Selected code blocks"></div>
    <p class="muted" style="margin:0 0 6px;">Available Blocks (watch out for traps!):</p>
    <div id="tray" class="blocks-tray" aria-label="Available code blocks"></div>
  `;
  const dz = $("#dropzone");
  const tray = $("#tray");

  if (!placedBlocks.length) {
    dz.innerHTML = `<span class="muted">Tap blocks below to place them here...</span>`;
  } else {
    placedBlocks.forEach((b) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "code-chip placed";
      chip.textContent = b.text;
      chip.addEventListener("click", () => {
        SFX.click();
        placedBlocks = placedBlocks.filter((x) => x.id !== b.id);
        availableBlocks.push(b);
        renderBlockBuilder();
      });
      dz.appendChild(chip);
    });
  }

  availableBlocks.forEach((b) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "code-chip";
    chip.textContent = b.text;
    chip.addEventListener("click", () => {
      SFX.click();
      availableBlocks = availableBlocks.filter((x) => x.id !== b.id);
      placedBlocks.push(b);
      renderBlockBuilder();
    });
    tray.appendChild(chip);
  });
}

function showBattleFeedback(ok, msg) {
  const fb = $("#battle-feedback");
  fb.classList.remove("hidden", "ok", "err");
  fb.classList.add(ok ? "ok" : "err");
  fb.textContent = msg;
}

function handleFail(msg) {
  showBattleFeedback(false, `${msg} Koi baat nahi, hint dekho aur phir se try karo.`);
}

function completeActiveLesson() {
  const alreadyDone = state.completedDays.includes(activeLesson.day);
  const earnedXp = alreadyDone ? Math.round(activeLesson.xp * 0.25) : activeLesson.xp;

  state.xp += earnedXp;
  recordPlay(state);
  if (!alreadyDone) {
    state.completedDays.push(activeLesson.day);
    state.completedDays.sort((a, b) => a - b);
  }
  saveState(state);
  renderHud();

  $("#win-xp").textContent = earnedXp;
  $("#victory-title").textContent = activeLesson.day === 150 ? "🏆 COURSE COMPLETE!" : "🎉 Lesson Complete!";
  $("#victory-msg").textContent =
    activeLesson.day === 150
      ? "Badhai ho! Aapne Day 150 poora kiya. Progress tab mein apna Certificate dekho."
      : `Lesson poora hua. Progress: ${state.completedDays.length}/150. Aaj ke lessons: ${state.todayCount} | Streak: ${state.streak} 🔥 (streak din mein ek hi baar judti hai, jitne chahe lessons karo)`;

  const nextBtn = $("#btn-modal-next");
  nextBtn.textContent = activeLesson.day >= 150 ? "🏅 View Certificate" : `Next: Day ${activeLesson.day + 1} ➡️`;
  $("#victory-modal").classList.remove("hidden");
  launchConfetti();
}

async function handleBattleSubmit() {
  const ch = activeLesson.challenge;

  if (activeLesson.gameType === "live-web") {
    const code = $("#quest-editor").value;
    const res = await checkLiveWeb($("#quest-iframe"), code, ch.check);
    if (res.ok) {
      showBattleFeedback(true, res.msg || "Awesome! Preview passed!");
      completeActiveLesson();
    } else {
      handleFail(res.msg || "Preview didn't pass the check yet.");
    }
  } else if (activeLesson.gameType === "js-runner") {
    const code = $("#quest-editor").value;
    const res = await runJsTests(code, ch.tests);
    const box = $("#quest-console");
    if (res.error) {
      box.textContent = `❌ Error: ${res.error}`;
      handleFail(`Code error: ${res.error}`);
      return;
    }
    const lines = res.results.map((r) => `${r.pass ? "✅" : "❌"} ${r.label}`);
    if (res.logs.length) lines.push("Logs:\n" + res.logs.join("\n"));
    box.textContent = lines.join("\n");
    if (res.ok) {
      showBattleFeedback(true, "All unit tests passed!");
      completeActiveLesson();
    } else {
      handleFail("Some tests failed — check the console output!");
    }
  } else if (activeLesson.gameType === "bug-hunter") {
    const code = $("#quest-editor").value;
    const res = await runBugHunter(code, ch.verify);
    $("#quest-console").textContent = (res.ok ? "✅ " : "❌ ") + res.msg;
    if (res.ok) {
      showBattleFeedback(true, res.msg);
      completeActiveLesson();
    } else {
      handleFail(res.msg);
    }
  } else if (activeLesson.gameType === "block-builder") {
    const userOrder = placedBlocks.map((b) => b.text);
    const exactMatch =
      userOrder.length === ch.blocks.length && userOrder.every((txt, i) => txt === ch.blocks[i]);
    if (exactMatch) {
      showBattleFeedback(true, "Blocks snapped cleanly!");
      completeActiveLesson();
    } else {
      handleFail("Block order isn't right yet (or a trap block snuck in). Try again!");
    }
  } else if (activeLesson.gameType === "architect-duel") {
    if (selectedOption === null) {
      showBattleFeedback(false, "Pick an option first!");
      return;
    }
    const qObj = ch.questions[duelIndex];
    if (selectedOption === qObj.answer) {
      duelIndex++;
      if (duelIndex >= ch.questions.length) {
        showBattleFeedback(true, `Sahi! ${qObj.explain}`);
        completeActiveLesson();
      } else {
        showBattleFeedback(true, `Sahi! ${qObj.explain}`);
        renderChallengeBody();
      }
    } else {
      handleFail("Not the safest architecture choice — think about security, users, or tests!");
    }
  }
}

function enableTabKey(textarea) {
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.substring(0, start) + "  " + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 2;
    }
  });
}

// FREE PLAY LAB
function initLab() {
  loadLabTemplate("card");
  $$(".lab-tpl").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.click();
      loadLabTemplate(btn.dataset.tpl);
    });
  });
  $$(".editor-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".editor-tab").forEach((t) => t.classList.toggle("active", t === tab));
      $$(".code-editor").forEach((ed) => ed.classList.toggle("active", ed.id === `lab-code-${tab.dataset.lang}`));
    });
  });
  $("#btn-lab-run").addEventListener("click", () => {
    SFX.click();
    runLabPreview();
  });
  enableTabKey($("#lab-code-html"));
  enableTabKey($("#lab-code-css"));
  enableTabKey($("#lab-code-js"));
}

function loadLabTemplate(key) {
  const tpl = LAB_TEMPLATES[key] || LAB_TEMPLATES.card;
  $("#lab-code-html").value = tpl.html;
  $("#lab-code-css").value = tpl.css;
  $("#lab-code-js").value = tpl.js;
  runLabPreview();
}

function runLabPreview() {
  $("#lab-console").textContent = "Console ready...";
  renderLiveIframe(
    $("#lab-preview"),
    $("#lab-code-html").value,
    true,
    $("#lab-code-css").value,
    $("#lab-code-js").value
  );
}

// PROGRESS & CERTIFICATE
function renderHeroAndShop() {
  const doneSet = new Set(state.completedDays);
  const badgesGrid = $("#badges-grid");
  badgesGrid.innerHTML = "";
  WORLDS.forEach((w) => {
    const worldDays = LESSONS.filter((l) => l.world === w.id);
    const cleared = worldDays.every((l) => doneSet.has(l.day));
    const doneCount = worldDays.filter((l) => doneSet.has(l.day)).length;
    const item = document.createElement("div");
    item.className = `badge-item ${cleared ? "" : "locked"}`;
    item.innerHTML = `<div style="font-size:1.7rem">${w.badge.emoji}</div><strong>${w.badge.name}</strong><div class="muted" style="font-size:0.8rem">${doneCount}/${worldDays.length} lessons</div>`;
    badgesGrid.appendChild(item);
  });

}

function openCertificate() {
  const { level, rank } = getLevelInfo(state.xp);
  $("#cert-name-input").value = state.heroName || "Aapka Naam";
  $("#cert-days-done").textContent = state.completedDays.length;
  $("#cert-level").textContent = level;
  $("#cert-rank").textContent = rank;
  $("#cert-modal").classList.remove("hidden");
}

function bindEvents() {
  $$(".nav-pill").forEach((btn) =>
    btn.addEventListener("click", () => {
      SFX.click();
      switchView(btn.dataset.view);
    })
  );
  $("#btn-home").addEventListener("click", () => switchView("map"));
  $("#btn-back-map").addEventListener("click", () => switchView("map"));
  $("#btn-open-lab").addEventListener("click", () => switchView("sandbox"));
  $("#btn-continue-quest").addEventListener("click", () => {
    SFX.click();
    openLesson(getNextPlayableDay(state.completedDays));
  });

  $("#btn-lang").addEventListener("click", () => {
    state.lang = state.lang === "hi" ? "en" : "hi";
    saveState(state);
    applyThemeAndPrefs();
    renderWorldMap();
    if (activeLesson && $("#view-quest").classList.contains("active")) {
      openLesson(activeLesson.day);
    }
  });

  $("#btn-unlock-all").addEventListener("click", () => {
    state.unlockAll = !state.unlockAll;
    saveState(state);
    applyThemeAndPrefs();
    renderWorldMap();
  });

  $("#quest-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderWorldMap();
  });

  $("#world-filter-pills").addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    activeWorldFilter = pill.dataset.world;
    renderWorldMap();
  });

  $("#btn-run-code").addEventListener("click", () => {
    SFX.click();
    renderLiveIframe($("#quest-iframe"), $("#quest-editor").value, false);
  });

  $("#btn-reset-challenge").addEventListener("click", () => {
    SFX.click();
    duelIndex = 0;
    $("#battle-feedback").classList.add("hidden");
    renderChallengeBody();
  });

  $("#btn-submit-quest").addEventListener("click", handleBattleSubmit);

  $("#btn-use-hint").addEventListener("click", () => {
    hintUsedForLesson = true;
    $("#hint-box").classList.remove("hidden");
  });

  $("#btn-modal-map").addEventListener("click", () => {
    $("#victory-modal").classList.add("hidden");
    switchView("map");
  });

  $("#btn-modal-next").addEventListener("click", () => {
    $("#victory-modal").classList.add("hidden");
    if (activeLesson.day >= 150) {
      switchView("hero");
      openCertificate();
    } else {
      openLesson(activeLesson.day + 1);
    }
  });

  $("#btn-view-cert").addEventListener("click", openCertificate);
  $("#btn-close-cert").addEventListener("click", () => $("#cert-modal").classList.add("hidden"));
  $("#btn-print-cert").addEventListener("click", () => window.print());
  $("#cert-name-input").addEventListener("input", (e) => {
    state.heroName = e.target.value;
    saveState(state);
  });
}

applyThemeAndPrefs();
renderHud();
renderWorldMap();
initLab();
bindEvents();
