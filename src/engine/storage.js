const STORAGE_KEY = "devquest_150_save_v1";

const DEFAULT_STATE = {
  xp: 0,
  coins: 60,
  potions: 3,
  streak: 0,
  bestStreak: 0,
  lastPlayDate: null,
  todayCount: 0,
  avatar: "wizard",
  theme: "arcade",
  ownedThemes: ["arcade"],
  lang: "hi",
  sound: true,
  unlockAll: false,
  completedDays: [],
  heroName: "Full-Stack Hero",
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLevelInfo(xp) {
  const xpPerLevel = 250;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const currentXp = xp % xpPerLevel;
  const ranks = [
    [1, "Code Explorer"],
    [5, "HTML/CSS Apprentice"],
    [12, "React Crafter"],
    [20, "Backend Knight"],
    [30, "Cloud Defender"],
    [40, "SaaS Founder"],
    [55, "Full-Stack Grandmaster"],
  ];
  let rank = ranks[0][1];
  for (const [minLv, title] of ranks) {
    if (level >= minLv) rank = title;
  }
  return { level, currentXp, xpPerLevel, rank };
}

export function getNextPlayableDay(completedDays) {
  const done = new Set(completedDays);
  for (let d = 1; d <= 150; d++) {
    if (!done.has(d)) return d;
  }
  return 150;
}

// ---- Daily streak (local date, YYYY-MM-DD) ----
export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function daysBetween(a, b) {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

// Streak jo abhi screen par dikhna chahiye: aaj ya kal khela ho to bacha hai, warna 0.
export function activeStreak(state, now = new Date()) {
  if (!state.lastPlayDate || !state.streak) return 0;
  const gap = daysBetween(state.lastPlayDate, dateKey(now));
  return gap <= 1 && gap >= 0 ? state.streak : 0;
}

// Jab koi din poora ho: streak aage badhao (din me ek hi baar).
export function recordPlay(state, now = new Date()) {
  const today = dateKey(now);
  if (state.lastPlayDate === today) {
    state.todayCount = (state.todayCount || 0) + 1;
    return state;
  }
  state.todayCount = 1;
  const gap = state.lastPlayDate ? daysBetween(state.lastPlayDate, today) : null;
  state.streak = gap === 1 ? (state.streak || 0) + 1 : 1;
  state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
  state.lastPlayDate = today;
  return state;
}
