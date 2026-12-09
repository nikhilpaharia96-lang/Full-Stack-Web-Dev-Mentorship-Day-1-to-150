export const LESSONS_75_105 = [
  // ================= WORLD 6: SAAS FACTORY & LAUNCH PEAK (DAYS 75-105) =================
  {
    day: 75, world: 6, emoji: "🏭", xp: 135, coins: 35,
    title: { en: "SaaS Architecture Blueprint", hi: "SaaS Architecture: Multi-Tenant Foundation" },
    story: { en: "A SaaS serves many companies from one codebase, keeping each tenant's data strictly walled off!", hi: "Ek hi app par 100 companies kaam karein aur sabka data alag-alag safe rahe — yahi SaaS architecture hai!" },
    learn: { en: "Organizations, memberships, roles (owner/member)", hi: "Organizations, memberships aur roles design karna." },
    why: { en: "Retrofitting multi-tenancy later is painful; design orgId early.", hi: "Baad mein multi-tenancy jodna mushkil hota hai, shuru se orgId rakho." },
    mistake: { en: "Attaching resources only to userId instead of orgId for team apps.", hi: "Team app mein data orgId ke bajaye sirf userId par rakhna." },
    hint: "Model: Organization -> Membership (userId + orgId + role) -> Tasks (orgId).",
    monster: { sprite: "🏗️", name: "Single-User-Only Golem" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "In a B2B SaaS where 5 teammates share one workspace, what should tasks belong to?", options: ["Only the creator's userId", "The workspace's orgId (checked via Membership)", "Browser localStorage"], answer: 1, explain: "Workspace orgId lets teammates collaborate while isolating other orgs!" }
      ]
    }
  },
  {
    day: 76, world: 6, emoji: "💎", xp: 135, coins: 35,
    title: { en: "Subscriptions, Plans & Usage Limits", hi: "Billing, Subscriptions aur Plan Limits" },
    story: { en: "Free plans bring users; Pro plans pay the server bills! Enforce limits cleanly on the backend.", hi: "Free plan users lata hai, Pro plan kharcha chalata hai — limits hamesha backend par enforce karo!" },
    learn: { en: "Plan tiers (free/pro), quota checks on server", hi: "Free vs Pro limits backend par check karna." },
    why: { en: "Prevents unlimited free abuse from draining your database or API budget.", hi: "Free users ke unlimited usage se server bill badhne se rukta hai." },
    mistake: { en: "Only hiding the 'New Project' button in UI without checking limit in API.", hi: "Sirf frontend par button chhupana, backend API par limit na lagana." },
    hint: "If plan === 'free' and projectCount >= 3, reject creation.",
    monster: { sprite: "💸", name: "Free-Tier Abuser" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write canCreateProject(plan, currentCount): Free max 3, Pro max 50.",
      starter: `function canCreateProject(plan, currentCount) {\n  // Return true if allowed, false if limit reached\n}`,
      tests: [
        { label: "Free allows < 3", expr: "canCreateProject('free', 2) === true" },
        { label: "Free blocks at 3", expr: "canCreateProject('free', 3) === false" },
        { label: "Pro allows 25", expr: "canCreateProject('pro', 25) === true" }
      ]
    }
  },
  {
    day: 77, world: 6, emoji: "👥", xp: 130, coins: 35,
    title: { en: "Team Invites & Role-Based Access (RBAC)", hi: "Team Management aur Role Permissions" },
    story: { en: "Owners manage billing, Admins manage members, Viewers only read! Enforce roles on every sensitive route.", hi: "Owner billing dekhe, Member kaam kare, Viewer sirf dekhe — har route par role check zaroori hai!" },
    learn: { en: "RBAC checks (owner/admin/member), expiring invite tokens", hi: "Role-based access control aur invite tokens." },
    why: { en: "Stops regular members from accidentally deleting the whole company!", hi: "Koi naya member galti se poori company delete nahi kar payega!" },
    mistake: { en: "Allowing any logged-in org member to delete the organization.", hi: "Kisi bhi member ko billing ya delete access de dena." },
    hint: "Only 'owner' or 'admin' can invite.",
    monster: { sprite: "🗝️", name: "Privilege-Escalation Imp" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write canManageBilling(role) returning true ONLY for 'owner'.",
      starter: `function canManageBilling(role) {\n  // Strict check for 'owner'\n}`,
      tests: [
        { label: "Owner allowed", expr: "canManageBilling('owner') === true" },
        { label: "Member & Admin blocked", expr: "canManageBilling('member') === false && canManageBilling('admin') === false" }
      ]
    }
  },
  {
    day: 78, world: 6, emoji: "📧", xp: 125, coins: 30,
    title: { en: "User Onboarding & Transactional Emails", hi: "Onboarding Flow aur Transactional Emails" },
    story: { en: "First 5 minutes decide if a user stays! Guide them to their 'Aha!' moment and send clean welcome/reset emails.", hi: "Pehle 5 minute mein user ko app ka fayda samajh aana chahiye — simple checklist aur email ke saath!" },
    learn: { en: "Welcome checklist, SPF/DKIM basics, idempotent emails", hi: "Onboarding checklist aur transactional emails." },
    why: { en: "Great onboarding doubles user activation without extra ad spend.", hi: "Achhi onboarding se bina ad kharche ke active users badhte hain." },
    mistake: { en: "Sending spammy daily emails instead of helpful setup steps.", hi: "Kaam ki madad ke bajaye roz spam emails bhejna." },
    hint: "Guide user to complete 1 core action right after signup.",
    monster: { sprite: "📭", name: "Bounce-Rate Ghost" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What makes a SaaS onboarding screen effective for a brand new user?", options: ["A 10-page manual", "1 clear quick-win action (e.g. Create your first project) + sample data", "Asking for credit card before showing anything"], answer: 1, explain: "Fast time-to-value keeps new users engaged!" }
      ]
    }
  },
  {
    day: 79, world: 6, emoji: "🛡️", xp: 130, coins: 30,
    title: { en: "Admin Panel & Audit Logs", hi: "Admin Panel aur Audit Logs" },
    story: { en: "Who changed the billing plan or deleted a project? Audit logs record every critical action cleanly!", hi: "Kisne project delete kiya ya role badla? Audit logs har zaroori badlav ka hisaab rakhte hain!" },
    learn: { en: "Super-admin auth guard, audit trail { actorId, action, at }", hi: "Admin guard aur audit logs banana." },
    why: { en: "Vital for debugging support tickets and enterprise trust.", hi: "Support aur security review dono mein audit logs jaan bachate hain." },
    mistake: { en: "Protecting /admin only in UI navigation while leaving /api/admin open!", hi: "Admin page link chhupana par /api/admin route khula chhodna!" },
    hint: "Protect every /api/admin route with server-side isSuperAdmin check.",
    monster: { sprite: "🕵️", name: "Unlogged-Action Shadow" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You hide the Admin button in React for non-admins. Is /api/admin/users safe now?", options: ["Yes, nobody can click it", "No! Attackers can curl /api/admin/users directly unless checked on server", "Only on Safari"], answer: 1, explain: "Always enforce admin checks on the backend API!" }
      ]
    }
  },
  {
    day: 80, world: 6, emoji: "🏗️", xp: 150, coins: 40, isBoss: true,
    title: { en: "Flagship SaaS Core Build", hi: "Flagship SaaS: Core End-to-End Flow" },
    story: { en: "Milestone! Connect Auth -> Org -> Billing Limit -> Feature CRUD into one working SaaS core!", hi: "Milestone! Auth, Organization, Plan Limit aur CRUD ko ek SaaS core mein jodo!" },
    learn: { en: "End-to-end integration across frontend, API, DB, and auth", hi: "Frontend, API, DB aur auth ka poora SaaS loop." },
    why: { en: "Proves every piece works together in real user scenarios.", hi: "Saare parts milkar asli user ke liye kaam karte hain." },
    mistake: { en: "Building 15 extra features before the core loop works end-to-end.", hi: "Core loop chale bina 15 extra features banane lagna." },
    hint: "Assemble the SaaS request pipeline.",
    monster: { sprite: "🐉", name: "Integration Hydra" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the core Flagship SaaS request pipeline!",
      blocks: ["1. Authenticate user session", "2. Verify org membership & role", "3. Enforce plan quota limit", "4. Validate body & write to DB", "5. Record audit log & return 201"],
      distractors: ["Skip auth in production"]
    }
  },
  {
    day: 81, world: 6, emoji: "🔎", xp: 135, coins: 35,
    title: { en: "SaaS Security Audit", hi: "Pre-Launch Security Audit" },
    story: { en: "Think like an attacker before launching! Check auth, rate limits, secret exposure, and input sanitization.", hi: "Launch se pehle hacker ki nazar se apna app check karo: auth, rate limits, secrets aur XSS!" },
    learn: { en: "OWASP checklist, dependency audit, IDOR check", hi: "IDOR, XSS, rate limits aur secrets check karna." },
    why: { en: "Catching 1 IDOR bug before launch prevents public embarrassment.", hi: "Launch se pehle bug pakadna ijjat aur data dono bachata hai." },
    mistake: { en: "Assuming 'nobody knows my API URL' means it's safe.", hi: "'Kisi ko mera API route nahi pata' soch kar security chhodna." },
    hint: "Fix the IDOR bug by verifying ownerId matches currentUserId!",
    monster: { sprite: "🕷️", name: "IDOR Stalker" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the IDOR bug! Only allow download if doc.ownerId === currentUserId.",
      starter: `function canDownloadDoc(doc, currentUserId) {\n  // BUG: any logged-in user can download!\n  return Boolean(currentUserId);\n}`,
      verify: `return canDownloadDoc({ ownerId: "u1" }, "u2") === false && canDownloadDoc({ ownerId: "u1" }, "u1") === true;`
    }
  },
  {
    day: 82, world: 6, emoji: "🚀", xp: 135, coins: 35,
    title: { en: "Production Deploy & Domain Setup", hi: "Production Deploy: HTTPS, DNS aur Env" },
    story: { en: "Point your custom domain, turn on HTTPS, verify DB backups, and smoke-test production!", hi: "Custom domain, HTTPS, DB backups aur live smoke test — production launch tayyar!" },
    learn: { en: "DNS A/CNAME records, SSL/HTTPS, production smoke test", hi: "DNS records, HTTPS aur live smoke testing." },
    why: { en: "A broken env variable or DNS record is caught immediately with a smoke test.", hi: "Deploy ke turant baad smoke test se live galti pakdi jati hai." },
    mistake: { en: "Deploying on Friday midnight with zero rollback plan.", hi: "Bina rollback plan ke seedha production par bada badlav daalna." },
    hint: "Check login, DB write, and payment webhook after deploy.",
    monster: { sprite: "🌩️", name: "DNS-Propagation Fog" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Right after deploying v1.0 to production, what should you test first?", options: ["Change logo color", "Run a smoke test: signup/login, core create action, and check logs", "Delete staging"], answer: 1, explain: "Smoke tests confirm DB, auth, and env vars work live!" }
      ]
    }
  },
  {
    day: 83, world: 6, emoji: "🧪", xp: 125, coins: 30,
    title: { en: "Beta Launch with Real Users", hi: "Beta Launch: Pehle 5 Real Users" },
    story: { en: "Invite 5 real humans to try your app without you explaining anything — watch where they get confused!", hi: "5 asli logon ko apna app bina sikhaye chalane do — jahan wo atkein, wahi asli feedback hai!" },
    learn: { en: "Beta cohorts, feedback forms, watching real friction", hi: "Beta users lana aur bina interfere kiye friction dekhna." },
    why: { en: "5 real users teach you more than 50 hours of guessing.", hi: "5 asli users 50 ghante ki guesswork se zyada sikhate hain." },
    mistake: { en: "Explaining 'oh just click that hidden icon' instead of fixing the UI.", hi: "UI sudharne ke bajaye user ko samjhana ki kahan click karna hai." },
    hint: "Observe silently and note top 3 friction points.",
    monster: { sprite: "🙈", name: "Builder-Blindness Goblin" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "During a beta test, 3 out of 5 users miss your Save button. Best response?", options: ["Tell them to read instructions", "Make the Save button clearer and test again", "Add 10 more buttons"], answer: 1, explain: "If users miss it, the UI needs clarity!" }
      ]
    }
  },
  {
    day: 84, world: 6, emoji: "📈", xp: 130, coins: 30,
    title: { en: "Scaling Basics: Bottlenecks First", hi: "Scaling Basics: Asli Bottleneck Pakdo" },
    story: { en: "Don't buy 10 servers for 10 users! Measure first: usually 1 missing DB index or N+1 query is the real slowdown.", hi: "10 users ke liye 10 servers mat lo! Pehle measure karo — aksar ek missing DB index slow kar raha hota hai." },
    learn: { en: "Vertical vs horizontal scaling, measuring latency first", hi: "Measure first -> DB index/cache -> phir horizontal scale." },
    why: { en: "Saves money and avoids premature complexity.", hi: "Paise bachte hain aur system simple rehta hai." },
    mistake: { en: "Switching to Kubernetes for a 50-user MVP.", hi: "50 users ke app ke liye giant Kubernetes cluster banana." },
    hint: "Always measure slow endpoints before optimizing.",
    monster: { sprite: "🦖", name: "Over-Engineering Titan" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Your API endpoint `/tasks` takes 1.8s with 50,000 rows. Best FIRST fix?", options: ["Rewrite in C++", "Inspect query plan & add index on (orgId, createdAt) + pagination", "Buy 20 servers"], answer: 1, explain: "A missing index + pagination usually drops 1.8s to 15ms!" }
      ]
    }
  },
  {
    day: 85, world: 6, emoji: "📝", xp: 125, coins: 30,
    title: { en: "Portfolio README & Case Study", hi: "Project README aur Case Study Likhna" },
    story: { en: "Turn your project into a story: Problem -> Solution -> Architecture -> Tradeoffs -> Live Demo!", hi: "Sirf code mat dikhao, kahani batao: Kya problem thi, kaise banaya, kya tradeoff liya!" },
    learn: { en: "Architecture diagram, setup steps, tradeoffs section", hi: "Problem, architecture, tradeoffs aur screenshots." },
    why: { en: "Senior engineers and clients love seeing WHY you made choices.", hi: "Aapki soch dekh kar clients aur interviewers impress hote hain." },
    mistake: { en: "Leaving default 'Create Next App' README in your flagship repo.", hi: "Apne best project mein default Create-Next-App README chhod dena." },
    hint: "Highlight 1 real problem solved and 1 honest tradeoff.",
    monster: { sprite: "📄", name: "Default-README Slime" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the sections of a high-impact Project Case Study!",
      blocks: ["1. Problem Statement", "2. Live Demo & Screenshots", "3. Architecture & Tech Choices", "4. Security & Testing Highlights", "5. Honest Tradeoffs & Next Steps"],
      distractors: ["6. Copy-pasted Wikipedia intro"]
    }
  },
  {
    day: 86, world: 6, emoji: "🎯", xp: 130, coins: 30,
    title: { en: "Freelancing Niche & Packaging", hi: "Freelancing Packaging: Clear Offer Banana" },
    story: { en: "'I build anything' sounds vague. 'I build fast booking websites for local clinics & bakeries' sells!", hi: "'Main sab banata hoon' se kaam nahi milta — 'Main local shops/startups ke liye fast booking site banata hoon' clear offer hai!" },
    learn: { en: "Who you help + what problem + clear scope + timeline", hi: "Target client + problem + clear package banana." },
    why: { en: "Clients buy solved problems, not raw programming languages.", hi: "Client React nahi kharidta, wo apni business problem ka solution kharidta hai." },
    mistake: { en: "Listing 25 tech buzzwords instead of client outcomes.", hi: "Client ko fayda batane ke bajaye 25 tech shabd ginana." },
    hint: "Format: I help [who] get [outcome] with [clear deliverable].",
    monster: { sprite: "🌫️", name: "Vague-Offer Fog" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which pitch is stronger for a local bakery owner?", options: ["I know TypeScript, Zustand, Prisma, and Redis!", "I build mobile-friendly ordering sites that take WhatsApp orders in 2 clicks."], answer: 1, explain: "Speak in business outcomes the client cares about!" }
      ]
    }
  },
  {
    day: 87, world: 6, emoji: "💼", xp: 125, coins: 30,
    title: { en: "Job Prep: Portfolio & Proof of Work", hi: "Job Prep: Proof of Work Taiyar Karna" },
    story: { en: "Show deployed apps, clean Git history, and tests — proof beats buzzwords on a resume!", hi: "Resume par shabdon se zyada aapke live deployed projects aur tests bolte hain!" },
    learn: { en: "Live demos, pinned repos, quantified impact", hi: "Pinned repos, live links aur clear bullet points." },
    why: { en: "Hiring managers spend seconds scanning; make proof obvious.", hi: "Recruiter ko 10 second mein aapka best kaam dikhna chahiye." },
    mistake: { en: "Linking broken localhost or crashed Heroku apps on your resume.", hi: "Resume par band ya toote hue project links dalna." },
    hint: "Verify every link on your resume opens cleanly.",
    monster: { sprite: "🔗", name: "404-Resume Link" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What makes a project bullet stand out on a developer resume?", options: ["'Made a website'", "'Built multi-tenant TaskHub API with Vitest/Supertest tests & orgId isolation'", "'Used HTML'"], answer: 1, explain: "Specific architecture + verification shows engineering maturity!" }
      ]
    }
  },
  {
    day: 88, world: 6, emoji: "🐧", xp: 130, coins: 35,
    title: { en: "VPS, Linux, Nginx & Cloud Intro", hi: "VPS, Linux, Nginx Reverse Proxy" },
    story: { en: "Under the cloud hood sits Linux + Nginx! Nginx greets HTTPS visitors on port 443 and forwards traffic to your Node app.", hi: "Cloud ke andar Linux aur Nginx chalta hai! Nginx gatekeeper hai jo port 443 se traffic aapke Node app par bhejta hai." },
    learn: { en: "SSH keys, UFW firewall, Nginx proxy_pass, PM2/systemd", hi: "Firewall, SSH keys aur Nginx reverse proxy." },
    why: { en: "Understanding servers saves money and unlocks custom deployments.", hi: "Server samajhne se saste VPS par bhi multiple apps chala sakte ho." },
    mistake: { en: "Leaving password SSH root login open instead of SSH keys.", hi: "SSH keys ke bajaye password login khula chhodna." },
    hint: "Nginx listens on 443 and proxies to http://127.0.0.1:3000.",
    monster: { sprite: "🧱", name: "Port-Blocked Troll" },
    gameType: "block-builder",
    challenge: {
      prompt: "Assemble an Nginx reverse-proxy location block!",
      blocks: ["location / {", "proxy_pass http://127.0.0.1:3000;", "proxy_set_header Host $host;", "}"],
      distractors: ["proxy_pass http://localhost:0;"]
    }
  },
  {
    day: 89, world: 6, emoji: "🏁", xp: 135, coins: 35, isMiniProject: true,
    title: { en: "Launch Sprint: Ship Without Perfectionism", hi: "Launch Sprint: Perfect Hone ka Intezar Mat Karo" },
    story: { en: "Cut non-essential fluff, fix critical blockers, and ship v1 today!", hi: "Zaroori cheezein poori karo, extra polish baad mein — aaj v1 ship karo!" },
    learn: { en: "Scope triage, launch checklist, shipping cadence", hi: "Must-have vs Nice-to-have baantna aur ship karna." },
    why: { en: "Real feedback starts only after you ship.", hi: "Asli seekh aur users ship karne ke baad hi milte hain." },
    mistake: { en: "Polishing animations for 3 weeks while login doesn't work.", hi: "Core flow chhod kar 3 hafte tak colors chamkate rehna." },
    hint: "Ship core working flow + error handling first.",
    monster: { sprite: "🐌", name: "Perfectionism Snail" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You want to launch Friday. Which task belongs in 'Later' (after v1)?", options: ["Fixing broken signup", "Adding 12 custom confetti themes", "Testing payment webhook"], answer: 1, explain: "Ship core + safety first, delight themes after launch!" }
      ]
    }
  },
  {
    day: 90, world: 6, emoji: "📨", xp: 130, coins: 30,
    title: { en: "Event-Driven Architecture & Queues", hi: "Events, Webhooks aur Background Workers" },
    story: { en: "Instead of tightly gluing 6 actions in one route, emit an event ('order.paid') so workers send emails & receipts independently!", hi: "Ek hi route mein 6 kaam jodne ke bajaye 'order.paid' event bhejo — email aur receipt worker alag se sambhalenge!" },
    learn: { en: "Producer -> Queue -> Worker, retries & dead-letter queue", hi: "Queues, retries aur idempotent workers." },
    why: { en: "Survives temporary third-party outages without losing orders.", hi: "Email service 2 minute band ho tab bhi order data safe rehta hai." },
    mistake: { en: "Retrying non-idempotent jobs (charges user twice!).", hi: "Idempotency key ke bina payment job retry kar dena!" },
    hint: "Use idempotency keys so retries never double-charge or double-email.",
    monster: { sprite: "⚡", name: "Double-Charge Demon" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write processEventOnce(seenSet, eventId) returning true only the first time eventId is seen.",
      starter: `function processEventOnce(seenSet, eventId) {\n  // Return false if already in seenSet, else add and return true\n}`,
      tests: [
        { label: "First event runs", expr: `(() => { const s = new Set(); return processEventOnce(s, "evt_1") === true; })()` },
        { label: "Duplicate skipped", expr: `(() => { const s = new Set(["evt_1"]); return processEventOnce(s, "evt_1") === false; })()` }
      ]
    }
  },
  {
    day: 91, world: 6, emoji: "✨", xp: 130, coins: 35,
    title: { en: "Adding AI Features Safely", hi: "App mein AI Features Jodne ke Rules" },
    story: { en: "AI summaries and assistants are cool — just keep API keys on the server, limit input length, and handle timeouts!", hi: "App mein AI feature jodo, par API key server par rakho, input size limit karo aur timeout lagao!" },
    learn: { en: "Server-only LLM keys, input/rate caps, fallback UI", hi: "Server-side AI calls, token/length limits aur fallback." },
    why: { en: "Prevents leaked keys and surprise $500 API bills.", hi: "Leaked key aur achanak bada AI bill aane se bachata hai." },
    mistake: { en: "Calling OpenAI/Gemini directly from frontend browser JS with your key!", hi: "Frontend code mein apni AI API key daal dena!" },
    hint: "Trim & reject prompts longer than maxChars (e.g. 500).",
    monster: { sprite: "💸", name: "Runaway-Token Dragon" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write validatePrompt(text, maxLen = 200) returning { ok: true, text } or { ok: false } if empty or > maxLen.",
      starter: `function validatePrompt(text, maxLen = 200) {\n  const clean = typeof text === "string" ? text.trim() : "";\n  // Return { ok: false } if empty or clean.length > maxLen, else { ok: true, text: clean }\n}`,
      tests: [
        { label: "Rejects empty", expr: `validatePrompt("   ").ok === false` },
        { label: "Rejects too long", expr: `validatePrompt("a".repeat(201), 200).ok === false` },
        { label: "Accepts valid prompt", expr: `validatePrompt(" Summarize ", 200).text === "Summarize"` }
      ]
    }
  },
  {
    day: 92, world: 6, emoji: "📲", xp: 125, coins: 30,
    title: { en: "PWA: Installable Web Apps", hi: "PWA: Website ko Mobile App Jaisa Banana" },
    story: { en: "Add a Web Manifest + Service Worker and users can install your web app onto their home screen!", hi: "Web Manifest aur Service Worker se aapki website phone par install ho sakti hai aur offline bhi chal sakti hai!" },
    learn: { en: "manifest.json, icons, service worker offline cache", hi: "manifest.json, app icons aur offline shell." },
    why: { en: "Mobile-app feel with one shared web codebase.", hi: "Alag Android/iOS code likhe bina app jaisa experience." },
    mistake: { en: "Caching private API responses aggressively in service worker across logouts!", hi: "Logout ke baad bhi private API data cache mein chhod dena!" },
    hint: "Never cache authenticated private user JSON without clearing on logout.",
    monster: { sprite: "📵", name: "Offline-Dino Crash" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which two pieces turn a responsive website into an installable PWA?", options: ["manifest.json + Service Worker (over HTTPS)", "Only a <marquee> tag", "FTP server"], answer: 0, explain: "Manifest + HTTPS Service Worker enable installability!" }
      ]
    }
  },
  {
    day: 93, world: 6, emoji: "♿", xp: 130, coins: 30,
    title: { en: "Accessibility (a11y) & i18n", hi: "Accessibility (Sabke Liye) aur Multi-Language (i18n)" },
    story: { en: "Can someone navigate your entire app using ONLY Tab/Enter, or switch languages easily?", hi: "Kya koi sirf keyboard (Tab/Enter) se aapki site chala sakta hai? Accessibility har insaan ke liye zaroori hai!" },
    learn: { en: "Keyboard focus, <button> vs <div>, aria-label, i18n keys", hi: "Keyboard Tab order, semantic buttons aur i18n dictionary." },
    why: { en: "Makes products usable by everyone and improves SEO & tests.", hi: "Har user (blind/keyboard users) use kar pata hai." },
    mistake: { en: "Using clickable <div onclick=...> instead of real <button>.", hi: "Button ki jagah clickable <div> banana jo Tab se nahi chalta." },
    hint: "Replace clickable <div> with semantic <button type=\"button\">.",
    monster: { sprite: "🚧", name: "Keyboard-Trap Giant" },
    gameType: "bug-hunter",
    challenge: {
      prompt: "Fix the accessibility bug! Replace the clickable <div> with a real <button>.",
      starter: `<div class="cta" onclick="submit()">Save Changes</div>`,
      verify: `const d = new DOMParser().parseFromString(code, "text/html"); return Boolean(d.querySelector("button")) && !d.querySelector("div[onclick]");`
    }
  },
  {
    day: 94, world: 6, emoji: "🌟", xp: 120, coins: 30,
    title: { en: "Open Source & Personal Brand", hi: "Open Source aur Developer Brand" },
    story: { en: "Share what you learn! Writing clear bug reports, helpful PRs, and build-in-public notes builds real reputation.", hi: "Jo seekha wo share karo! Clean PRs aur build-in-public posts se opportunities khud aati hain." },
    learn: { en: "Reading CONTRIBUTING.md, small focused PRs, sharing learnings", hi: "Small focused PRs aur helpful posts likhna." },
    why: { en: "Trust compounds over time when people see your consistency.", hi: "Lagataar kaam dikhane se log khud bharosa karte hain." },
    mistake: { en: "Opening giant unsolicited 2,000-line formatting PRs.", hi: "Bina poochhe 2,000 line ka formatting PR bhej dena." },
    hint: "Start with small reproducible bug fixes or doc improvements.",
    monster: { sprite: "🤫", name: "Invisible-Dev Shadow" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Best way to make your first Open Source contribution?", options: ["Reformat every file in the repo", "Pick a small labeled issue, discuss briefly, and send a focused PR with tests", "Demand maintainer access"], answer: 1, explain: "Small, tested PRs get merged fast!" }
      ]
    }
  },
  {
    day: 95, world: 6, emoji: "🗓️", xp: 120, coins: 30,
    title: { en: "30-Day Execution Plan", hi: "30-Din ka Execution Plan Banana" },
    story: { en: "Big goals fail without weekly habits! Break your launch or freelance goal into concrete weekly actions.", hi: "Bade sapne bina weekly plan ke adhure rehte hain — 30 din ko 4 chhote weekly targets mein todo!" },
    learn: { en: "Input goals (actions you control) vs output goals", hi: "Controllable weekly actions set karna." },
    why: { en: "You control how many demos/outreaches you ship every week.", hi: "Aap kitne projects/messages bhejte ho, ye aapke haath mein hai." },
    mistake: { en: "Setting vague goals like 'Get rich this month' with no daily action.", hi: "Sirf result likhna par roz kya karna hai wo na likhna." },
    hint: "Focus on weekly controllable metrics (e.g. 10 outreaches + 1 shipped feature).",
    monster: { sprite: "🌀", name: "Procrastination Whirlpool" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which weekly goal is in your direct control?", options: ["Earn ₹1,00,000 guaranteed", "Send 10 tailored outreach messages & ship 2 case-study fixes", "Go viral overnight"], answer: 1, explain: "Consistent controlled inputs create real opportunities!" }
      ]
    }
  },
  {
    day: 96, world: 6, emoji: "⚖️", xp: 125, coins: 30,
    title: { en: "Legal, Contracts & Business Basics", hi: "Contracts, Scope aur Business Basics" },
    story: { en: "Before starting client work, write down scope, deliverables, payment milestones (e.g., 50% advance), and revision limits!", hi: "Client kaam shuru karne se pehle scope, payment milestone (50% advance) aur revision limit likh lena zaroori hai!" },
    learn: { en: "Written scope, milestone payments, IP ownership, privacy policy", hi: "Written scope, milestone payments aur privacy basics." },
    why: { en: "Clear expectations prevent 90% of client disputes.", hi: "Pehle se sab likha ho to baad mein jhagda nahi hota." },
    mistake: { en: "Starting 4 weeks of work on a verbal WhatsApp 'haan bana do' with zero deposit.", hi: "Bina written scope aur advance payment ke poora kaam shuru kar dena." },
    hint: "Always clarify deliverables, timeline, revisions, and payment schedule.",
    monster: { sprite: "📜", name: "Verbal-Agreement Trap" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Before writing code for a new freelance client, what protects BOTH you and the client?", options: ["Only a handshake", "Written scope, timeline, revision limit, and milestone payment terms", "Secret code"], answer: 1, explain: "Clear written terms protect both sides!" }
      ]
    }
  },
  {
    day: 97, world: 6, emoji: "🔍", xp: 125, coins: 30,
    title: { en: "Mid-Journey Review & Gap Check", hi: "Mid-Review: Kahan Strong aur Kahan Practice Chahiye" },
    story: { en: "Pause and inspect your progress honestly! Celebrate wins and spot weak areas before the final stretch.", hi: "Ruk kar apni progress dekho — kya strong ho gaya aur kis skill mein ek chhota project aur banana hai!" },
    learn: { en: "Self-audit across Frontend, Backend, DB, Deploy", hi: "Har skill ko imaandari se check karna." },
    why: { en: "Targeted practice fixes weak spots 5x faster than random tutorials.", hi: "Kamzor hisse par dhyan dene se growth 5x tez hoti hai." },
    mistake: { en: "Re-watching HTML basics while avoiding backend debugging.", hi: "Jo aata hai wahi baar-baar padhna aur mushkil cheez taalna." },
    hint: "Compute the average skill score accurately.",
    monster: { sprite: "🪞", name: "Comfort-Zone Mirror" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write weakestSkill(scores) returning the name of the skill with the lowest score.",
      starter: `function weakestSkill(scores) {\n  // scores is array like [{ name: "CSS", score: 4 }, { name: "SQL", score: 2 }]\n}`,
      tests: [
        { label: "Finds lowest score skill", expr: `weakestSkill([{ name: "CSS", score: 4 }, { name: "SQL", score: 2 }, { name: "Auth", score: 3 }]) === "SQL"` }
      ]
    }
  },
  {
    day: 98, world: 6, emoji: "📣", xp: 125, coins: 30,
    title: { en: "Client Outreach Without Spam", hi: "Personalized Outreach (Bina Spam Kiye)" },
    story: { en: "Nobody likes copy-paste 'Sir I do web dev' spam! Mention ONE real issue you noticed on their site and offer a 10-min chat.", hi: "Copy-paste spam message mat bhejo! Samne wale ki ek asli problem dekho aur 10-min call ka friendly offer do." },
    learn: { en: "Observing real business need, short personalized message", hi: "Short, specific aur respectful outreach message." },
    why: { en: "10 thoughtful messages beat 500 generic blasts.", hi: "10 sahi messages 500 spam messages se zyada reply late hain." },
    mistake: { en: "Sending 4-paragraph essays about yourself before mentioning their business.", hi: "Client ki problem ke bajaye apni 4 paragraph ki tareef bhejna." },
    hint: "Keep it under 5 lines, specific to them, with zero pressure.",
    monster: { sprite: "📢", name: "Copy-Paste Spam Bot" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which cold message gets more honest replies from a local clinic?", options: ["'Dear Sir/Madam, I am full stack expert in 19 frameworks hire me'", "'Namaste! Noticed your clinic site doesn't show mobile booking clearly — happy to share a quick 2-minute fix idea if useful!'"], answer: 1, explain: "Specific, helpful, and low-pressure always wins!" }
      ]
    }
  },
  {
    day: 99, world: 6, emoji: "🤝", xp: 130, coins: 35,
    title: { en: "Discovery Calls & Proposals", hi: "Discovery Call aur Clear Proposal" },
    story: { en: "On a discovery call, listen 70% and ask about their goals, customers, and timeline before quoting!", hi: "Client call par 70% suno! Unki problem, timeline aur goal samajh kar hi proposal bhejo." },
    learn: { en: "Asking diagnostic questions, writing 1-page proposals", hi: "Sahi sawal poochna aur 1-page proposal banana." },
    why: { en: "Uncovers what the client actually needs so you don't build the wrong thing.", hi: "Client ko asal mein kya chahiye, ye clear ho jata hai." },
    mistake: { en: "Talking about React hooks instead of business goals on a client call.", hi: "Client call par business ke bajaye technical jargon bolte rehna." },
    hint: "Ask: What problem are we solving? Who uses it? When do you need it?",
    monster: { sprite: "🗣️", name: "Over-Talking Parrot" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "What is the #1 goal of a 15-minute discovery call?", options: ["Show off your code editor theme", "Understand the client's problem, success criteria, timeline & budget", "Argue about frameworks"], answer: 1, explain: "Listen first so your proposal solves their real problem!" }
      ]
    }
  },
  {
    day: 100, world: 6, emoji: "💯", xp: 150, coins: 45, isMiniProject: true,
    title: { en: "Day 100 Milestone: Project Delivery Pro", hi: "Day 100 Milestone: Smooth Project Delivery" },
    story: { en: "100 Days Complete! Delivering cleanly means walkthrough video, handover credentials in a password manager, and testing live!", hi: "100 Din Poore! Smooth delivery ka matlab: walkthrough video, safe password handover aur live testing!" },
    learn: { en: "Handoff checklist, Loom walkthrough, training & sign-off", hi: "Delivery checklist, video walkthrough aur safe handover." },
    why: { en: "Great delivery turns one-off clients into repeat referrals!", hi: "Achhi delivery hi agle referrals aur retainers lati hai!" },
    mistake: { en: "Sending passwords in plain WhatsApp chat and disappearing after launch.", hi: "Chat mein password bhejna aur deploy ke baad gayab ho jana." },
    hint: "Use password manager, walkthrough video, and final checklist.",
    monster: { sprite: "📦", name: "Chaotic-Handover Goblin" },
    gameType: "block-builder",
    challenge: {
      prompt: "Order the professional client project handover steps!",
      blocks: ["Run final mobile & security checks", "Transfer accounts/creds via password manager", "Record 3-min walkthrough video", "Confirm client sign-off & send final invoice"],
      distractors: ["Paste DB password in public GitHub"]
    }
  },
  {
    day: 101, world: 6, emoji: "🧱", xp: 125, coins: 30,
    title: { en: "Design Systems & Reusable Tokens", hi: "Design Tokens aur Component Consistency" },
    story: { en: "Keep spacing, colors, and radii consistent using CSS variables so your entire app looks designed by a pro!", hi: "CSS variables se colors aur spacing fix rakho taaki poori site ek professional team ki banayi lage!" },
    learn: { en: "CSS custom properties (--primary, --radius), consistent UI", hi: "CSS variables se theme aur consistent design." },
    why: { en: "Rebranding or adding dark mode takes minutes instead of days.", hi: "Poora theme badalna 2 minute ka kaam ban jata hai." },
    mistake: { en: "Hardcoding 14 slightly different shades of blue across files.", hi: "Har file mein alag-alag hex colors likhte rehna." },
    hint: "Define --brand on :root and use var(--brand) on .tag.",
    monster: { sprite: "🎨", name: "14-Shades-of-Blue Imp" },
    gameType: "live-web",
    challenge: {
      prompt: "Define CSS variable --brand: #4f46e5 on :root and apply background: var(--brand) to .tag!",
      starter: `<style>\n  :root { /* define --brand */ }\n  .tag { color: white; padding: 8px 14px; border-radius: 8px; }\n</style>\n<span class="tag">Design Token</span>`,
      check: `const css = doc.querySelector("style").textContent; const bg = win.getComputedStyle(doc.querySelector(".tag")).backgroundColor; return css.includes("--brand") && css.includes("var(--brand)") && bg.includes("79") ? { ok: true, msg: "Design Token powered up!" } : { ok: false, msg: "Define --brand: #4f46e5 in :root and use background: var(--brand) on .tag." };`
    }
  },
  {
    day: 102, world: 6, emoji: "🔎", xp: 125, coins: 30,
    title: { en: "Search, Filtering & Pagination UX", hi: "Fast Search, Debounce aur Pagination" },
    story: { en: "Don't fire an API search on every single keystroke! Wait 300ms after typing pauses using debounce.", hi: "Har akshar type karne par API call mat bhejo! Debounce se 300ms ruk kar search bhejo." },
    learn: { en: "Debounce concept, URL search params (?q=...&page=2)", hi: "Debounce aur URL query params mein search rakhna." },
    why: { en: "Saves server load and lets users share filtered URLs!", hi: "Server bachata hai aur user search link share bhi kar sakta hai!" },
    mistake: { en: "Losing search filters whenever the user hits refresh.", hi: "Page refresh hote hi saare search filters gayab ho jana." },
    hint: "Store filter/page in URL query string.",
    monster: { sprite: "⌨️", name: "Keystroke-Flood Imp" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Why debounce a search input before calling `/api/search`?", options: ["To reduce wasted API calls while user is mid-typing", "To make CSS purple", "To delete cookies"], answer: 0, explain: "Debouncing waits briefly until typing pauses!" }
      ]
    }
  },
  {
    day: 103, world: 6, emoji: "📁", xp: 130, coins: 35,
    title: { en: "File Uploads & Object Storage (S3/R2)", hi: "Safe File Uploads aur Object Storage" },
    story: { en: "Never store user photos on ephemeral server disks! Use S3/R2 presigned URLs and check file size/type.", hi: "Server ki temporary disk par photos mat rakho! S3/R2 storage use karo aur file type + size validate karo." },
    learn: { en: "Presigned URLs, MIME/size checks, CDN delivery", hi: "Presigned upload URLs aur file size/type validation." },
    why: { en: "Protects your server memory and keeps files safe across deploys.", hi: "Naye deploy par users ki photos gayab nahi hoti." },
    mistake: { en: "Allowing arbitrary .html/.svg/.exe uploads served from your main domain.", hi: "Bina type check kiye koi bhi dangerous file upload hone dena." },
    hint: "Allow only safe image types & max byte limit.",
    monster: { sprite: "📎", name: "Giant-Upload Blob" },
    gameType: "js-runner",
    challenge: {
      prompt: "Write isValidAvatar(file) allowing only 'image/png' or 'image/jpeg' and size <= 2_000_000.",
      starter: `function isValidAvatar(file) {\n  // Check file.type and file.size\n}`,
      tests: [
        { label: "Accepts 500KB PNG", expr: `isValidAvatar({ type: "image/png", size: 500000 }) === true` },
        { label: "Rejects 5MB file", expr: `isValidAvatar({ type: "image/jpeg", size: 5000000 }) === false` },
        { label: "Rejects .exe / html", expr: `isValidAvatar({ type: "text/html", size: 100 }) === false` }
      ]
    }
  },
  {
    day: 104, world: 6, emoji: "🔔", xp: 130, coins: 30,
    title: { en: "Real-Time Updates (SSE & WebSockets)", hi: "Real-Time Apps: SSE aur WebSockets" },
    story: { en: "Live notifications, chat, and dashboards! Learn when simple polling, Server-Sent Events (SSE), or WebSockets fit best.", hi: "Live chat aur notifications ke liye kab polling, kab SSE aur kab WebSockets lagana chahiye!" },
    learn: { en: "Polling vs SSE (1-way) vs WebSockets (2-way)", hi: "1-way SSE vs 2-way WebSockets ka farak." },
    why: { en: "Don't add complex WebSocket servers if SSE or 10s polling works.", hi: "Jahan aasaan SSE chale wahan faltu complexity se bacho." },
    mistake: { en: "Forgetting to clean up EventSource/WebSocket connections on unmount.", hi: "Component band hone par socket close karna bhoolna." },
    hint: "SSE is great for server->browser streams (AI tokens, alerts); WebSockets for 2-way chat/games.",
    monster: { sprite: "📡", name: "Zombie-Socket Ghost" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "You want to stream AI text responses from server to browser (1-way). Simplest native web fit?", options: ["Server-Sent Events (SSE) / fetch stream", "Email attachment", "FTP"], answer: 0, explain: "SSE works cleanly over standard HTTP for server-to-client streams!" }
      ]
    }
  },
  {
    day: 105, world: 6, emoji: "🏔️", xp: 175, coins: 50, isBoss: true,
    title: { en: "World 6 Boss: SaaS Launch Readiness", hi: "World 6 Boss: SaaS Factory Mastered!" },
    story: { en: "You've reached Day 105! Defeat the Launch Peak Boss to enter World 7: Freelancing, Growth, DSA & Mastery!", hi: "Day 105 Poora! Ab World 7 mein Freelancing, SaaS Growth aur Interview Mastery aapka intezar kar rahi hai!" },
    learn: { en: "SaaS security, billing, scaling, and outreach synthesis", hi: "SaaS + Launch + Freelancing readiness." },
    why: { en: "Bridges pure coding into real-world shipping and revenue.", hi: "Sirf code likhne se aage badh kar real product banana!" },
    mistake: { en: "Building forever in secret without talking to users.", hi: "Users se baat kiye bina mahino akele code karte rehna." },
    hint: "Remember: Tenant isolation + verified webhooks + clear offer.",
    monster: { sprite: "🗻", name: "Launch-Peak Titan" },
    gameType: "architect-duel",
    challenge: {
      questions: [
        { q: "Which combination makes a B2B SaaS production-ready?", options: ["Org-scoped DB checks, verified payment webhooks, backups & healthcheck", "Inline passwords & no tests", "Unlimited free AI calls"], answer: 0, explain: "Security, verified billing, and backups protect your business!" },
        { q: "What comes right after shipping your v1 MVP?", options: ["Watch real users try it & collect honest feedback", "Delete the repo", "Start 4 new courses"], answer: 0, explain: "Real user feedback guides every smart iteration!" }
      ]
    }
  }
];
