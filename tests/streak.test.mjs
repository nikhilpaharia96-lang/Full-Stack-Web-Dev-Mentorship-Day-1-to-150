import { test } from "node:test";
import assert from "node:assert/strict";
import { recordPlay, activeStreak } from "../src/engine/storage.js";

const day = (s) => new Date(`${s}T12:00:00`);

test("pehla din: streak 1", () => {
  const s = recordPlay({ streak: 0, bestStreak: 0, lastPlayDate: null }, day("2026-12-01"));
  assert.equal(s.streak, 1);
});

test("lagataar din: streak badhti hai, ek din me do baar nahi", () => {
  let s = { streak: 0, bestStreak: 0, lastPlayDate: null };
  recordPlay(s, day("2026-12-01"));
  recordPlay(s, day("2026-12-01"));
  recordPlay(s, day("2026-12-02"));
  assert.equal(s.streak, 2);
  assert.equal(s.bestStreak, 2);
});

test("din chhoot jaye to streak 1 se shuru, best bacha rehta hai", () => {
  let s = { streak: 0, bestStreak: 0, lastPlayDate: null };
  recordPlay(s, day("2026-12-01"));
  recordPlay(s, day("2026-12-02"));
  recordPlay(s, day("2026-12-05"));
  assert.equal(s.streak, 1);
  assert.equal(s.bestStreak, 2);
});

test("screen par streak: kal tak zinda, 2 din baad 0", () => {
  const s = { streak: 4, lastPlayDate: "2026-12-01" };
  assert.equal(activeStreak(s, day("2026-12-02")), 4);
  assert.equal(activeStreak(s, day("2026-12-03")), 0);
});

test("ek din me jitne chahe mission: streak ek hi baar badhti hai, count badhta hai", () => {
  const s = { streak: 0, bestStreak: 0, lastPlayDate: null, todayCount: 0 };
  for (let i = 0; i < 5; i++) recordPlay(s, day("2026-12-01"));
  assert.equal(s.streak, 1);
  assert.equal(s.todayCount, 5);
  recordPlay(s, day("2026-12-02"));
  assert.equal(s.streak, 2);
  assert.equal(s.todayCount, 1);
});
