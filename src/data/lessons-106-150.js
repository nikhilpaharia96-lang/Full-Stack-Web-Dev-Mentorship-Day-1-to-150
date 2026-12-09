export const LESSONS_106_150 = [
  // ================= WORLD 7: FREELANCE, GROWTH & DSA ARENA (DAYS 106-139) =================
  {
    day: 106, world: 7, emoji: "🔁", xp: 130, coins: 35,
    title: { en: "Retainers & Recurring Income", hi: "Retainers aur Recurring Income" },
    story: { en: "Project ends, payment ends! A maintenance retainer (like a gym membership with clear limits) brings predictable care for backups & uptime.", hi: "Project khatam to payment khatam! Retainer matlab har mahine fixed fee, fixed kaam (uptime, backups, 4h small changes) — par bina 'unlimited' jhooth bole!" },
    learn: { en: "Retainer scope, reply SLA vs fix time, uptime check.mjs", hi: "Maintenance plan limits, reply time aur site uptime script." },
    why: { en: "Keeps client sites healthy and builds steady recurring income.", hi: "Client ki site safe rehti hai aur income thodi steady ho sakti hai." },
    mistake: { en: "Promising 'unlimited changes' or '24/7 support' when solo.", hi: "'Unlimited changes' ya '24/7 support' bol dena jab aap akele ho." },
    hint: "Return true if res.ok is true, else false; measure ms with Date.now().",
    monster: { sprite: "⏰", name: "Unlimited-Changes Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write summarizeCheck(ok, status, startMs, nowMs) returning `{ state: ok ? 'UP' : 'PROBLEM', status, ms: nowMs - startMs }`.",
      starter: `function summarizeCheck(ok, status, startMs, nowMs) {\n  // Return { state, status, ms }\n}`,
      tests: [
        { label: "UP with elapsed ms", expr: `(() => { const r = summarizeCheck(true, 200, 1000, 1140); return r.state === "UP" && r.status === 200 && r.ms === 140; })()` },
        { label: "PROBLEM on 503", expr: `summarizeCheck(false, 503, 500, 750).state === "PROBLEM"` }
      ]
    }
  },
  {
    day: 107, world: 7, emoji: "💰", xp: 135, coins: 35,
    title: { en: "Pricing Tune: Floor Rate & Project Quote", hi: "Pricing Tune Karna: Rate aur Quote Formula" },
    story: { en: "Just like a tiffin maker counts gas, veggies, and time — calculate your minimum hourly floor before quoting!", hi: "Tiffin wala sirf sabzi nahi, gas aur time bhi jodta hai! Apni zaroorat + kharche ÷ billable hours se minimum rate nikalo." },
    learn: { en: "rate = (need + costs) / billableHours, buffer for revisions", hi: "Minimum hourly floor aur 20% buffer ke saath quote." },
    why: { en: "Underpricing causes burnout; math lets you explain your price calmly.", hi: "Kam price se burnout hota hai; hisaab se price explain karna aasaan hota hai." },
    mistake: { en: "Giving discounts without reducing scope, or forgetting deploy/testing hours.", hi: "Scope kam kiye bina discount dena ya testing ke ghante bhoolna." },
    hint: "Check all inputs are finite & billableHours > 0; total = Math.ceil(rate * projectHours * (1 + buffer)).",
    monster: { sprite: "💸", name: "Underpricing Gremlin" },
    gameType: "js-runner",
    challenge: {
      prompt: "Complete quote({ need, costs, billableHours, projectHours, buffer = 0.2 }) matching Day 107's formula!",
      starter: `function quote({ need, costs, billableHours, projectHours, buffer = 0.2 }) {\n  if (billableHours <= 0) throw new Error("Invalid input");\n  // Compute rate and total = Math.ceil(rate * projectHours * (1 + buffer))\n}`,
      tests: [
        { label: "quote(40000, 5000, 60, 40) -> { rate: 750, total: 36000 }", expr: `(() => { const q = quote({ need: 40000, costs: 5000, billableHours: 60, projectHours: 40 }); return q.rate === 750 && q.total === 36000; })()` },
        { label: "Throws on billableHours <= 0", expr: `(() => { try { quote({ need: 1, costs: 1, billableHours: 0, projectHours: 10 }); return false; } catch { return true; } })()` }
      ]
    }
  },
  {
    day: 108, world: 7, emoji: "🤝", xp: 130, coins: 35,
    title: { en: "Referrals & Testimonials (With Permission)", hi: "Referrals aur Testimonials Sahi Tarike Se" },
    story: { en: "When a tailor does great work, people tell friends! Ask happy clients gently 7 days after launch — never spam.", hi: "Achha darzi mile to log dost ko naam batate hain! Delivery ke 7 din baad khush client se pyaar se referral maango." },
    learn: { en: "Timing referrals after delivery, capping follow-ups, privacy", hi: "7 din baad follow-up, followUpCount cap aur permission." },
    why: { en: "Referred leads already carry built-in trust.", hi: "Jaan-pehchaan se aaye clients mein pehle se bharosa hota hai." },
    mistake: { en: "Writing fake testimonials or spamming the same client 5 times.", hi: "Fake testimonial likhna ya baar-baar message karke pareshan karna." },
    hint: "Filter clients where c.happy && !c.asked && c.followUpCount < 2.",
    monster: { sprite: "🤐", name: "Shy-Ask Phantom" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write dueReferrals(clients) returning names where happy === true, asked === false, and followUpCount < 2!",
      starter: `function dueReferrals(clients) {\n  // Filter happy && !asked && followUpCount < 2, return array of names\n}`,
      tests: [
        { label: "Respects followUpCount < 2 cap", expr: `JSON.stringify(dueReferrals([{name:"Bakery",happy:true,asked:false,followUpCount:1},{name:"Gym",happy:true,asked:false,followUpCount:2}])) === JSON.stringify(["Bakery"])` }
      ]
    }
  },
  {
    day: 109, world: 7, emoji: "📈", xp: 125, coins: 30,
    title: { en: "Upsell Without Being Pushy", hi: "Upsell, Bina Pushy Bane" },
    story: { en: "Show proof first! E.g. 'Your site's homepage images are 4MB and slow on 4G — want me to speed them up?'", hi: "Zabardasti mat becho — saboot dikhao! 'Aapki site ki 4MB photo phone par slow hai, speed optimize kar doon?'" },
    learn: { en: "Evidence-backed suggestions, Lighthouse audits", hi: "Lighthouse data dikhakar helpful upgrade suggest karna." },
    why: { en: "Helpful upgrades feel like care, not sales pressure.", hi: "Asli problem dikhane par upsell madad jaisa lagta hai." },
    mistake: { en: "Pitching SEO packages with zero data about their site.", hi: "Bina kisi real audit ke random services bechna." },
    hint: "Sort images descending by sizeKb and return the largest one's name.",
    monster: { sprite: "🖼️", name: "4MB-Photo Sloth" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write largestImage(images) returning the filename of the heaviest image.",
      starter: `function largestImage(images) {\n  // images: [{ file: "a.png", sizeKb: 120 }, ...]\n}`,
      tests: [
        { label: "Finds heaviest image", expr: `largestImage([{ file: "icon.png", sizeKb: 20 }, { file: "hero.jpg", sizeKb: 3800 }]) === "hero.jpg"` }
      ]
    }
  },
  {
    day: 110, world: 7, emoji: "⏰", xp: 120, coins: 30,
    title: { en: "Time Management & Focus Blocks", hi: "Time Management: Deep Work Blocks" },
    story: { en: "Juggling client work, SaaS, and learning? Block 45-min distraction-free focus sprints instead of multitasking!", hi: "Client work, SaaS aur learning ek saath? Multitasking chhodo, 45 minute ke focus blocks banao!" },
    learn: { en: "Time blocking, planned vs actual tracking", hi: "Focus blocks aur planned vs actual hours track karna." },
    why: { en: "Deep uninterrupted coding finishes tasks twice as fast.", hi: "Bina notification ke 45 min code 3 ghante ke bikhre kaam se tez hota hai." },
    mistake: { en: "Checking WhatsApp/Twitter every 4 minutes while debugging.", hi: "Code karte waqt har 4 minute mein phone dekhna." },
    hint: "Protect deep coding mornings; batch replies later.",
    monster: { sprite: "📱", name: "Notification Gremlin" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You have 3 hours today for coding + client messages. Best schedule?", options: ["Reply to every ping every 2 minutes", "Two 60-min distraction-free coding blocks + dedicated 30-min comms block", "Watch 4 hours of tutorials"], answer: 1, explain: "Protected focus blocks protect deep coding energy!" }
      ]
    }
  },
  {
    day: 111, world: 7, emoji: "🗣️", xp: 125, coins: 30,
    title: { en: "User Feedback & Interviews", hi: "User Feedback Lena aur Priority Tay Karna" },
    story: { en: "Don't ask 'Do you like my app?' (people lie to be polite!). Ask 'What took the longest or frustrated you last week?'", hi: "'App pasand aaya?' poochhne par sab 'haan' bolte hain! Poochho: 'Aakhri baar kahan atke aur kya mushkil laga?'" },
    learn: { en: "Non-leading interview questions, validating feedback API (400/201)", hi: "Asli dard samajhne wale sawal aur API validation." },
    why: { en: "Builds features people actually pay for.", hi: "Wahi features bante hain jinki sach mein zaroorat hai." },
    mistake: { en: "Building every single feature request from 1 loud user.", hi: "Ek user ke kehne par poora product badal dena." },
    hint: "Trim message and reject empty feedback.",
    monster: { sprite: "🙉", name: "Polite-Compliment Mirage" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which interview question reveals real user problems?", options: ["'Isn't our dashboard super cool?'", "'Walk me through the last time you tried to do this task — where did you get stuck?'", "'Will you pay ₹5000 right now?'"], answer: 1, explain: "Past behavior reveals real friction!" }
      ]
    }
  },
  {
    day: 112, world: 7, emoji: "🛠️", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Mini Project: Client Tracker", hi: "Mini Project: Client Tracker (localStorage)" },
    story: { en: "Day 112 Mini Project! Build a Client Retainer Tracker UI that adds clients and marks overdue follow-ups!", hi: "Day 112 Mini Project! Ek Client Tracker banao jo client ka naam, retainer aur follow-up add kare!" },
    learn: { en: "DOM lists, localStorage, sorting overdue follow-ups", hi: "Client tracker UI aur follow-up list banana." },
    why: { en: "Never forget a follow-up or retainer renewal date.", hi: "Kisi client ko follow-up karna kabhi nahi bhoologe." },
    mistake: { en: "Putting private client notes inside public GitHub repos.", hi: "Asli client ke naam/numbers public GitHub par dalna." },
    hint: "On #saveClient click, append a <li> with client name to #clients.",
    monster: { sprite: "📒", name: "Forgotten-Lead Moth" },
    gameType: "live-web",
    challenge: {
      prompt: "Wire #saveClient so clicking it adds #cname.value into #clients list!",
      starter: `<input id="cname" placeholder="Client name" />\n<button id="saveClient">Save Client</button>\n<ul id="clients"></ul>\n<script>\n  document.getElementById("saveClient").onclick = () => {\n    // Add #cname.value safely using textContent to #clients\n  };\n</script>`,
      check: `doc.getElementById("cname").value = "Demo Bakery"; doc.getElementById("saveClient").click(); return doc.querySelector("#clients li")?.textContent.includes("Demo Bakery") ? { ok: true, msg: "Client Tracker works!" } : { ok: false, msg: "Clicking #saveClient should append an <li> with #cname.value!" };`
    }
  },
  {
    day: 113, world: 7, emoji: "🔄", xp: 125, coins: 30,
    title: { en: "Iterate Using RICE Scoring", hi: "Feedback se Iterate Karna (RICE Score)" },
    story: { en: "Too many ideas, limited hours! Score ideas with RICE: (Reach × Impact × Confidence) ÷ Effort.", hi: "Ideas 20 hain par waqt kam! RICE formula lagao: (Reach × Impact × Confidence) ÷ Effort!" },
    learn: { en: "RICE prioritization formula & defining 1 success metric", hi: "RICE score nikalna aur success metric tay karna." },
    why: { en: "Picks high-impact, low-effort wins first.", hi: "Kam mehnat mein sabse bada asar dene wala kaam pehle hota hai." },
    mistake: { en: "Spending 3 weeks on a huge low-reach feature.", hi: "3 hafte aise feature mein lagana jise 2 log bhi na use karein." },
    hint: "Return (reach * impact * confidence) / effort.",
    monster: { sprite: "🎲", name: "Random-Roadmap Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write riceScore({ reach, impact, confidence, effort })!",
      starter: `function riceScore({ reach, impact, confidence, effort }) {\n  if (effort <= 0) throw new Error("Effort > 0");\n  // Return (reach * impact * confidence) / effort\n}`,
      tests: [
        { label: "Computes RICE score", expr: "riceScore({ reach: 100, impact: 2, confidence: 0.8, effort: 4 }) === 40" }
      ]
    }
  },
  {
    day: 114, world: 7, emoji: "💳", xp: 135, coins: 35,
    title: { en: "First Paying Customers Safely", hi: "Pehle Paying Customers aur Payment Security" },
    story: { en: "Getting your first paying customer is huge! Make sure your server rejects invalid payment webhook signatures with 400.", hi: "Pehla paying customer sabse khaas hota hai! Hamesha server par signature verify karo — invalid signature par 400 bhejo." },
    learn: { en: "Paid offer clarity, server-side signature verification", hi: "Paid offer aur webhook signature verify karna." },
    why: { en: "Protects revenue and builds trust with payment gateways.", hi: "Fake payment requests se aapka app 100% safe rehta hai." },
    mistake: { en: "Enabling Pro plan inside frontend JS without backend verification.", hi: "Backend verify kiye bina frontend par plan upgrade kar dena." },
    hint: "Return 400 when expectedSig !== receivedSig.",
    monster: { sprite: "🪙", name: "Spoofed-Webhook Bandit" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write verifyWebhook(expectedSig, receivedSig) returning 200 if exact non-empty match, else 400.",
      starter: `function verifyWebhook(expectedSig, receivedSig) {\n  // Check non-empty strings & exact equality\n}`,
      tests: [
        { label: "Valid match -> 200", expr: `verifyWebhook("sig_123", "sig_123") === 200` },
        { label: "Bad or missing sig -> 400", expr: `verifyWebhook("sig_123", "fake") === 400 && verifyWebhook("", "") === 400` }
      ]
    }
  },
  {
    day: 115, world: 7, emoji: "📄", xp: 120, coins: 30,
    title: { en: "1-Page Honest Resume Polish", hi: "1-Page Honest Resume Polish" },
    story: { en: "Keep your resume 1 clean page: top 3 real projects with 2 sharp bullets each (what you built + how you tested/deployed it)!", hi: "1 page ka saaf resume: top 3 projects, har ek mein 2 crisp bullets — aur sirf wahi likho jo sach mein aata hai!" },
    learn: { en: "1-page layout, matching skills to JD, zero fake claims", hi: "1-page resume aur job description ke hisaab se keywords." },
    why: { en: "Honest resumes survive technical interviews easily.", hi: "Sach likhne par interview mein kabhi fasonge nahi." },
    mistake: { en: "Listing 30 skills you watched one 5-minute video on.", hi: "30 aisi skills likh dena jinka ek line code bhi na likha ho." },
    hint: "Focus on deployed proof and real engineering actions.",
    monster: { sprite: "📜", name: "4-Page-Fluff Scroll" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which project bullet belongs on a polished 1-page full-stack resume?", options: ["'Knows HTML CSS JS React Node Docker AWS K8s AI'", "'Built multi-tenant TaskHub (Node, Prisma, Postgres) with orgId isolation & Supertest auth tests'"], answer: 1, explain: "Specific, verifiable engineering beats buzzword soup!" }
      ]
    }
  },
  {
    day: 116, world: 7, emoji: "🎤", xp: 135, coins: 35,
    title: { en: "Mock Interview: Debounce + Cancel", hi: "Mock Interview: Debounce aur cancel()" },
    story: { en: "Classic interview coding challenge! Build a debounce(fn, delay) function with a .cancel() method!", hi: "Interview ka favourite sawal! Debounce function banao aur usme .cancel() method bhi jodo!" },
    learn: { en: "Closures, clearTimeout, authn vs authz explanation", hi: "Closures, setTimeout/clearTimeout aur cancel()." },
    why: { en: "Tests real JavaScript mastery (closures + timers + cleanup).", hi: "Is ek sawal se closures, timers aur cleanup sab check ho jata hai." },
    mistake: { en: "Forgetting to clearTimeout(timerId) before setting the next timer.", hi: "Pichhla timer clear kiye bina naya timer laga dena." },
    hint: "Store timerId; inside debounced(...args) clearTimeout(timerId) and setTimeout; attach debounced.cancel = () => clearTimeout(timerId).",
    monster: { sprite: "🎙️", name: "Timer-Leak Sphinx" },
    gameType: "js-runner",
    challenge: {
      prompt: "Complete debounce(fn, delay) with a .cancel() method!",
      starter: `function debounce(fn, delay) {\n  let timerId = null;\n  function debounced(...args) {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn(...args), delay);\n  }\n  // Add debounced.cancel = () => { ... }\n  return debounced;\n}`,
      tests: [
        { label: "Has cancel method that clears timer", expr: `typeof debounce(() => {}, 50).cancel === "function"` },
        { label: "Cancel prevents execution", expr: `(() => { let ran = false; const d = debounce(() => { ran = true; }, 10); d(); d.cancel(); return new Promise(r => setTimeout(() => r(!ran), 30)); })()` }
      ]
    }
  },
  {
    day: 117, world: 7, emoji: "🧩", xp: 140, coins: 35,
    title: { en: "DSA Practice: Hash Map & Two Sum", hi: "DSA Practice: Hash Map Pattern (Two Sum)" },
    story: { en: "Instead of slow O(n²) nested loops, use a JavaScript Map/Object to look up complements in O(n) instant time!", hi: "Do nested loops (O(n²)) ki jagah Map/Object use karo — ek hi pass O(n) mein Two Sum solve!" },
    learn: { en: "O(n) Hash Map lookup, Two Sum, time complexity", hi: "Map se O(n) lookup aur time complexity samajhna." },
    why: { en: "Hash maps solve ~40% of real-world coding interview problems.", hi: "Coding interviews ke lagbhag 40% sawal Hash Map se tez solve hote hain." },
    mistake: { en: "Reusing the same index twice (checking seen before storing current).", hi: "Ek hi number ko do baar count kar lena." },
    hint: "Store seen.set(nums[i], i); check need = target - nums[i] in seen!",
    monster: { sprite: "🧮", name: "O(n²)-Loop Hydra" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write twoSum(nums, target) returning indices [i, j] in O(n) time!",
      starter: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    // If seen has need, return [seen.get(need), i]; else seen.set(nums[i], i)\n  }\n  return [];\n}`,
      tests: [
        { label: "twoSum([2,7,11,15], 9) -> [0,1]", expr: `JSON.stringify(twoSum([2,7,11,15], 9)) === "[0,1]"` },
        { label: "twoSum([3,2,4], 6) -> [1,2]", expr: `JSON.stringify(twoSum([3,2,4], 6)) === "[1,2]"` }
      ]
    }
  },
  {
    day: 118, world: 7, emoji: "🧪", xp: 135, coins: 35,
    title: { en: "Advanced Testing: Mocks & Multi-Tenant Tests", hi: "Advanced Testing: Fake Timers aur Isolation Tests" },
    story: { en: "Don't wait 60 seconds in tests! Use fake timers, and ALWAYS write a test proving Tenant A cannot read Tenant B!", hi: "Tests mein 60 second mat ruko — fake timers chalao, aur ye test pakka likho ki Tenant A, Tenant B ka data na padh sake!" },
    learn: { en: "vi.useFakeTimers(), vi.advanceTimersByTime(), isolation tests", hi: "Fake timers aur multi-tenant isolation test." },
    why: { en: "Keeps your test suite under 2 seconds and security ironclad.", hi: "Tests secondon mein chalte hain aur tenant leak impossible hota hai." },
    mistake: { en: "Hitting real paid Stripe/OpenAI APIs inside unit tests.", hi: "Unit tests mein asli paid API call chala dena." },
    hint: "Write an assertion testing Tenant B gets 404/403 on Tenant A's record.",
    monster: { sprite: "⏳", name: "Slow-Test Turtle" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a multi-tenant isolation security test!",
      blocks: ["it('blocks tenant B from reading tenant A task', async () => {", "const res = await request(app).get(`/tasks/${taskA.id}`).set(authTenantB);", "expect([403, 404]).toContain(res.status);", "});"],
      distractors: ["expect(res.status).toBe(200);"]
    }
  },
  {
    day: 119, world: 7, emoji: "📡", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Mini Project: Uptime Monitor Stats", hi: "Mini Project: Uptime Monitor (history.json)" },
    story: { en: "Level up Day 106's script! Track check history and compute Uptime % and Average Response Time!", hi: "Day 119 Mini Project! History records se website ka Uptime % aur Average Response Time (ms) nikalo!" },
    learn: { en: "Calculating uptime % & average ms from history logs", hi: "History array se uptime % aur avg ms calculate karna." },
    why: { en: "Real SLA dashboards show clients proof their site stayed online.", hi: "Client ko live uptime proof dikhane ke liye best tool hai." },
    mistake: { en: "Dividing by zero when history array is empty!", hi: "Empty history par 0 se divide karke NaN laana!" },
    hint: "If logs.length === 0 return { uptimePct: 100, avgMs: 0 }.",
    monster: { sprite: "📉", name: "Divide-By-Zero Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write calcUptime(logs) returning `{ uptimePct, avgMs }` rounded to whole numbers.",
      starter: `function calcUptime(logs) {\n  if (!logs.length) return { uptimePct: 100, avgMs: 0 };\n  // logs: [{ ok: true, ms: 120 }, { ok: false, ms: 300 }]\n}`,
      tests: [
        { label: "3/4 UP -> 75% uptime", expr: `calcUptime([{ok:true,ms:100},{ok:true,ms:200},{ok:true,ms:100},{ok:false,ms:400}]).uptimePct === 75` },
        { label: "Avg ms = 200", expr: `calcUptime([{ok:true,ms:100},{ok:true,ms:200},{ok:true,ms:100},{ok:false,ms:400}]).avgMs === 200` }
      ]
    }
  },
  {
    day: 120, world: 7, emoji: "🔍", xp: 130, coins: 35,
    title: { en: "Observability: Logs, Metrics & Slow Flags", hi: "Observability: Logs, Request IDs aur Slow Flag" },
    story: { en: "Add a unique requestId to every API request and flag slow requests (> 1000ms) so you spot bottlenecks fast!", hi: "Har request ko ek requestId do aur 1000ms se zyada time lene par `slow: true` flag lagao!" },
    learn: { en: "Logs vs Metrics vs Traces, request IDs, slow query flag", hi: "Request ID aur 1000ms slow threshold." },
    why: { en: "Makes production debugging 10x faster.", hi: "Slow API ko turant pakad sakte ho." },
    mistake: { en: "Logging unstructured console.log('error') with zero context.", hi: "Bina requestId ya duration ke sirf 'error' print karna." },
    hint: "Set slow: durationMs > 1000 in the returned log entry.",
    monster: { sprite: "🔍", name: "Black-Box Fog" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write buildRequestLog(reqId, status, durationMs) adding `slow: durationMs > 1000`.",
      starter: `function buildRequestLog(reqId, status, durationMs) {\n  // Return { reqId, status, durationMs, slow }\n}`,
      tests: [
        { label: "Flags > 1000ms as slow: true", expr: `buildRequestLog("r1", 200, 1250).slow === true` },
        { label: "Fast <= 1000ms is slow: false", expr: `buildRequestLog("r2", 200, 900).slow === false` }
      ]
    }
  },
  {
    day: 121, world: 7, emoji: "🔐", xp: 130, coins: 35,
    title: { en: "Data Privacy: Minimization, Export & Delete", hi: "Data Privacy: Kam Data, Export aur Delete" },
    story: { en: "Collect only data you genuinely need, let users export THEIR own data, and honor account deletion!", hi: "Sirf zaroori data lo, user ko sirf APNA data export karne do, aur delete karne ka haq do!" },
    learn: { en: "Data minimization, scoped user export, cascade delete", hi: "Data inventory aur user-scoped export." },
    why: { en: "Respects users and complies with privacy laws globally.", hi: "Users ka bharosa aur privacy rules dono safe rehte hain." },
    mistake: { en: "Exporting ALL users' tasks in GET /api/export instead of filtering by req.user.id!", hi: "Export mein sirf current user ki jagah sabka data bhej dena!" },
    hint: "Filter items strictly by item.userId === currentUserId.",
    monster: { sprite: "🗃️", name: "Data-Hoarder Monster" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the privacy bug! Scope exportMyTasks so a user exports ONLY their own tasks.",
      starter: `function exportMyTasks(allTasks, currentUserId) {\n  // BUG: leaks everyone's tasks!\n  return allTasks;\n}`,
      verify: `const list = [{ userId: "u1", title: "A" }, { userId: "u2", title: "B" }]; const out = exportMyTasks(list, "u1"); return out.length === 1 && out[0].title === "A";`
    }
  },
  {
    day: 122, world: 7, emoji: "📱", xp: 125, coins: 30,
    title: { en: "React Native & Expo Intro", hi: "React Native Intro: Ek React Skill, Mobile App" },
    story: { en: "Your React skills transfer straight to mobile with Expo! <View>, <Text>, and <Pressable> replace <div>, <p>, <button>.", hi: "React aati hai to mobile app bhi door nahi! Bas <div> ki jagah <View> aur <p> ki jagah <Text> lagta hai." },
    learn: { en: "View, Text, Pressable, PWA vs Native App tradeoffs", hi: "Expo components aur PWA vs Mobile App farak." },
    why: { en: "Don't build native apps if a mobile website solves the client's need cheaper!", hi: "Jab mobile website kaam kar de to faltu mehenga native app mat suggest karo!" },
    mistake: { en: "Using <div> or HTML CSS strings inside React Native.", hi: "React Native mein HTML <div> tag likh dena." },
    hint: "Match React Native core tags cleanly.",
    monster: { sprite: "📲", name: "HTML-In-Native Imp" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a React Native Expo counter component with Reset!",
      blocks: ["<View>", "<Text>Count: {count}</Text>", "<Button title=\"+1\" onPress={() => setCount(c => c + 1)} />", "<Button title=\"Reset\" onPress={() => setCount(0)} />", "</View>"],
      distractors: ["<div>Count</div>"]
    }
  },
  {
    day: 123, world: 7, emoji: "📊", xp: 125, coins: 30,
    title: { en: "Freelancing Funnel Review", hi: "Freelancing Funnel: Numbers se Bottleneck Pakdo" },
    story: { en: "Outreach -> Replies -> Calls -> Proposals -> Paid! Track your 30-day numbers so you know WHICH step to fix.", hi: "Messages -> Replies -> Calls -> Proposals -> Paid! Numbers dekh kar pata chalta hai kahan sudhar karna hai." },
    learn: { en: "Funnel conversion math & spotting bottlenecks", hi: "Funnel steps aur conversion % nikalna." },
    why: { en: "If 50 messages get 0 replies, fix your message; if 5 proposals get 0 deals, fix scope/pricing!", hi: "Sahi jagah sudhar karne se mehnat bekar nahi jati." },
    mistake: { en: "Guessing why deals aren't closing without tracking numbers.", hi: "Numbers likhe bina andaze se pareshan hona." },
    hint: "Compute percentage cleanly and guard against dividing by 0.",
    monster: { sprite: "🕳️", name: "Leaky-Funnel Troll" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write convRate(part, total) returning rounded percentage (0 if total === 0).",
      starter: `function convRate(part, total) {\n  // Return Math.round((part / total) * 100), or 0 if total <= 0\n}`,
      tests: [
        { label: "5 of 25 -> 20%", expr: "convRate(5, 25) === 20" },
        { label: "Handles 0 total safely", expr: "convRate(0, 0) === 0" }
      ]
    }
  },
  {
    day: 124, world: 7, emoji: "📝", xp: 120, coins: 30,
    title: { en: "Case Studies That Win Clients", hi: "Case Study jo Kaam Laaye" },
    story: { en: "Clients don't care about 'useMemo' — explain the bakery's before/after problem in plain words under 200 words!", hi: "Client ko simple bhasha mein batao: pehle kya problem thi, aapne kya banaya, aur usse kya fayda hua!" },
    learn: { en: "Non-tech client language, before/after result", hi: "Simple language mein Problem -> Solution -> Result." },
    why: { en: "Makes non-technical business owners say 'That's exactly what I need!'", hi: "Business owners ko apna fayda turant samajh aata hai." },
    mistake: { en: "Writing a 1,500-word jargon essay nobody finishes reading.", hi: "1500 shabdon ka tech essay likhna jo koi na padhe." },
    hint: "Keep it crisp, client-focused, and easy to skim.",
    monster: { sprite: "📖", name: "Jargon-Wall Giant" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which 1-line summary works best in a client case study?", options: ["'Implemented React 19 hydration with Tailwind CSS v4 tokens'", "'Built a mobile-first menu & WhatsApp order page that cut phone-order mistakes for a local bakery'"], answer: 1, explain: "Speak in clear client results!" }
      ]
    }
  },
  {
    day: 125, world: 7, emoji: "🔁", xp: 130, coins: 30,
    title: { en: "SaaS Retention & Churn", hi: "SaaS Retention aur Churn Samajhna" },
    story: { en: "Getting users is useless if they leave next month! Define 'active user' meaningfully and ask polite exit questions on cancel.", hi: "Naye users lana tabhi kaam ka hai jab purane users rukein! Churn rate measure karo aur cancel par pyaar se reason poochho." },
    learn: { en: "Churn % = (churned / startUsers) * 100, optional exit feedback", hi: "Monthly churn % aur cancel par optional exit feedback." },
    why: { en: "Small drops in churn compound massive growth over 12 months.", hi: "Churn kam karne se product lambe samay tak chalta hai." },
    mistake: { en: "Hiding the Cancel button (dark pattern!) instead of fixing product value.", hi: "Cancel button chhupana (ganda dark pattern) instead of app sudharna." },
    hint: "Make cancellation easy and ask 1 optional question.",
    monster: { sprite: "🕳️", name: "Leaky-Bucket Demon" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write calcChurnPct(startCustomers, lostCustomers) rounded to 1 decimal.",
      starter: `function calcChurnPct(startCustomers, lostCustomers) {\n  if (startCustomers <= 0) return 0;\n  // Return Number(((lostCustomers / startCustomers) * 100).toFixed(1))\n}`,
      tests: [
        { label: "5 lost out of 100 -> 5", expr: "calcChurnPct(100, 5) === 5" },
        { label: "Handles 0 start", expr: "calcChurnPct(0, 0) === 0" }
      ]
    }
  },
  {
    day: 126, world: 7, emoji: "📈", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Mini Project: Funnel Dashboard", hi: "Mini Project: Funnel Dashboard (index.html)" },
    story: { en: "Day 126 Mini Project! Build an interactive Funnel Calculator that shows Outreach -> Reply -> Deal conversion %!", hi: "Day 126 Mini Project! Apna Funnel Dashboard banao jo Outreach se Deal tak % turant calculate kare!" },
    learn: { en: "Live DOM calculation & number validation", hi: "Input values lekar live conversion % dikhana." },
    why: { en: "Seeing real percentages weekly keeps your outreach sharp.", hi: "Har hafte apne numbers dekhne se clarity rehti hai." },
    mistake: { en: "Showing NaN% when inputs are empty or 0.", hi: "Khali input par screen par NaN% dikha dena." },
    hint: "Read #sent.value and #replies.value as Number, guard sent > 0, display in #rateOut.",
    monster: { sprite: "📊", name: "NaN%-Display Imp" },
    gameType: "live-web",
    challenge: {
      prompt: "Make #calcBtn calculate reply % from #sent and #replies and show e.g. '25%' in #rateOut!",
      starter: `<input id="sent" type="number" value="20" />\n<input id="replies" type="number" value="5" />\n<button id="calcBtn">Calculate</button>\n<p id="rateOut">0%</p>\n<script>\n  document.getElementById("calcBtn").onclick = () => {\n    // Compute Math.round((replies / sent) * 100) + "%" (0% if sent <= 0)\n  };\n</script>`,
      check: `doc.getElementById("sent").value = "40"; doc.getElementById("replies").value = "10"; doc.getElementById("calcBtn").click(); return doc.getElementById("rateOut").textContent.includes("25%") ? { ok: true, msg: "Funnel Dashboard live!" } : { ok: false, msg: "With 40 sent and 10 replies, #rateOut should show 25%!" };`
    }
  },
  {
    day: 127, world: 7, emoji: "🧯", xp: 125, coins: 30,
    title: { en: "Scope Creep & Difficult Clients", hi: "Scope Creep aur Mushkil Clients Handle Karna" },
    story: { en: "Client says 'Bas ek chhota SaaS dashboard aur jod do free mein'! Respond politely with a clear change-order quote.", hi: "Client bole 'Bas ek chhota feature aur free mein jod do' — gussa nahi, pyaar se scope aur extra quote samjhao!" },
    learn: { en: "Revision caps, polite boundary scripts, change quotes", hi: "Revision limit aur out-of-scope ka polite jawab." },
    why: { en: "Protects your hours and keeps client relationships respectful.", hi: "Aapka waqt aur izzat dono bachte hain." },
    mistake: { en: "Saying 'haan okay' to 10 free extra pages and getting bitter later.", hi: "Har extra kaam free mein haan bol kar baad mein burnout hona." },
    hint: "Acknowledge happily -> clarify it's outside original scope -> offer time & cost option.",
    monster: { sprite: "🐙", name: "Scope-Creep Slime" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Mid-project, client asks for a brand-new Blog + CMS not in the agreed contract. Best reply?", options: ["Ignore their messages", "Happy to build that! Since it's outside our v1 scope, here is a quick add-on quote & timeline — or we can add it in Phase 2.", "Work 40 extra hours free"], answer: 1, explain: "Polite, clear, and gives the client a fair choice!" }
      ]
    }
  },
  {
    day: 128, world: 7, emoji: "🚨", xp: 135, coins: 35,
    title: { en: "Backups & Incident Response", hi: "Backups (pg_dump) aur Incident Response Plan" },
    story: { en: "An untested backup is NOT a backup! Practice restoring a DB dump and keep a calm 1-page incident checklist.", hi: "Bina restore test kiye backup par bharosa mat karo! Incident aaye to shanti se triage -> fix/rotate keys -> inform users." },
    learn: { en: "pg_dump + restore test, triage, key rotation, user comms", hi: "Restore test aur incident ke waqt key rotation + communication." },
    why: { en: "Calm preparation turns disasters into 15-minute recoveries.", hi: "Taiyari hone par bada incident bhi jaldi sambhal jata hai." },
    mistake: { en: "Deleting production backups or hiding breaches from affected users.", hi: "Restore kabhi test na karna ya secret leak par keys rotate na karna." },
    hint: "If an API key leaks: revoke/rotate immediately, check logs, notify if user data impacted.",
    monster: { sprite: "🔥", name: "2-AM-Outage Dragon" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the Incident Response steps when a secret key is accidentally exposed!",
      blocks: ["1. Revoke & rotate the exposed key immediately", "2. Check access logs for unauthorized activity", "3. Remove secret from git history & deploy fix", "4. Write short post-mortem & notify affected users if needed"],
      distractors: ["5. Hope nobody notices"]
    }
  },
  {
    day: 129, world: 7, emoji: "🏗️", xp: 140, coins: 35,
    title: { en: "System Design: URL Shortener", hi: "System Design: URL Shortener (P2002 + Redis)" },
    story: { en: "Classic System Design! Shorten URLs, retry up to 3 times on code collision (Prisma P2002), and fall back to DB if Redis goes down!", hi: "URL Shortener design: code takraye (P2002) to 3 baar retry karo, aur agar Redis band ho to DB se redirect chala kar dikhao!" },
    learn: { en: "Short code generation, P2002 collision retry, Redis fallback", hi: "Collision retry aur Redis down fallback." },
    why: { en: "Teaches resilience — caching failure shouldn't crash redirects!", hi: "Cache fail hone par bhi main app chalta rehna chahiye!" },
    mistake: { en: "Crashing the whole redirect endpoint if Redis throws a connection error.", hi: "Redis band hote hi poora redirect crash kar dena." },
    hint: "Try cache -> catch/miss -> read DB.",
    monster: { sprite: "💥", name: "Code-Collision Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write createShortCodeWithRetry(generateFn, isTakenFn, maxTries = 3) returning a free code or null.",
      starter: `function createShortCodeWithRetry(generateFn, isTakenFn, maxTries = 3) {\n  for (let i = 0; i < maxTries; i++) {\n    // generate code; if !isTakenFn(code) return code\n  }\n  return null;\n}`,
      tests: [
        { label: "Retries until free code", expr: `(() => { let n = 0; return createShortCodeWithRetry(() => "c" + (++n), c => c !== "c3", 3) === "c3"; })()` },
        { label: "Returns null after maxTries", expr: `createShortCodeWithRetry(() => "taken", () => true, 3) === null` }
      ]
    }
  },
  {
    day: 130, world: 7, emoji: "🔎", xp: 125, coins: 30,
    title: { en: "Portfolio Audit & Mobile Check", hi: "Portfolio Audit: Client ki Nazar se Site Check" },
    story: { en: "Audit your portfolio on a phone! Fix pinch-to-zoom (remove maximum-scale=1), add a clear 1-line positioning statement, and test WhatsApp/contact links.", hi: "Phone par apni site check karo: maximum-scale=1 hatao taaki zoom chale, aur upar 1 line likho ki aap kiski kya madad karte ho!" },
    learn: { en: "Removing maximum-scale=1, clear positioning line, working CTAs", hi: "Zoom accessibility fix aur client-friendly hero line." },
    why: { en: "A real bug fixed on your portfolio immediately improves conversions!", hi: "Live portfolio ki chhoti galtiyan hatane se client bharosa badhta hai." },
    mistake: { en: "Blocking user pinch-to-zoom with user-scalable=no / maximum-scale=1.", hi: "Viewport mein maximum-scale=1 lagakar zoom block karna." },
    hint: "Remove maximum-scale=1 from the viewport <meta> tag!",
    monster: { sprite: "🔎", name: "Locked-Zoom Gremlin" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the viewport accessibility bug from Day 130/150: remove maximum-scale=1 and user-scalable=no!",
      starter: `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1, user-scalable=no" />`,
      verify: `return code.includes("width=device-width") && !code.includes("maximum-scale=1") && !code.includes("user-scalable=no");`
    }
  },
  {
    day: 131, world: 7, emoji: "♿", xp: 125, coins: 30,
    title: { en: "Accessibility Re-check", hi: "Accessibility Re-check: Keyboard & Labels" },
    story: { en: "Unplug your mouse for 2 minutes and Tab through your app! Every input needs a label and every icon button needs an aria-label.", hi: "2 minute ke liye mouse chhod kar sirf Tab key se site chalao! Har icon button par aria-label aur input par label lagao." },
    learn: { en: "Keyboard navigation, aria-label on icon buttons, zoom test", hi: "Tab navigation aur icon buttons par aria-label." },
    why: { en: "Accessible sites work better for screen readers and keyboard power-users.", hi: "Screen readers aur keyboard users sab aasani se use kar pate hain." },
    mistake: { en: "An icon-only <button>🔍</button> with no accessible name.", hi: "Sirf emoji wala button rakhna jisme aria-label na ho." },
    hint: "Add aria-label=\"Search\" to the icon button.",
    monster: { sprite: "🕶️", name: "Unlabeled-Icon Shadow" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Make this icon-only button accessible by adding a descriptive aria-label!",
      starter: `<button type="button">🔍</button>`,
      verify: `const d = new DOMParser().parseFromString(code, "text/html"); const b = d.querySelector("button"); return b && (b.getAttribute("aria-label") || "").trim().length > 2;`
    }
  },
  {
    day: 132, world: 7, emoji: "🛡️", xp: 135, coins: 35,
    title: { en: "API Security Re-check: 429 Rate Limit", hi: "API Security Re-check: Login Rate Limit (429)" },
    story: { en: "Block credential stuffing! After 10 failed login attempts from an IP, return HTTP 429 Too Many Requests.", hi: "Login route par rate limit lagao — 10 tries ke baad 11th try par 429 Too Many Requests bhejo!" },
    learn: { en: "Login rate limiting (429), input validation, Supertest checks", hi: "Login par 429 rate limit aur input validation." },
    why: { en: "Stops automated password guessing bots.", hi: "Password guess karne wale bots turant ruk jate hain." },
    mistake: { en: "Returning detailed 'Wrong password' vs 'Email not found' hints to attackers.", hi: "Login error mein batana ki email galat hai ya password (attacker ko clue milta hai)." },
    hint: "Return 429 if attempts >= 10, else check credentials (200 or 401).",
    monster: { sprite: "🤖", name: "Credential-Stuffer Bot" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write loginGuard(attemptsSoFar, validPass) returning 429 if attemptsSoFar >= 10, 200 if validPass, else 401.",
      starter: `function loginGuard(attemptsSoFar, validPass) {\n  // Check rate limit FIRST (attemptsSoFar >= 10 -> 429)\n}`,
      tests: [
        { label: "11th attempt (attemptsSoFar=10) -> 429", expr: "loginGuard(10, true) === 429" },
        { label: "Valid within limit -> 200", expr: "loginGuard(2, true) === 200" },
        { label: "Wrong pass within limit -> 401", expr: "loginGuard(2, false) === 401" }
      ]
    }
  },
  {
    day: 133, world: 7, emoji: "🗳️", xp: 150, coins: 40, isMiniProject: true,
    title: { en: "Mini Project: Feedback Voting Board", hi: "Mini Project: XSS-Safe Feedback Board" },
    story: { en: "Day 133 Mini Project! Build an interactive Feedback Board where users submit ideas and upvote the top one safely!", hi: "Day 133 Mini Project! Ek Feedback Board banao jahan log idea daalein aur vote dein — aur XSS se bachne ke liye textContent use karo!" },
    learn: { en: "XSS-safe textContent rendering, unique (userId, ideaId) votes", hi: "textContent rendering aur vote sorting." },
    why: { en: "Great real SaaS feature + security practice combined.", hi: "Asli SaaS feature aur XSS security dono ki practice!" },
    mistake: { en: "Rendering idea titles with innerHTML (anyone submitting `<script>` hacks users!).", hi: "Idea title ko innerHTML se dikhana (XSS attack ho sakta hai!)." },
    hint: "Use textContent to show #ideaIn.value inside a <li> and update #voteCount.",
    monster: { sprite: "🗳️", name: "Vote-Rigging Gremlin" },
    gameType: "live-web",
    challenge: {
      prompt: "Wire #postIdea so adding an idea renders it safely with textContent inside #board!",
      starter: `<input id="ideaIn" placeholder="Feature idea..." />\n<button id="postIdea">Post</button>\n<ul id="board"></ul>\n<script>\n  document.getElementById("postIdea").onclick = () => {\n    // Append <li> with textContent = ideaIn.value (never innerHTML!)\n  };\n</script>`,
      check: `doc.getElementById("ideaIn").value = "<img src=x>"; doc.getElementById("postIdea").click(); const li = doc.querySelector("#board li"); return li && li.textContent.includes("<img src=x>") && !li.querySelector("img") ? { ok: true, msg: "Feedback Board live & XSS-safe!" } : { ok: false, msg: "Render #ideaIn.value using textContent so '<img src=x>' appears as plain text!" };`
    }
  },
  {
    day: 134, world: 7, emoji: "🗣️", xp: 120, coins: 30,
    title: { en: "Behavioral Interviews (STAR Format)", hi: "Behavioral Interview: STAR Formula" },
    story: { en: "When asked 'Tell me about a tough bug or mistake', tell a crisp 90-second true story: Situation -> Task -> Action -> Result!", hi: "Interview mein 'Ek galti ya mushkil bug batao' poochhein to 90 second mein STAR sunao: Situation, Task, Action, Result!" },
    learn: { en: "STAR structure, owning mistakes honestly", hi: "STAR framework aur galti ko imaandari se samjhana." },
    why: { en: "Teams hire people who stay calm, own mistakes, and fix root causes.", hi: "Teams aise logon ko rakhti hain jo galti chhupate nahi balki sudharte hain." },
    mistake: { en: "Blaming teammates or saying 'I never make mistakes'.", hi: "Doosron par ilzam lagana ya bolna 'Mujhse kabhi galti nahi hoti'." },
    hint: "Situation -> Task -> Action -> Result.",
    monster: { sprite: "🎙️", name: "Rambling-Story Troll" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the STAR behavioral answer blocks!",
      blocks: ["Situation: Production login slowed to 3s after traffic spike", "Task: Find root cause without taking site offline", "Action: Added composite DB index + 429 rate limit + regression test", "Result: Login dropped to 45ms and stayed stable"],
      distractors: ["Blame the intern"]
    }
  },
  {
    day: 135, world: 7, emoji: "🧩", xp: 140, coins: 35,
    title: { en: "DSA: Stack & Valid Parentheses", hi: "DSA: Stack (LIFO) aur Valid Parentheses" },
    story: { en: "Stacks work like a stack of plates (Last In, First Out)! Perfect for Undo buttons and matching `()[]{}` brackets!", hi: "Stack ek ke upar ek rakhi plates jaisa hai (Last In, First Out)! Undo button aur `([)]` check karne mein kamal karta hai." },
    learn: { en: "LIFO Stack push/pop, Valid Parentheses, Editor Undo", hi: "Stack LIFO pattern aur bracket matching." },
    why: { en: "Classic interview problem + powers browser history & undo!", hi: "Interview classic + browser Back button aur Undo isi se bante hain." },
    mistake: { en: "Returning true for '([)]' by only counting bracket totals instead of using a stack!", hi: "Sirf ginti karne se '([)]' galat pass ho jata hai — stack chahiye!" },
    hint: "Push opening brackets; on closing bracket check stack.pop() matches!",
    monster: { sprite: "📚", name: "Unbalanced-Bracket Beast" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write isValidParens(s) returning true only for properly nested (), [], {} brackets!",
      starter: `function isValidParens(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  // Loop chars: push openers, pop & match closers\n  return stack.length === 0;\n}`,
      tests: [
        { label: "'()[]{}' -> true", expr: `isValidParens("()[]{}") === true` },
        { label: "'([)]' -> false", expr: `isValidParens("([)]") === false` },
        { label: "'(' -> false", expr: `isValidParens("(") === false` }
      ]
    }
  },
  {
    day: 136, world: 7, emoji: "⚙️", xp: 125, coins: 30,
    title: { en: "GitHub Actions Scheduled Cron Jobs", hi: "GitHub Actions: Scheduled Monitor Job" },
    story: { en: "Automate Day 119's uptime monitor to run every 6 hours on GitHub Actions — and fail loudly if a URL goes down!", hi: "Apne uptime monitor ko GitHub Actions schedule par automatic chalao — aur galat URL par job fail hona test karo!" },
    learn: { en: "on: schedule: cron, workflow_dispatch, exit codes", hi: "Cron schedule aur non-zero exit code par alert." },
    why: { en: "Free automated health checks without renting an extra server.", hi: "Bina extra server liye free automated checks chalte rehte hain." },
    mistake: { en: "Swallowing errors so process exits with 0 even when the site is DOWN.", hi: "Error chhupa lena jisse site down hone par bhi green tick dikhe." },
    hint: "Order: schedule cron -> checkout -> setup-node -> run monitor script.",
    monster: { sprite: "⏰", name: "Silent-Failure Imp" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a scheduled GitHub Actions monitoring workflow!",
      blocks: ["on:", "schedule: [{ cron: '0 */6 * * *' }]", "workflow_dispatch:", "steps:", "- uses: actions/checkout@v4", "- run: node monitor.mjs"],
      distractors: ["- run: exit 0 # ignore failure"]
    }
  },
  {
    day: 137, world: 7, emoji: "🤖", xp: 130, coins: 35,
    title: { en: "AI Feature Cost & Safety Guardrails", hi: "AI Feature: Cost Limit aur Safety" },
    story: { en: "If your SaaS charges ₹499/mo, calculate max daily AI requests per user so a heavy user doesn't cost ₹2,000!", hi: "Agar plan ₹499/mahina hai to daily AI cap rakho — warna ek hi user ₹2,000 ka AI bill bana dega!" },
    learn: { en: "Per-user daily quota, max cost calculation, budget alerts", hi: "Daily cap, max monthly cost math aur budget alerts." },
    why: { en: "Keeps AI startups profitable instead of losing money per user.", hi: "Har user par profit rehta hai, nuksaan nahi." },
    mistake: { en: "Offering 'Unlimited AI' on a ₹199 plan without calculating worst-case cost.", hi: "Bina hisaab lagaye saste plan par 'Unlimited AI' bol dena." },
    hint: "monthlyCost = dailyLimit * days * costPerCall; profitable if monthlyCost < planPrice.",
    monster: { sprite: "🔥", name: "Margin-Burner Dragon" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write isPlanSustainable(dailyLimit, costPerCall, planPrice) checking 30-day max AI cost < planPrice * 0.5.",
      starter: `function isPlanSustainable(dailyLimit, costPerCall, planPrice) {\n  // Compare dailyLimit * 30 * costPerCall < planPrice * 0.5\n}`,
      tests: [
        { label: "20 calls/day @ ₹0.5 on ₹999 plan -> sustainable (₹300 < ₹499.5)", expr: "isPlanSustainable(20, 0.5, 999) === true" },
        { label: "100 calls/day @ ₹1 on ₹499 plan -> unsustainable!", expr: "isPlanSustainable(100, 1, 499) === false" }
      ]
    }
  },
  {
    day: 138, world: 7, emoji: "🚀", xp: 125, coins: 30,
    title: { en: "Startup Idea Validation (Cheap & Fast)", hi: "Startup Idea Validation: Sasta aur Tez Test" },
    story: { en: "Don't spend 4 months coding in the dark! Write a clear hypothesis, pass/fail threshold, and talk to 3 potential buyers first.", hi: "4 mahine akele code karne se pehle 3 potential customers se baat karo aur saste mein idea test karo!" },
    learn: { en: "Hypothesis, pass/fail goal, customer discovery", hi: "Hypothesis aur clear pass/fail criteria banana." },
    why: { en: "Avoids building products nobody wants.", hi: "Aisi cheez banane se bachata hai jise koi kharidne wala na ho." },
    mistake: { en: "Asking friends/mom 'Is my idea good?' instead of real buyers.", hi: "Asli customers ke bajaye doston se tareef sunkar khush hona." },
    hint: "Define clear pass criteria (e.g., 3 out of 5 target shops agree to pilot).",
    monster: { sprite: "💭", name: "Echo-Chamber Ghost" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You want to build an invoice tool for tutors. Fastest 48-hour validation?", options: ["Build microservices + mobile apps first", "Write a 1-page mockup & talk to 5 tutors to see if they actually struggle with invoices", "Register 10 domains"], answer: 1, explain: "Talk to 5 real potential users before writing months of code!" }
      ]
    }
  },
  {
    day: 139, world: 7, emoji: "🌱", xp: 120, coins: 30,
    title: { en: "Avoiding Burnout: Sustainable Habit", hi: "Burnout se Bachna: Lambi Race ki Taiyari" },
    story: { en: "Full-stack mastery is a marathon, not a 3-day all-nighter! Schedule rest days, screen-off sleep, and track what energizes you.", hi: "Ye lambi race hai — 3 din raat bhar jaag kar thakna nahi! Hafte ka off-day, sone se pehle screen band, aur energy ka dhyan rakho." },
    learn: { en: "Weekly rest day, sleep hygiene, energy audit", hi: "Sustainable routine aur thakan se bachav." },
    why: { en: "Consistent 2 focused hours daily beats burnout sprints every time.", hi: "Roz 2 ghante shanti se kaam karna mahine mein ek baar crash hone se lakh guna behtar hai." },
    mistake: { en: "Coding until 3 AM every night and quitting in Week 3.", hi: "Har raat 3 baje tak jaag kar 3 hafte mein give up kar dena." },
    hint: "Rest is part of high performance.",
    monster: { sprite: "🔋", name: "Zero-Battery Vampire" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What keeps a developer growing steadily over 6+ months?", options: ["16-hour coding marathons with zero rest", "Consistent daily focus blocks + 1 weekly rest day + sleep", "Drinking 9 coffees at midnight"], answer: 1, explain: "Steady, rested consistency wins the long game!" }
      ]
    }
  },

  // ================= WORLD 8: GRANDMASTER CAPSTONE & FINAL EXAM (DAYS 140-150) =================
  {
    day: 140, world: 8, emoji: "🏁", xp: 140, coins: 40, isMiniProject: true,
    title: { en: "Skill Scorecard & Honest Self-Audit", hi: "Final Review aur Skill Scorecard (scorecard.mjs)" },
    story: { en: "Score your skills honestly 1–5 — and only count a 3+ if you have real code or a shipped project as proof!", hi: "Apni har skill ko 1-5 mein imaandari se score do — 3+ tabhi likho jab uska asli project/code saboot ho!" },
    learn: { en: "Evidence-based self-assessment across the stack", hi: "Saboot ke saath skill scorecard banana." },
    why: { en: "Pinpoints exact revision targets for Days 141–146.", hi: "Agle dino mein kis cheez ko revise karna hai, turant dikh jata hai." },
    mistake: { en: "Giving yourself 5/5 in Docker without ever running a container.", hi: "Bina practice kiye khud ko 5/5 de dena." },
    hint: "Compute average score across skills.",
    monster: { sprite: "📊", name: "Overconfidence Illusion" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write verifiedAverage(skills) averaging scores ONLY for skills where hasProof === true (0 if none).",
      starter: `function verifiedAverage(skills) {\n  // skills: [{ name: "React", score: 4, hasProof: true }, ...]\n}`,
      tests: [
        { label: "Counts only proven skills", expr: `verifiedAverage([{score:5,hasProof:false},{score:4,hasProof:true},{score:2,hasProof:true}]) === 3` },
        { label: "Handles no proven skills", expr: `verifiedAverage([{score:5,hasProof:false}]) === 0` }
      ]
    }
  },
  {
    day: 141, world: 8, emoji: "⚛️", xp: 140, coins: 35,
    title: { en: "React/Next Revision: Fix Fetch Race Bug", hi: "React/Next Revision: Fetch Race Condition Fix" },
    story: { en: "Classic UI bug! User clicks Tab A (slow 2s), then Tab B (fast 0.2s) — if Tab A finishes later, it overwrites Tab B!", hi: "Classic bug! User pehle Tab A click kare (slow) phir Tab B (fast) — purana slow response baad mein aakar naye data ko overwrite na kare!" },
    learn: { en: "AbortController / active request guard / TanStack Query", hi: "Latest request ID / AbortController se race condition rokna." },
    why: { en: "Prevents stale search results flashing over new queries.", hi: "Search results galat dikhne se bachte hain." },
    mistake: { en: "Setting state blindly after await fetch() without checking if request is still latest.", hi: "Bina check kiye ki request abhi latest hai ya nahi, state update kar dena." },
    hint: "Only apply result when reqId === latestId!",
    monster: { sprite: "🏎️", name: "Race-Condition Phantom" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the race condition! Only update `state.data` if `reqId === state.latestId`.",
      starter: `function applyIfLatest(state, reqId, payload) {\n  // BUG: overwrites even if reqId !== state.latestId!\n  state.data = payload;\n  return state;\n}`,
      verify: `const s = { latestId: 2, data: "Tab B" }; applyIfLatest(s, 1, "Old Tab A"); return s.data === "Tab B";`
    }
  },
  {
    day: 142, world: 8, emoji: "🗄️", xp: 145, coins: 40,
    title: { en: "Backend & DB Revision: Safe Tenant Delete", hi: "Backend Revision: Safe Multi-Tenant Delete" },
    story: { en: "Combine tenant check + safe delete! Always scope deletes by BOTH `id` AND `orgId` (`deleteMany` where id + orgId).", hi: "Delete route mein kabhi sirf id mat dekho — hamesha id AUR orgId dono match hone par hi delete karo!" },
    learn: { en: "Scoped deleteMany({ where: { id, orgId } }), 404 on count 0", hi: "id + orgId scoped delete aur pagination + index." },
    why: { en: "Stops one org from deleting another org's records by guessing IDs.", hi: "Koi bhi ID guess karke doosri company ka task delete nahi kar payega." },
    mistake: { en: "Using delete({ where: { id } }) without verifying orgId!", hi: "Sirf id se delete chala dena!" },
    hint: "Check t.id === id && t.orgId === orgId before removing.",
    monster: { sprite: "🗑️", name: "Cross-Org-Delete Demon" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix deleteOrgTask! Only delete if BOTH id AND orgId match, returning deleted count (1 or 0).",
      starter: `function deleteOrgTask(tasks, id, orgId) {\n  const idx = tasks.findIndex(t => t.id === id);\n  if (idx === -1) return 0;\n  tasks.splice(idx, 1);\n  return 1;\n}`,
      verify: `const arr = [{ id: 1, orgId: "A" }, { id: 2, orgId: "B" }]; const c1 = deleteOrgTask(arr, 1, "B"); const c2 = deleteOrgTask(arr, 1, "A"); return c1 === 0 && c2 === 1 && arr.length === 1;`
    }
  },
  {
    day: 143, world: 8, emoji: "🚢", xp: 135, coins: 35,
    title: { en: "Deploy Checklist & Rollback Drill", hi: "Deploy Checklist aur Rollback Plan" },
    story: { en: "Before pressing Deploy: check env vars, backups, tests, and know how to roll back to the previous working build in 60 seconds!", hi: "Deploy se pehle checklist check karo aur staging par ek baar pichhle version par rollback karne ki practice karo!" },
    learn: { en: "Pre/post deploy checks & instant rollback drill", hi: "Pre/post checks aur instant rollback." },
    why: { en: "Turns scary broken releases into calm 1-minute rollbacks.", hi: "Live bug aaye to 1 minute mein purana safe version wapas aa jata hai." },
    mistake: { en: "Running destructive DB column drops before verifying backward compatibility.", hi: "Aisi destructive DB migration chalana jisse purana code rollback na ho sake." },
    hint: "Order: Run tests & backup -> Deploy -> Smoke test -> Monitor logs (Rollback if failing).",
    monster: { sprite: "🚢", name: "Bad-Release Iceberg" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the safe Production Release & Rollback sequence!",
      blocks: ["Verify tests, env vars & recent DB backup", "Deploy new release to production", "Run live smoke tests (auth, core write, logs)", "If broken -> trigger immediate rollback to previous build"],
      distractors: ["Delete previous build immediately"]
    }
  },
  {
    day: 144, world: 8, emoji: "🎯", xp: 135, coins: 35,
    title: { en: "Capstone Polish Sprint (Must/Should/Later)", hi: "Capstone Polish: Must / Should / Later Triage" },
    story: { en: "Hand your flagship app to a new person WITHOUT helping them — watch where they get stuck, and triage fixes into Must / Should / Later!", hi: "Apna app kisi naye insaan ko bina madad kiye do — jahan wo atkein, unhe Must / Should / Later mein baant kar polish karo!" },
    learn: { en: "Usability testing & MoSCoW/Must-Should-Later triage", hi: "Bina guide kiye usability test aur Must/Should/Later." },
    why: { en: "Fixes confusing UX you were blind to because you built it.", hi: "Jo cheez aapko aasaan lagti hai, naya user wahin atakta hai." },
    mistake: { en: "Overloading v1 with 'Later' nice-to-haves before fixing 'Must' bugs.", hi: "Zaroori bugs chhod kar 'Later' features mein ulajhna." },
    hint: "Crash/auth bugs = Must; minor polish = Should; new ideas = Later.",
    monster: { sprite: "🔍", name: "Usability-Friction Troll" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "A first-time user can't find where to log in on mobile, AND you also want to add a confetti toggle. Which is MUST?", options: ["Confetti toggle", "Fixing mobile Login button visibility", "Adding 3D backgrounds"], answer: 1, explain: "Core entry flows are always MUST!" }
      ]
    }
  },
  {
    day: 145, world: 8, emoji: "🧪", xp: 145, coins: 40,
    title: { en: "Playwright E2E: Login -> Create Task", hi: "Main Flow ka Playwright E2E Test" },
    story: { en: "Test the whole critical path in a real headless browser: login, create task, AND confirm wrong password shows an error!", hi: "Playwright se asli browser mein login se task banane tak ka flow test karo — aur galat password wala error bhi!" },
    learn: { en: "Happy path E2E + negative invalid-password test", hi: "Login -> Create Task + Wrong password negative test." },
    why: { en: "Catches frontend-backend contract mismatches automatically.", hi: "Frontend aur backend ke beech koi bhi mismatch turant pakda jata hai." },
    mistake: { en: "Only testing successful login without testing rejected bad passwords.", hi: "Sirf sahi login test karna, galat password par error check na karna." },
    hint: "Test both valid login -> dashboard AND invalid password -> error visible.",
    monster: { sprite: "🤖", name: "Broken-Login Chimera" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble a Playwright E2E test covering invalid password rejection!",
      blocks: ["await page.goto('/login');", "await page.getByLabel('Password').fill('wrongpass');", "await page.getByRole('button', { name: 'Sign in' }).click();", "await expect(page.getByText('Invalid credentials')).toBeVisible();"],
      distractors: ["await expect(page).toHaveURL('/admin');"]
    }
  },
  {
    day: 146, world: 8, emoji: "🎬", xp: 130, coins: 35,
    title: { en: "3-Minute Capstone Demo", hi: "3-Minute Capstone Demo Taiyar Karna" },
    story: { en: "Record a crisp 3-minute demo: Problem -> Live Walkthrough -> 1 Technical Highlight -> Next Step! Watch once & improve 2 things.", hi: "3 minute ka crisp demo script likho: Problem -> Live Demo -> Security/Test Highlight -> Record karo aur 2 cheezein sudharo!" },
    learn: { en: "Concise 3-min demo storytelling", hi: "Bullet-point demo script aur crisp recording." },
    why: { en: "A 3-minute live demo wins interviews and clients far faster than walls of text.", hi: "3 minute ka saaf demo clients aur recruiters ka dil jeet leta hai." },
    mistake: { en: "Spending 2 minutes explaining folder structure instead of showing the live product working.", hi: "Live app dikhane ke bajaye 2 minute tak folders samjhana." },
    hint: "Hook with problem solved in first 20 seconds!",
    monster: { sprite: "🎥", name: "20-Minute-Ramble Beast" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What should happen in the FIRST 20 seconds of your 3-minute Capstone Demo?", options: ["Read package.json dependencies", "State who the app helps, what problem it solves, and show the live screen", "Apologize for your microphone"], answer: 1, explain: "Hook viewers immediately with the problem and live value!" }
      ]
    }
  },
  {
    day: 147, world: 8, emoji: "🧭", xp: 130, coins: 35,
    title: { en: "Choose Your Primary 6-Month Path", hi: "Apna Primary Rasta Chuno (6 Months)" },
    story: { en: "Freelancing, Job, or SaaS? Pick ONE primary focus for the next 6 months based on your scorecard and weekly hours!", hi: "Freelancing, Job ya SaaS — apne scorecard aur weekly hours ke hisaab se agle 6 mahine ke liye EK main focus chuno!" },
    learn: { en: "Focusing on 1 primary track avoids spreading too thin", hi: "Ek primary focus chunna aur weekly hours match karna." },
    why: { en: "Trying to chase 3 big goals simultaneously slows all 3 down.", hi: "Ek saath 3 naav par pair rakhne se speed ghat jati hai." },
    mistake: { en: "Switching goals every Monday based on random social media hype.", hi: "Social media dekh kar har hafte apna goal badal lena." },
    hint: "Pick 1 main focus + why it fits your hours & strengths.",
    monster: { sprite: "🔀", name: "Shiny-Object Hydra" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Why pick ONE primary 6-month focus (Freelancing OR Job OR SaaS)?", options: ["Because the other skills disappear", "Focused execution compounds momentum instead of splitting limited weekly hours", "It's illegal to learn two things"], answer: 1, explain: "Focused execution beats scattered effort!" }
      ]
    }
  },
  {
    day: 148, world: 8, emoji: "🗓️", xp: 135, coins: 35,
    title: { en: "6-Month Plan & Stop Rule", hi: "6-Mahine ka Plan aur 'Stop Rule'" },
    story: { en: "Break Month 1 into 4 weekly actions, AND write a 'Stop Rule': 'If X hasn't happened by Date Y, I will adjust Z!'", hi: "Mahina 1 ko 4 weekly goals mein todo, aur ek 'Stop Rule' likho: 'Agar [date] tak [result] nahi hua, to main [strategy] badlunga!'" },
    learn: { en: "Weekly action milestones + objective pivot/stop rule", hi: "Weekly goals + objective Stop Rule." },
    why: { en: "Keeps you honest and adapting based on real-world data.", hi: "Bina bhatke data ke hisaab se strategy sudharne mein madad milti hai." },
    mistake: { en: "Repeating the exact same broken cold message 200 times without adjusting.", hi: "Ek hi tarah ka bekar message 200 baar bhejna bina kuch badle." },
    hint: "Combine weekly measurable output with a clear review checkpoint.",
    monster: { sprite: "🕰️", name: "Drifting-Calendar Phantom" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What makes a 'Stop Rule' useful in your 6-month plan?", options: ["It tells you to quit coding forever", "It sets a clear date & metric to inspect what isn't working and adjust your tactic", "It skips testing"], answer: 1, explain: "Smart checkpoints help you pivot tactics early!" }
      ]
    }
  },
  {
    day: 149, world: 8, emoji: "📝", xp: 250, coins: 100, isBoss: true,
    title: { en: "FINAL BOSS EXAM: Security + Edge-Case Bug!", hi: "Day 149 FINAL BOSS EXAM!" },
    story: { en: "From Day 149 of your Claude course! First defeat the XSS/Security question, then crush the sneaky `lastItems([1,2,3], 0)` slice(-0) bug!", hi: "Day 149 ka Asli Final Exam! Pehle security aur phir Day 149 ka classic bug `lastItems([1,2,3], 0)` fix karo — `slice(-0)` poori list wapas kar deta hai!" },
    learn: { en: "Safe textContent, tenant checks, verified payments, slice(-0) edge case", hi: "textContent, edge cases (0, empty list) aur slice(-0) bug fix." },
    why: { en: "Happy path works easily; real engineers catch n = 0 and empty-array edge cases!", hi: "Happy path sab test karte hain; asli developer n = 0 aur empty list ke bugs pakadta hai!" },
    mistake: { en: "Calling list.slice(-n) when n === 0 (in JS, -0 is 0, so slice(0) returns the ENTIRE array instead of []!).", hi: "n = 0 hone par list.slice(-0) poori array return kar deta hai, [] nahi!" },
    hint: "If n <= 0 return []; else return list.slice(-n)!",
    monster: { sprite: "👹", name: "FINAL BOSS: Edge-Case Overlord" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Day 149 Final Exam Bug! Fix `lastItems(list, n)` so `lastItems([1, 2, 3], 0)` returns `[]` (and negative n returns `[]`)!",
      starter: `function lastItems(list, n) {\n  // BUG: list.slice(-0) returns [1, 2, 3] instead of []!\n  return list.slice(-n);\n}`,
      verify: `return JSON.stringify(lastItems([1,2,3], 0)) === "[]" && JSON.stringify(lastItems([1,2,3], -2)) === "[]" && JSON.stringify(lastItems([1,2,3], 2)) === "[2,3]" && JSON.stringify(lastItems([], 3)) === "[]";`
    }
  },
  {
    day: 150, world: 8, emoji: "🏆", xp: 300, coins: 150, isBoss: true,
    title: { en: "DAY 150: GRADUATION & AAGE KA RAASTA!", hi: "DAY 150: Celebration aur Aage ka Raasta!" },
    story: { en: "Shabaash, dost! From HTML Skeleton on Day 1 to React, Next.js, Node, Databases, Docker, SaaS, Freelancing & Final Exam! Now write the graduation code: Build -> Test -> Ship -> Feedback -> Improve!", hi: "Shabaash dost! Day 1 ke HTML Skeleton se lekar React, Next.js, Node, DB, Docker, SaaS, Freelancing aur Day 150 tak ka safar poora hua! Ab asli duniya mein ek insaan ki ek problem solve karo!" },
    learn: { en: "Ship -> Feedback -> Improve! Avoid endless tutorial loops.", hi: "Banao -> Test karo -> Ship karo -> Feedback lo -> Sudharo!" },
    why: { en: "Real mastery grows when you ship solutions for real humans.", hi: "Asli seekh ab real users aur projects ke saath aur gehri hogi!" },
    mistake: { en: "Immediately starting another 150-day tutorial instead of shipping & doing outreach!", hi: "Turant ek aur lamba course shuru kar dena aur ship karna taalna." },
    hint: "Return `Day 150 complete. Day 151: ${nextStep}`!",
    monster: { sprite: "🎓", name: "Tutorial-Hell Gatekeeper" },
    gameType: "js-runner",
    challenge: {
      prompt: "Final Graduation Mission! Complete celebrate(nextStep) returning `Day 150 complete. Day 151: ${nextStep}`!",
      starter: `function celebrate(nextStep = "Ek asli insaan ki ek problem solve karna") {\n  let day = 150;\n  // Return: \`Day \${day} complete. Day \${++day}: \${nextStep}\`\n}`,
      tests: [
        { label: "Graduates Day 150 -> Day 151!", expr: `celebrate("Ek asli insaan ki ek problem solve karna") === "Day 150 complete. Day 151: Ek asli insaan ki ek problem solve karna"` }
      ]
    }
  }
];
