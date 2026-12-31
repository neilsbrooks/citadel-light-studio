// After building the bundle, run with local Playwright: node tests/card.mjs [browser-channel]
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const bundle = readFileSync(new URL("../dist/citadel-light-studio.js", import.meta.url), "utf8");
const lamps = [..."abcde"].map(letter => "light.sample_" + letter);
const online = lamps.slice(0, 4);
const label = "Sample <b data-demo>five</b> & more";
const rooms = [
  { name: "Demo", entities: lamps.slice(0, 3) },
  { name: "Extra", entities: lamps.slice(2) },
];

async function exercise(browser, width) {
  const mobile = width < 600;
  const page = await browser.newPage({
    viewport: { width, height: 850 }, hasTouch: mobile, isMobile: mobile,
    offline: true, serviceWorkers: "block", reducedMotion: "reduce",
  });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => { errors.push("Unexpected request"); return route.abort(); });
  await page.routeWebSocket("**/*", socket => { errors.push("Unexpected socket"); return socket.close(); });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(60000);
  await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1">');
  await page.addScriptTag({ content: bundle, type: "module" });
  await page.evaluate(async ({ rooms, lamps, label }) => {
    await customElements.whenDefined("citadel-light-studio");
    const card = document.createElement("citadel-light-studio");
    const states = Object.fromEntries(lamps.map((id, i) => [id, {
      entity_id: id, state: i === 4 ? "unavailable" : "on",
      attributes: {
        supported_color_modes: ["rgb"], color_mode: "rgb", brightness: 102, rgb_color: [12, 90, 167],
        friendly_name: i === 4 ? label : "Sample " + (i + 1),
      },
    }]));
    window.calls = [];
    card.setConfig({ rooms });
    document.body.append(card);
    card.hass = { states, async callService(domain, service, data) {
      window.calls.push(structuredClone({ domain, service, data }));
    } };
  }, { rooms, lamps, label });

  const card = page.locator("citadel-light-studio");
  const click = locator => mobile ? locator.tap() : locator.click();
  const room = name => card.locator(".rooms button").filter({ hasText: name });
  const tool = name => card.locator(".tools button").filter({ hasText: name });
  const aurora = card.locator("button.look").filter({ hasText: "Aurora Ring" });
  const dots = card.locator(".dot[aria-label]");
  const buttons = card.locator(".lamps button");
  async function take(delay = 600) {
    if (delay) await page.clock.fastForward(delay);
    return page.evaluate(() => window.calls.splice(0));
  }
  async function layout() {
    const overflow = await card.evaluate(el => {
      const root = el.shadowRoot;
      const nodes = [document.documentElement, ...root.querySelectorAll("ha-card,.studio,.rooms,.tools,.controls,.lamps")];
      return nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.className || node.localName);
    });
    assert.deepEqual(overflow, [], "Horizontal overflow at " + width);
  }
  async function writes(ids, delay) {
    const calls = await take(delay);
    for (const { domain, service } of calls) {
      assert.equal(domain, "light");
      assert.equal(service, "turn_on");
    }
    const targets = calls.flatMap(({ data }) => data.entity_id);
    assert.deepEqual(targets.sort(), [...ids].sort(), "Incorrect or duplicate targets");
    return calls.map(call => call.data);
  }
  await aurora.waitFor();
  assert.equal(await card.locator("button.look").count(), 18);
  assert.deepEqual(await take(), [], "Loading must be silent");
  await click(room("All rooms"));
  assert.equal(await dots.count(), lamps.length);
  assert.ok((await buttons.allTextContents()).some(text => text.includes(label)));
  assert.equal(await card.locator("[data-demo]").count(), 0, "Labels must remain text");
  assert.ok((await dots.evaluateAll(nodes => nodes.map(n => n.getAttribute("aria-label")))).every(Boolean));
  await layout();
  await click(dots.first());
  await click(buttons.filter({ hasText: "Sample 2" }));
  assert.deepEqual(await take(), [], "Changing selections must be silent");
  await layout();
  const color = card.locator('.controls input[type="color"]');
  assert.ok(await card.locator('.controls input[type="range"]').isEnabled());
  await color.fill("#cc3377");
  const [changed] = await writes([lamps[1]]);
  assert.deepEqual(changed.rgb_color, [204, 51, 119]);
  await click(tool("Revert"));
  const [original] = await writes([lamps[1]]);
  assert.deepEqual(original.rgb_color, [12, 90, 167]);
  assert.equal(original.brightness_pct, 40);

  await click(room("All rooms"));
  await click(aurora);
  const palette = await writes(online);
  assert.equal(new Set(palette.map(data => JSON.stringify(data.rgb_color))).size, 4);
  await click(room("Extra"));
  await page.clock.fastForward(9000);
  assert.deepEqual(await take(), [], "Old animation continued after switching rooms");
  await click(aurora);
  await writes(online.slice(2));
  await click(tool("Stop"));
  await page.clock.fastForward(9000);
  assert.deepEqual(await take(), [], "Stop must cancel future frames without changing power");

  await click(room("All rooms"));
  const speed = tool("Speed");
  assert.equal(await speed.innerText(), "Speed 1×");
  for (const factor of [2, 4]) {
    await click(speed);
    assert.equal(await speed.innerText(), "Speed " + factor + "×");
    assert.ok((await aurora.innerText()).includes(8 / factor + " s / step"));
    assert.deepEqual(await take(9000), [], "Speed alone must not start playback");
  }
  await click(aurora);
  const first = await writes(online, 0);
  assert.deepEqual(await take(1999), [], "Aurora advanced before two seconds");
  const second = await writes(online, 1);
  assert.notDeepEqual(first, second, "The second frame must rotate the colors");
  await click(tool("Stop"));
  assert.deepEqual(await take(8000), [], "Stop left a fast frame pending");
  await click(speed);
  assert.equal(await speed.innerText(), "Speed 1×");
  assert.deepEqual(await take(9000), [], "Resetting speed resumed a stopped look");
  await layout();
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Offline card passed at " + width + "px");
}

const browser = await chromium.launch({ channel: process.argv[2], headless: true, args: ["--disable-background-networking"] });
try {
  for (const width of [390, 1440]) await exercise(browser, width);
} finally {
  await browser.close();
}
