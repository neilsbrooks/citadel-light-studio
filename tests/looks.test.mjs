import assert from "node:assert/strict";
import test from "node:test";
import { looks, frame } from "../src/looks.js";

const byId = new Map(looks.map(look => [look.id, look]));
const motions = looks.filter(look => look.seconds > 0);

test("catalog contains only portable palette fields and valid values", () => {
  assert.equal(looks.length, 18);
  assert.equal(byId.size, looks.length);
  for (const look of looks) {
    assert.deepEqual(Object.keys(look).sort(), ["brightness", "category", "colors", "id", "name", "seconds"]);
    assert.match(look.id, /^[a-z_]+$/);
    assert.ok(look.name.length > 0);
    assert.equal(look.colors.length, 4);
    for (const color of look.colors) assert.match(color, /^#[0-9a-f]{6}$/);
    assert.ok(look.brightness >= 1 && look.brightness <= 100);
    if (look.category !== "Motion") assert.equal(look.seconds, 0);
  }
  assert.deepEqual(Object.fromEntries(motions.map(look => [look.id, look.seconds])), {
    aurora_ring: 8, lantern_walk: 10, moon_crossing: 12, orchid_tide: 8, glass_orbit: 20,
  });
});

test("static looks stay uniform except for the four panes of Citadel Glass", () => {
  for (const look of looks.filter(item => !item.seconds)) {
    for (let i = 0; i < 9; i++) {
      const expected = look.colors[look.id === "citadel_glass" ? i % 4 : 0];
      assert.equal(frame(look, i, 9), expected);
      assert.equal(frame(look, i, 9, 7), expected);
    }
  }
  assert.deepEqual(byId.get("citadel_glass").colors, byId.get("glass_orbit").colors);
});

test("every bulb visits the entire motion palette and returns to its opening color", () => {
  for (const look of motions) {
    for (const count of [1, 2, 3, 4, 5, 8, 17]) {
      for (let i = 0; i < count; i++) {
        const cycle = look.colors.map((_, step) => frame(look, i, count, step));
        assert.deepEqual(cycle.slice().sort(), look.colors.slice().sort());
        assert.equal(new Set(cycle).size, 4);
        assert.equal(frame(look, i, count, 4), cycle[0]);
        assert.equal(frame(look, i, count, -1), cycle[3]);
      }
    }
  }
});

test("Aurora and Lantern travel in opposite directions, Orchid alternates bands", () => {
  const row = (id, step) => [0, 1, 2, 3].map(i => frame(byId.get(id), i, 4, step));
  assert.deepEqual([0, 1, 2, 3].map(s => row("aurora_ring", s).indexOf("#61ffc0")), [0, 1, 2, 3]);
  assert.deepEqual([0, 1, 2, 3].map(s => row("lantern_walk", s).indexOf("#ffda75")), [0, 3, 2, 1]);
  assert.deepEqual(row("orchid_tide", 0), ["#f775b7", "#654dc6", "#f775b7", "#654dc6"]);
  assert.deepEqual(row("orchid_tide", 1), ["#ce65bd", "#9959c1", "#ce65bd", "#9959c1"]);
});
