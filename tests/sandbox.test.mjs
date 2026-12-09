import { test } from "node:test";
import assert from "node:assert/strict";
import { runJsTests, runBugHunter } from "../src/engine/sandbox.js";

test("runJsTests passes valid code and captures console.log", async () => {
  const res = await runJsTests(
    `function add(a, b) { console.log("adding", a, b); return a + b; }`,
    [{ label: "adds 2+3", expr: "add(2, 3) === 5" }]
  );
  assert.equal(res.ok, true);
  assert.equal(res.results[0].pass, true);
  assert.deepEqual(res.logs, ["adding 2 3"]);
});

test("runJsTests catches failing assertion and syntax errors cleanly", async () => {
  const failRes = await runJsTests(`function add(a, b) { return a - b; }`, [
    { label: "adds 2+3", expr: "add(2, 3) === 5" },
  ]);
  assert.equal(failRes.ok, false);
  assert.equal(failRes.results[0].pass, false);

  const errRes = await runJsTests(`function broken( {`, [{ label: "x", expr: "true" }]);
  assert.equal(errRes.ok, false);
  assert.ok(errRes.error);
});

test("runBugHunter verifies JS bug fix and markup-only string checks", async () => {
  const jsFail = await runBugHunter(
    `function lastItems(list, n) { return list.slice(-n); }`,
    `return JSON.stringify(lastItems([1,2,3], 0)) === "[]";`
  );
  assert.equal(jsFail.ok, false);

  const jsPass = await runBugHunter(
    `function lastItems(list, n) { if (n <= 0) return []; return list.slice(-n); }`,
    `return JSON.stringify(lastItems([1,2,3], 0)) === "[]" && JSON.stringify(lastItems([1,2,3], 2)) === "[2,3]";`
  );
  assert.equal(jsPass.ok, true);

  const htmlPass = await runBugHunter(
    `<div id="c"></div><script>el.textContent = x;</script>`,
    `return !code.includes(".innerHTML") && code.includes(".textContent");`
  );
  assert.equal(htmlPass.ok, true);
});
