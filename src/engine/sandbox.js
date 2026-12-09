let activeCheckResolver = null;

if (typeof window !== "undefined") {
  window.addEventListener("message", (event) => {
    // Sirf apne preview iframes ke messages maano
    const fromPreview = [...document.querySelectorAll("iframe.live-iframe")]
      .some((f) => f.contentWindow === event.source);
    if (!fromPreview) return;
    const data = event.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "dq-check-result" && activeCheckResolver) {
      const resolve = activeCheckResolver;
      activeCheckResolver = null;
      resolve({ ok: Boolean(data.ok), msg: String(data.msg || "") });
    }
    if (data.type === "dq-lab-log") {
      const consoleBox = document.getElementById("lab-console");
      if (consoleBox) {
        consoleBox.textContent += (consoleBox.textContent === "Console ready..." ? "" : "\n") + data.text;
      }
    }
  });
}

function runInWorker(workerSource, payload, timeoutMs = 2500) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([workerSource], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    let settled = false;

    const cleanup = () => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Execution timed out after 2.5s (infinite loop?)"));
    }, timeoutMs);

    worker.onmessage = (e) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(e.data);
    };

    worker.onerror = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error(err.message || "Worker execution error"));
    };

    worker.postMessage(payload);
  });
}

export function renderLiveIframe(iframeEl, htmlCode, forLab = false, cssCode = "", jsCode = "") {
  const bridge = `
    <script>
      (function () {
        const sendLog = (prefix, args) => {
          const text = args.map(a => {
            try { return typeof a === "object" ? JSON.stringify(a) : String(a); }
            catch { return String(a); }
          }).join(" ");
          parent.postMessage({ type: "${forLab ? "dq-lab-log" : "dq-quest-log"}", text: prefix + text }, "*");
        };
        const origLog = console.log.bind(console);
        console.log = (...args) => { origLog(...args); sendLog("› ", args); };
        window.onerror = (msg) => sendLog("⚠️ Error: ", [msg]);

        window.addEventListener("message", (ev) => {
          if (ev.data && ev.data.type === "dq-run-check") {
            try {
              const fn = new Function("doc", "win", ev.data.checkCode);
              const res = fn(document, window);
              parent.postMessage({ type: "dq-check-result", ok: Boolean(res?.ok), msg: res?.msg || "" }, "*");
            } catch (err) {
              parent.postMessage({ type: "dq-check-result", ok: false, msg: "Code error: " + err.message }, "*");
            }
          }
        });
      })();
    <\/script>
  `;

  if (forLab) {
    iframeEl.srcdoc = `<!DOCTYPE html><html><head><style>${cssCode}</style></head><body>${htmlCode}${bridge}<script>${jsCode}<\/script></body></html>`;
  } else {
    iframeEl.srcdoc = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:system-ui,sans-serif;padding:12px;margin:0;}</style></head><body>${htmlCode}${bridge}</body></html>`;
  }
}

export function checkLiveWeb(iframeEl, htmlCode, checkCode) {
  return new Promise((resolve) => {
    renderLiveIframe(iframeEl, htmlCode, false);
    const timeout = setTimeout(() => {
      if (activeCheckResolver) {
        activeCheckResolver = null;
        resolve({ ok: false, msg: "Preview timed out — check for syntax errors!" });
      }
    }, 3000);

    activeCheckResolver = (res) => {
      clearTimeout(timeout);
      resolve(res);
    };

    iframeEl.onload = () => {
      setTimeout(() => {
        if (iframeEl.contentWindow) {
          iframeEl.contentWindow.postMessage({ type: "dq-run-check", checkCode }, "*");
        }
      }, 60);
    };
  });
}

const JS_RUNNER_WORKER = `
self.onmessage = async (ev) => {
  const { userCode, tests } = ev.data;
  const logs = [];
  const fakeConsole = {
    log: (...args) => logs.push(args.map((a) => {
      try { return typeof a === "object" ? JSON.stringify(a) : String(a); }
      catch { return String(a); }
    }).join(" "))
  };
  try {
    const testBody = tests
      .map((t) => "results.push({ label: " + JSON.stringify(t.label) + ", pass: Boolean(await (" + t.expr + ")) });")
      .join("\\n");
    const runner = new Function(
      "console",
      "return (async () => {\\n" + userCode + "\\nconst results = [];\\n" + testBody + "\\nreturn results;\\n})();"
    );
    const results = await runner(fakeConsole);
    self.postMessage({ ok: results.every((r) => r.pass), results, logs });
  } catch (err) {
    self.postMessage({ ok: false, error: err.message, results: [], logs });
  }
};
`;

const BUG_HUNTER_WORKER = `
self.onmessage = async (ev) => {
  const { userCode, verifyCode } = ev.data;
  try {
    const fn = new Function(
      "code",
      "return (async () => {\\ntry {\\n" + userCode + "\\n} catch (e) {}\\n" + verifyCode + "\\n})();"
    );
    const ok = Boolean(await fn(userCode));
    self.postMessage({ ok });
  } catch (err) {
    self.postMessage({ ok: false, error: err.message });
  }
};
`;

export async function runJsTests(userCode, tests) {
  if (typeof Worker !== "undefined") {
    try {
      return await runInWorker(JS_RUNNER_WORKER, { userCode, tests });
    } catch (err) {
      return { ok: false, error: err.message, results: [], logs: [] };
    }
  }
  const logs = [];
  const fakeConsole = {
    log: (...args) => logs.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ")),
  };
  try {
    const testBody = tests
      .map((t) => `results.push({ label: ${JSON.stringify(t.label)}, pass: Boolean(await (${t.expr})) });`)
      .join("\n");
    const runner = new Function(
      "console",
      `return (async () => {\n${userCode}\nconst results = [];\n${testBody}\nreturn results;\n})();`
    );
    const results = await runner(fakeConsole);
    return { ok: results.every((r) => r.pass), results, logs };
  } catch (err) {
    return { ok: false, error: err.message, results: [], logs };
  }
}

export async function runBugHunter(userCode, verifyCode) {
  const isMarkupOnlyCheck = verifyCode.includes("DOMParser") || verifyCode.includes("code.includes");
  if (isMarkupOnlyCheck) {
    try {
      const fn = new Function("code", `return (async () => {\n${verifyCode}\n})();`);
      const ok = Boolean(await fn(userCode));
      return { ok, msg: ok ? "Bug squashed! All checks passed!" : "Not quite yet — the bug is still hiding!" };
    } catch (err) {
      return { ok: false, msg: "Syntax/Runtime error: " + err.message };
    }
  }

  if (typeof Worker !== "undefined") {
    try {
      const res = await runInWorker(BUG_HUNTER_WORKER, { userCode, verifyCode });
      if (res.error) return { ok: false, msg: "Syntax/Runtime error: " + res.error };
      const ok = Boolean(res.ok);
      return { ok, msg: ok ? "Bug squashed! All checks passed!" : "Not quite yet — the bug is still hiding!" };
    } catch (err) {
      return { ok: false, msg: err.message };
    }
  }

  try {
    const fn = new Function(
      "code",
      `return (async () => {\ntry {\n${userCode}\n} catch (e) {}\n${verifyCode}\n})();`
    );
    const ok = Boolean(await fn(userCode));
    return { ok, msg: ok ? "Bug squashed! All checks passed!" : "Not quite yet — the bug is still hiding!" };
  } catch (err) {
    return { ok: false, msg: "Syntax/Runtime error: " + err.message };
  }
}

export function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#6366f1", "#22d3ee", "#10b981", "#fbbf24", "#ec4899"];
  const pieces = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 7 + Math.random() * 6,
    h: 7 + Math.random() * 6,
    vy: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 3,
    rot: Math.random() * 360,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 5;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frame < 120) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}
