import { test } from "node:test";
import assert from "node:assert/strict";
import { LESSONS, WORLDS } from "../src/data/curriculum.js";

const GAME_TYPES = new Set(
  LESSONS.map((l) => l.gameType)
);

test("150 din, 1 se 150 tak bina gap ke", () => {
  assert.equal(LESSONS.length, 150);
  const days = LESSONS.map((l) => l.day).sort((a, b) => a - b);
  days.forEach((d, i) => assert.equal(d, i + 1, `Day ${i + 1} missing ya duplicate`));
});

test("har lesson ka world valid hai", () => {
  const ids = new Set(WORLDS.map((w) => w.id));
  for (const l of LESSONS) assert.ok(ids.has(l.world), `Day ${l.day}: unknown world ${l.world}`);
});

test("har lesson mein en aur hi text hai", () => {
  for (const l of LESSONS) {
    for (const key of ["title", "story", "learn", "why", "mistake"]) {
      assert.ok(l[key]?.en?.trim(), `Day ${l.day}: ${key}.en khali`);
      assert.ok(l[key]?.hi?.trim(), `Day ${l.day}: ${key}.hi khali`);
    }
    assert.ok(l.xp > 0 && l.coins >= 0, `Day ${l.day}: xp/coins galat`);
  }
});

test("js-runner ke test expressions syntax-valid hain", () => {
  for (const l of LESSONS.filter((x) => x.gameType === "js-runner")) {
    assert.ok(l.challenge?.tests?.length, `Day ${l.day}: tests nahi hain`);
    for (const t of l.challenge.tests) {
      assert.doesNotThrow(
        () => new Function(`return (async () => (${t.expr}))`),
        `Day ${l.day}: "${t.label}" ka expr syntax error`
      );
    }
  }
});

test("bug-hunter ke verify expressions syntax-valid hain", () => {
  for (const l of LESSONS.filter((x) => x.gameType === "bug-hunter")) {
    assert.ok(l.challenge?.verify?.trim(), `Day ${l.day}: verify missing`);
    assert.doesNotThrow(
      () => new Function("code", `return (async () => {\n${l.challenge.verify}\n});`),
      `Day ${l.day}: verify mein syntax error`
    );
  }
});

test("game types ginti (info)", () => {
  console.log([...GAME_TYPES].join(", "));
  assert.ok(GAME_TYPES.size >= 1);
});
