import assert from "node:assert/strict";
import test from "node:test";
import { looks } from "../src/looks.js";
import { studioOptions } from "../src/custom.js";

const sample = { name: "Seabreeze", colors: ["#00aaFF", "#123456", "#000000", "#ffffff"], brightness: 1, seconds: 0 };
const options = (...custom_looks) => studioOptions({ custom_looks });

test("defaults and custom swatches remain independent", () => {
  assert.deepEqual(studioOptions(), { palettes: looks, colors: {} });
  const { palettes } = options(sample, { ...sample, name: "Dawn", seconds: 8, brightness: 100 },
    { ...sample, name: "Dusk", seconds: 3600 });
  assert.deepEqual(palettes.slice(0, 18), looks);
  assert.deepEqual(palettes[18], { ...sample, id: "custom_1", category: "Custom" });
  assert.equal(new Set(palettes.map(p => p.id)).size, 21);
  palettes[0].colors[0] = palettes[18].colors[0] = "changed";
  assert.notEqual(looks[0].colors[0], "changed");
  assert.equal(palettes[19].colors[0], sample.colors[0]);
  assert.equal(sample.colors[0], "#00aaFF");
});

test("names cannot shadow existing choices or inject markup or recipes", () => {
  for (const name of [" ", " LAST  light ", "seabreeze", "<svg>", "a\u0000b", 2]) {
    assert.throws(() => options(sample, { ...sample, name }), /unique/);
  }
  for (const extra of [{ id: "blue_hour" }, { recipe: "unused" }]) {
    assert.throws(() => options({ ...sample, ...extra }), /only/);
  }
});

test("invalid lists, shapes, colors, brightness and intervals fail closed", () => {
  assert.throws(() => studioOptions({ custom_looks: {} }), /list/);
  assert.throws(() => options(null), /Custom look/);
  for (const [key, values] of Object.entries({
    colors: [[], Array(4), Array(4).fill("#123"), Array(4).fill("#123456;"), Array(5).fill("#ffffff")],
    brightness: [undefined, "50", 0, 1.5, 101],
    seconds: [undefined, "0", -1, 7, 8.1, 3601]
  })) {
    for (const value of values) assert.throws(() => options({ ...sample, [key]: value }), /Custom look 1/);
  }
});

test("appearance emits only whitelisted CSS variables with exact hex values", () => {
  for (const key of ["mint", "lilac", "night", "surface", "ink", "dim", "line"]) {
    assert.deepEqual(studioOptions({ appearance: { [key]: "#ABC123" } }).colors, { ["--" + key]: "#ABC123" });
  }
  for (const appearance of [null, [], { background: "#ffffff" }, { mint: ["#ffffff"] },
    { mint: "#ffffff;display:none" }, { ink: "url(x)" }, { line: "#ffffffff" }]) {
    assert.throws(() => studioOptions({ appearance }), /appearance/);
  }
});
