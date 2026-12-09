export const WORLDS = [
  {
    id: 1,
    range: [1, 20],
    emoji: "🌱",
    name: { en: "World 1: Web Foundations Village", hi: "World 1: Web Foundations Gaon" },
    desc: {
      en: "HTML5, CSS3, Flexbox, Grid, Responsive UI & JavaScript basics + Portfolio, TaskFlow & WeatherNow.",
      hi: "HTML5, CSS3, Flexbox, Grid, Responsive Design aur JavaScript ki buniyad + Portfolio, TaskFlow & WeatherNow.",
    },
    badge: { id: "w1", emoji: "🧱", name: "Web Architect" },
  },
  {
    id: 2,
    range: [21, 28],
    emoji: "🛠️",
    name: { en: "World 2: Pro Dev Forge", hi: "World 2: Pro Dev Karkhana" },
    desc: {
      en: "Git, GitHub, VS Code, AI Coding Tools, Chrome DevTools, Performance & Live Deploy.",
      hi: "Git, GitHub, VS Code, AI tools, Chrome DevTools, Performance aur apni pehli site deploy karna.",
    },
    badge: { id: "w2", emoji: "🔧", name: "Git & Tools Smith" },
  },
  {
    id: 3,
    range: [29, 51],
    emoji: "⚛️",
    name: { en: "World 3: React & Next.js Citadel", hi: "World 3: React & Next.js Qila" },
    desc: {
      en: "React, Tailwind CSS, TypeScript, Zustand, TanStack Query, Next.js + MovieHub, Dashboard & DevBlog.",
      hi: "React, Tailwind, TypeScript, Zustand, TanStack Query, Next.js + MovieHub, Dashboard & DevBlog projects.",
    },
    badge: { id: "w3", emoji: "⚡", name: "Frontend Wizard" },
  },
  {
    id: 4,
    range: [52, 65],
    emoji: "🗄️",
    name: { en: "World 4: Backend & DB Dungeon", hi: "World 4: Backend & Database Gufa" },
    desc: {
      en: "Node.js, Express, REST, JWT Auth, PostgreSQL, Prisma, SQL, MongoDB, Redis, Vitest + TaskHub Backend.",
      hi: "Node.js, Express, REST API, Bcrypt+JWT, PostgreSQL, Prisma, MongoDB, Redis, Testing + TaskHub Backend.",
    },
    badge: { id: "w4", emoji: "🛡️", name: "Data Guardian" },
  },
  {
    id: 5,
    range: [66, 74],
    emoji: "🐳",
    name: { en: "World 5: Cloud, Security & Payments", hi: "World 5: Cloud, Security & Payments" },
    desc: {
      en: "OWASP Security, Docker, CI/CD, Cloud Deploy, System Design, Playwright, Auth.js & Stripe.",
      hi: "OWASP Security, Performance, Docker, CI/CD, Cloud Deploy, System Design, RTL+Playwright, Auth.js & Stripe.",
    },
    badge: { id: "w5", emoji: "☁️", name: "Cloud Defender" },
  },
  {
    id: 6,
    range: [75, 105],
    emoji: "🏭",
    name: { en: "World 6: SaaS Factory & Launch Peak", hi: "World 6: SaaS Factory & Launch" },
    desc: {
      en: "Multi-tenant SaaS, Billing, Admin Panel, Scaling, AI, PWA, A11y, Outreach & Proposals.",
      hi: "SaaS Architecture, Subscriptions, Teams, Scaling, Microservices, AI, PWA, Freelancing aur Client Outreach.",
    },
    badge: { id: "w6", emoji: "🚀", name: "SaaS Builder" },
  },
  {
    id: 7,
    range: [106, 139],
    emoji: "💼",
    name: { en: "World 7: Freelance, Growth & DSA Arena", hi: "World 7: Freelance, Growth & DSA" },
    desc: {
      en: "Retainers, Pricing, Referrals, Client Tracker, Uptime Monitor, DSA, Observability, Privacy & Validation.",
      hi: "Retainers, Pricing, Referrals, Mini Projects, Mock Interviews, DSA, Security Re-check aur Startup Validation.",
    },
    badge: { id: "w7", emoji: "💎", name: "Indie Hacker" },
  },
  {
    id: 8,
    range: [140, 150],
    emoji: "👑",
    name: { en: "World 8: Grandmaster Capstone & Final Exam", hi: "World 8: Final Review & Exam" },
    desc: {
      en: "Skill Scorecard, Debugging, Rollback, Playwright E2E, 6-Month Plan, Day 149 Final Exam & Day 150 Graduation!",
      hi: "Skill Scorecard, Debugging, Rollback, E2E Test, 6-Mahine ka Plan, Day 149 Final Exam aur Day 150 Celebration!",
    },
    badge: { id: "w8", emoji: "👑", name: "Full-Stack Grandmaster" },
  },
];

export const HERO_AVATARS = [
  { id: "wizard", emoji: "🧙‍♂️", name: "Code Wizard", role: "Master of Logic & JavaScript" },
  { id: "ninja", emoji: "🥷", name: "UI Ninja", role: "Fast CSS & React Crafter" },
  { id: "knight", emoji: "🛡️", name: "Backend Knight", role: "Protector of APIs & Databases" },
  { id: "astronaut", emoji: "👩‍🚀", name: "SaaS Pilot", role: "Ships Products to the Cloud" },
];

export const SHOP_ITEMS = [
  {
    id: "potion",
    type: "consumable",
    emoji: "🧪",
    name: "Hint Potion",
    desc: "Adds +1 Mentor Hint for tough bug battles.",
    price: 30,
  },
  {
    id: "theme-cyber",
    type: "theme",
    themeKey: "cyber",
    emoji: "🌆",
    name: "Cyber Neon Theme",
    desc: "Unlock futuristic pink & cyan arcade colors.",
    price: 80,
  },
  {
    id: "theme-forest",
    type: "theme",
    themeKey: "forest",
    emoji: "🌲",
    name: "Emerald Forest Theme",
    desc: "Calm emerald green coding sanctuary.",
    price: 80,
  },
  {
    id: "theme-sunny",
    type: "theme",
    themeKey: "sunny",
    emoji: "☀️",
    name: "Sunny Studio Theme",
    desc: "Bright daylight theme for daytime study.",
    price: 60,
  },
];

export const LAB_TEMPLATES = {
  card: {
    html: `<div class="hero-card">\n  <div class="avatar">🚀</div>\n  <h1>Dev Hero</h1>\n  <p>Building the web step by step!</p>\n  <button id="waveBtn">Say Hello 👋</button>\n</div>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 90vh;\n  background: #eef2ff;\n}\n.hero-card {\n  background: white;\n  padding: 24px;\n  border-radius: 18px;\n  text-align: center;\n  box-shadow: 0 12px 28px rgba(79,70,229,0.18);\n}\n.avatar { font-size: 48px; }\nbutton {\n  background: #4f46e5;\n  color: white;\n  border: 0;\n  padding: 10px 18px;\n  border-radius: 10px;\n  cursor: pointer;\n  font-weight: bold;\n}`,
    js: `document.getElementById("waveBtn").addEventListener("click", () => {\n  console.log("Hello Full-Stack World!");\n  alert("Namaste Developer! 🚀");\n});`,
  },
  counter: {
    html: `<div class="game">\n  <h2>🪙 Coin Clicker</h2>\n  <p id="score">Coins: 0</p>\n  <button id="tapBtn">Collect Coin! +1</button>\n</div>`,
    css: `body { font-family: system-ui; text-align: center; padding: 30px; background: #0f172a; color: #f8fafc; }\nbutton { font-size: 18px; padding: 12px 22px; border-radius: 12px; border: 0; background: #f59e0b; color: #111; font-weight: 800; cursor: pointer; }`,
    js: `let coins = 0;\ndocument.getElementById("tapBtn").onclick = () => {\n  coins += 1;\n  document.getElementById("score").textContent = "Coins: " + coins;\n  console.log("Total coins:", coins);\n};`,
  },
  todo: {
    html: `<h2>✅ Mini TaskFlow</h2>\n<input id="taskIn" placeholder="New task..." />\n<button id="addBtn">Add</button>\n<ul id="list"></ul>`,
    css: `body { font-family: system-ui; padding: 20px; }\ninput, button { padding: 8px 12px; border-radius: 8px; border: 1px solid #cbd5e1; }\nbutton { background: #10b981; color: white; border: 0; font-weight: bold; }`,
    js: `const input = document.getElementById("taskIn");\nconst list = document.getElementById("list");\ndocument.getElementById("addBtn").onclick = () => {\n  if (!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  list.appendChild(li);\n  input.value = "";\n};`,
  },
};
