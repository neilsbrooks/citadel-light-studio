// Run after build.py with node tests/designer.mjs [browser-channel].
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const bundle = readFileSync(new URL("../dist/citadel-light-studio.js", import.meta.url), "utf8");
const options = {
  grid_options: { columns: 12 },
  appearance: { mint: "#a1e2b3" },
  custom_looks: [{ name: "Sample dusk", brightness: 65, seconds: 0,
    colors: ["#111144", "#3399aa", "#9988cc", "#553388"] }],
};
const a = "light.sample_a", b = "light.sample_b";

async function exercise(browser, width) {
  const mobile = width === 320;
  const page = await browser.newPage({
    viewport: { width, height: 800 }, offline: true, serviceWorkers: "block",
    isMobile: mobile, hasTouch: mobile, reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => { errors.push("Unexpected request"); return route.abort(); });
  await page.routeWebSocket("**/*", socket => { errors.push("Unexpected socket"); return socket.close(); });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(60000);
  await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1">');
  await page.addScriptTag({ type: "module", content: bundle });
  const stub = await page.evaluate(async ({ options, a, b }) => {
    const Studio = await customElements.whenDefined("citadel-light-studio");
    const stub = Studio.getStubConfig();
    const states = Object.fromEntries([a, b, "light.sample_c", "switch.sample"].map((id, i) =>
      [id, { entity_id: id, state: "on", attributes: { friendly_name: "Sample " + (i + 1),
        brightness: 102, supported_color_modes: ["rgb"], color_mode: "rgb", rgb_color: [20, 40, 80] } }]));
    window.calls = [];
    window.changes = [];
    window.fakeHass = { states, async callService(domain, service, data) {
      window.calls.push(structuredClone({ domain, service, data }));
    } };
    const editor = await Studio.getConfigElement();
    editor.id = "designer";
    document.addEventListener("config-changed", e => {
      window.changes.push({ bubbles: e.bubbles, composed: e.composed, config: structuredClone(e.detail.config) });
    });
    window.inputConfig = structuredClone({ ...stub, ...options });
    editor.setConfig(window.inputConfig);
    document.body.append(editor);
    editor.hass = window.fakeHass;
    return stub;
  }, { options, a, b });
  assert.deepEqual(stub.rooms, []);
  assert.equal(stub.show_plan, true);
  const editor = page.locator("#designer");
  const field = selector => editor.locator(selector);
  const activate = target => mobile ? target.tap() : target.press("Enter");
  const checkWidth = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow at " + width);
  const silence = async () => {
    await page.clock.fastForward(1000);
    assert.deepEqual(await page.evaluate(() => window.calls), [], "Unrequested light command");
  };
  await field("#name").waitFor();
  const choices = await field("#picker option").evaluateAll(nodes => nodes.map(n => n.value).filter(Boolean));
  assert.deepEqual(choices.sort(), [a, b, "light.sample_c"]);
  assert.equal(await field(".pin").count(), 0);
  await checkWidth();
  await field("#name").fill("Terrace");
  await field("#kind").selectOption("patio");
  await field("#floor").fill("Roof");
  await field("#picker").selectOption(b);
  await activate(field("#addLamp"));
  const pin = field(".pin").first(), zone = field(".zone").first();
  const geometry = target => target.evaluate(el => [el.offsetLeft, el.offsetWidth]);
  const [start] = await geometry(pin);
  await pin.press("ArrowRight");
  assert.ok((await geometry(pin))[0] > start, "Arrow key did not move the pin");
  const [, originalWidth] = await geometry(zone);
  await zone.press("Shift+ArrowLeft");
  const [left, narrowed] = await geometry(zone);
  assert.ok(narrowed < originalWidth, "Shift+arrow did not resize the room");
  await zone.press("ArrowRight");
  assert.ok((await geometry(zone))[0] > left, "Arrow key did not move the room");
  assert.match(await pin.innerText(), /\b1\b/);
  assert.equal(await pin.and(editor.getByRole("button", {
    name: /^(?=.*\b1\b)(?=.*Sample 2)/,
  })).count(), 1, "The pin needs its visible number and friendly name");
  let touchPlacement;
  if (mobile) {
    const coordinates = field("#coordinates");
    assert.equal(await coordinates.getAttribute("role"), "status");
    const adjust = async (controls, label, target, property, direction) => {
      const percent = () => target.evaluate((node, key) => parseFloat(node.style[key]), property);
      const before = await percent();
      await field(`#${controls} button[aria-label="${label}"]`).tap();
      const after = await percent();
      assert.ok((after - before) * direction > 0, label + " did not change placement");
      // The simulated clock is paused. Allow the coalesced live-region update to run.
      await page.clock.fastForward(180);
      const announced = await coordinates.innerText();
      assert.ok(announced.includes(after + "%"), label + " did not announce the new percentage");
      return after;
    };
    await pin.tap();
    await field("#pinControls").waitFor({ state: "visible" });
    const pinX = await adjust("pinControls", "Move light right", pin, "left", 1);
    await field("#roomControls summary").tap();
    const w = await adjust("roomControls", "Make room narrower", zone, "width", -1);
    const x = await adjust("roomControls", "Move room right", zone, "left", 1);
    touchPlacement = { pinX, w, x };
    await silence();
    assert.deepEqual(await page.evaluate(() => window.changes), [], "Touch controls must only edit the draft");
  }
  await checkWidth();
  await activate(field("#addRoom"));
  await field("#name").fill("Study");
  await field("#floor").fill("Ground");
  await field("#picker").selectOption(a);
  await activate(field("#addLamp"));
  await silence();
  assert.deepEqual(await page.evaluate(() => window.changes), []);
  await activate(field("#apply"));
  const { changes, inputConfig } = await page.evaluate(() => ({ changes: window.changes, inputConfig: window.inputConfig }));
  assert.deepEqual(inputConfig, { ...stub, ...options }, "Editor mutated original settings");
  assert.equal(changes.length, 1);
  const [{ config, bubbles, composed }] = changes;
  assert.ok(bubbles && composed);
  assert.equal(config.show_plan, true);
  for (const [key, value] of Object.entries(options)) assert.deepEqual(config[key], value);
  assert.deepEqual(config.rooms.map(r => [r.name, r.entities, r.layout.floor]),
    [["Terrace", [b], "Roof"], ["Study", [a], "Ground"]]);
  const layout = config.rooms[0].layout;
  if (mobile) assert.deepEqual({ pinX: layout.pins[b][0], w: layout.w, x: layout.x }, touchPlacement);
  assert.equal(layout.type, "patio");
  assert.ok(layout.x > 0 && layout.w < 100 && layout.x + layout.w <= 100);
  assert.ok(layout.y >= 0 && layout.h > 0 && layout.y + layout.h <= 100);
  assert.ok(layout.pins[b].length === 2 && layout.pins[b].every(v => v >= 0 && v <= 100));
  await page.evaluate(config => {
    const card = document.createElement("citadel-light-studio");
    card.setConfig(config);
    document.body.replaceChildren(card);
    card.hass = window.fakeHass;
  }, config);
  const card = page.locator("citadel-light-studio");
  await card.locator("button.look").filter({ hasText: "Sample dusk" }).waitFor();
  assert.equal(await card.locator("ha-card").evaluate(el =>
    getComputedStyle(el).getPropertyValue("--mint").trim()), options.appearance.mint);
  await activate(card.locator(".rooms button").filter({ hasText: "Terrace" }));
  assert.deepEqual(await card.locator(".dot").evaluate(el => [parseFloat(el.style.left), parseFloat(el.style.top)]),
    layout.pins[b]);
  await activate(card.locator(".rooms button").filter({ hasText: "All rooms" }));
  assert.equal(await card.locator(".lamps button").count(), 2);
  await activate(card.locator(".lamps button").filter({ hasText: "Sample 2" }));
  await checkWidth();
  await silence();
  const slider = card.locator('.controls input[type="range"]');
  await slider.press("ArrowRight");
  await page.clock.fastForward(1000);
  const calls = await page.evaluate(() => window.calls);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].domain, "light");
  assert.equal(calls[0].service, "turn_on");
  assert.deepEqual([calls[0].data.entity_id].flat(), [b]);
  assert.equal(calls[0].data.brightness_pct, 41);
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Offline designer passed at " + width + "px");
}

async function transferTemplate(browser) {
  const page = await browser.newPage({
    offline: true, serviceWorkers: "block", acceptDownloads: true, reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => { errors.push("Unexpected request"); return route.abort(); });
  await page.routeWebSocket("**/*", socket => { errors.push("Unexpected socket"); return socket.close(); });
  await page.addScriptTag({ type: "module", content: bundle });
  const slots = [[72, 34], [19, 61]];
  const plan = { name: "Study", floor: "Ground", type: "living", x: 7, y: 10, w: 68, h: 55 };
  const fresh = ["light.new_one", "light.new_two"];
  await page.evaluate(async ({ plan, slots, a, b, options }) => {
    const Studio = await customElements.whenDefined("citadel-light-studio");
    window.calls = [];
    window.changes = [];
    document.addEventListener("config-changed", e => window.changes.push(structuredClone(e.detail.config)));
    window.mountEditor = async (ids, config) => {
      const editor = await Studio.getConfigElement();
      editor.id = "transfer";
      editor.setConfig(config ?? Studio.getStubConfig());
      document.body.replaceChildren(editor);
      editor.hass = {
        states: Object.fromEntries(ids.map(id => [id, {
          entity_id: id, state: "on", attributes: { friendly_name: "Fixture " + id },
        }])),
        async callService(...args) { window.calls.push(args); },
      };
    };
    const { name, ...layout } = plan;
    // Reverse entity order to catch accidental alphabetical sorting of slots.
    await window.mountEditor([a, b], { type: "custom:citadel-light-studio", ...options,
      rooms: [{ name, entities: [b, a], layout: { ...layout, pins: { [a]: slots[1], [b]: slots[0] } } }] });
  }, { plan, slots, a, b, options });
  const field = selector => page.locator("#transfer").locator(selector);
  const expand = () => field("details summary").filter({ hasText: /Room templates/i }).press("Enter");
  await expand();
  const [download] = await Promise.all([
    page.waitForEvent("download"), field("#saveTemplate").press("Enter"),
  ]);
  assert.equal(download.suggestedFilename(), "citadel-rooms.json");
  const bytes = readFileSync(await download.path());
  assert.deepEqual(JSON.parse(bytes.toString("utf8")), { version: 1, rooms: [{ ...plan, slots }] });
  await page.evaluate(ids => window.mountEditor(ids), fresh);
  await expand();
  await field("#openTemplate").setInputFiles({
    name: download.suggestedFilename(), mimeType: "application/json", buffer: bytes,
  });
  await page.waitForFunction(name =>
    document.querySelector("#transfer").shadowRoot.querySelector("#name").value === name, plan.name);
  const draft = () => page.evaluate(() => structuredClone(document.querySelector("#transfer").current));
  assert.deepEqual((await draft()).entities, [], "An imported layout must not select any lights");
  for (const [i, id] of fresh.entries()) {
    await field("#picker").selectOption(id);
    await field("#addLamp").press("Enter");
    const room = await draft();
    assert.deepEqual(room.entities, fresh.slice(0, i + 1));
    assert.deepEqual(room.layout.pins[id], slots[i], "Assigned bulb did not inherit its saved slot");
  }
  assert.deepEqual(await page.evaluate(() => window.changes), []);
  await field("#apply").press("Enter");
  const { changes, calls } = await page.evaluate(() => ({ changes: window.changes, calls: window.calls }));
  assert.equal(changes.length, 1);
  const { name, ...rect } = plan;
  assert.deepEqual(changes[0].rooms, [{ name, entities: fresh, layout: {
    ...rect, pins: { [fresh[0]]: slots[0], [fresh[1]]: slots[1] },
  } }]);
  assert.deepEqual(calls, []);
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Offline installer export and fresh light assignment passed");
}

const browser = await chromium.launch({ channel: process.argv[2], headless: true,
  args: ["--disable-background-networking"] });
try {
  for (const width of [320, 1280]) await exercise(browser, width);
  await transferTemplate(browser);
} finally {
  await browser.close();
}
