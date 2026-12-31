import assert from 'node:assert/strict';
import test from 'node:test';
import { defaultPins, studioPins, studioRooms, studioTemplate, parseStudioTemplate } from '../src/layout.js';
import { roomTypes } from '../src/spaces.js';

const room = (name, layout) => ({ name, entities:['light.sample_a'], layout });
const box = { x:0, y:0, w:50, h:50 };

test('normalizes names and entities without adding a sentinel or sharing input state', () => {
  const original = { ...room(' Demo ', { pins:{ 'light.sample_a':[0,100] } }), extra:{ tags:['demo'] } };
  original.entities.push('light.sample_a', 'light.sample_b');
  const [first, second] = studioRooms([original, room('Other')]);
  assert.equal(first.name, 'Demo');
  assert.deepEqual(first.entities, ['light.sample_a','light.sample_b']);
  assert.equal(second.name, 'Other');
  assert.deepEqual(first.extra, original.extra);
  first.extra.tags.pop();
  first.layout.pins['light.sample_a'][0] = 20;
  assert.deepEqual(original.extra.tags, ['demo']);
  assert.equal(original.layout.pins['light.sample_a'][0], 0);
  assert.equal(original.entities.length, 3);
});

test('keeps the original card validation for names and explicit light entities', () => {
  for (const rooms of [null, [], [null], [room(' ')], [room(' ALL Rooms ')],
    [room('A'), room(' a ')], new Array(1)]) assert.throws(() => studioRooms(rooms));
  for (const entities of [null, [], new Array(1), [5], ['light.'], ['switch.a'], ['light.a b'], ['light.A']])
    assert.throws(() => studioRooms([{ name:'Demo', entities }]), /entity IDs/);
});

test('places rooms independently by floor and leaves manual geometry intact', () => {
  const plans = studioRooms([room('A'), room('B',box), room('C',{floor:' Loft '}), room('D'), room('E')]);
  const layouts = plans.map(r => r.layout);
  assert.deepEqual(layouts[1], {...box, floor:'Ground', type:'living', pins:{}});
  assert.deepEqual(layouts[2], {floor:'Loft', type:'living', x:0,y:0,w:100,h:100,pins:{}});
  assert.deepEqual(layouts.filter(r => r.floor === 'Ground').map(r => [r.x,r.y]),
    [[50,0],[0,0],[0,50],[50,50]]);
  assert.deepEqual(studioRooms(plans), plans);
  for (const {id} of roomTypes) assert.equal(studioRooms([room('A',{type:id})])[0].layout.type,id);
});

test('large plans stay in bounds and avoid existing floor labels', () => {
  const rooms = Array.from({length:130}, (_,i) => room(String(i)));
  rooms.push(room('Reserved', {floor:'Ground 2'}));
  const plans = studioRooms(rooms);
  assert.equal(plans.length, rooms.length);
  assert.equal(plans[64].layout.floor, 'Ground 3');
  assert.equal(plans[128].layout.floor, 'Ground 4');
  for (const {layout:{x,y,w,h}} of plans)
    assert.ok(x >= 0 && y >= 0 && w >= 12 && h >= 12 && x+w <= 100 && y+h <= 100);
});

test('rejects invalid floors, types, CSS fragments, partial and overflowing rectangles', () => {
  for (const layout of [null, [], {floor:4}, {floor:' '}, {type:'unknown-room'},
    {x:0}, {...box,x:-1}, {...box,x:NaN}, {...box,w:'50%;color:red'}, {...box,h:Infinity},
    {...box,w:11}, {...box,h:11}, {...box,x:51}, {...box,y:51}])
    assert.throws(() => studioRooms([room('A', layout)]));
  assert.doesNotThrow(() => studioRooms([room('A',{x:88,y:88,w:12,h:12})]));
});

test('pins are aligned with deduplicated lights, including overrides beyond eight', () => {
  const entities = Array.from({length:10}, (_,i) => 'light.sample_'+i);
  assert.deepEqual(studioPins({entities}), [...defaultPins,null,null]);
  const pins = {'light.sample_1':[0,100], 'light.sample_9':[10,10]};
  const [plan] = studioRooms([{name:'A',entities,layout:{pins}}]);
  const points = studioPins(plan);
  assert.deepEqual(points, [defaultPins[0],[0,100],...defaultPins.slice(2),null,[10,10]]);
  points[0][0] = 90;
  points[1][0] = 80;
  assert.deepEqual(studioPins(plan).slice(0,2), [[25,28],[0,100]]);
});

test('rejects unrelated lights and malformed pin pairs', () => {
  const check = pins => assert.throws(() => studioRooms([room('A',{pins})]), /pin/);
  for (const pins of [[], null, {'light.sample_x':[2,3]}]) check(pins);
  for (const point of [[0], [1,2,3], [1,101], [-1,70], [NaN,0], [2,'30%'], null, new Array(2)])
    check({'light.sample_a':point});
});

const samplePlan = { name:'Demo', floor:'Ground', type:'living', ...box, slots:[[0,100]] };
const template = (...rooms) => ({ version:1, rooms });

test('exports only portable fields, dropping IDs, labels, custom configuration and metadata', () => {
  const demo = { ...room(' Demo ', {...box, pins:{'light.sample_a':[0,100]}, extra:'hidden'}),
    labels:['hidden'], custom:{mode:'hidden'}, metadata:{note:'hidden'} };
  const result = studioTemplate([demo]);
  assert.deepEqual(result, template(samplePlan));
  assert.deepEqual(parseStudioTemplate(JSON.parse(JSON.stringify(result))), result);
  assert.throws(() => studioTemplate([room('light.sample_a')]), /plain/);
  assert.throws(() => studioTemplate([room('Demo', {floor:'sensor.sample'})]), /plain/);
});

test('keeps all 64 positions, including overrides, filling unplaced lights', () => {
  const entities = Array.from({length:64}, (_,i) => 'light.sample_'+i);
  const layout = { pins:{'light.sample_63':[9,92]} };
  const result = studioTemplate([{ name:'A', entities, layout }]);
  const {slots} = result.rooms[0];
  assert.equal(slots.length,64);
  assert.deepEqual(slots.slice(0,8), defaultPins);
  assert.deepEqual(slots[63],[9,92]);
  assert.deepEqual(parseStudioTemplate(result),result);
  entities.push('light.extra');
  assert.throws(() => studioTemplate([{name:'A', entities, layout}]));
});

test('parser normalizes text, enforces unique names and returns detached slots', () => {
  const input = template({...samplePlan,name:' Demo ',floor:' Ground '});
  const parsed = parseStudioTemplate(input);
  assert.deepEqual(parsed,template(samplePlan));
  parsed.rooms[0].slots[0][0] = 42;
  assert.equal(input.rooms[0].slots[0][0],0);
  assert.throws(() => parseStudioTemplate(template(samplePlan,{...samplePlan,name:' dEMo '})));
  assert.throws(() => parseStudioTemplate(template({...samplePlan,name:' ALL rooms '})));
  for (const key of ['name','floor']) {
    for (const value of [null,{},' ','A'.repeat(65),'a\nb','\tRoom','a\u202eb','<b>','mailto:demo',
      'room@','https://example.org','www.example.org','//demo','light.sample','A sensor.sample']) {
      assert.throws(() => parseStudioTemplate(template({...samplePlan,[key]:value})),/plain/);
    }
  }
});

test('parser rejects extra or missing fields without traversing supplied metadata', () => {
  const valid = template(samplePlan);
  const extra = {};
  extra.nested = extra;
  for (const payload of [null,[],{}, {...valid,version:'1'}, {...valid,version:2}, {...valid,extra},
    JSON.parse('{"version":1,"rooms":[],"__proto__":{}}'), template({...samplePlan,extra}),
    template({...samplePlan,entities:[]}), template({...samplePlan,slots:[{x:0,y:0}]}),
    template({...samplePlan,slots:[Object.assign([0,1],{extra})]})])
    assert.throws(() => parseStudioTemplate(payload));
  for (const key of Object.keys(samplePlan)) {
    const incomplete = {...samplePlan};
    delete incomplete[key];
    assert.throws(() => parseStudioTemplate(template(incomplete)));
  }
});

test('template limits apply to rooms, types, geometry and exact numeric slot pairs', () => {
  const rooms = Array.from({length:100}, (_,i) => ({...samplePlan,name:'Room '+i}));
  assert.equal(parseStudioTemplate(template(...rooms)).rooms.length,100);
  assert.throws(() => parseStudioTemplate(template(...rooms,samplePlan)));
  assert.throws(() => parseStudioTemplate(template()));
  for (const invalid of [{type:'unknown-room'},{x:51},{y:NaN},{w:Infinity},{h:11},{x:'0%'}])
    assert.throws(() => parseStudioTemplate(template({...samplePlan,...invalid})));
  for (const slots of [[],null,Array(65).fill([1,2]),[[1]],[[1,2,3]],[[0,-1]],[[101,2]],
    [[null,1]],[[1,NaN]],[[1,'5']],[[Infinity,0]]])
    assert.throws(() => parseStudioTemplate(template({...samplePlan,slots})));
});
