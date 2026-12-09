import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../server.mjs";

let server, base;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const get = (p, opts) => fetch(base + p, opts);

test("home page chalta hai", async () => {
  const r = await get("/");
  assert.equal(r.status, 200);
  assert.match(await r.text(), /DevQuest/);
});

test("static files milti hain", async () => {
  assert.equal((await get("/styles.css")).status, 200);
  assert.equal((await get("/src/app.js")).status, 200);
});

test("private files nahi milti", async () => {
  for (const p of ["/server.mjs", "/package.json", "/.git/config", "/.gitignore", "/src/..%2fserver.mjs", "/src/..%2fpackage.json"]) {
    assert.equal((await get(p)).status, 404, p);
  }
});

test("path traversal se system file nahi milti", async () => {
  for (const p of ["/%2e%2e/%2e%2e/etc/passwd", "/..%2f..%2fetc/passwd", "/src/..%2f..%2fserver.mjs"]) {
    const r = await get(p);
    const body = await r.text();
    assert.doesNotMatch(body, /root:|createServer/, p);
  }
});

test("missing .js par asli 404, SPA route par index", async () => {
  assert.equal((await get("/src/nahi-hai.js")).status, 404);
  assert.equal((await get("/day/5")).status, 200);
});

test("POST allowed nahi", async () => {
  assert.equal((await get("/", { method: "POST" })).status, 405);
});
