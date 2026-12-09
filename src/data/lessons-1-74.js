export const LESSONS_1_74 = [
  // ================= WORLD 1: WEB FOUNDATIONS VILLAGE (DAYS 1-20) =================
  {
    day: 1, world: 1, emoji: "🦴", xp: 100, coins: 25,
    title: { en: "HTML5 Foundations: The Website Skeleton", hi: "HTML5 Foundations: Website ka Skeleton" },
    story: {
      en: "Every big site like Google or Airbnb starts as a skeleton made of HTML tags before adding colors or superpowers!",
      hi: "Google, Airbnb ya Stripe — har website sabse pehle HTML ke skeleton se banti hai, bilkul insaan ki haddiyon ki tarah!"
    },
    learn: { en: "Semantic tags: <h1>, <p>, <button>, <main>", hi: "<h1> heading, <p> paragraph, <button> aur semantic tags." },
    why: { en: "Browsers and screen readers need clean HTML structure to understand your page.", hi: "Browser aur screen reader ko samajhne ke liye saaf HTML structure zaroori hai." },
    mistake: { en: "Using <div> for everything instead of <main>, <h1>, <button>.", hi: "Har jagah <div> use karna aur heading hierarchy bhool jana." },
    hint: "Add an <h1> tag with your name and a <button> inside the HTML!",
    monster: { sprite: "💀", name: "Tagless Skeleton" },
    gameType: "live-web",
    challenge: {
      prompt: "Build your first webpage skeleton: add an <h1> title and a <button>!",
      starter: `<main>\n  <!-- Add your <h1> and <button> below -->\n  <p>Welcome to my first website!</p>\n</main>`,
      check: `const h1 = doc.querySelector("h1"); const btn = doc.querySelector("button"); return h1 && h1.textContent.trim().length > 0 && btn ? { ok: true, msg: "Skeleton ready! <h1> and <button> detected!" } : { ok: false, msg: "Add both an <h1> heading and a <button>!" };`
    }
  },
  {
    day: 2, world: 1, emoji: "🔗", xp: 100, coins: 25,
    title: { en: "HTML Links, Images & Lists", hi: "HTML Links, Images aur Lists" },
    story: {
      en: "A skeleton alone can't travel! Links (<a>) connect pages across the internet like magical portals.",
      hi: "Webpages ko jodne ke liye <a> links portal ki tarah kaam karte hain, aur <img> photos dikhata hai!"
    },
    learn: { en: "<a href>, <img alt>, <ul> / <li> lists", hi: "<a href>, <img alt>, aur <ul>/<li> lists banana." },
    why: { en: "Accessible alt text helps visually impaired users and SEO.", hi: "alt text blind users aur Google SEO dono ke liye zaroori hai." },
    mistake: { en: "Forgetting the alt attribute on <img> tags.", hi: "<img> tag mein alt attribute likhna bhool jana." },
    hint: "Use <a href=\"https://example.com\">Visit</a> and <ul><li>Item</li></ul>.",
    monster: { sprite: "🕸️", name: "Broken Link Spider" },
    gameType: "live-web",
    challenge: {
      prompt: "Create a link <a href=\"...\"> and a bullet list <ul> with at least 2 <li> items!",
      starter: `<h2>My Hero Links</h2>\n<!-- Add <a> and <ul><li>...</li></ul> -->\n`,
      check: `const a = doc.querySelector("a[href]"); const lis = doc.querySelectorAll("ul li"); return a && lis.length >= 2 ? { ok: true, msg: "Portals open! Link + 2 list items found!" } : { ok: false, msg: "Add an <a href='...'> and a <ul> with at least 2 <li> items." };`
    }
  },
  {
    day: 3, world: 1, emoji: "📝", xp: 100, coins: 25,
    title: { en: "HTML Forms & Inputs", hi: "HTML Forms aur User Inputs" },
    story: {
      en: "Login boxes, search bars, and feedback forms all rely on <form>, <label>, and <input>.",
      hi: "Login, search ya contact form — sab <form>, <label> aur <input> se bante hain."
    },
    learn: { en: "<form>, <label for>, <input type>, required", hi: "Proper <label> aur <input type='email'> ke saath forms." },
    why: { en: "Labels make clicking easy on mobile and essential for accessibility.", hi: "Label se mobile par tap karna aasaan hota hai aur accessibility banti hai." },
    mistake: { en: "Using placeholder instead of a real <label>.", hi: "<label> hatakar sirf placeholder par bharosa karna." },
    hint: "Add a <label> and <input type=\"email\" required> inside <form>.",
    monster: { sprite: "📭", name: "Silent Form Ghost" },
    gameType: "live-web",
    challenge: {
      prompt: "Build a signup form with a <label>, an email <input>, and a submit <button>!",
      starter: `<form>\n  <!-- Add label, email input, and submit button -->\n</form>`,
      check: `const form = doc.querySelector("form"); const lbl = form?.querySelector("label"); const inp = form?.querySelector("input[type='email']"); const btn = form?.querySelector("button"); return lbl && inp && btn ? { ok: true, msg: "Awesome accessible form!" } : { ok: false, msg: "Include <label>, <input type='email'>, and <button> inside <form>." };`
    }
  },
  {
    day: 4, world: 1, emoji: "🎨", xp: 110, coins: 25,
    title: { en: "CSS Basics: Colors, Fonts & Selectors", hi: "CSS Basics: Colors, Fonts aur Selectors" },
    story: {
      en: "HTML was the skeleton; CSS is the superhero costume! Paint buttons, change fonts, and style your world.",
      hi: "HTML skeleton tha, ab CSS superhero ki dress hai! Colors aur fonts se site chamkao."
    },
    learn: { en: "Element, .class, #id selectors, color, background, font-size", hi: "Class selector (.), color, background-color aur padding." },
    why: { en: "Good visual hierarchy guides users to the most important buttons.", hi: "Achhe colors aur spacing se user ko sahi button turant dikhta hai." },
    mistake: { en: "Low contrast text (light gray on white background).", hi: "Halka rang aur kam contrast rakhna jisse padhna mushkil ho." },
    hint: "In <style>, set .hero-btn { background: #4f46e5; color: white; padding: 12px; }",
    monster: { sprite: "👻", name: "Boring Gray Blob" },
    gameType: "live-web",
    challenge: {
      prompt: "Style .hero-btn with a background color, white text, and border-radius!",
      starter: `<style>\n  .hero-btn {\n    /* Add background, color, padding, border-radius */\n  }\n</style>\n<button class="hero-btn">Power Up!</button>`,
      check: `const btn = doc.querySelector(".hero-btn"); const cs = win.getComputedStyle(btn); return cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "rgb(239, 239, 239)" && parseFloat(cs.borderRadius) > 0 ? { ok: true, msg: "Costume equipped! Stylish button!" } : { ok: false, msg: "Give .hero-btn a colorful background and border-radius > 0px!" };`
    }
  },
  {
    day: 5, world: 1, emoji: "📦", xp: 110, coins: 25,
    title: { en: "CSS Box Model: Margin, Border, Padding", hi: "CSS Box Model: Margin, Border, Padding" },
    story: {
      en: "Every HTML element lives inside a cardboard box! Padding is bubble-wrap inside; margin is space between boxes.",
      hi: "Har element ek dabba hai: Padding dabbe ke andar ki jagah, aur Margin bahar do dabbon ke beech ki doori!"
    },
    learn: { en: "content, padding, border, margin, box-sizing: border-box", hi: "Padding vs Margin aur box-sizing: border-box ka jaadu." },
    why: { en: "Prevents broken widths and cramped cards across browsers.", hi: "Isse layout tootne se bachta hai aur cards saaf dikhte hain." },
    mistake: { en: "Forgetting box-sizing: border-box so padding swells element width.", hi: "box-sizing: border-box na lagana jisse width badh jati hai." },
    hint: "Give .card padding: 20px and margin: 16px and border: 2px solid #4f46e5;",
    monster: { sprite: "🧱", name: "Cramped Box Golem" },
    gameType: "live-web",
    challenge: {
      prompt: "Give .card at least 16px padding, a visible border, and box-sizing: border-box!",
      starter: `<style>\n  .card {\n    width: 240px;\n    /* Add box-sizing, padding, border */\n  }\n</style>\n<div class="card">Hello Box Model!</div>`,
      check: `const c = doc.querySelector(".card"); const cs = win.getComputedStyle(c); return cs.boxSizing === "border-box" && parseFloat(cs.paddingTop) >= 16 && parseFloat(cs.borderTopWidth) >= 1 ? { ok: true, msg: "Box Model mastered!" } : { ok: false, msg: "Set box-sizing: border-box, padding >= 16px, and a border!" };`
    }
  },
  {
    day: 6, world: 1, emoji: "🤸", xp: 120, coins: 30,
    title: { en: "Flexbox: Aligning Anything in Seconds", hi: "Flexbox: Navbar aur Cards Align Karna" },
    story: {
      en: "Remember how hard centering used to be? Flexbox is your magnetic alignment belt for rows and columns!",
      hi: "Cheezon ko ek line mein barabar rakhna ab aasaan hai — Flexbox ek magnetic belt ki tarah sab align karta hai!"
    },
    learn: { en: "display: flex, justify-content, align-items, gap", hi: "display: flex, justify-content: space-between, align-items: center." },
    why: { en: "90% of navbars, button groups, and card rows use Flexbox.", hi: "Navbars aur button rows banane ka sabse tez tareeka." },
    mistake: { en: "Putting flex properties on child items instead of the parent container.", hi: "justify-content parent ke bajaye child par lagana." },
    hint: "Set .navbar { display: flex; justify-content: space-between; align-items: center; }",
    monster: { sprite: "🌀", name: "Crooked Navbar Gremlin" },
    gameType: "live-web",
    challenge: {
      prompt: "Turn .navbar into a Flexbox row with space-between and centered items!",
      starter: `<style>\n  .navbar {\n    background: #1e293b;\n    color: white;\n    padding: 12px;\n    /* Add Flexbox rules here */\n  }\n</style>\n<nav class="navbar"><strong>Logo</strong><span>Menu</span></nav>`,
      check: `const n = doc.querySelector(".navbar"); const cs = win.getComputedStyle(n); return cs.display === "flex" && cs.justifyContent === "space-between" && cs.alignItems === "center" ? { ok: true, msg: "Navbar snapped into place!" } : { ok: false, msg: "Use display: flex, justify-content: space-between, and align-items: center." };`
    }
  },
  {
    day: 7, world: 1, emoji: "🏁", xp: 130, coins: 35, isMiniProject: true,
    title: { en: "CSS Grid + Mini Project: Hero Gallery", hi: "CSS Grid + Mini Project: Hero Gallery" },
    story: {
      en: "Day 7 Mini Project! Flexbox works in 1D lines; CSS Grid builds 2D game boards and photo galleries effortlessly.",
      hi: "Day 7 Mini Project! Flexbox ek line ke liye hai, CSS Grid poora 2D game board aur gallery banata hai."
    },
    learn: { en: "display: grid, grid-template-columns, repeat(3, 1fr), gap", hi: "display: grid, grid-template-columns aur gap." },
    why: { en: "Dashboards, pricing tables, and bento grids rely on CSS Grid.", hi: "Dashboards aur pricing grids ke liye Grid best hai." },
    mistake: { en: "Hardcoding fixed pixel widths that overflow small screens.", hi: "Fixed pixel width rakhna jo mobile par bahar nikal jaye." },
    hint: "Set .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }",
    monster: { sprite: "📐", name: "Gridlock Sentinel" },
    gameType: "live-web",
    challenge: {
      prompt: "Build a 3-column CSS Grid for .grid with gap: 12px!",
      starter: `<style>\n  .grid { /* Make it a 3-column grid */ }\n  .box { background: #6366f1; color: white; padding: 16px; border-radius: 8px; }\n</style>\n<div class="grid"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div>`,
      check: `const g = doc.querySelector(".grid"); const cs = win.getComputedStyle(g); return cs.display === "grid" && cs.gridTemplateColumns.split(" ").length >= 3 ? { ok: true, msg: "Grid gallery unlocked! +Mini Project clear!" } : { ok: false, msg: "Set display: grid and at least 3 columns in grid-template-columns." };`
    }
  },
  {
    day: 8, world: 1, emoji: "📱", xp: 120, coins: 30,
    title: { en: "Responsive Design & Media Queries", hi: "Responsive Design: Phone aur Laptop Dono Par Fit" },
    story: {
      en: "Most users visit your site on a phone! Media queries morph your layout so nothing gets cut off.",
      hi: "Zyadatar log phone par site kholte hain. Media queries se layout screen ke hisaab se dhal jata hai!"
    },
    learn: { en: "@media (max-width: 600px), relative units (%, rem, clamp)", hi: "@media queries aur mobile-first soch." },
    why: { en: "A non-responsive site loses over half its visitors immediately.", hi: "Agar mobile par site toote to clients aur users turant chhod dete hain." },
    mistake: { en: "Using maximum-scale=1 in viewport meta (blocks zoom accessibility!).", hi: "Viewport mein maximum-scale=1 lagana (zoom band karna galat hai)." },
    hint: "Assemble the mobile-first CSS media query blocks in order.",
    monster: { sprite: "📏", name: "Overflow Kraken" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a valid CSS media query that stacks .cards into 1 column on mobile!",
      blocks: ["@media", "(max-width: 600px) {", ".cards {", "grid-template-columns: 1fr;", "}", "}"],
      distractors: ["@screen", "display: none;"]
    }
  },
  {
    day: 9, world: 1, emoji: "✨", xp: 120, coins: 30,
    title: { en: "CSS Transitions & Animations", hi: "CSS Transitions aur Smooth Animations" },
    story: {
      en: "Make buttons feel alive when hovered or clicked using smooth CSS transitions!",
      hi: "Hover karne par button smoothly bada ho ya glow kare — ye CSS transition ka kamal hai!"
    },
    learn: { en: "transition: transform 0.2s ease, :hover, @keyframes", hi: "transition, :hover aur transform: scale()." },
    why: { en: "Micro-interactions make apps feel fast and joyful.", hi: "Chhote animations se app mehenga aur responsive lagta hai." },
    mistake: { en: "Animating width/left instead of transform/opacity (causes lag).", hi: "transform ke bajaye width animate karna jisse page atak sakta hai." },
    hint: "Add transition: transform 0.2s; on .btn and .btn:hover { transform: scale(1.08); }",
    monster: { sprite: "🗿", name: "Frozen Statue" },
    gameType: "live-web",
    challenge: {
      prompt: "Give .btn a CSS transition and a :hover scale or background change!",
      starter: `<style>\n  .btn { padding: 12px 20px; background: #10b981; color: white; border: 0; border-radius: 10px;\n    /* Add transition here */\n  }\n  /* Add .btn:hover rule */\n</style>\n<button class="btn">Hover Me!</button>`,
      check: `const b = doc.querySelector(".btn"); const cs = win.getComputedStyle(b); const txt = doc.querySelector("style").textContent; return parseFloat(cs.transitionDuration) > 0 && txt.includes(":hover") ? { ok: true, msg: "Silky smooth transition active!" } : { ok: false, msg: "Add transition duration > 0s on .btn and a .btn:hover rule." };`
    }
  },
  {
    day: 10, world: 1, emoji: "🪪", xp: 150, coins: 40, isBoss: true,
    title: { en: "Project 1: Personal Portfolio Hero Page", hi: "Project 1: Apna Portfolio Hero Section" },
    story: {
      en: "World 1 Milestone! Combine semantic HTML + Flexbox + styling to craft your own Developer Portfolio card.",
      hi: "Pehla Milestone Project! HTML + CSS milakar apna khud ka Developer Portfolio card banao."
    },
    learn: { en: "Combining semantic HTML, CSS variables, Flexbox & CTA button", hi: "HTML + CSS + CTA button ko ek real portfolio section mein jodna." },
    why: { en: "Your portfolio is how clients and recruiters discover your skills.", hi: "Portfolio aapki pehli pehchaan hai jo kaam dilati hai." },
    mistake: { en: "Writing vague text like 'I am a coder' instead of who you help.", hi: "Saaf na batana ki aap kiske liye kya bana sakte ho." },
    hint: "Include <h1>, <p>, and a contact <a href='#contact'> or <button> inside .portfolio.",
    monster: { sprite: "🐉", name: "Blank Page Dragon" },
    gameType: "live-web",
    challenge: {
      prompt: "Create your .portfolio card with an <h1> name, a <p> bio, and a CTA <button> or <a>!",
      starter: `<style>\n  .portfolio { padding: 24px; border-radius: 16px; background: #0f172a; color: white; font-family: system-ui; }\n</style>\n<section class="portfolio">\n  <!-- Add your h1, p, and CTA button/link -->\n</section>`,
      check: `const p = doc.querySelector(".portfolio"); return p?.querySelector("h1") && p?.querySelector("p") && (p?.querySelector("button") || p?.querySelector("a")) ? { ok: true, msg: "Portfolio Hero Shipped! Dragon defeated!" } : { ok: false, msg: "Add <h1>, <p>, and a <button> or <a> inside .portfolio!" };`
    }
  },
  {
    day: 11, world: 1, emoji: "🧠", xp: 110, coins: 25,
    title: { en: "JavaScript Variables & Data Types", hi: "JavaScript Variables: const, let aur Types" },
    story: {
      en: "Time to give our website a brain! Variables are labeled jars where JavaScript stores numbers, strings, and booleans.",
      hi: "Ab website ko dimaag dete hain! Variables label lage dabbe hain jahan JS numbers aur text rakhta hai."
    },
    learn: { en: "const vs let, strings, numbers, booleans", hi: "const (fix value) vs let (badalne wali value), string aur number." },
    why: { en: "Using const by default prevents accidental overwrites.", hi: "const default rakhne se galti se value badalne ke bugs rukte hain." },
    mistake: { en: "Using old var or trying to reassign a const variable.", hi: "Purana var use karna ya const ko dubara assign karna." },
    hint: "Change const score = 0 to let score = 0 so it can increase!",
    monster: { sprite: "🐛", name: "Const-Crash Bug" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the TypeError bug! Make playerScore update from 10 to 50.",
      starter: `const playerScore = 10;\nplayerScore = 50;\nfunction getScore() { return playerScore; }`,
      verify: `return typeof getScore === "function" && getScore() === 50;`
    }
  },
  {
    day: 12, world: 1, emoji: "🔀", xp: 110, coins: 25,
    title: { en: "Conditionals & Loops (if/else & for)", hi: "Conditionals aur Loops: Faisle aur Repeat" },
    story: {
      en: "Games check conditions constantly: 'If HP == 0, game over!' Loops repeat tasks without copy-pasting.",
      hi: "Game har second check karta hai: agar HP zero to Game Over! Loops ek kaam 100 baar bina thake karte hain."
    },
    learn: { en: "if / else, === strict equality, for loops", hi: "if/else, === (strict check) aur for loop." },
    why: { en: "Every discount rule, login check, and score tally uses conditionals & loops.", hi: "Har login check, discount aur list calculation isi se chalta hai." },
    mistake: { en: "Using == instead of === (can cause '5' == 5 surprises).", hi: "== use karna jisse '5' aur 5 barabar maan liye jate hain." },
    hint: "Loop from 1 to n and add even numbers (i % 2 === 0) to total.",
    monster: { sprite: "🔁", name: "Infinite Loop Cyclops" },
    gameType: "js-runner",
    challenge: {
      prompt: "Complete sumEvens(n) to return the sum of all even numbers from 1 to n.",
      starter: `function sumEvens(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    // Add i to total if i is even\n  }\n  return total;\n}`,
      tests: [
        { label: "sumEvens(6) === 12", expr: "sumEvens(6) === 12" },
        { label: "sumEvens(1) === 0", expr: "sumEvens(1) === 0" },
        { label: "sumEvens(10) === 30", expr: "sumEvens(10) === 30" }
      ]
    }
  },
  {
    day: 13, world: 1, emoji: "⚙️", xp: 120, coins: 30,
    title: { en: "Functions & Arrow Functions", hi: "Functions: Reusable Code Machines" },
    story: {
      en: "A function is like a juice blender: put fruits (parameters) in, get smoothie (return value) out!",
      hi: "Function ek mixer grinder hai: input (parameters) daalo, aur return se output pao!"
    },
    learn: { en: "function declarations, arrow functions (=>), return", hi: "Parameters, return value aur modern arrow functions (=>)." },
    why: { en: "Avoids duplicating logic across your entire app.", hi: "Ek hi logic baar-baar copy karne se bachata hai." },
    mistake: { en: "Forgetting the return keyword so the function returns undefined.", hi: "return likhna bhool jana jisse undefined milta hai." },
    hint: "Return price - (price * discountPercent / 100).",
    monster: { sprite: "🧃", name: "Undefined Juice Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write applyDiscount(price, percent) returning the discounted price.",
      starter: `const applyDiscount = (price, percent) => {\n  // Return final price after percent discount\n};`,
      tests: [
        { label: "applyDiscount(100, 20) === 80", expr: "applyDiscount(100, 20) === 80" },
        { label: "applyDiscount(500, 10) === 450", expr: "applyDiscount(500, 10) === 450" }
      ]
    }
  },
  {
    day: 14, world: 1, emoji: "📚", xp: 130, coins: 30, isMiniProject: true,
    title: { en: "Arrays, Objects & .map/.filter", hi: "Arrays, Objects aur .map() / .filter()" },
    story: {
      en: "Real apps store lists of users, products, and tasks as Arrays of Objects!",
      hi: "Asli apps mein users, products aur tasks ki list Arrays aur Objects mein rakhi jati hai."
    },
    learn: { en: "Objects { key: val }, .filter(), .map()", hi: "Objects banana aur array par .filter() / .map() chalana." },
    why: { en: "React renders almost every UI list with .map() and searches with .filter().", hi: "React mein lagbhag har list .map() aur search .filter() se banti hai." },
    mistake: { en: "Mutating arrays unexpectedly instead of using .filter/.map.", hi: "Original array ko bina soche badal dena." },
    hint: "return tasks.filter(t => !t.done).map(t => t.title);",
    monster: { sprite: "🧺", name: "Messy Data Gremlin" },
    gameType: "js-runner",
    challenge: {
      prompt: "Return an array of titles for tasks where done is false!",
      starter: `function pendingTitles(tasks) {\n  // Filter !t.done, then map to t.title\n}`,
      tests: [
        { label: "Filters & maps pending tasks", expr: `JSON.stringify(pendingTitles([{title:"HTML",done:true},{title:"CSS",done:false},{title:"JS",done:false}])) === JSON.stringify(["CSS","JS"])` },
        { label: "Handles all done", expr: `JSON.stringify(pendingTitles([{title:"A",done:true}])) === "[]"` }
      ]
    }
  },
  {
    day: 15, world: 1, emoji: "🎮", xp: 130, coins: 35,
    title: { en: "DOM Manipulation & Events", hi: "DOM aur Events: Buttons ko Zinda Karna" },
    story: {
      en: "With the DOM, JavaScript reaches into HTML and changes text, adds items, or reacts to clicks!",
      hi: "DOM ke zariye JavaScript HTML ko pakad kar text badalti hai aur button click par action leti hai!"
    },
    learn: { en: "querySelector, addEventListener, textContent", hi: "querySelector, addEventListener('click') aur safe textContent." },
    why: { en: "Using textContent instead of innerHTML blocks XSS hacker attacks!", hi: "innerHTML ke bajaye textContent use karne se XSS hacking nahi hoti!" },
    mistake: { en: "Using innerHTML with untrusted user text.", hi: "User ke input ko seedha innerHTML mein daalna." },
    hint: "On button click, set document.getElementById('msg').textContent = 'Quest Cleared!';",
    monster: { sprite: "🖱️", name: "Dead Button Golem" },
    gameType: "live-web",
    challenge: {
      prompt: "Make clicking #magicBtn change #msg text to 'Quest Cleared!'",
      starter: `<p id="msg">Waiting...</p>\n<button id="magicBtn">Cast Spell</button>\n<script>\n  // Add click listener to #magicBtn\n</script>`,
      check: `doc.getElementById("magicBtn").click(); const txt = doc.getElementById("msg").textContent; return txt.includes("Quest Cleared") ? { ok: true, msg: "Button spell worked! DOM mastered!" } : { ok: false, msg: "Clicking #magicBtn should set #msg text to 'Quest Cleared!'." };`
    }
  },
  {
    day: 16, world: 1, emoji: "✅", xp: 150, coins: 40, isBoss: true,
    title: { en: "Project 2: TaskFlow Todo App", hi: "Project 2: TaskFlow Todo App" },
    story: {
      en: "Build TaskFlow! Type a task, click Add, and see it appear safely inside the <ul> list.",
      hi: "TaskFlow Todo App banao: input mein task likho, Add dabao, aur list mein safe tareeke se dikhao!"
    },
    learn: { en: "Input reading, createElement, appendChild, empty check", hi: "Input padhna, naya <li> banana aur khali input rokna." },
    why: { en: "Every CRUD app starts with Create + Read in the UI.", hi: "Har bada app Create aur Read se hi shuru hota hai." },
    mistake: { en: "Allowing blank empty tasks to be added on click.", hi: "Khali space wale blank tasks add hone dena." },
    hint: "Use const li = document.createElement('li'); li.textContent = val; list.appendChild(li);",
    monster: { sprite: "📋", name: "Forgetful Boss" },
    gameType: "live-web",
    challenge: {
      prompt: "Wire #addBtn so typing into #todoIn and clicking Add appends a <li> to #todoList!",
      starter: `<input id="todoIn" placeholder="Task..." />\n<button id="addBtn">Add</button>\n<ul id="todoList"></ul>\n<script>\n  document.getElementById("addBtn").onclick = () => {\n    // Read #todoIn.value, skip if empty, append <li> to #todoList\n  };\n</script>`,
      check: `const inp = doc.getElementById("todoIn"); inp.value = "Learn JS"; doc.getElementById("addBtn").click(); const items = doc.querySelectorAll("#todoList li"); return items.length >= 1 && items[0].textContent.includes("Learn JS") ? { ok: true, msg: "TaskFlow Todo App is alive!" } : { ok: false, msg: "Clicking #addBtn with 'Learn JS' should add an <li> containing 'Learn JS'." };`
    }
  },
  {
    day: 17, world: 1, emoji: "🎁", xp: 120, coins: 30,
    title: { en: "ES6+ Superpowers: Destructuring & Spread", hi: "ES6+ Superpowers: Destructuring aur Spread" },
    story: {
      en: "Unpack object properties in one line and clone objects cleanly using ...spread!",
      hi: "Ek hi line mein object se values nikalna (destructuring) aur ...spread se naya object banana!"
    },
    learn: { en: "const { name } = user, template literals `Hi ${name}`, ...spread", hi: "Destructuring, template strings aur ...spread operator." },
    why: { en: "Modern React & Node codebases use destructuring everywhere.", hi: "Modern React aur Node.js mein har file mein ye milta hai." },
    mistake: { en: "Mutating state objects directly instead of spreading {...state, updated}.", hi: "Purane object ko seedha badalna instead of {...obj} copy banana." },
    hint: "Return { ...user, role: 'pro' };",
    monster: { sprite: "🪄", name: "Boilerplate Troll" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write promoteUser(user) returning a NEW object with role: 'pro' without mutating input!",
      starter: `function promoteUser(user) {\n  // Return a new object with all properties of user + role: "pro"\n}`,
      tests: [
        { label: "Adds role pro", expr: `promoteUser({ name: "Asha", role: "free" }).role === "pro"` },
        { label: "Does not mutate original", expr: `(() => { const u = { name: "Sam", role: "free" }; promoteUser(u); return u.role === "free"; })()` }
      ]
    }
  },
  {
    day: 18, world: 1, emoji: "⏳", xp: 125, coins: 30,
    title: { en: "Promises & Async/Await", hi: "Promises aur Async/Await: Intezar ka Jaadu" },
    story: {
      en: "Ordering pizza takes time! JavaScript uses Promises and async/await so the page doesn't freeze while waiting.",
      hi: "Pizza aane mein time lagta hai, par tab tak aap baaki kaam karte ho! JS mein Promises aur async/await yahi karte hain."
    },
    learn: { en: "async function, await, Promise.resolve", hi: "async/await se asynchronous code ko seedha padhna." },
    why: { en: "Every API call and database query is asynchronous.", hi: "Har API call aur database query async hoti hai." },
    mistake: { en: "Forgetting await and getting [object Promise] instead of data.", hi: "await bhool jana aur data ki jagah Promise object milna." },
    hint: "Add the missing await before getSecretCode().",
    monster: { sprite: "🐢", name: "Promise-Pending Snail" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the bug so loadHero() returns 'HERO-99' instead of a Promise!",
      starter: `function getSecretCode() { return Promise.resolve("HERO-99"); }\nasync function loadHero() {\n  const code = getSecretCode();\n  return code;\n}`,
      verify: `return loadHero().then(v => v === "HERO-99");`
    }
  },
  {
    day: 19, world: 1, emoji: "🌐", xp: 130, coins: 35,
    title: { en: "Fetch API & Error Handling (try/catch)", hi: "Fetch API aur try/catch Error Handling" },
    story: {
      en: "Servers can go down! Always wrap network calls in try/catch and check response.ok.",
      hi: "Internet ya server kabhi bhi band ho sakta hai! Isliye fetch mein hamesha res.ok aur try/catch lagate hain."
    },
    learn: { en: "fetch(), res.ok check, try { ... } catch (err) { ... }", hi: "res.ok check karna aur try/catch se crash rokna." },
    why: { en: "fetch() does NOT throw on 404 or 500 — you must check res.ok!", hi: "fetch() 404/500 par khud error nahi deta, isliye res.ok check zaroori hai!" },
    mistake: { en: "Calling res.json() when res.ok is false.", hi: "res.ok check kiye bina res.json() chala dena." },
    hint: "Put blocks in try -> fetch -> !res.ok throw -> return json -> catch order.",
    monster: { sprite: "📡", name: "404 Phantom" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a safe async fetch pattern with res.ok check and try/catch!",
      blocks: ["try {", "const res = await fetch(url);", "if (!res.ok) throw new Error('HTTP error');", "return await res.json();", "} catch (err) {", "return null;", "}"],
      distractors: ["res.ignoreError();"]
    }
  },
  {
    day: 20, world: 1, emoji: "⛅", xp: 160, coins: 45, isBoss: true,
    title: { en: "Project 3: WeatherNow + ES Modules", hi: "Project 3: WeatherNow + ES Modules" },
    story: {
      en: "World 1 Final Boss! Split code into clean modules and format weather data safely for WeatherNow!",
      hi: "World 1 ka Final Boss! WeatherNow app ke liye clean function likho jo garmi/sardi aur alert handle kare."
    },
    learn: { en: "ES Modules (export/import), clean data formatting, edge cases", hi: "export/import modules aur missing data safely handle karna." },
    why: { en: "Clean modular code scales from 50 lines to 50,000 lines.", hi: "Modular code bade projects ko manage karne layak banata hai." },
    mistake: { en: "Crashing when city data or temperature is missing.", hi: "Data missing hone par poora UI crash kar dena." },
    hint: "If !data || typeof data.temp !== 'number', return 'Unavailable'; else `${data.city}: ${data.temp}°C`.",
    monster: { sprite: "⛈️", name: "Storm Titan" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write formatWeather(data) returning 'Delhi: 28°C' or 'Unavailable' if invalid.",
      starter: `function formatWeather(data) {\n  // Check data && data.city && typeof data.temp === "number"\n}`,
      tests: [
        { label: "Valid city & temp", expr: `formatWeather({ city: "Delhi", temp: 28 }) === "Delhi: 28°C"` },
        { label: "Handles null safely", expr: `formatWeather(null) === "Unavailable"` }
      ]
    }
  },

  // ================= WORLD 2: PRO DEV FORGE (DAYS 21-28) =================
  {
    day: 21, world: 2, emoji: "🌿", xp: 120, coins: 30,
    title: { en: "Git Basics: Time Machine for Code", hi: "Git Basics: Code ki Time Machine" },
    story: {
      en: "Ever ruined working code? Git saves snapshots (commits) so you can always travel back safely!",
      hi: "Code bigad jaye to darna nahi! Git ek time machine hai jo har step ka snapshot save rakhti hai."
    },
    learn: { en: "git status, git add, git commit -m", hi: "git status, git add aur clear commit messages." },
    why: { en: "Every software team on Earth collaborates with Git.", hi: "Duniya ki har tech team Git use karti hai." },
    mistake: { en: "Committing .env secrets or writing 'asdf' commit messages.", hi: ".env passwords commit karna ya 'fix' jaise vague message likhna." },
    hint: "Stage files with git add ., then commit with -m.",
    monster: { sprite: "⏳", name: "Lost-Code Phantom" },
    gameType: "block-builder",
    challenge: {
      prompt: "Build the standard Git save sequence from scratch!",
      blocks: ["git status", "git add .", "git commit -m \"feat: add hero section\""],
      distractors: ["git delete --all", "git push --force-delete"]
    }
  },
  {
    day: 22, world: 2, emoji: "🐙", xp: 120, coins: 30,
    title: { en: "GitHub Branches & Pull Requests", hi: "GitHub Branches aur Pull Requests" },
    story: {
      en: "Never edit directly on main when building big features! Create a branch, test it, then open a Pull Request.",
      hi: "Seedha main branch mat todo! Nayi branch banao, test karo, aur Pull Request se merge karo."
    },
    learn: { en: "git checkout -b, push, Pull Request review", hi: "Nayi branch banana, push karna aur PR review." },
    why: { en: "Keeps production stable while multiple features are built.", hi: "Isse live website bina ruke safe chalti rehti hai." },
    mistake: { en: "Force-pushing over teammate's work on main.", hi: "main par force push karke doosron ka kaam mitana." },
    hint: "Branch off main, push your branch, and open a PR for review.",
    monster: { sprite: "🔀", name: "Merge Conflict Beast" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You want to build a new login feature without breaking the live main branch. First step?", options: ["Edit main directly on GitHub", "Create a new feature branch (git checkout -b feat/login)", "Delete node_modules"], answer: 1, explain: "Feature branches isolate changes safely!" },
        { q: "Before opening a Pull Request, what should you ALWAYS check?", options: ["Nothing, just merge", "Run tests & check git diff for secrets", "Rename all files to .txt"], answer: 1, explain: "Checking diff & tests catches bugs and leaked keys!" }
      ]
    }
  },
  {
    day: 23, world: 2, emoji: "⌨️", xp: 115, coins: 30,
    title: { en: "VS Code Pro Workflow", hi: "VS Code Pro Shortcuts aur Workflow" },
    story: {
      en: "Pros don't click everything with a mouse! Learn Command Palette, multi-cursor, and quick file search.",
      hi: "Pro developer mouse par kam, keyboard shortcuts par zyada chalta hai — kaam 2x tez hota hai!"
    },
    learn: { en: "Ctrl+P quick open, Ctrl+D multi-select, Prettier formatting", hi: "Quick Open, Multi-cursor aur Auto-format." },
    why: { en: "Saves hours every week and keeps code indentation clean.", hi: "Har hafte ghante bachata hai aur code saaf rakhta hai." },
    mistake: { en: "Manually fixing indentation spaces one line at a time.", hi: "Ek-ek line mein haath se spaces theek karna." },
    hint: "Ctrl+P opens files; Ctrl+Shift+P opens Command Palette.",
    monster: { sprite: "🖱️", name: "Slow-Click Snail" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which VS Code habit keeps code clean automatically on save?", options: ["Format on Save (Prettier)", "Closing the laptop", "Using Comic Sans"], answer: 0, explain: "Format on Save keeps every file consistent!" }
      ]
    }
  },
  {
    day: 24, world: 2, emoji: "🤖", xp: 120, coins: 30,
    title: { en: "Using AI Coding Tools Smartly", hi: "AI Coding Tools ko Samajhdari se Use Karna" },
    story: {
      en: "AI is an amazing co-pilot, NOT an autopilot! You are the captain — always read, test, and verify AI code.",
      hi: "AI ek zabardast co-pilot hai, par pilot TUM ho! AI ka likha code hamesha padho aur test karo."
    },
    learn: { en: "Clear prompts, reading diffs, verifying edge cases & security", hi: "Clear prompt dena, code samajhna aur security check karna." },
    why: { en: "Blindly pasting AI code introduces subtle bugs and security holes.", hi: "Bina padhe copy-paste karne se hidden bugs aur security leaks aate hain." },
    mistake: { en: "Pasting private API keys or customer data into public prompts.", hi: "Asli API keys ya client data prompt mein daalna." },
    hint: "Always verify edge cases, auth checks, and never paste secrets.",
    monster: { sprite: "🎭", name: "Hallucination Mimic" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "AI writes a database query for you. What must you check before shipping?", options: ["Only that it has no typos", "Auth/tenant checks, edge cases, and tests", "Just change variable colors"], answer: 1, explain: "You own security and correctness!" }
      ]
    }
  },
  {
    day: 25, world: 2, emoji: "🧭", xp: 120, coins: 30,
    title: { en: "Professional Dev Workflow & READMEs", hi: "Pro Workflow: Issues, Checklists aur README" },
    story: {
      en: "Great devs write down what they're building before coding, and keep a clear README so anyone can run the project.",
      hi: "Bade projects chhote tasks mein tod kar bante hain, aur ek achha README doosron ko project samjhata hai."
    },
    learn: { en: "Breaking tasks small, .env.example, setup README", hi: "Chhote tasks banana, .env.example aur clear README." },
    why: { en: "Recruiters judge GitHub repos in 30 seconds via your README.", hi: "Recruiter 30 second mein aapke README se skill samajh leta hai." },
    mistake: { en: "Uploading .env instead of .env.example.", hi: "Asli .env file GitHub par push kar dena." },
    hint: "Remember: .env stays local; .env.example holds dummy placeholder names.",
    monster: { sprite: "🗝️", name: "Leaked-Secret Goblin" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which file SHOULD be committed to GitHub to show required env variable names?", options: [".env", ".env.example", "secrets.txt"], answer: 1, explain: ".env.example shows keys without exposing real secrets!" }
      ]
    }
  },
  {
    day: 26, world: 2, emoji: "🔬", xp: 125, coins: 30,
    title: { en: "Chrome DevTools Debugging", hi: "Chrome DevTools: Bug Detective" },
    story: {
      en: "Inspect Elements, Console, and Network tab are your X-ray goggles to see why an API or CSS rule failed!",
      hi: "DevTools ke Elements, Console aur Network tab aapke X-ray chashme hain — turant pakad lo kya toota!"
    },
    learn: { en: "Console errors, Network status codes (200/404/500), CSS inspector", hi: "Network tab mein 200/404/500 dekhna aur Console debug karna." },
    why: { en: "Stops guesswork — see exact request payloads and server responses.", hi: "Andaza lagane ke bajaye seedha asli error dikhta hai." },
    mistake: { en: "Ignoring red 404/500 errors in the Network tab.", hi: "Network tab khole bina sirf UI ghoorte rehna." },
    hint: "Network tab shows HTTP status; Console shows JS exceptions.",
    monster: { sprite: "🕵️", name: "Mystery 500 Spectre" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "A button calls an API, nothing happens on screen. Where do you look first?", options: ["Restart computer", "DevTools Console & Network tab", "Delete CSS"], answer: 1, explain: "Console & Network immediately reveal JS errors or failed HTTP calls." }
      ]
    }
  },
  {
    day: 27, world: 2, emoji: "⚡", xp: 125, coins: 30,
    title: { en: "Web Performance & Lighthouse", hi: "Web Performance: Fast Sites Win" },
    story: {
      en: "Slow sites lose users! Compress huge images, avoid unused scripts, and test with Lighthouse.",
      hi: "Slow site par koi nahi rukta! Badi images compress karo aur Lighthouse se speed check karo."
    },
    learn: { en: "Image optimization, lazy loading, Lighthouse metrics", hi: "Images optimize karna, loading='lazy' aur Lighthouse score." },
    why: { en: "Faster sites rank higher on Google and convert better.", hi: "Tez site Google ranking aur client conversions dono badhati hai." },
    mistake: { en: "Uploading a 5MB camera photo directly as a tiny thumbnail.", hi: "Chhote card mein 5MB ki raw photo laga dena." },
    hint: "Use loading=\"lazy\" on below-the-fold images and descriptive alt text.",
    monster: { sprite: "🐌", name: "5MB-Image Mammoth" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Optimize this image tag: add loading=\"lazy\" and non-empty alt text!",
      starter: `<img src="hero.webp" />`,
      verify: `const d = new DOMParser().parseFromString(code, "text/html"); const img = d.querySelector("img"); return img && img.getAttribute("loading") === "lazy" && (img.getAttribute("alt") || "").trim().length > 0;`
    }
  },
  {
    day: 28, world: 2, emoji: "🚀", xp: 150, coins: 40, isBoss: true,
    title: { en: "Deploy Your Portfolio Live!", hi: "Apna Portfolio Live Deploy Karo!" },
    story: {
      en: "World 2 Boss! Time to ship your Portfolio to a real URL so anyone in the world can visit it!",
      hi: "World 2 Boss! Apni website ko local laptop se nikaal kar duniya ke liye live karne ka time aa gaya!"
    },
    learn: { en: "Static hosting (Vercel/Netlify/GitHub Pages), custom domain, HTTPS", hi: "Build, HTTPS, custom domain aur live verification." },
    why: { en: "A deployed link beats 100 screenshots on localhost.", hi: "Live link dikhane se bharosa turant banta hai." },
    mistake: { en: "Not testing the live URL on a real mobile phone after deploy.", hi: "Deploy ke baad live site ko phone par khol kar test na karna." },
    hint: "Order: Commit -> Push to GitHub -> Connect host -> Verify HTTPS live URL.",
    monster: { sprite: "🛸", name: "Localhost-Only Gatekeeper" },
    gameType: "block-builder",
    challenge: {
      prompt: "Put the deployment pipeline steps in the right order!",
      blocks: ["Run tests & build locally", "git push origin main", "Deploy on Vercel/Netlify", "Verify live HTTPS URL on mobile"],
      distractors: ["Email zip file to everyone"]
    }
  },

  // ================= WORLD 3: REACT & NEXT.JS CITADEL (DAYS 29-51) =================
  {
    day: 29, world: 3, emoji: "🧩", xp: 120, coins: 30,
    title: { en: "React Components & JSX", hi: "React Components: UI ke Lego Blocks" },
    story: {
      en: "React turns your UI into reusable Lego bricks called Components! Build a <Badge /> once, use it 100 times.",
      hi: "React UI ko Lego blocks (Components) mein tod deta hai. Ek baar banao, har jagah lagao!"
    },
    learn: { en: "Component functions (Capitalized), JSX syntax, props", hi: "Capital letter component, JSX aur props pass karna." },
    why: { en: "Powering Facebook, Netflix, Airbnb, and modern SaaS apps.", hi: "Modern web apps ke UI ki sabse popular duniya." },
    mistake: { en: "Naming components lowercase (<hero />) instead of <Hero />.", hi: "Component ka naam small letter se shuru karna." },
    hint: "Return `<button className=\"btn\">{label}</button>` inside HeroButton.",
    monster: { sprite: "🧱", name: "Copy-Paste Monster" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a valid React HeroButton component using props!",
      blocks: ["function HeroButton({ label }) {", "return (", "<button className=\"btn\">{label}</button>", ");", "}"],
      distractors: ["function herobutton() {", "class=\"btn\""]
    }
  },
  {
    day: 30, world: 3, emoji: "🎛️", xp: 125, coins: 30,
    title: { en: "React State (useState)", hi: "React State: UI ki Yaaddasht (useState)" },
    story: {
      en: "When a player clicks 'Attack', React needs to remember the new score and re-render the screen automatically!",
      hi: "Jab user click kare to screen khud update ho — iske liye React ki yaaddasht yani useState lagti hai!"
    },
    learn: { en: "const [count, setCount] = useState(0), updater functions", hi: "useState hook aur state setter function." },
    why: { en: "Interactive counters, modals, tabs, and forms all run on state.", hi: "Har interactive button, modal aur form state se chalta hai." },
    mistake: { en: "Changing state directly (count = count + 1) instead of setCount.", hi: "count++ karna instead of setCount(c => c + 1)." },
    hint: "Order: const [xp, setXp] = useState(0); then setXp(prev => prev + 10);",
    monster: { sprite: "🧊", name: "Frozen-UI Yeti" },
    gameType: "block-builder",
    challenge: {
      prompt: "Build a React useState counter increment handler!",
      blocks: ["const [xp, setXp] = useState(0);", "const gainXp = () => {", "setXp((prev) => prev + 10);", "};"],
      distractors: ["xp = xp + 10;"]
    }
  },
  {
    day: 31, world: 3, emoji: "⚡", xp: 125, coins: 30,
    title: { en: "React Effects (useEffect) & Cleanup", hi: "useEffect: Side Effects aur Cleanup" },
    story: {
      en: "Need to sync with a timer, localStorage, or document title? useEffect runs after render — and cleans up after itself!",
      hi: "Timer lagana ya data sync karna ho to useEffect kaam aata hai, aur cleanup memory leak rokta hai."
    },
    learn: { en: "useEffect(() => { ... return cleanup; }, [deps])", hi: "Dependency array [deps] aur cleanup function." },
    why: { en: "Missing dependency arrays cause infinite API request loops!", hi: "Dependency array bhoolne se infinite loop chal sakta hai!" },
    mistake: { en: "Forgetting the dependency array or leaving setInterval running.", hi: "Dependency array ya clearInterval cleanup bhool jana." },
    hint: "Return () => clearInterval(id) inside useEffect with [running] deps.",
    monster: { sprite: "🌪️", name: "Infinite-Fetch Tornado" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You want a useEffect to run ONLY once when the component mounts. What dependency array do you pass?", options: ["No second argument", "[] (empty array)", "[count]"], answer: 1, explain: "[] runs once on mount (and cleanup on unmount)." },
        { q: "Why return () => clearInterval(id) from useEffect?", options: ["To prevent memory leaks & duplicate timers", "To make CSS faster", "It is optional decoration"], answer: 0, explain: "Cleanup stops old timers when the component unmounts!" }
      ]
    }
  },
  {
    day: 32, world: 3, emoji: "📋", xp: 125, coins: 30,
    title: { en: "Controlled Forms in React", hi: "React mein Controlled Forms" },
    story: {
      en: "Keep input values synced with React state and call e.preventDefault() so the page doesn't reload on submit!",
      hi: "Form submit par page reload na ho — e.preventDefault() lagao aur state se input control karo."
    },
    learn: { en: "value={text}, onChange, onSubmit, e.preventDefault()", hi: "e.preventDefault(), value aur onChange." },
    why: { en: "Enables instant validation, disabled submit buttons, and smooth UX.", hi: "Live validation aur smooth submission isi se hota hai." },
    mistake: { en: "Forgetting e.preventDefault() in onSubmit.", hi: "e.preventDefault() bhoolna jisse poora page refresh ho jata hai." },
    hint: "Call e.preventDefault() inside handleSubmit.",
    monster: { sprite: "🔄", name: "Page-Reload Gremlin" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a React form submit handler that stops page reload!",
      blocks: ["function handleSubmit(e) {", "e.preventDefault();", "if (!name.trim()) return;", "onSave(name);", "}"],
      distractors: ["window.location.reload();"]
    }
  },
  {
    day: 33, world: 3, emoji: "🧭", xp: 120, coins: 30,
    title: { en: "React Router: Multi-Page SPAs", hi: "React Router: Bina Reload Page Badalna" },
    story: {
      en: "Switch between /home, /movies, and /profile in milliseconds without flashing a white screen!",
      hi: "Bina page reload kiye /home se /profile par instant jana React Router se hota hai."
    },
    learn: { en: "<Routes>, <Route path>, <Link to>, useParams", hi: "<Link to>, <Route path> aur dynamic :id params." },
    why: { en: "Makes single-page apps feel as snappy as mobile apps.", hi: "Website mobile app jitni tez mehsoos hoti hai." },
    mistake: { en: "Using <a href> instead of <Link to> for internal routes (triggers full reload).", hi: "Internal page ke liye <Link> ki jagah <a> lagana." },
    hint: "Use <Link to=\"/movies/42\"> for instant client navigation.",
    monster: { sprite: "🚧", name: "White-Flash Barrier" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "In React Router, which tag navigates to /dashboard WITHOUT reloading the browser?", options: ["<a href='/dashboard'>", "<Link to='/dashboard'>", "<div href='/dashboard'>"], answer: 1, explain: "<Link to=...> swaps views smoothly via history API!" }
      ]
    }
  },
  {
    day: 34, world: 3, emoji: "🌊", xp: 125, coins: 30,
    title: { en: "React Context & Custom Hooks", hi: "Context API aur Custom Hooks" },
    story: {
      en: "Tired of passing theme or user props down 6 layers? Context teleports shared state; custom hooks share logic!",
      hi: "Har component mein props pass karne (prop drilling) se bacho — Context use karo aur Custom Hooks mein logic rakho!"
    },
    learn: { en: "createContext, useContext, custom useLocalStorage hook", hi: "Context se global theme/user aur custom useX hooks." },
    why: { en: "Keeps components clean and avoids messy prop drilling.", hi: "Code clean aur readable rehta hai." },
    mistake: { en: "Putting huge fast-changing state in one giant Context (re-renders everything).", hi: "Har chhoti badalne wali cheez ek hi Context mein daalna." },
    hint: "Custom hooks always start with 'use', e.g., useAuth().",
    monster: { sprite: "🕳️", name: "Prop-Drilling Hydra" },
    gameType: "block-builder",
    challenge: {
      prompt: "Build a clean custom React hook useToggle!",
      blocks: ["function useToggle(initial = false) {", "const [on, setOn] = useState(initial);", "const toggle = () => setOn(v => !v);", "return [on, toggle];", "}"],
      distractors: ["function makeToggle() {"]
    }
  },
  {
    day: 35, world: 3, emoji: "🎬", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Project 4: MovieHub Search & Favorites", hi: "Project 4: MovieHub Search & Favorites" },
    story: {
      en: "Mini Project! Build the search & rating filter engine for MovieHub so users find top movies fast.",
      hi: "MovieHub ke liye search + rating filter engine banao taaki user apni pasand ki movies turant dhoond sake!"
    },
    learn: { en: "Case-insensitive search, numeric filter, derived state", hi: "Case-insensitive search aur rating filter." },
    why: { en: "Derived state prevents duplicate state bugs in React!", hi: "Filter ki hui list alag state mein store na karke derive karna best hai." },
    mistake: { en: "Storing filteredMovies in separate state that goes out of sync.", hi: "Filtered list ko alag state mein rakh kar sync bhoolna." },
    hint: "Check m.title.toLowerCase().includes(q.toLowerCase()) && m.rating >= minRating.",
    monster: { sprite: "🎞️", name: "Spoiler Gremlin" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write filterMovies(movies, query, minRating) matching title (case-insensitive) and rating >= minRating.",
      starter: `function filterMovies(movies, query, minRating = 0) {\n  const q = query.trim().toLowerCase();\n  // Return matching movies\n}`,
      tests: [
        { label: "Matches case-insensitive title + rating", expr: `filterMovies([{title:"Inception",rating:9},{title:"Cars",rating:7}], "inc", 8).length === 1` },
        { label: "Filters out low rating", expr: `filterMovies([{title:"Test",rating:4}], "test", 7).length === 0` }
      ]
    }
  },
  {
    day: 36, world: 3, emoji: "🎨", xp: 120, coins: 30,
    title: { en: "Tailwind CSS: Utility-First Speed", hi: "Tailwind CSS: Tez aur Saaf Styling" },
    story: {
      en: "No more switching between 5 CSS files! Style buttons and cards straight in className with Tailwind utilities.",
      hi: "Alag CSS file mein bhatakna band! Seedha className mein flex, p-4, rounded-xl likh kar tez UI banao."
    },
    learn: { en: "flex, gap-4, p-6, rounded-2xl, hover:, responsive md:", hi: "Utility classes aur responsive prefixes (sm:, md:, lg:)." },
    why: { en: "Ships consistent UI kits 3x faster.", hi: "UI components 3 guna tezi se bante hain." },
    mistake: { en: "Repeating 15 classes 20 times instead of making a reusable <Button /> component.", hi: "Ek hi lambi class list 20 jagah repeat karna instead of component banana." },
    hint: "Build a rounded card with padding, flex, and gap.",
    monster: { sprite: "🧵", name: "Spaghetti-CSS Tangler" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "In Tailwind CSS, which classes create a centered flex row with a gap of 1rem?", options: ["display-flex center", "flex items-center justify-center gap-4", "grid-center-4"], answer: 1, explain: "flex + items-center + justify-center + gap-4 is classic Tailwind!" }
      ]
    }
  },
  {
    day: 37, world: 3, emoji: "🌙", xp: 125, coins: 30,
    title: { en: "UI Kit & Dark Mode Toggle", hi: "UI Kit aur Dark Mode Toggle" },
    story: {
      en: "Every modern dev app needs a crisp Dark Mode! Toggle a class on <html> and save preference in localStorage.",
      hi: "Har developer ko Dark Mode pasand hai! <html> par class toggle karo aur localStorage mein save rakho."
    },
    learn: { en: "classList.toggle('dark'), localStorage persistence, contrast", hi: "Dark mode toggle aur user ki pasand save rakhna." },
    why: { en: "Respects user comfort day or night.", hi: "Raat mein aankhon ko aaraam aur pro look deta hai." },
    mistake: { en: "Forgetting to check contrast on muted text in dark mode.", hi: "Dark mode mein text ko itna halka rakhna ki dikhe hi na." },
    hint: "Toggle 'dark' class on document.body when clicking #themeBtn.",
    monster: { sprite: "🦇", name: "Blinding-White Bat" },
    gameType: "live-web",
    challenge: {
      prompt: "Make #themeBtn toggle the 'dark' class on document.body!",
      starter: `<style>\n  body.dark { background: #0f172a; color: #f8fafc; }\n</style>\n<button id="themeBtn">Toggle Dark Mode</button>\n<script>\n  // Toggle 'dark' class on document.body\n</script>`,
      check: `doc.getElementById("themeBtn").click(); const hasDark = doc.body.classList.contains("dark"); doc.getElementById("themeBtn").click(); const removed = !doc.body.classList.contains("dark"); return hasDark && removed ? { ok: true, msg: "Dark Mode switch works!" } : { ok: false, msg: "Clicking #themeBtn should toggle 'dark' class on document.body." };`
    }
  },
  {
    day: 38, world: 3, emoji: "📊", xp: 150, coins: 40, isBoss: true,
    title: { en: "Project 5: Analytics Dashboard UI", hi: "Project 5: Analytics Dashboard UI" },
    story: {
      en: "Build a crisp 3-card KPI Dashboard showing Users, Revenue, and Uptime!",
      hi: "Ek sundar KPI Dashboard banao jo Users, Revenue aur Uptime cards dikhaye!"
    },
    learn: { en: "Dashboard grid layout, KPI stat cards, visual clarity", hi: "Responsive grid, KPI cards aur clean numbers." },
    why: { en: "Every SaaS product has an analytics dashboard at its heart.", hi: "Har SaaS product mein ek metrics dashboard hota hai." },
    mistake: { en: "Cramming 12 charts onto one screen without clear numbers.", hi: "Ek screen par bina matlab ke 12 charts bhar dena." },
    hint: "Render 3 .kpi-card elements inside a .dash-grid with display: grid.",
    monster: { sprite: "📉", name: "Messy-Chart Minotaur" },
    gameType: "live-web",
    challenge: {
      prompt: "Build .dash-grid (display: grid) containing 3 .kpi-card elements!",
      starter: `<style>\n  .dash-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .kpi-card { background: #eef2ff; padding: 14px; border-radius: 10px; }\n</style>\n<div class="dash-grid">\n  <!-- Add 3 .kpi-card elements -->\n</div>`,
      check: `const g = doc.querySelector(".dash-grid"); const cards = doc.querySelectorAll(".kpi-card"); return g && win.getComputedStyle(g).display === "grid" && cards.length >= 3 ? { ok: true, msg: "Dashboard UI ready for SaaS!" } : { ok: false, msg: "Add at least 3 .kpi-card elements inside .dash-grid." };`
    }
  },
  {
    day: 39, world: 3, emoji: "🛡️", xp: 125, coins: 30,
    title: { en: "TypeScript Basics: Catch Bugs Before Running", hi: "TypeScript: Run Hone Se Pehle Bug Pakdo" },
    story: {
      en: "TypeScript is JavaScript with a spell-checker for types! Pass a string where a number belongs and it warns you instantly.",
      hi: "TypeScript JS par ek suraksha kavach hai: number ki jagah string bhejoge to run hone se pehle hi pakad lega!"
    },
    learn: { en: "type / interface, string, number, boolean, union types", hi: "interface/type banana aur union types ('free' | 'pro')." },
    why: { en: "Prevents silly 'undefined is not a function' crashes in production.", hi: "Live app mein aane wale 50% chhote type bugs pehle hi khatam ho jate hain." },
    mistake: { en: "Using 'any' everywhere (turns off TypeScript's protection!).", hi: "Har jagah 'any' likh kar TypeScript ka fayda khatam kar dena." },
    hint: "Assemble the TypeScript interface and typed function.",
    monster: { sprite: "🦎", name: "Type-Mismatch Lizard" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a TypeScript interface User and a typed greet function!",
      blocks: ["interface User {", "name: string;", "plan: 'free' | 'pro';", "}", "function greet(u: User): string {", "return `Hi ${u.name}`;", "}"],
      distractors: ["plan: any;"]
    }
  },
  {
    day: 40, world: 3, emoji: "🧬", xp: 130, coins: 30,
    title: { en: "TypeScript Generics & React + TS", hi: "TypeScript Generics aur React + TS" },
    story: {
      en: "Generics <T> let one helper box safely hold ANY type (Users, Tasks, Invoices) without losing type safety!",
      hi: "Generics <T> ek smart dabba hai jo kisi bhi type (User, Task) ko bina type khoye sambhal sakta hai!"
    },
    learn: { en: "Generic <T>, React.ReactNode, typed event handlers", hi: "Generic functions <T> aur typed React props." },
    why: { en: "Essential for typed API wrappers and reusable UI components.", hi: "Reusable UI components aur API clients mein har jagah lagta hai." },
    mistake: { en: "Overcomplicating generics when a simple interface works.", hi: "Jahan simple type kaam kare wahan zabardasti complex generics likhna." },
    hint: "Type parameter <T> sits after the function name: function wrap<T>(val: T).",
    monster: { sprite: "🧪", name: "Any-Type Ooze" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What does `function firstItem<T>(items: T[]): T | undefined` guarantee?", options: ["It always crashes on empty arrays", "The return type matches the item type in the array", "It converts everything to string"], answer: 1, explain: "Generics preserve the exact array element type T!" }
      ]
    }
  },
  {
    day: 41, world: 3, emoji: "🐻", xp: 125, coins: 30,
    title: { en: "Zustand: Lightweight Global State", hi: "Zustand: Aasaan Global State" },
    story: {
      en: "Need a shopping cart or user session shared everywhere without Redux boilerplate? Say hello to Zustand!",
      hi: "Bina lambe Redux code ke global cart ya user state chahiye? Zustand sirf 10 line mein kaam kar deta hai!"
    },
    learn: { en: "create((set) => ...), selectors for performance", hi: "Zustand store banana aur selector se re-renders bachana." },
    why: { en: "Clean, fast, and loved by modern React teams.", hi: "Simple aur super fast global state management." },
    mistake: { en: "Subscribing to the entire store instead of selecting one field.", hi: "Poora store subscribe karna jisse har state change par component render ho." },
    hint: "Use set((state) => ({ count: state.count + 1 })).",
    monster: { sprite: "🐻", name: "Boilerplate Bear" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a Zustand store for a game coin counter!",
      blocks: ["const useGameStore = create((set) => ({", "coins: 0,", "addCoin: () => set((s) => ({ coins: s.coins + 1 })),", "}));"],
      distractors: ["coins = coins + 1;"]
    }
  },
  {
    day: 42, world: 3, emoji: "🔄", xp: 130, coins: 35, isMiniProject: true,
    title: { en: "TanStack Query: Smart Server Cache", hi: "TanStack Query: Server Data Caching" },
    story: {
      en: "Stop writing isLoading/isError/useEffect for every fetch! TanStack Query caches, deduplicates, and retries automatically.",
      hi: "Har fetch ke liye baar-baar loading/error state likhna band! TanStack Query caching aur retry khud sambhalta hai."
    },
    learn: { en: "useQuery({ queryKey, queryFn }), staleTime, invalidateQueries", hi: "queryKey, queryFn aur mutation ke baad invalidateQueries." },
    why: { en: "Eliminates stale data and fetch race conditions!", hi: "Purana data aur race condition bugs khatam karta hai." },
    mistake: { en: "Forgetting to include filter params in queryKey (e.g. ['tasks', filter]).", hi: "queryKey mein filter/id na daalna jisse galat cache dikhta hai." },
    hint: "Include dynamic parameters inside queryKey: ['movies', search].",
    monster: { sprite: "🌀", name: "Stale-Cache Phantom" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You fetch tasks filtered by `orgId`. Which queryKey is right?", options: ["['tasks']", "['tasks', orgId]", "['random']"], answer: 1, explain: "Including orgId prevents leaking another org's cached tasks!" },
        { q: "After creating a new task with useMutation, how do you refresh the list?", options: ["Reload the browser tab", "queryClient.invalidateQueries({ queryKey: ['tasks'] })", "Delete localStorage"], answer: 1, explain: "invalidateQueries refetches fresh data cleanly!" }
      ]
    }
  },
  {
    day: 43, world: 3, emoji: "▲", xp: 125, coins: 30,
    title: { en: "Next.js App Router Foundations", hi: "Next.js App Router: File-Based Routing" },
    story: {
      en: "Next.js gives React superpowers: folders become URLs automatically, plus fast server rendering!",
      hi: "Next.js React ko full-stack power deta hai: folder banao aur route tayyar, saath mein super fast SEO!"
    },
    learn: { en: "app/page.tsx, layout.tsx, dynamic [slug]/page.tsx", hi: "app/ folder routing, layout.tsx aur [slug] routes." },
    why: { en: "Industry standard for production React apps and SEO.", hi: "Production React aur SaaS apps ka sabse popular framework." },
    mistake: { en: "Putting secrets in client-side components instead of server files.", hi: "Secret keys ko client component mein likh dena." },
    hint: "app/blog/[slug]/page.tsx maps to /blog/my-post.",
    monster: { sprite: "🗂️", name: "Broken-Route Minotaur" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "In Next.js App Router, which file creates the route `/pricing`?", options: ["app/pricing/page.tsx", "app/pricing.html", "src/pricing.css"], answer: 0, explain: "Every route segment needs a page.tsx file!" }
      ]
    }
  },
  {
    day: 44, world: 3, emoji: "🖥️", xp: 130, coins: 30,
    title: { en: "Next.js Server vs Client Components", hi: "Server Components vs Client Components" },
    story: {
      en: "Server Components fetch DB data securely without sending extra JS; Client Components ('use client') handle clicks & state!",
      hi: "Server Component database se seedha data lata hai (kam JS), aur 'use client' click/useState sambhalta hai!"
    },
    learn: { en: "Default Server Components vs 'use client' boundary", hi: "Server default vs 'use client' kab lagana hai." },
    why: { en: "Smaller JS bundles = blazing fast load on cheap phones!", hi: "Kam JS download hone se saste phone par bhi site tez chalti hai." },
    mistake: { en: "Adding 'use client' to the root layout (loses server benefits).", hi: "Sabse upar root layout mein 'use client' laga dena." },
    hint: "Push 'use client' down to small interactive leaf components (like a LikeButton).",
    monster: { sprite: "⚖️", name: "Bloated-Bundle Golem" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "A blog post reads Markdown from disk and has one interactive Like button. Best setup?", options: ["Make the entire page 'use client'", "Keep the page a Server Component and make only <LikeButton /> 'use client'", "Put Node fs inside <LikeButton />"], answer: 1, explain: "Keeping 'use client' at the leaf keeps JS tiny and server reads safe!" }
      ]
    }
  },
  {
    day: 45, world: 3, emoji: "⚡", xp: 130, coins: 35,
    title: { en: "Next.js Server Actions & Mutations", hi: "Next.js Server Actions aur Validation" },
    story: {
      en: "Server Actions run on the server directly when a form submits — just remember to validate input & check auth inside!",
      hi: "Server Actions form submit par seedha server par chalte hain — par andar auth aur validation zaroor check karo!"
    },
    learn: { en: "'use server', formData, Zod validation, auth check", hi: "'use server' aur server par input + user check." },
    why: { en: "Client validation is for UX; server validation is for security!", hi: "Client par check sirf suvidha hai, asli suraksha server par hoti hai!" },
    mistake: { en: "Trusting formData without checking who is logged in.", hi: "Bina user session check kiye database update kar dena." },
    hint: "Order: check session -> validate input -> mutate DB -> revalidatePath.",
    monster: { sprite: "🔓", name: "Unchecked-Action Imp" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a secure Next.js Server Action!",
      blocks: ["'use server';", "const user = await requireUser();", "const data = TaskSchema.parse(raw);", "await db.task.create({ data: { ...data, userId: user.id } });", "revalidatePath('/tasks');"],
      distractors: ["trustClientInput(raw);"]
    }
  },
  {
    day: 46, world: 3, emoji: "🔍", xp: 125, coins: 30,
    title: { en: "SEO, Metadata & Open Graph", hi: "SEO, Meta Tags aur Open Graph" },
    story: {
      en: "Ever shared a link on WhatsApp and saw a nice title & preview image? That's Open Graph metadata!",
      hi: "WhatsApp par link bhejne par jo photo aur title card dikhta hai, wo Open Graph meta tags ka kamal hai!"
    },
    learn: { en: "<title>, meta description, og:title, canonical URL", hi: "Title, description, og:title aur canonical link." },
    why: { en: "Helps Google understand your pages and makes shared links clickable.", hi: "Google search aur WhatsApp/LinkedIn shares dono behtar hote hain." },
    mistake: { en: "Same generic title 'Home' on every single page.", hi: "Har page par sirf 'Home' title chhod dena." },
    hint: "Add a <title> and <meta name=\"description\" content=\"...\"> inside <head>.",
    monster: { sprite: "🔍", name: "Invisible-Page Ghost" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix this SEO <head> snippet by adding a unique <title> and <meta name=\"description\">!",
      starter: `<head>\n  <meta charset="UTF-8" />\n  <!-- Add title and meta description -->\n</head>`,
      verify: `const d = new DOMParser().parseFromString(code, "text/html"); return (d.querySelector("title")?.textContent || "").trim().length > 3 && (d.querySelector("meta[name='description']")?.getAttribute("content") || "").trim().length > 5;`
    }
  },
  {
    day: 47, world: 3, emoji: "🦴", xp: 120, coins: 30,
    title: { en: "Loading States, Skeletons & Error Boundaries", hi: "Loading Skeletons aur Error Boundaries" },
    story: {
      en: "Never show a blank white screen while loading or crash the whole page when one widget fails!",
      hi: "Data aane tak khali screen mat dikhao — Skeleton loader dikhao aur error aane par retry button do!"
    },
    learn: { en: "loading.tsx, error.tsx, empty states", hi: "Loading state, Empty state aur friendly Error retry." },
    why: { en: "Polished edge states separate beginner demos from pro apps.", hi: "Empty aur error states hi app ko pro banate hain." },
    mistake: { en: "Showing '0 items' before data has even finished loading.", hi: "Data aane se pehle hi 'No data' dikha dena." },
    hint: "Check status order: isLoading -> isError -> items.length === 0 -> render list.",
    monster: { sprite: "⬜", name: "Blank-Screen Yeti" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write renderState({ loading, error, items }) returning 'Loading...', 'Error!', 'Empty', or 'Count: N'.",
      starter: `function renderState({ loading, error, items }) {\n  // Check loading, then error, then empty items, else return Count: N\n}`,
      tests: [
        { label: "Loading first", expr: `renderState({ loading: true, error: false, items: [] }) === "Loading..."` },
        { label: "Error second", expr: `renderState({ loading: false, error: true, items: [] }) === "Error!"` },
        { label: "Empty third", expr: `renderState({ loading: false, error: false, items: [] }) === "Empty"` },
        { label: "Data count", expr: `renderState({ loading: false, error: false, items: [1,2] }) === "Count: 2"` }
      ]
    }
  },
  {
    day: 48, world: 3, emoji: "🚀", xp: 130, coins: 30,
    title: { en: "Frontend Optimization & Code Splitting", hi: "Bundle Size Kam Karna aur Dynamic Import" },
    story: {
      en: "Don't load heavy chart libraries on the login page! Lazy-load heavy widgets only when needed.",
      hi: "Login page par bhaari chart library load mat karo — zaroorat padne par dynamic import se mangwao!"
    },
    learn: { en: "React.lazy / next/dynamic, avoiding unnecessary re-renders", hi: "Lazy loading aur heavy components alag load karna." },
    why: { en: "Cuts initial load time on slow 4G connections.", hi: "Slow internet par bhi pehla page turant khulta hai." },
    mistake: { en: "Importing an entire 2MB icon/utility library when you need 2 functions.", hi: "2 functions ke liye poori bhaari library bundle mein daalna." },
    hint: "Lazy load heavy admin charts only on the /admin route.",
    monster: { sprite: "🐘", name: "5MB-Bundle Elephant" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Your homepage loads slowly because of a huge PDF viewer used only on /reports. Fix?", options: ["Make text smaller", "Code-split / dynamic import the PDF viewer on /reports", "Remove HTTPS"], answer: 1, explain: "Dynamic import keeps the homepage bundle light!" }
      ]
    }
  },
  {
    day: 49, world: 3, emoji: "✍️", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Project 6: DevBlog Engine", hi: "Project 6: DevBlog Engine" },
    story: {
      en: "Build the reading-time & slug generator for DevBlog, your Next.js developer blog!",
      hi: "DevBlog ke liye URL-friendly slug aur reading time calculator banao!"
    },
    learn: { en: "Slugification, word counting, clean URL formatting", hi: "Post title se clean URL slug aur reading time nikalna." },
    why: { en: "Clean slugs like /blog/learn-react boost SEO and readability.", hi: "Saaf URLs padhne aur SEO dono mein best hote hain." },
    mistake: { en: "Leaving spaces or special characters inside URL slugs.", hi: "URL mein spaces ya ?&# jaise characters chhodna." },
    hint: "Lowercase, replace non-alphanumeric runs with '-', and trim leading/trailing '-'.",
    monster: { sprite: "📰", name: "Ugly-URL Goblin" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write slugify(title) turning 'Learn React & Next.js!' into 'learn-react-next-js'.",
      starter: `function slugify(title) {\n  return title.toLowerCase()\n    // replace non a-z0-9 with '-' and trim leading/trailing '-'\n}`,
      tests: [
        { label: "Slugifies title cleanly", expr: `slugify("Learn React & Next.js!") === "learn-react-next-js"` },
        { label: "Handles extra spaces", expr: `slugify("  Day 49: DevBlog  ") === "day-49-devblog"` }
      ]
    }
  },
  {
    day: 50, world: 3, emoji: "🧪", xp: 130, coins: 35,
    title: { en: "React Component Architecture", hi: "Clean Component Design aur Composition" },
    story: {
      en: "Instead of creating 20 boolean props (isPrimary, isLarge, isDanger...), compose clean variants and children!",
      hi: "20 alag boolean props ke bajaye ek clean variant map aur children composition use karo!"
    },
    learn: { en: "children prop, variant maps, small focused components", hi: "children prop aur variant lookup table." },
    why: { en: "Components stay readable and easy to extend for years.", hi: "Code saaf rehta hai aur naye features aasani se judte hain." },
    mistake: { en: "Writing a single 600-line component doing fetching, modals, and tables.", hi: "Ek hi 600 line ka giant component banana." },
    hint: "Use a variant lookup object instead of nested if/else.",
    monster: { sprite: "🍝", name: "600-Line Spaghetti" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "A <Card> needs custom headers and buttons inside it. Best React pattern?", options: ["Pass 14 string props", "Use the `children` prop for flexible composition", "Copy-paste Card 5 times"], answer: 1, explain: "Composition with children keeps Card reusable and clean!" }
      ]
    }
  },
  {
    day: 51, world: 3, emoji: "👑", xp: 170, coins: 50, isBoss: true,
    title: { en: "World 3 Boss: Full Frontend Sprint", hi: "World 3 Boss: Frontend Citadel Clear!" },
    story: {
      en: "You've mastered React, Tailwind, TypeScript, Zustand, TanStack Query, and Next.js! Defeat the Frontend Boss!",
      hi: "React, Tailwind, TS, Zustand aur Next.js sab seekh liya! Ab Frontend Boss ko hara kar Backend duniya mein kadam rakho!"
    },
    learn: { en: "End-to-end frontend architecture review", hi: "Full frontend stack ka quick challenge." },
    why: { en: "Connects state, routing, typing, and rendering into one mental model.", hi: "Poora frontend ek saath kaise judta hai, ye pakka hota hai." },
    mistake: { en: "Fetching on client when Server Component could load data securely.", hi: "Jahan server fetch better ho wahan client waterfall banana." },
    hint: "Use strict TypeScript, Server Components for data, and textContent/JSX escaping.",
    monster: { sprite: "👾", name: "Hydration Overlord" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which tool handles server-data caching, loading states, and invalidation in React?", options: ["CSS Grid", "TanStack Query", "git status"], answer: 1, explain: "TanStack Query excels at server state!" },
        { q: "Which Next.js boundary lets you use onClick and useState?", options: ["'use server'", "'use client'", "'use strict'"], answer: 1, explain: "'use client' marks interactive client components!" }
      ]
    }
  },

  // ================= WORLD 4: BACKEND & DB DUNGEON (DAYS 52-65) =================
  {
    day: 52, world: 4, emoji: "🟢", xp: 125, coins: 30,
    title: { en: "Node.js Runtime & Express Basics", hi: "Node.js aur Express: Apna Pehla Server" },
    story: {
      en: "Welcome to the Backend! Node.js runs JavaScript on servers so you can build APIs, save data, and guard secrets.",
      hi: "Backend duniya mein swagat hai! Node.js aur Express se aap apna API server banate ho jo data aur passwords sambhalta hai."
    },
    learn: { en: "Express app, app.get('/health'), req & res.json()", hi: "Express server banana aur /health JSON route dena." },
    why: { en: "Frontend asks; Backend verifies, computes, and stores safely.", hi: "Frontend sirf dikhata hai; asli bharosa aur data server sambhalta hai." },
    mistake: { en: "Forgetting express.json() middleware so req.body is undefined.", hi: "app.use(express.json()) bhoolna jisse req.body khali rehta hai." },
    hint: "Order: express() -> express.json() -> app.get('/health', ...) -> app.listen().",
    monster: { sprite: "🖥️", name: "Silent Server Stone" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a working Express server with JSON middleware and a /health route!",
      blocks: ["const app = express();", "app.use(express.json());", "app.get('/health', (req, res) => res.json({ ok: true }));", "app.listen(3000);"],
      distractors: ["app.use(alert);"]
    }
  },
  {
    day: 53, world: 4, emoji: "🔌", xp: 125, coins: 30,
    title: { en: "REST API Design & Status Codes", hi: "REST API Design aur HTTP Status Codes" },
    story: {
      en: "HTTP status codes are traffic signals: 200 OK, 201 Created, 400 Bad Input, 401 Unauthorized, 404 Missing, 500 Server Crash.",
      hi: "Status codes traffic signals hain: 200/201 matlab sab sahi, 400 matlab galat input, 401 matlab login nahi, 404 matlab nahi mila!"
    },
    learn: { en: "GET/POST/PATCH/DELETE + 200, 201, 400, 401, 403, 404", hi: "REST verbs aur sahi HTTP status codes." },
    why: { en: "Clean APIs make frontend & mobile integration predictable.", hi: "Sahi status code se frontend turant samajhta hai kya hua." },
    mistake: { en: "Returning HTTP 200 OK even when validation failed!", hi: "Error aane par bhi 200 OK bhej dena!" },
    hint: "400 = Bad input, 401 = Not logged in, 403 = Logged in but forbidden.",
    monster: { sprite: "🚦", name: "200-On-Error Trickster" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "User submits an empty email on POST /signup. Which status code should your API return?", options: ["200", "400", "201"], answer: 1, explain: "400 Bad Request signals invalid user input!" },
        { q: "User A tries to delete User B's private invoice. Which status code?", options: ["403 Forbidden (or 404)", "200 OK", "301 Redirect"], answer: 0, explain: "403/404 blocks unauthorized access to another user's resource!" }
      ]
    }
  },
  {
    day: 54, world: 4, emoji: "🔐", xp: 140, coins: 35,
    title: { en: "Auth: Bcrypt Password Hashing & JWT", hi: "Authentication: Bcrypt Hashing aur JWT" },
    story: {
      en: "NEVER store plain passwords! Scramble them one-way with bcrypt, and hand out signed JWT tickets after login.",
      hi: "Password kabhi plain text mein save mat karo! Bcrypt se hash karo, aur login ke baad JWT token do."
    },
    learn: { en: "bcrypt.hash / compare, jwt.sign / verify, httpOnly cookies", hi: "Bcrypt hashing, JWT signing aur secret protection." },
    why: { en: "If a database leaks, hashed passwords protect your users.", hi: "Agar DB leak ho jaye tab bhi bcrypt users ke passwords bachata hai." },
    mistake: { en: "Storing plain-text passwords or hardcoding JWT_SECRET in Git.", hi: "Plain password save karna ya JWT secret code mein likhna." },
    hint: "Reject passwords shorter than 8 chars and NEVER store raw password.",
    monster: { sprite: "🥷", name: "Plaintext Thief" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the security bug! Store passwordHash (not password) and use env secret.",
      starter: `function createUserRecord(email, password, hashFn) {\n  // BUG: storing raw password!\n  return { email, password };\n}`,
      verify: `const res = createUserRecord("a@b.com", "secret123", p => "hashed_" + p); return res.password === undefined && res.passwordHash === "hashed_secret123";`
    }
  },
  {
    day: 55, world: 4, emoji: "🏗️", xp: 125, coins: 30,
    title: { en: "Clean Backend Architecture", hi: "Routes, Controllers, Services Architecture" },
    story: {
      en: "Don't dump 500 lines of SQL inside one Express route! Split into Routes -> Controllers -> Services.",
      hi: "Ek hi route mein saara code mat bharo! Routes (rasta), Controllers (request/response) aur Services (logic) alag rakho."
    },
    learn: { en: "Separation of concerns: Route -> Controller -> Service -> DB", hi: "Layered architecture se clean aur testable backend." },
    why: { en: "Makes unit testing and bug fixes 10x easier.", hi: "Logic alag hone se tests likhna aur bugs theek karna aasaan hota hai." },
    mistake: { en: "Mixing res.status().json() inside reusable business logic.", hi: "Business logic mein Express ka res object ghusana." },
    hint: "Order: HTTP Route -> Auth Middleware -> Controller -> Service -> Database.",
    monster: { sprite: "🧱", name: "God-Route Monster" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the clean backend request flow from outside in!",
      blocks: ["HTTP Request", "Auth & Rate-Limit Middleware", "Controller (Validate Input)", "Service (Business Logic)", "Database Query"],
      distractors: ["Inline HTML in SQL"]
    }
  },
  {
    day: 56, world: 4, emoji: "📜", xp: 125, coins: 30,
    title: { en: "Structured Logging & Error Middleware", hi: "Logging aur Global Error Handler" },
    story: {
      en: "When production breaks at 2 AM, structured logs (without passwords!) tell you exactly which request failed.",
      hi: "Raat ko 2 baje server error aaye to structured logs (bina passwords!) turant batate hain kya hua."
    },
    learn: { en: "Express error middleware (err, req, res, next), redacting secrets", hi: "Global error handler aur logs mein secrets chhupana." },
    why: { en: "Never leak stack traces or DB passwords to users in production.", hi: "User ko internal stack trace dikhane se hackers ko madad milti hai." },
    mistake: { en: "Logging req.body.password or Authorization headers!", hi: "Logs mein user ka password ya token print kar dena!" },
    hint: "Strip password and token before returning sanitized log object.",
    monster: { sprite: "📢", name: "Secret-Leaker Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write safeLog(payload) returning a copy WITHOUT 'password' or 'token' fields!",
      starter: `function safeLog(payload) {\n  const copy = { ...payload };\n  // Remove sensitive fields before logging\n  return copy;\n}`,
      tests: [
        { label: "Removes password & token", expr: `(() => { const out = safeLog({ userId: 1, password: "123", token: "abc" }); return out.userId === 1 && out.password === undefined && out.token === undefined; })()` }
      ]
    }
  },
  {
    day: 57, world: 4, emoji: "🐘", xp: 130, coins: 30,
    title: { en: "SQL & PostgreSQL Essentials", hi: "SQL aur PostgreSQL: Tables aur Relations" },
    story: {
      en: "Databases store app memory permanently! SQL tables organize users, orgs, and tasks like super-fast spreadsheets.",
      hi: "Database app ki permanent memory hai! PostgreSQL tables mein data relations ke saath safe rehta hai."
    },
    learn: { en: "SELECT, WHERE, ORDER BY, LIMIT, Foreign Keys", hi: "SELECT, WHERE, LIMIT aur parameterized queries." },
    why: { en: "PostgreSQL powers most modern startups and SaaS apps.", hi: "Lagbhag har modern SaaS ke peeche PostgreSQL hota hai." },
    mistake: { en: "String-concatenating user input into SQL (SQL Injection!).", hi: "User input ko seedha SQL string mein jodna (SQL Injection khatra!)." },
    hint: "Select id, title from tasks where org_id = $1 limit 20.",
    monster: { sprite: "💉", name: "SQL-Injection Viper" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a safe parameterized SQL query for a tenant's tasks!",
      blocks: ["SELECT id, title", "FROM tasks", "WHERE org_id = $1", "ORDER BY created_at DESC", "LIMIT 20;"],
      distractors: ["WHERE org_id = '" + "${input}'"]
    }
  },
  {
    day: 58, world: 4, emoji: "🔺", xp: 130, coins: 35,
    title: { en: "Prisma ORM & Migrations", hi: "Prisma ORM: Type-Safe Database Queries" },
    story: {
      en: "Prisma lets you write clean JavaScript/TypeScript queries with autocomplete and tracked schema migrations!",
      hi: "Prisma se aap JS/TS mein hi type-safe database queries aur migrations chala sakte ho!"
    },
    learn: { en: "schema.prisma, prisma migrate, findMany, where + take", hi: "Prisma schema, migrations aur pagination (take/skip)." },
    why: { en: "Catches database column typos at compile time.", hi: "Column naam ki galti run hone se pehle pakdi jati hai." },
    mistake: { en: "Running findMany() without a take limit on huge tables.", hi: "Bina take limit ke lakhon rows ek saath fetch kar lena." },
    hint: "Filter by orgId and include take: 20.",
    monster: { sprite: "🦕", name: "Unbounded-Query Dino" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a tenant-safe, paginated Prisma query!",
      blocks: ["await prisma.task.findMany({", "where: { orgId },", "orderBy: { createdAt: 'desc' },", "take: 20,", "});"],
      distractors: ["take: 9999999,"]
    }
  },
  {
    day: 59, world: 4, emoji: "🍃", xp: 120, coins: 30,
    title: { en: "MongoDB & SQL vs NoSQL Tradeoffs", hi: "MongoDB aur SQL vs NoSQL Tradeoffs" },
    story: {
      en: "Documents vs Tables! Know when PostgreSQL's strict relations shine vs MongoDB's flexible JSON documents.",
      hi: "Kab SQL (PostgreSQL) aur kab NoSQL (MongoDB)? Har tool ke apne tradeoffs samajhna pro developer ki nishani hai."
    },
    learn: { en: "Collections/Documents, relations vs embedding, ACID", hi: "SQL relations/ACID vs NoSQL flexible documents." },
    why: { en: "Interviews love asking why you chose Postgres over Mongo (or vice versa).", hi: "Interviews mein ye sawal lagbhag har baar poochha jata hai." },
    mistake: { en: "Choosing a database purely by hype without considering relations.", hi: "Bina relations soche sirf trend dekh kar database chun lena." },
    hint: "Billing, permissions, and multi-tenant relational data fit SQL great.",
    monster: { sprite: "⚖️", name: "Schema-Chaos Imp" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You're building multi-tenant billing with invoices, orgs, users, and strict transactions. Best default?", options: ["PostgreSQL (Relational + ACID)", "Local text files", "Browser cookies"], answer: 0, explain: "Relational integrity and ACID transactions shine for billing & orgs!" }
      ]
    }
  },
  {
    day: 60, world: 4, emoji: "📐", xp: 130, coins: 30,
    title: { en: "Database Design & Indexes", hi: "Database Design, Foreign Keys aur Indexes" },
    story: {
      en: "An index is like a book's index page: instead of scanning 1,000,000 rows, the DB jumps straight to the answer!",
      hi: "Index kitaab ke index jaisa hai — lakhon rows padhne ke bajaye database seedha sahi jagah pahunchta hai!"
    },
    learn: { en: "@@index([orgId, createdAt]), @@unique([userId, ideaId])", hi: "Composite indexes aur unique constraints." },
    why: { en: "Fixes slow queries and enforces 'one vote per user' at DB level.", hi: "Query 100x tez hoti hai aur duplicate data rokta hai." },
    mistake: { en: "Indexing zero foreign keys, or indexing every single column blindly.", hi: "Foreign keys par index na lagana (ya har column par laga dena)." },
    hint: "Use @@unique([userId, ideaId]) so one user can vote only once!",
    monster: { sprite: "🐢", name: "Full-Table-Scan Tortoise" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "How do you guarantee at the database level that a user can upvote an idea ONLY ONCE?", options: ["Only disable the button in CSS", "Add a unique constraint on (userId, ideaId)", "Ask users politely"], answer: 1, explain: "DB unique constraints stay safe even under double-clicks or race conditions!" }
      ]
    }
  },
  {
    day: 61, world: 4, emoji: "⚡", xp: 125, coins: 30,
    title: { en: "Query Optimization & N+1 Fix", hi: "Query Optimization aur N+1 Problem" },
    story: {
      en: "Fetching 50 tasks and then running 50 separate DB queries for each author is the N+1 trap! Batch or join them.",
      hi: "50 tasks ke liye 50 alag author queries chalana N+1 trap hai! Ek hi include/join se kaam niptao."
    },
    learn: { en: "N+1 queries, select only needed fields, eager loading", hi: "N+1 problem pakadna aur select/include se fix karna." },
    why: { en: "Turns 101 slow DB round-trips into 1–2 fast queries.", hi: "101 slow queries ko 1-2 tez queries mein badalta hai." },
    mistake: { en: "Selecting huge unused columns or running await db.find inside a loop.", hi: "for loop ke andar await database query chalana." },
    hint: "Avoid await db inside loops; batch fetch with IN / include.",
    monster: { sprite: "🔁", name: "N+1 Vampire" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Looping over 100 orders and calling `await db.user.findUnique(...)` inside the loop causes what issue?", options: ["N+1 query bottleneck", "CSS overflow", "CORS error"], answer: 0, explain: "Fetch all needed user IDs in 1 batched query instead!" }
      ]
    }
  },
  {
    day: 62, world: 4, emoji: "🔴", xp: 125, coins: 30,
    title: { en: "Redis Caching & Rate Limiting", hi: "Redis: Ultra-Fast Cache aur Rate Limiting" },
    story: {
      en: "Redis lives in RAM — microseconds fast! Great for caching hot reads and blocking login brute-force attacks.",
      hi: "Redis RAM mein chalta hai — bijli ki raftaar! Hot data cache karne aur login rate-limiting mein best hai."
    },
    learn: { en: "GET/SET with TTL, cache-aside pattern, rate limits", hi: "TTL (expiry), cache-aside aur rate limit." },
    why: { en: "Protects your database from traffic spikes and password guessing.", hi: "Traffic badhne ya brute-force attack par DB ko bachata hai." },
    mistake: { en: "Caching without TTL (memory fills up) or crashing if Redis is down.", hi: "TTL na lagana ya Redis band hone par poori site gira dena." },
    hint: "Write a simple in-memory rate limiter function for practice!",
    monster: { sprite: "🤖", name: "Brute-Force Bot Swarm" },
    gameType: "js-runner",
    challenge: {
      prompt: "Implement allowRequest(count, maxAllowed = 10) returning true if count <= maxAllowed, else false.",
      starter: `function allowRequest(count, maxAllowed = 10) {\n  // Return boolean\n}`,
      tests: [
        { label: "Allows 10th request", expr: "allowRequest(10, 10) === true" },
        { label: "Blocks 11th request (429!)", expr: "allowRequest(11, 10) === false" }
      ]
    }
  },
  {
    day: 63, world: 4, emoji: "🧪", xp: 135, coins: 35,
    title: { en: "Backend Testing: Vitest & Supertest", hi: "Backend Testing: Vitest aur Supertest" },
    story: {
      en: "Tests are your safety net! Run automated checks on auth, status codes, and edge cases before every deploy.",
      hi: "Tests aapka safety net hain! Har deploy se pehle automated checks chalao taaki purani cheez na toote."
    },
    learn: { en: "describe/it/expect, testing 201, 400, 401, 403 paths", hi: "Happy path ke saath 400/401/403 error cases test karna." },
    why: { en: "Lets you refactor confidently without breaking users' data.", hi: "Bina dar ke code sudharne ki azaadi deta hai." },
    mistake: { en: "Only testing the happy 200 path and skipping error/auth cases.", hi: "Sirf success test likhna aur galat input/unauthorized test chhodna." },
    hint: "Order: Arrange input -> Act (request) -> Assert status 400.",
    monster: { sprite: "🪲", name: "Regression Gremlin" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a Supertest check verifying empty title returns 400!",
      blocks: ["it('rejects empty title', async () => {", "const res = await request(app).post('/tasks').send({ title: '' });", "expect(res.status).toBe(400);", "});"],
      distractors: ["expect(res.status).toBe(200);"]
    }
  },
  {
    day: 64, world: 4, emoji: "🏢", xp: 140, coins: 35,
    title: { en: "Multi-Tenant Isolation (Org Guard)", hi: "Multi-Tenant Security: Ek Org ka Data Doosre se Alag" },
    story: {
      en: "In a SaaS app, Company A must NEVER see or delete Company B's tasks — always scope queries by req.user.orgId!",
      hi: "SaaS mein Company A kabhi Company B ka data na dekh sake! Har query mein orgId check lagana zaroori hai."
    },
    learn: { en: "Scoping find/update/delete by BOTH id and orgId", hi: "id ke saath hamesha orgId check lagana." },
    why: { en: "One missing orgId check is a catastrophic SaaS data leak!", hi: "Ek chhoti chook se saare clients ka data leak ho sakta hai!" },
    mistake: { en: "Querying only `where: { id }` without `orgId: req.user.orgId`.", hi: "Sirf task id check karna aur orgId bhool jana." },
    hint: "Filter by t.id === taskId && t.orgId === userOrgId!",
    monster: { sprite: "👁️", name: "Cross-Tenant Spy" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the tenant leak! Only return the task if BOTH id AND orgId match.",
      starter: `function getTask(tasks, taskId, userOrgId) {\n  // BUG: ignores userOrgId!\n  return tasks.find(t => t.id === taskId) || null;\n}`,
      verify: `const db = [{ id: 1, orgId: "A", title: "Secret A" }, { id: 2, orgId: "B", title: "Secret B" }]; return getTask(db, 1, "B") === null && getTask(db, 2, "B")?.title === "Secret B";`
    }
  },
  {
    day: 65, world: 4, emoji: "🏰", xp: 170, coins: 50, isBoss: true,
    title: { en: "Project 7: TaskHub Multi-Tenant Backend", hi: "Project 7: TaskHub Multi-Tenant Backend" },
    story: {
      en: "World 4 Boss! Build TaskHub's createTask validator that validates title, enforces tenant orgId, and returns status 201 or 400!",
      hi: "World 4 Boss! TaskHub backend ka createTask handler banao jo validation aur tenant orgId dono check kare!"
    },
    learn: { en: "Validation + Auth/Org check + Status codes in one flow", hi: "Validation + Org guard + Status codes ek saath." },
    why: { en: "Core pattern behind every real B2B SaaS backend.", hi: "Har asli SaaS backend ka dil yahi pattern hai." },
    mistake: { en: "Taking orgId from req.body instead of trusted req.user.orgId.", hi: "req.body se orgId maan lena instead of authenticated session." },
    hint: "If !user?.orgId -> 401; if !title?.trim() -> 400; else return { status: 201, task: { title: title.trim(), orgId: user.orgId } }.",
    monster: { sprite: "🐉", name: "Dungeon Warden" },
    gameType: "js-runner",
    challenge: {
      prompt: "Implement handleCreateTask(user, body) enforcing auth (401), valid title (400), and orgId from user (201).",
      starter: `function handleCreateTask(user, body) {\n  if (!user || !user.orgId) return { status: 401 };\n  // Validate body?.title and return { status: 400 } or { status: 201, task: { title, orgId: user.orgId } }\n}`,
      tests: [
        { label: "401 when unauthenticated", expr: `handleCreateTask(null, { title: "Hi" }).status === 401` },
        { label: "400 on empty title", expr: `handleCreateTask({ orgId: "o1" }, { title: "  " }).status === 400` },
        { label: "201 uses user.orgId (ignores spoofed body.orgId)", expr: `(() => { const r = handleCreateTask({ orgId: "o1" }, { title: "Ship", orgId: "evil" }); return r.status === 201 && r.task.orgId === "o1"; })()` }
      ]
    }
  },

  // ================= WORLD 5: CLOUD, SECURITY & PAYMENTS (DAYS 66-74) =================
  {
    day: 66, world: 5, emoji: "🛡️", xp: 135, coins: 35,
    title: { en: "Web Security (OWASP Top 10)", hi: "Web Security: XSS, CSRF aur Injection se Bachav" },
    story: {
      en: "Put shields on your castle! Stop XSS scripts, SQL injection, and broken access control before hackers knock.",
      hi: "Apne qile par dhaal lagao! XSS, SQL injection aur broken access control ko pehle hi roko."
    },
    learn: { en: "XSS escaping, parameterized queries, Helmet headers, CORS", hi: "XSS rokna, parameterized SQL aur strict CORS." },
    why: { en: "One breach destroys user trust overnight.", hi: "Ek security breach saalon ki mehnat aur bharosa khatam kar sakta hai." },
    mistake: { en: "Setting CORS origin: '*' with credentials: true.", hi: "Credentials ke saath CORS '*' khula chhodna." },
    hint: "Escape < and > or use textContent, never innerHTML for user input.",
    monster: { sprite: "🦠", name: "XSS Shadow" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the XSS vulnerability! Render userInput safely using textContent.",
      starter: `<div id="comment"></div>\n<script>\n  const userInput = "<img src=x onerror=alert(1)>";\n  document.getElementById("comment").innerHTML = userInput;\n</script>`,
      verify: `return !code.includes(".innerHTML") && code.includes(".textContent");`
    }
  },
  {
    day: 67, world: 5, emoji: "🏎️", xp: 130, coins: 30,
    title: { en: "Backend Performance & Caching", hi: "Backend Performance: Compression aur Caching" },
    story: {
      en: "Speed up slow APIs with compression, pagination, and smart caching headers.",
      hi: "Slow API ko tez karne ke liye compression, pagination aur caching headers ka istemal karo."
    },
    learn: { en: "Gzip/Brotli, cursor pagination, Cache-Control", hi: "Pagination, compression aur Cache-Control headers." },
    why: { en: "Handles 10x traffic on the exact same server.", hi: "Bina mehenga server liye 10 guna zyada users sambhalte ho." },
    mistake: { en: "Returning all 50,000 rows in one GET /posts response.", hi: "Ek hi API call mein saare 50,000 records bhej dena." },
    hint: "Cap pageSize with Math.min(limit, 100).",
    monster: { sprite: "🐢", name: "Payload Giant" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write clampPageSize(limit) defaulting to 20 and capping max at 100.",
      starter: `function clampPageSize(limit) {\n  // If not positive finite number -> 20, else cap at 100\n}`,
      tests: [
        { label: "Caps 5000 -> 100", expr: "clampPageSize(5000) === 100" },
        { label: "Defaults 0 or NaN -> 20", expr: "clampPageSize(0) === 20 && clampPageSize(NaN) === 20" },
        { label: "Keeps 25 -> 25", expr: "clampPageSize(25) === 25" }
      ]
    }
  },
  {
    day: 68, world: 5, emoji: "🐳", xp: 135, coins: 35,
    title: { en: "Docker: 'Works on My Machine' Solved", hi: "Docker: App ko Container mein Pack Karna" },
    story: {
      en: "Docker packs your Node version, libraries, and app into one shipping container that runs identically everywhere!",
      hi: "Ab 'mere laptop par chal raha tha' bahana khatam! Docker aapke app ko ek container mein pack karta hai."
    },
    learn: { en: "Dockerfile (FROM, WORKDIR, COPY, RUN, CMD)", hi: "Dockerfile ke steps aur non-root container basics." },
    why: { en: "Predictable deploys across laptops, staging, and cloud.", hi: "Laptop aur cloud server dono par bilkul same environment." },
    mistake: { en: "Copying node_modules or .env inside Docker build (add .dockerignore!).", hi: ".dockerignore ke bina node_modules ya .env image mein daalna." },
    hint: "FROM node:22-alpine -> WORKDIR -> COPY package*.json -> RUN npm ci -> COPY . -> CMD.",
    monster: { sprite: "📦", name: "Works-On-My-Laptop Troll" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble an efficient layer-cached Dockerfile!",
      blocks: ["FROM node:22-alpine", "WORKDIR /app", "COPY package*.json ./", "RUN npm ci --omit=dev", "COPY . .", "CMD [\"node\", \"server.mjs\"]"],
      distractors: ["COPY .env /app/.env"]
    }
  },
  {
    day: 69, world: 5, emoji: "⚙️", xp: 130, coins: 35,
    title: { en: "CI/CD Pipelines (GitHub Actions)", hi: "CI/CD: Automatic Test aur Deploy" },
    story: {
      en: "Every push triggers a robot inspector that runs lint, tests, and build before anything reaches production!",
      hi: "Har git push par ek robot khud tests aur build chalaye — yahi CI/CD pipeline hai!"
    },
    learn: { en: "GitHub Actions YAML: on push -> checkout -> install -> test", hi: "Automatic test aur build workflow." },
    why: { en: "Stops broken code from ever reaching live customers.", hi: "Toota hua code live users tak pahunchne se pehle hi ruk jata hai." },
    mistake: { en: "Skipping tests in CI when rushing a hotfix.", hi: "Jaldi mein CI checks skip kar dena." },
    hint: "Order: Checkout -> Setup Node -> npm ci -> npm test -> npm run build.",
    monster: { sprite: "🤖", name: "Broken-Build Gremlin" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the CI pipeline jobs correctly!",
      blocks: ["actions/checkout@v4", "actions/setup-node@v4", "run: npm ci", "run: npm test", "run: npm run build"],
      distractors: ["run: rm -rf tests"]
    }
  },
  {
    day: 70, world: 5, emoji: "☁️", xp: 135, coins: 35,
    title: { en: "Cloud Deployment & Env Secrets", hi: "Cloud Deploy, Env Vars aur Healthchecks" },
    story: {
      en: "Deploy your full-stack app + Postgres to the cloud with proper env vars and a /health check endpoint.",
      hi: "Full-stack app + database ko cloud par deploy karo aur /health endpoint se monitoring rakho."
    },
    learn: { en: "Managed Postgres, env vars, healthchecks, zero-downtime", hi: "Cloud environment variables aur /health endpoint." },
    why: { en: "Cloud platforms restart crashed containers automatically if /health fails.", hi: "App atke to cloud khud /health dekh kar restart kar deta hai." },
    mistake: { en: "Forgetting to run database migrations before starting new code.", hi: "Naya code deploy karke DB migration chalana bhool jana." },
    hint: "Always keep DATABASE_URL and API keys in platform env settings.",
    monster: { sprite: "🌩️", name: "Downtime Storm" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Your app works locally, crashes immediately on cloud deploy with `Missing DATABASE_URL`. Why?", options: [".env is gitignored so you must set env vars in cloud dashboard", "The monitor is too bright", "HTML needs more divs"], answer: 0, explain: "Cloud providers inject secrets via their dashboard env settings!" }
      ]
    }
  },
  {
    day: 71, world: 5, emoji: "🏛️", xp: 135, coins: 35,
    title: { en: "System Design Foundations", hi: "System Design: Load Balancers, Cache & Queues" },
    story: {
      en: "How does an app handle 100,000 users? Load balancers spread traffic, caches speed reads, and queues handle slow emails!",
      hi: "1 lakh users ek saath aayein to kya? Load balancer bheed baantta hai, Cache speed badhata hai, aur Queue email/PDF peeche chalata hai!"
    },
    learn: { en: "CDN, Load Balancer, DB Read Replicas, Background Queues", hi: "CDN, Load Balancer, Cache aur Background Queues." },
    why: { en: "Prevents API timeouts during heavy tasks like sending 1,000 emails.", hi: "Heavy kaam background mein daalne se API fast rehti hai." },
    mistake: { en: "Generating huge PDFs or sending 500 emails inside an HTTP request.", hi: "HTTP request ke andar hi 500 emails bhejne lagna." },
    hint: "Slow tasks (emails, video encoding) belong in a background queue.",
    monster: { sprite: "🚧", name: "Traffic-Jam Giant" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "When a user signs up, sending a welcome email takes 2 seconds. How keep /signup fast?", options: ["Make user wait 2s on a spinner", "Enqueue the email job to a background worker and return 201 immediately", "Skip signup"], answer: 1, explain: "Background queues keep API responses snappy!" }
      ]
    }
  },
  {
    day: 72, world: 5, emoji: "🎭", xp: 135, coins: 35,
    title: { en: "Frontend Testing: RTL & Playwright", hi: "Frontend Testing: React Testing Library & Playwright" },
    story: {
      en: "Test your UI like a real human! RTL tests components by visible labels; Playwright clicks through a real browser.",
      hi: "UI ko insaan ki tarah test karo: button dikhta hai ya nahi, click karne par login hota hai ya nahi!"
    },
    learn: { en: "getByRole('button'), Playwright E2E user flows", hi: "Accessible roles se test karna aur Playwright E2E flows." },
    why: { en: "Testing by role automatically verifies accessibility too!", hi: "Role se test likhne par accessibility bhi check ho jati hai!" },
    mistake: { en: "Testing internal CSS class names that break on minor styling tweaks.", hi: "CSS classes par test likhna jo har design change par toot jayein." },
    hint: "Prefer page.getByRole('button', { name: 'Sign in' }).",
    monster: { sprite: "🎭", name: "Flaky-Selector Imp" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a Playwright E2E login flow test!",
      blocks: ["await page.goto('/login');", "await page.getByLabel('Email').fill('dev@test.com');", "await page.getByRole('button', { name: 'Login' }).click();", "await expect(page).toHaveURL('/dashboard');"],
      distractors: ["await page.waitForTimeout(99999);"]
    }
  },
  {
    day: 73, world: 5, emoji: "🔑", xp: 135, coins: 35,
    title: { en: "Auth.js & Google OAuth Login", hi: "Auth.js aur 'Sign in with Google'" },
    story: {
      en: "Users love 1-click Google Login! Learn OAuth callbacks, sessions, and linking accounts safely.",
      hi: "1-click Google Login se signup badhta hai! OAuth redirect URI, session aur account linking samjho."
    },
    learn: { en: "OAuth 2.0 flow, callback URLs, server session check", hi: "OAuth flow, callback URLs aur server session." },
    why: { en: "Reduces password-reset headaches and boosts signups.", hi: "Users ko naya password yaad nahi rakhna padta." },
    mistake: { en: "Forgetting to whitelist the production callback URL in Google Console.", hi: "Deploy ke baad production callback URL add karna bhool jana." },
    hint: "Never trust client-sent userId; always read session on server.",
    monster: { sprite: "🪪", name: "OAuth-Mismatch Goblin" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Google OAuth fails in production with `redirect_uri_mismatch`. What's wrong?", options: ["Missing CSS file", "Your live https://.../api/auth/callback/google URL isn't in Authorized Redirect URIs", "Need more RAM"], answer: 1, explain: "Exact HTTPS callback URLs must match Google Cloud Console!" }
      ]
    }
  },
  {
    day: 74, world: 5, emoji: "💳", xp: 170, coins: 50, isBoss: true,
    title: { en: "World 5 Boss: Stripe / Payments & Webhooks", hi: "World 5 Boss: Payments aur Webhook Verification" },
    story: {
      en: "World 5 Boss! Never unlock Pro access just because a user visited /success — ONLY unlock after verifying the signed payment webhook!",
      hi: "World 5 Boss! Sirf /success page khulne par Pro mat do — server par payment signature verify karke hi plan unlock karo!"
    },
    learn: { en: "Checkout sessions, signed webhooks, idempotency", hi: "Signed webhook verification aur duplicate event protection." },
    why: { en: "Protects your SaaS from free-upgrade URL tricks.", hi: "Koi hacker seedha /success URL khol kar free mein Pro nahi ban sakta." },
    mistake: { en: "Skipping webhook signature verification or unlocking on client redirect.", hi: "Signature check na karna ya client redirect par hi upgrade kar dena." },
    hint: "Verify signature first; return false/400 if invalid!",
    monster: { sprite: "🏴‍☠️", name: "Fake-Receipt Pirate" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write verifyAndActivate(sigValid, eventProcessed) returning 'activated', 'ignored_duplicate', or 'rejected_400'.",
      starter: `function verifyAndActivate(sigValid, eventProcessed) {\n  // 1. If !sigValid -> 'rejected_400'\n  // 2. If eventProcessed -> 'ignored_duplicate'\n  // 3. Else -> 'activated'\n}`,
      tests: [
        { label: "Invalid signature rejected 400", expr: `verifyAndActivate(false, false) === "rejected_400"` },
        { label: "Duplicate webhook ignored safely", expr: `verifyAndActivate(true, true) === "ignored_duplicate"` },
        { label: "Valid fresh webhook activates!", expr: `verifyAndActivate(true, false) === "activated"` }
      ]
    }
  }
];
