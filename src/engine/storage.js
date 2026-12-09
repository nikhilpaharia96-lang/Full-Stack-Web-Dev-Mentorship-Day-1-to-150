const STORAGE_KEY = "devquest_150_save_v1";

const DEFAULT_STATE = {
  xp: 0,
  coins: 60,
  potions: 3,
  streak: 1,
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
