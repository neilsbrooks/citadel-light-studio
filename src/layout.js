import { roomTypes } from './spaces.js';

export const defaultPins = Object.freeze([
  [25,28], [66,42], [82,55], [49,68], [24,70], [45,26], [85,23], [10,50]
].map(Object.freeze));

export function studioPins(room) {
  return room.entities.map((id, index) => {
    const point = room.layout?.pins?.[id] ?? defaultPins[index];
    return point ? [...point] : null;
  });
}

const studioRecord = value => value && typeof value === 'object' && !Array.isArray(value) &&
  [Object.prototype, null].includes(Object.getPrototypeOf(value));
const studioPercent = value => Number.isFinite(value) && value >= 0 && value <= 100;

function studioLayout(entities, input = {}) {
  if (!studioRecord(input)) throw new Error('Use a room layout object.');
  const { floor = 'Ground', type = 'living', pins = {}, x, y, w, h } = input;
  if (typeof floor !== 'string' || !floor.trim())
    throw new Error('Give each floor a name.');
  if (!roomTypes.some(entry => entry.id === type))
    throw new Error('Choose a supported room type.');
  if (!studioRecord(pins)) throw new Error('Map light IDs to pin positions.');
  const layout = { floor:floor.trim(), type, pins:{} };
  for (const [id, point] of Object.entries(pins)) {
    if (!entities.includes(id) || !Array.isArray(point) || point.length !== 2 ||
        !studioPercent(point[0]) || !studioPercent(point[1]))
      throw new Error('Each pin needs a light from this room and two percentages from 0 to 100.');
    layout.pins[id] = [...point];
  }
  if ([x,y,w,h].some(value => value !== undefined)) {
    if (![x,y,w,h].every(studioPercent) || w < 12 || h < 12 || x+w > 100 || y+h > 100)
      throw new Error('Set x, y, w and h inside the floor, with width and height at least 12%.');
    Object.assign(layout, { x,y,w,h });
  }
  return layout;
}

// Try the largest practical cells first. Never move manually placed rooms.
function studioGrid(count, fixed) {
  const start = Math.min(8, Math.ceil(Math.sqrt(count)));
  let best = [];
  for (let cols = start; cols <= 8; cols++) {
    for (let rows = Math.ceil(Math.min(count, 64)/cols); rows <= cols; rows++) {
      const cells = [];
      for (let i = 0; i < rows*cols; i++) {
        const col = i % cols, row = Math.floor(i/cols);
        const x = Math.round(100*col/cols), y = Math.round(100*row/rows);
        const right = Math.round(100*(col+1)/cols), bottom = Math.round(100*(row+1)/rows);
        if (fixed.some(r => r.x < right && r.x+r.w > x && r.y < bottom && r.y+r.h > y)) continue;
        cells.push({ x, y, w:right-x, h:bottom-y });
        if (cells.length === count) return cells;
      }
      if (cells.length > best.length) best = cells;
    }
  }
  return best;
}

export function studioRooms(rooms) {
  if (!Array.isArray(rooms) || !rooms.length)
    throw new Error('Add a room name and a list of light entities.');
  const names = new Set(['all rooms']), floors = new Map();
  const result = Array.from(rooms, room => {
    if (!room || typeof room.name !== 'string' || !room.name.trim() ||
        !Array.isArray(room.entities) || !room.entities.length ||
        [...room.entities].some(id => typeof id !== 'string' || !/^light\.[a-z0-9_]+$/.test(id)))
      throw new Error('Each room needs a name and explicit light entity IDs.');
    const name = room.name.trim(), key = name.toLowerCase();
    if (names.has(key)) throw new Error('Choose distinct names. All rooms is built in.');
    names.add(key);
    const entities = [...new Set(room.entities)];
    const layout = studioLayout(entities, room.layout);
    if (!floors.has(layout.floor)) floors.set(layout.floor, []);
    floors.get(layout.floor).push(layout);
    return { ...structuredClone(room), name, entities, layout };
  });

  // Eight 12%-wide rooms fit per axis. Continue large legacy plans on new floors.
  const used = new Set(floors.keys());
  for (const [floor, layouts] of floors) {
    const auto = layouts.filter(r => r.x === undefined);
    let fixed = layouts.filter(r => r.x !== undefined);
    let label = floor, suffix = 2, index = 0;
    while (index < auto.length) {
      const cells = studioGrid(auto.length-index, fixed);
      for (const cell of cells) Object.assign(auto[index++], cell, { floor:label });
      if (index === auto.length) break;
      do { label = floor + ' ' + suffix++; } while (used.has(label));
      used.add(label);
      fixed = [];
    }
  }
  return result;
}

function studioTemplateText(text) {
  if (typeof text !== 'string' || !text.trim() || text.length > 64 ||
      /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}<>@]|[a-z0-9_]\.[a-z0-9_]|\/\/|[a-z][a-z0-9+.-]*:/iu.test(text))
    throw new Error('Use plain room and floor names up to 64 characters, without addresses or entity IDs.');
  return text.trim();
}

export function parseStudioTemplate(payload) {
  function fields(value, keys) {
    if (!studioRecord(value) || Object.keys(value).length !== keys.length ||
        !keys.every(key => Object.hasOwn(value,key)))
      throw new Error('Unexpected or missing template fields.');
  }
  function list(value, min, max) {
    if (!Array.isArray(value) || value.length < min || value.length > max ||
        Object.keys(value).length !== value.length)
      throw new Error('Check the number of rooms, slots and coordinates in the template.');
  }
  fields(payload, ['version','rooms']);
  if (payload.version !== 1) throw new Error('Choose a version 1 room template.');
  list(payload.rooms, 1, 100);
  const names = new Set(['all rooms']);
  const rooms = Array.from(payload.rooms, room => {
    fields(room, ['name','floor','type','x','y','w','h','slots']);
    const name = studioTemplateText(room.name), floor = studioTemplateText(room.floor);
    if (names.has(name.toLowerCase())) throw new Error('Choose distinct names. All rooms is built in.');
    names.add(name.toLowerCase());
    const { type,x,y,w,h } = room;
    if (type === undefined || x === undefined) throw new Error('Supply a room type and geometry.');
    studioLayout([], { floor,type,x,y,w,h });
    list(room.slots, 1, 64);
    const slots = Array.from(room.slots, point => {
      list(point, 2, 2);
      if (!studioPercent(point[0]) || !studioPercent(point[1]))
        throw new Error('Each slot needs two percentages from 0 to 100.');
      return [point[0],point[1]];
    });
    return { name,floor,type,x,y,w,h,slots };
  });
  return {version:1, rooms};
}

export function studioTemplate(rooms) {
  // Only room geometry and anonymous positions cross the installer boundary.
  const plans = studioRooms(rooms).map(room => {
    const { floor,type,x,y,w,h } = room.layout;
    const slots = studioPins(room).map((point,i) => point ??
      [8 + 12*(i%8), 8 + 12*Math.floor(i/8)]);
    return { name:room.name, floor,type,x,y,w,h,slots };
  });
  return parseStudioTemplate({version:1, rooms:plans});
}
