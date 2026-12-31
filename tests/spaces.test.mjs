import assert from 'node:assert/strict';
import test from 'node:test';
import { roomTypes, spaceArt } from '../src/spaces.js';
import { roomArt } from '../src/art.js';

const palette = ['#abcd01', '#eF2', '#99cc88'];
const normalize = svg => svg.replace(/studio\d+/g, 'studio').replace(/space\d+-/g, 'space');
const scene = id => normalize(spaceArt(id, palette));

test('space catalog has unique ids and only portable display metadata', () => {
  assert.equal(new Set(roomTypes.map(t => t.id)).size, 110);
  assert.equal(roomTypes.length, 110);
  assert.equal(new Set(roomTypes.map(t => t.group)).size, 13);
  for (const type of roomTypes) {
    assert.deepEqual(Object.keys(type).sort(), ['group', 'id', 'label']);
    assert.match(type.id, /^[a-z]+$/);
    for (const field of [type.label, type.group]) assert.match(field, /^[A-Za-z][A-Za-z &-]+$/);
  }
});

test('indoor and unknown types preserve the original room illustration', () => {
  const expected = normalize(roomArt(palette));
  for (const type of ['kitchen', 'cabin', 'custom', 'unknown', null, undefined, '__proto__']) {
    assert.equal(scene(type), expected);
  }
});

test('roof spaces, grounds, outbuildings and pools select the appropriate illustration', () => {
  const families = [
    ['living', 'guesthouse', 'gardenoffice'],
    ['attic', 'loft', 'eaves', 'garret'],
    ['garage', 'workshop', 'barn', 'stable', 'shed', 'outbuilding'],
    ['outdoor', 'greenhouse', 'gazebo', 'pavilion', 'patio', 'garden', 'gate', 'customoutdoor'],
    ['pool', 'spa', 'poolhouse', 'poolside'],
  ];
  assert.equal(new Set(families.map(([id]) => scene(id))).size, families.length);
  for (const [first, ...others] of families) {
    const expected = scene(first);
    for (const id of others) assert.equal(scene(id), expected, id);
  }
});

test('paint references stay local and unique across repeated cards', () => {
  const seen = new Set();
  for (const type of roomTypes) {
    const svg = spaceArt(type, palette);
    assert.match(svg, /^<svg [^>]*aria-hidden="true" focusable="false">/);
    assert.ok(svg.endsWith('</svg>'));
    for (const color of palette) assert.ok(svg.includes(color));
    const ids = new Set();
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) {
      assert.ok(!seen.has(id), id);
      seen.add(id);
      ids.add(id);
    }
    assert.ok(ids.size);
    for (const [, ref] of svg.matchAll(/url\(([^)]*)\)/g)) {
      assert.ok(ref.startsWith('#') && ids.has(ref.slice(1)), ref);
    }
  }
});

test('type and palette inputs cannot introduce executable markup or external references', () => {
  const payload = '"><script>alert(1)</script>';
  for (const type of [payload, 'garage', 'attic', 'pool', 'outdoor', 'living']) {
    const bad = [payload, '#abc" onload="alert(1)', null, 'url(//invalid)', {}, '#12345'];
    for (const colors of [bad, {}, null]) {
      const svg = spaceArt(type, colors);
      assert.doesNotMatch(svg, /<script|onload|alert|href=|invalid|<image|foreignObject/i);
      assert.equal(normalize(svg), normalize(spaceArt(type, [])));
    }
  }
});
