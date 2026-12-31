import assert from "node:assert/strict";
import test from "node:test";
import { Playback } from "../src/engine.js";

function rig(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const sent = [];
  const errors = [];
  const player = new Playback(commands => {
    const call = Promise.withResolvers();
    sent.push({ commands, ...call });
    return call.promise;
  }, error => errors.push(error));
  return { player, sent, errors, tick: ms => t.mock.timers.tick(ms) };
}

test("builds immediately but sends only the latest pending selection", async t => {
  const { player, sent, tick } = rig(t);
  const built = [];
  const batches = [["first"], ["second"], ["last"]];
  for (const batch of batches) {
    player.play(step => {
      built.push(step);
      return batch;
    }, batch === batches[2] ? 0 : 2);
    tick(500);
  }
  assert.deepEqual(built, [0, 0, 0]);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].commands, batches[0]);
  sent[0].resolve();
  await Promise.resolve();
  assert.equal(sent.length, 2);
  assert.equal(sent[1].commands, batches[2]);
  sent[1].resolve();
  await Promise.resolve();
  tick(60000);
  assert.equal(sent.length, 2);
});

test("waits a full interval after each ack, with a two second floor", async t => {
  const { player, sent, tick } = rig(t);
  player.play(i => [i], 0.01);
  for (let i = 0; i < 3; i++) {
    tick(60000);
    assert.equal(sent.length, i + 1);
    assert.deepEqual(sent[i].commands, [i]);
    sent[i].resolve();
    await Promise.resolve();
    tick(1999);
    assert.equal(sent.length, i + 1);
    tick(1);
  }
  assert.deepEqual(sent[3].commands, [3]);
  player.stop();
  sent[3].resolve();
});

test("stop drops queued work and leaves the active send serialized across sessions", async t => {
  const { player, sent, tick, errors } = rig(t);
  player.play(() => ["old"], 2);
  player.play(() => ["discard"]);
  player.stop();
  player.stop();
  player.play(i => ["new", i], 3.5);
  assert.equal(sent.length, 1);
  sent[0].reject(new Error("old session"));
  await Promise.resolve();
  assert.deepEqual(errors, []);
  assert.deepEqual(sent[1].commands, ["new", 0]);
  sent[1].resolve();
  await Promise.resolve();
  tick(3499);
  assert.equal(sent.length, 2);
  tick(1);
  assert.deepEqual(sent[2].commands, ["new", 1]);
  sent[2].resolve();
  await Promise.resolve();
  player.stop();
  tick(60000);
  assert.equal(sent.length, 3);
});

test("stopping while blocked prevents any later dispatch", async t => {
  const { player, sent, tick } = rig(t);
  player.play(() => [1], 2);
  player.play(() => [2], 2);
  player.stop();
  sent[0].resolve();
  await Promise.resolve();
  tick(60000);
  assert.equal(sent.length, 1);
});

test("a failed active send or frame stops its loop and reports once", async t => {
  const { player, sent, tick, errors } = rig(t);
  const failure = new Error("send");
  player.play(i => [i], 2);
  sent[0].reject(failure);
  await Promise.resolve();
  tick(60000);
  assert.equal(sent.length, 1);
  const frameFailure = new Error("frame");
  player.play(i => {
    if (i) throw frameFailure;
    return [i];
  }, 2);
  sent[1].resolve();
  await Promise.resolve();
  tick(2000);
  tick(60000);
  assert.deepEqual(errors, [failure, frameFailure]);
  assert.equal(sent.length, 2);
});

test("replacing the session during frame creation cannot revive old work", async t => {
  const { player, sent, tick } = rig(t);
  player.play(() => {
    player.play(() => ["replacement"]);
    return ["stale"];
  }, 2);
  sent[0].resolve();
  await Promise.resolve();
  tick(60000);
  assert.deepEqual(sent.map(call => call.commands), [["replacement"]]);
});

test("invalid durations cannot create a fast timer or repeat on their own", async t => {
  const { player, sent, tick } = rig(t);
  for (const seconds of [0, -1, NaN, Infinity, Number.MAX_VALUE]) {
    const index = sent.length;
    player.play(i => [i], seconds);
    sent[index].resolve();
    await Promise.resolve();
    tick(60000);
    assert.equal(sent.length, index + 1);
  }
  player.stop();
});
