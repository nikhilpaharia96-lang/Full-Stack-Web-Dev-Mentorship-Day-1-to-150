import { test } from "node:test";
import assert from "node:assert/strict";
import { LESSONS } from "../src/data/curriculum.js";
import { ANALOGIES } from "../src/data/analogies.js";

test("har din ka analogy hai (Hinglish + English)", () => {
  for (const l of LESSONS) {
    const a = ANALOGIES[l.day];
    assert.ok(a && a.hi && a.hi.length > 20, `Day ${l.day}: analogy (hi) missing`);
    assert.ok(a.en && a.en.length > 20, `Day ${l.day}: analogy (en) missing`);
  }
});
