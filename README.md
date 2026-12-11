# DevQuest 150: Full-Stack Web Development Course

Ek interactive 150-din ka RPG-style coding roadmap. Beginners khel kar HTML, CSS, JavaScript, React, Node, databases, security, deploy aur freelancing seekh sakte hain.

> Ye ek seekhne ka practice tool hai. Isse job, income ya success ki guarantee nahi milti.

## Features

- **8 worlds, 150 din:** HTML/CSS/JS, Git/DevTools, React/Next.js, Node/Express/databases, security/Docker/CI-CD, SaaS aur freelancing, DSA, final exam
- **5 practice types:** Live Web Forge (iframe preview), Code Block Builder, Bug Hunter, JS Unit Test Runner, Architect Duel
- **Hinglish aur English** toggle, aur Explore Mode (saare din unlock)
- **Progress:** XP, levels, coins, hint potions, themes, certificate
- Progress browser ke `localStorage` mein save hoti hai (koi account ya server nahi)

## Chalao

Node.js 20+ chahiye.

```bash
npm start
# http://127.0.0.1:4150
```

`PORT` aur `HOST` environment variables se badal sakte ho.

## Tests

```bash
npm test
```

- `tests/data.test.mjs`: 150 din bina gap ke, har lesson mein English aur Hinglish text, test expressions syntax-valid
- `tests/server.test.mjs`: sirf public files milti hain, `.git` aur `server.mjs` nahi

## Folder structure

```
index.html, styles.css   UI
server.mjs               chhota local static server
src/app.js               course logic aur screens
src/data/                worlds aur 150 lessons
src/engine/              sandbox, storage, sound
tests/                   node:test tests
```

## Security notes

- Live Web Forge ke iframes `sandbox="allow-scripts"` ke saath chalte hain aur parent sirf apne preview iframes ke `postMessage` events accept karta hai.
- JS Runner aur JS Bug Hunter user ka code ek isolated **Web Worker** mein chalate hain (2.5s timeout ke saath) — isse user code ko `localStorage`/DOM nahi milta aur infinite loop page ko freeze nahi karta. HTML Bug Hunter checks sirf `DOMParser` / string rules se inert markup verify karte hain.
- `server.mjs` local use ke liye hai (sirf `index.html`, `styles.css`, aur `src/` serve karta hai). Production ke liye static hosting (`cf deploy ./dist`) use karo.

## Naya lesson jodna

`src/data/lessons-*.js` mein naya object jodo (`day`, `world`, `title`, `story`, `learn`, `why`, `mistake`, `gameType`, `challenge`) aur `npm test` chalao.

## Deploy (Cloudflare Workers Builds)

`main` par push karte hi Cloudflare apne aap deploy karta hai.

- Build command: `mkdir -p dist && cp -r index.html styles.css src dist/`
- Deploy command: `npx wrangler deploy --assets ./dist --name devquest-150 --compatibility-date 2026-12-01`
