// Citadel Light Studio | Personal self-hosting beta | See terms.txt

const skin = ":host {\n  display:block;\n  min-width:0;\n  color-scheme:dark;\n  --night:#0b0e17;\n  --surface:#161c2b;\n  --line:#323a51;\n  --ink:#f3f5ff;\n  --dim:#b3bed6;\n  --mint:#65e1b4;\n  --lilac:#b4a4ff;\n}\n* {box-sizing:border-box}\n[hidden] {display:none!important}\nha-card {\n  display:block;\n  overflow:hidden;\n  border:1px solid var(--line);\n  border-radius:1.25rem;\n  background:radial-gradient(ellipse 90% 18rem at 15% 0,#1e2542,transparent),var(--night);\n  color:var(--ink);\n}\n.studio {\n  container-type:inline-size;\n  display:grid;\n  grid-template-columns:minmax(0,1fr);\n  gap:.85rem;\n  padding:clamp(.8rem,3vw,1.5rem);\n  font:400 .94rem/1.45 \"Segoe UI\",system-ui,sans-serif;\n  overflow-wrap:anywhere;\n}\nh2,p,section,header,nav {margin:0}\nh2 {font-size:1.65rem;line-height:1.12;font-weight:650;letter-spacing:-.04em}\n.mast,.rooms,.lamps,.tools,.controls,.controls label {\n  display:flex;\n  align-items:center;\n  flex-wrap:wrap;\n  min-width:0;\n  gap:.48rem;\n}\n.mast {justify-content:space-between}\n.wordmark {font:italic 900 1rem \"Segoe UI\",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}\n.status {\n  font:.76rem/1.5 \"Cascadia Mono\",Consolas,monospace;\n  color:var(--mint);\n  background:#153236;\n  border:1px solid #29504f;\n  border-radius:2rem;\n  padding:.18rem .65rem;\n}\n.scene {\n  position:relative;\n  isolation:isolate;\n  overflow:hidden;\n  border-radius:1rem;\n  background:var(--night);\n  border:1px solid #3b435f;\n}\n.scene>svg {display:block;width:100%;height:auto}\n.markers {position:absolute;inset:0;pointer-events:none}\nbutton,input {font:inherit;color:inherit;accent-color:var(--mint)}\nbutton {\n  min-height:44px;\n  max-width:100%;\n  padding:.55rem .85rem;\n  font-size:.875rem;\n  font-weight:600;\n  border-radius:.8rem;\n  background:var(--surface);\n  border:1px solid var(--line);\n  cursor:pointer;\n  touch-action:manipulation;\n}\nbutton[aria-pressed=true] {\n  background:#1b343e;\n  border-color:var(--mint);\n  color:var(--mint);\n}\nbutton.primary {background:var(--mint);color:#0a2422;border-color:transparent}\nbutton:disabled,input:disabled {opacity:.55;cursor:default}\n:focus-visible {outline:3px solid var(--lilac);outline-offset:2px}\n.dot,.dot[aria-pressed=true] {\n  position:absolute;\n  transform:translate(-50%,-50%);\n  width:44px;\n  height:44px;\n  background:none;\n  border:0;\n  border-radius:50%;\n  padding:0;\n  display:grid;\n  place-items:center;\n  pointer-events:auto;\n}\n.dot::before {\n  content:\"\";\n  width:14px;\n  height:14px;\n  background:var(--color,var(--mint));\n  border-radius:50%;\n  border:2px solid #fff;\n  box-shadow:0 0 0 3px #090d17bd,0 0 17px 3px var(--color,var(--mint));\n}\n.dot[aria-pressed=true]::after {\n  content:\"\";\n  position:absolute;\n  inset:6px;\n  border:2px solid white;\n  box-shadow:0 0 0 2px #090d17ab;\n  border-radius:50%;\n}\n.dot:focus-visible {outline-color:white;outline-offset:-2px;z-index:1}\n.controls {\n  padding:.55rem .85rem;\n  border:1px solid var(--line);\n  border-radius:.9rem;\n  background:linear-gradient(115deg,#162933,#171d30);\n  gap:.5rem 1rem;\n}\n.controls label {font-size:.86rem;flex-wrap:nowrap}\n.controls label:has(input[type=range]) {flex:1 1 14rem}\ninput[type=range] {min-width:4rem;flex:1;width:100%;height:44px;margin:0}\ninput[type=color] {width:48px;height:44px;padding:3px;border:1px solid #515975;border-radius:.6rem;background:var(--night)}\ninput:not(:disabled) {cursor:pointer}\n.looks {\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));\n  gap:.55rem;\n}\nbutton.look {\n  display:grid;\n  grid-template-columns:minmax(0,1fr);\n  align-content:start;\n  padding:0 0 .65rem;\n  overflow:hidden;\n  text-align:left;\n}\n.look[aria-pressed=true] {box-shadow:inset 0 -3px var(--mint)}\n.wave {display:block;width:100%;height:auto;margin:0 0 .55rem}\n.look strong,.look small {padding:0 .7rem}\n.look small {margin-top:.15rem;color:var(--dim);font-size:.76rem;font-weight:400}\n.notice,.muted {color:var(--dim);font-size:.86rem}\n.notice {border-top:1px solid var(--line);padding-top:.8rem}\n.notice:empty {display:none}\n.error {color:#ffbfa9}\n@container (max-width:24rem) {\n  .tools button,.rooms button {flex:1 1 auto}\n  .looks {grid-template-columns:repeat(2,minmax(0,1fr))}\n  .controls {padding:.4rem .6rem}\n  .controls label {flex-wrap:wrap}\n  .controls input[type=range] {flex-basis:5rem}\n}\n@media (hover:hover) {\n  button:enabled:hover {border-color:var(--lilac);filter:brightness(1.15)}\n}\n@media (prefers-reduced-motion:no-preference) {\n  button {transition:background-color .16s,border-color .16s,filter .16s}\n  .dot::before {transition:background-color .25s,box-shadow .25s}\n}\n";

// Swatches are ordered by palette position. Brightness is a percentage.
function palette(id, name, category, colors, brightness, seconds = 0) {
  return { id, name, category, colors, brightness, seconds };
}

const glass = ["#65e1b4", "#414d96", "#b4a4ff", "#247e86"];

const looks = [
  // Still snapshots from the midpoint of each sunset.
  palette("afterglow", "Afterglow", "Sunsets", ["#eb6176", "#ba5897", "#fa7453", "#ff942e"], 39),
  palette("last_light", "Last Light", "Sunsets", ["#933b58", "#753962", "#b64839", "#ed611c"], 25),
  palette("blue_hour", "Blue Hour", "Sunsets", ["#686de8", "#4c71d5", "#875ed9", "#b26cbd"], 30),
  palette("tidal_dusk", "Tidal Dusk", "Sunsets", ["#32aea8", "#43acc9", "#e47e99", "#f18781"], 36),

  palette("aurora_ring", "Aurora Ring", "Motion", ["#61ffc0", "#20a5bc", "#4757c2", "#2586a7"], 36, 8),
  palette("lantern_walk", "Lantern Walk", "Motion", ["#ffda75", "#e47432", "#994039", "#bd512b"], 34, 10),
  palette("moon_crossing", "Moon Crossing", "Motion", ["#4965ac", "#c4edff", "#4b70ae", "#304578"], 27, 12),
  palette("orchid_tide", "Orchid Tide", "Motion", ["#f775b7", "#ce65bd", "#654dc6", "#9959c1"], 32, 8),
  palette("glass_orbit", "Glass Orbit", "Motion", [...glass], 43, 20),

  palette("citadel_glass", "Citadel Glass", "Themes", glass, 43),
  palette("saffron_market", "Saffron Market", "Themes", ["#ffad21", "#bc304f", "#1eb2ab", "#ed6231"], 49),
  palette("kelp_cathedral", "Kelp Cathedral", "Themes", ["#149d77", "#176776", "#5bcba8", "#257d96"], 37),
  palette("cherry_snow", "Cherry Snow", "Themes", ["#ff92b5", "#adccff", "#ffc5ca", "#b69ceb"], 41),

  palette("late_chapter", "Late Chapter", "Modes", ["#c4814c", "#e69d5c", "#cc8153", "#e9a369"], 63),
  palette("screen_time", "Screen Time", "Modes", ["#454d89", "#5c579c", "#725d9c", "#4c508c"], 13),
  palette("drafting_table", "Drafting Table", "Modes", ["#dceeff", "#e9f5ff", "#d6eaff", "#e5f4ff"], 65),
  palette("midnight_path", "Midnight Path", "Modes", ["#a43815", "#c74c16", "#ad3d14", "#c95219"], 6),
  palette("blue_return", "Blue 10%", "Modes", ["#0000ff", "#0000ff", "#0000ff", "#0000ff"], 10),
];

// Keep each bulb's phase independent of the selection size. A single bulb
// still visits every color, and larger groups repeat the four-color pattern.
function frame(look, index, count, step = 0) {
  const { id, colors, seconds } = look;
  if (!seconds) return colors[id === "citadel_glass" ? index % colors.length : 0];
  const position = id === "orchid_tide" ? index * 2 : index;
  const reverse = id === "lantern_walk" || id === "orchid_tide";
  const offset = (position + (reverse ? step : -step)) % colors.length;
  return colors[(offset + colors.length) % colors.length];
}

// One instance per card. Keep it across target changes so an old in-flight
// service call still occupies the only dispatch slot until it settles.
class Playback {
  #send;
  #report;
  #session = null;
  #timer = null;
  #busy = false;
  #pending = null;

  constructor(send, report) {
    this.#send = send;
    this.#report = report;
  }

  play(makeFrame, seconds = 0) {
    this.stop();
    // Cap at the browser's signed timer limit to avoid overflow to 1 ms.
    const delay = Number.isFinite(seconds) && seconds > 0
      ? Math.min(2147483647, Math.max(2000, Math.ceil(seconds * 1000)))
      : 0;
    const session = { makeFrame, delay };
    this.#session = session;
    this.#frame(session, 0);
  }

  stop() {
    this.#session = null;
    this.#pending = null;
    if (this.#timer !== null) clearTimeout(this.#timer);
    this.#timer = null;
  }

  #frame(session, step) {
    if (session !== this.#session) return;
    let commands;
    try {
      commands = session.makeFrame(step);
    } catch (error) {
      this.#fail(session, error);
      return;
    }
    // A frame builder may itself stop or replace playback.
    if (session !== this.#session) return;
    this.#pending = { session, step, commands };
    if (!this.#busy) void this.#drain();
  }

  async #drain() {
    this.#busy = true;
    try {
      while (this.#pending) {
        const { session, step, commands } = this.#pending;
        this.#pending = null;
        try {
          await this.#send(commands);
        } catch (error) {
          this.#fail(session, error);
          continue;
        }
        if (session !== this.#session) continue;
        if (!session.delay) {
          this.#session = null;
          continue;
        }
        // Start the full delay after acknowledgement. Never replay missed ticks.
        this.#timer = setTimeout(() => {
          if (session !== this.#session) return;
          this.#timer = null;
          this.#frame(session, step + 1);
        }, session.delay);
      }
    } finally {
      this.#busy = false;
    }
  }

  #fail(session, error) {
    if (session !== this.#session) return;
    this.stop();
    this.#report(error);
  }
}

// All paint references are local to one illustration, including repeated cards.
let serial = 0;

function roomArt(colors) {
  const palette = Array.isArray(colors)
    ? colors.filter(c => typeof c === 'string' && /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(c))
    : [];
  const [lamp = '#ffbc83', sky = palette[0] || '#a594ff', rim = palette[1] || palette[0] || '#65e1b4'] = palette;
  const id = 'studio' + ++serial;
  const paint = key => 'url(#' + id + key + ')';
  const halo = (name, color) => `<radialGradient id="${id}${name}">
    <stop stop-color="${color}"/><stop offset=".45" stop-color="${color}" stop-opacity=".42"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const stars = Array.from({length:62}, (_, i) =>
    `<circle cx="${421 + i*157%468}" cy="${6 + i*i*17%129}" r="${i%8 ? .8 : 1.65}" opacity="${.25 + i%6/8}"/>`
  ).join('');
  return `<svg class="roomArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" aria-hidden="true" focusable="false">
  <defs>
    ${halo('lamp', lamp)}${halo('sky', sky)}${halo('rim', rim)}${halo('shine', '#fff9dc')}
    <linearGradient id="${id}twilight" x2="0" y2="1">
      <stop stop-color="#141936"/><stop offset=".41" stop-color="#424d86"/>
      <stop offset=".79" stop-color="${sky}"/><stop offset="1" stop-color="#f6c9b1"/>
    </linearGradient>
    <linearGradient id="${id}cloth" x2=".65" y2="1">
      <stop stop-color="${lamp}"/><stop offset=".21" stop-color="#574357"/>
      <stop offset=".63" stop-color="#302941"/><stop offset="1" stop-color="#171829"/>
    </linearGradient>
    <linearGradient id="${id}frame" x2="1" y2=".4">
      <stop stop-color="#070e1d"/><stop offset=".7" stop-color="#202338"/><stop offset="1" stop-color="#0f1424"/>
    </linearGradient>
  </defs>
  <path fill="${paint('frame')}" d="M0 0H940V400H0Z"/>
  <ellipse cx="230" cy="133" rx="258" ry="228" fill="${paint('lamp')}" opacity=".52"/>
  <path d="M38 0V326M53 0V326M68 0V326M83 0V326M98 0V326M113 0V326" stroke="#070c19" stroke-width="7" opacity=".48"/>
  <path fill="${paint('twilight')}" d="M401 0H900V300H401Z"/>
  <g fill="#fff">${stars}</g>
  <ellipse cx="787" cy="75" rx="88" ry="75" fill="${paint('shine')}" opacity=".6"/>
  <circle cx="787" cy="75" r="23" fill="#fff5d8"/>
  <path d="M401 142L454 120L481 135L520 126L589 165L677 132L736 152L794 117L816 124L855 97L900 127V300H401Z" fill="#41426e" opacity=".6"/>
  <path d="M401 135L470 160L501 154L551 178L638 163L743 177L825 150L900 119V300H401Z" fill="#35355d"/>
  <path fill="#222343" d="M543 197L581 166L591 164V120H587L599 90L611 120H607V140H616V114H624V90H619L635 47L651 90H646V119H652V105H657V124H666V105H662L677 72L692 105H688V150H699V135H696L706 111L717 135H713V171L765 193Z"/>
  <path d="M635 50V34L654 39L635 43" fill="#262241" stroke="#262241" stroke-width="2"/>
  <path stroke="#ffd5a0" stroke-width="3" d="M599 125v6M631 98v8M639 98v8M631 119v6M677 113v8M677 131v5M706 142v5M619 149v5M654 142v6"/>
  <path fill="#1e2242" d="M401 177L480 207L521 185L592 157L637 163L678 152L736 178L804 199L900 151V300H401Z"/>
  <ellipse cx="653" cy="203" rx="243" ry="58" fill="${paint('sky')}" opacity=".83"/>
  <ellipse cx="672" cy="204" rx="180" ry="14" fill="${paint('shine')}" opacity=".38"/>
  <path fill="#151a35" d="M401 165Q471 175 553 223T773 211L900 173V300H401Z"/>
  <path fill="#0e152a" d="M401 239L443 223L454 227L466 187L479 233L503 213L515 241L559 235L671 276L790 230L798 203L803 222L824 199L837 152L850 199L873 147L900 119V300H401Z"/>
  <path stroke="#0b1122" stroke-width="13" d="M405 0V300M518 0V300M742 0V300M895 0V300M401 276H900"/>
  <path stroke="${sky}" stroke-width="2" opacity=".62" d="M412 0V275M525 0V275M749 0V275M405 285H896"/>
  <path fill="#080f1e" d="M375 294H917V309H375Z"/>
  <path fill="${paint('frame')}" d="M295 0H451Q435 120 450 197L473 346H310Z"/>
  <path fill="#0e1122" d="M375 0H400L388 189L419 346H371ZM867 0H940V353H842L881 160Z"/>
  <path stroke="${rim}" opacity=".45" stroke-width="3" fill="none" d="M449 0Q435 120 450 197L473 346M867 0L881 160L842 353"/>
  <path fill="#0b1120" d="M0 329H940V400H0Z"/>
  <ellipse cx="653" cy="339" rx="296" ry="137" fill="${paint('sky')}" opacity=".32"/>
  <ellipse cx="348" cy="378" rx="305" ry="33" fill="#1c2037"/>
  <ellipse cx="329" cy="367" rx="218" ry="23" fill="${paint('lamp')}" opacity=".23"/>
  <path fill="#090d18" d="M230 0H234V80H230Z"/>
  <ellipse cx="232" cy="116" rx="130" ry="112" fill="${paint('lamp')}"/>
  <path fill="#151727" d="M168 112Q184 68 232 68T296 112Z"/>
  <ellipse cx="232" cy="112" rx="64" ry="8" fill="${lamp}"/>
  <ellipse cx="232" cy="112" rx="46" ry="5" fill="#fff6d8"/>
  <path fill="${paint('lamp')}" opacity=".56" d="M170 113H294L410 309H54Z"/>
  <path fill="#090d18" d="M139 296H156L140 371H130ZM321 296H337L350 371H340Z"/>
  <path d="M145 302L116 205Q104 167 142 162Q218 148 289 173Q315 181 310 207L303 274L355 284Q380 320 345 339L166 333Z" fill="${paint('cloth')}" stroke="#171322" stroke-width="3"/>
  <path fill="${paint('cloth')}" d="M290 286L314 237Q333 224 364 237Q379 246 372 263L357 317Z"/>
  <path fill="${paint('cloth')}" d="M165 287Q191 265 333 280Q362 281 358 309L350 322L171 318Z"/>
  <path d="M216 204Q246 216 269 205Q266 235 281 265Q242 277 205 262Q220 230 216 204" fill="#27364b" stroke="${rim}" stroke-width="2"/>
  <path fill="${paint('cloth')}" d="M120 319L90 252Q83 230 110 225Q150 219 173 242L203 318Q204 334 175 335L141 334Q126 332 120 319Z"/>
  <path d="M95 232Q132 213 170 241M141 162Q217 148 289 173" fill="none" stroke="${lamp}" stroke-width="3" opacity=".7"/>
  <path d="M427 279L416 359M497 279L508 359" stroke="#090d18" stroke-width="9"/>
  <ellipse cx="462" cy="280" rx="76" ry="11" fill="#0a0e1b"/>
  <ellipse cx="462" cy="275" rx="76" ry="9" fill="#584154"/>
  <path stroke="${lamp}" stroke-width="4" d="M410 272H467M415 265H472"/>
  <path fill="#15182a" stroke="${rim}" stroke-width="2" d="M480 247H505V263Q505 272 496 272H489Q480 272 480 263ZM505 251Q525 250 505 265"/>
  <ellipse cx="786" cy="263" rx="152" ry="137" fill="${paint('rim')}" opacity=".65"/>
  <path fill="#0b1423" d="M716 243H864V254H716ZM726 254H853V352H726Z"/>
  <path stroke="${rim}" stroke-width="2" d="M716 243H864M729 258V348" opacity=".8"/>
  <circle cx="774" cy="220" r="22" fill="${rim}"/>
  <circle cx="774" cy="220" r="23" fill="${paint('shine')}"/>
  <path fill="#070d18" d="M0 400V167Q56 185 65 267Q61 159 120 142Q117 207 68 272Q105 217 124 248Q109 271 67 281L75 310H104L90 392Z"/>
</svg>`;
}


// Only configuration and the current dashboard session supply entities.
// Dynamic labels always go through textContent, never into HTML or SVG.
const unique = items => [...new Set(items)];
const online = state => ["on", "off"].includes(state?.state);
const modes = state => state?.attributes?.supported_color_modes || [];
const colored = state => modes(state).some(mode => ["rgb","rgbw","rgbww","xy","hs"].includes(mode));
const dimmable = state => modes(state).some(mode => !["onoff","unknown"].includes(mode));
const rgb = hex => [1,3,5].map(start => parseInt(hex.slice(start, start + 2), 16));
function hex(state) {
  const channels = state?.attributes?.rgb_color;
  return state?.state === "on" && Array.isArray(channels) && channels.length === 3
    ? "#" + channels.map(v => Math.max(0, Math.min(255, Math.round(+v || 0))).toString(16).padStart(2,"0")).join("")
    : state?.state === "on" ? "#ffdfa4" : "#333953";
}
function snapshot(state) {
  if (!online(state)) return null;
  if (state.state === "off") return { service: "turn_off", data: {} };
  const data = {}, a = state.attributes;
  if (dimmable(state) && Number.isFinite(a.brightness))
    data.brightness_pct = Math.max(1, Math.round(a.brightness * 100 / 255));
  if (a.color_mode === "color_temp" && Number.isFinite(a.color_temp_kelvin))
    data.color_temp_kelvin = a.color_temp_kelvin;
  else if (colored(state) && Array.isArray(a.rgb_color)) data.rgb_color = rgb(hex(state));
  else if (colored(state)) return null;
  return { service: "turn_on", data };
}
function button(label, run, selected) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = label;
  el.onclick = run;
  if (selected !== undefined) el.setAttribute("aria-pressed", String(selected));
  return el;
}
function wave(look) {
  const key = "wave-" + look.id;
  return `<svg aria-hidden="true" viewBox="0 0 200 66" class="wave">
    <defs><linearGradient id="${key}">${look.colors.map((v,i) =>
      `<stop offset="${i/3}" stop-color="${v}"/>`).join("")}</linearGradient></defs>
    <rect width="200" height="66" fill="url(#${key})"/>
    <circle cx="158" cy="24" r="11" fill="white" opacity=".86"/>
    <path d="M0 40 Q55 64 110 35 T200 42 V66 H0" fill="#101527" opacity=".77"/>
    <path d="M0 43 Q50 72 126 44 T200 49 V66 H0" fill="#161c2b"/>
  </svg>`;
}
class LightStudio extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:"open"});
    this.player = new Playback(batch => this.send(batch), () => {
      this.halt();
      this.note("A light rejected the request. Check Home Assistant before retrying.", true);
    });
    this.onHide = () => { if (document.hidden) this.halt(); };
  }
  connectedCallback() {
    document.addEventListener("visibilitychange", this.onHide);
    if (this.rooms) this.paint();
  }
  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this.onHide);
    this.halt();
    this.undo = null;
  }
  getCardSize() { return 16; }
  $(selector) { return this.shadowRoot.querySelector(selector); }
  get ids() { return this.rooms[this.room].entities; }
  get targets() { return this.single ? [this.single] : this.ids; }
  state(id) { return this.session?.states?.[id]; }
  label(id) { return this.state(id)?.attributes?.friendly_name || id; }
  note(message, error = false) {
    const line = this.$(".notice");
    if (line) { line.textContent = message; line.classList.toggle("error",error); }
  }
  setConfig(config) {
    this.halt();
    if (!Array.isArray(config?.rooms) || !config.rooms.length)
      throw new Error("Add a room name and a list of light entities.");
    const rooms = config.rooms.map(room => {
      if (!room || typeof room.name !== "string" || !room.name.trim() ||
          !Array.isArray(room.entities) || !room.entities.length ||
          !room.entities.every(id => typeof id === "string" && /^light\.[a-z0-9_]+$/.test(id)))
        throw new Error("Each room needs a name and explicit light entity IDs.");
      return { name:room.name.trim(), entities:unique(room.entities) };
    });
    if (unique(["all rooms", ...rooms.map(r => r.name.toLowerCase())]).length !== rooms.length + 1)
      throw new Error("Choose distinct names. All rooms is built in.");
    this.rooms = [{name:"All rooms",entities:unique(rooms.flatMap(r => r.entities))}, ...rooms];
    this.room = 1;
    this.single = null;
    this.undo = null;
    this.draw();
  }
  set hass(next) {
    const old = this.session;
    if (old && (!next || old.user?.id !== next.user?.id || old.connection !== next.connection ||
        next.connected === false)) {
      this.halt();
      this.undo = null;
    }
    this.session = next;
    if (!this.rooms) return;
    if (old && old.connected === next?.connected && old.connection === next?.connection &&
        old.user?.id === next?.user?.id && this.ids.every(id => old.states?.[id] === next?.states?.[id])) return;
    this.paint();
  }
  halt() {
    this.player.stop();
    clearTimeout(this.manualTimer);
    this.manual = null;
    this.active = null;
    for (const tile of this.shadowRoot.querySelectorAll(".look")) tile.setAttribute("aria-pressed","false");
    this.note("");
  }
  select(room, single = null) {
    this.halt();
    this.room = room;
    this.single = single;
    this.undo = single ? snapshot(this.state(single)) : null;
    this.paint();
  }
  async send(commands) {
    if (!this.isConnected || document.hidden || !commands.length) return;
    const requests = commands.filter(c => this.targets.includes(c.id) && online(this.state(c.id)));
    const api = this.session;
    if (api?.connected === false || typeof api?.callService !== "function") throw new Error("Unavailable");
    const result = await Promise.allSettled(requests.map(async c =>
      api.callService("light", c.service || "turn_on", {...c.data,entity_id:c.id})));
    if (result.some(r => r.status === "rejected")) throw new Error("Action rejected");
  }
  start(look) {
    this.halt();
    const ids = [...this.targets];
    this.active = look;
    const seconds = look.seconds / this.speed;
    this.$("#"+look.id).setAttribute("aria-pressed","true");
    this.player.play(step => {
      const batch = [];
      ids.forEach((id, index) => {
        const state = this.state(id);
        if (!online(state) || !colored(state)) return;
        batch.push({id, data:{rgb_color:rgb(frame(look,index,ids.length,step)),brightness_pct:look.brightness}});
      });
      this.note(look.name + " · " + batch.length + " of " + ids.length + " targeted" +
        (seconds ? " · Step " + (step+1) + " · " + seconds + " s" : ""));
      if (!batch.length) this.player.stop();
      return batch;
    },seconds);
  }
  change(field,value) {
    const values = Object.assign({},this.manual,{[field]:value});
    this.halt();
    this.manual = values;
    this.manualTimer = setTimeout(() => {
      this.manual = null;
      this.player.play(() => this.targets.flatMap(id => {
        const state = this.state(id);
        if (!online(state)) return [];
        const data = {};
        if (values.rgb_color && colored(state)) data.rgb_color = values.rgb_color;
        if (values.brightness_pct && dimmable(state)) data.brightness_pct = values.brightness_pct;
        return Object.keys(data).length ? [{id,data}] : [];
      }));
    },120);
  }
  draw() {
    this.shadowRoot.innerHTML = `<style>${skin}</style><ha-card><section class="studio">
      <header class="mast"><span class="wordmark">Citadel</span><span class="status"></span></header>
      <h2>Light Studio</h2><nav aria-label="Rooms" class="rooms"></nav>
      <div class="scene"><div class="markers"></div></div>
      <div class="lamps"></div><p class="muted"></p>
      <div class="controls"><label>Brightness <input type="range" min="1" max="100"><output></output></label>
      <label>Color <input type="color"></label></div>
      <div class="tools"></div><p role="status" class="notice"></p>
      <div class="looks"></div></section></ha-card>`;
    this.rooms.forEach((room,index) => this.$(".rooms").append(button(room.name,() => this.select(index))));
    const slider = this.$("input[type=range]");
    slider.oninput = () => {
      this.$("output").textContent = slider.value+"%";
      this.change("brightness_pct",Number(slider.value));
    };
    const color = this.$("input[type=color]");
    color.oninput = () => this.change("rgb_color",rgb(color.value));
    this.revert = button("Revert", () => {
      if (!this.single || !this.undo) return;
      this.halt();
      this.player.play(() => [{id:this.single,...this.undo}]);
    });
    this.done = button("Done", () => this.select(this.room));
    this.speed = 1;
    const tempo = button("Speed 1×",() => {
      this.speed = this.speed === 4 ? 1 : this.speed * 2;
      tempo.textContent = "Speed " + this.speed + "×";
      for (const look of looks.filter(item => item.seconds)) {
        this.$("#" + look.id + " small").textContent = look.seconds / this.speed + " s / step · " + look.brightness + "%";
      }
      if (this.active?.seconds) this.start(this.active);
    });
    this.$(".tools").append(this.revert,this.done,tempo,button("Stop",() => {
      this.halt(); this.note("Motion stopped. Lights keep their last setting.");
    }));
    for (const look of looks) {
      const tile = button("",() => this.start(look),false);
      tile.className = "look";
      tile.id = look.id;
      tile.innerHTML = wave(look) + "<strong></strong><small></small>";
      tile.querySelector("strong").textContent = look.name;
      tile.querySelector("small").textContent = (look.seconds ? look.seconds + " s / step" :
        look.category === "Sunsets" ? "Sunset still" : "Still") + " · " + look.brightness + "%";
      this.$(".looks").append(tile);
    }
    this.paint();
  }
  paint() {
    if (!this.rooms || !this.$(".scene")) return;
    const ready = id => this.session?.connected !== false && online(this.state(id));
    const target = this.targets.filter(ready);
    this.$(".status").textContent = this.ids.filter(ready).length+" / "+this.ids.length+" online";
    this.$(".muted").textContent = (this.single ? this.label(this.single) : this.rooms[this.room].name) +
      " · " + target.filter(id => colored(this.state(id))).length + " color lights. A look can turn them on.";
    this.$(".rooms").querySelectorAll("button").forEach((el,i) => el.setAttribute("aria-pressed",String(this.room === i)));
    const scene = this.$(".scene"), markers = this.$(".markers"), lamps = this.$(".lamps");
    scene.querySelector("svg")?.remove();
    scene.insertAdjacentHTML("afterbegin",roomArt(this.ids.map(id => hex(this.state(id)))));
    const focused = this.shadowRoot.activeElement;
    const refocus = focused?.dataset.ref;
    markers.replaceChildren();
    lamps.replaceChildren();
    const positions = [[25,28],[66,42],[82,55],[49,68],[24,70],[45,26],[85,23],[10,50]];
    this.ids.forEach((id,i) => {
      const label = this.label(id), selected = this.single === id;
      const choose = () => this.select(this.room,selected ? null : id);
      const lamp = button(label + (ready(id) ? "" : " · offline"),choose,selected);
      lamp.dataset.ref = "lamp-"+i;
      lamp.disabled = !ready(id);
      lamps.append(lamp);
      if (!positions[i]) return;
      const dot = button("",choose,selected);
      dot.className = "dot";
      dot.dataset.ref = "dot-"+i;
      dot.title = label;
      dot.setAttribute("aria-label",label);
      dot.disabled = !ready(id);
      dot.style.left = positions[i][0]+"%";
      dot.style.top = positions[i][1]+"%";
      dot.style.setProperty("--color",hex(this.state(id)));
      markers.append(dot);
    });
    if (refocus && /^(dot|lamp)-\d+$/.test(refocus))
      this.$('[data-ref="'+refocus+'"]')?.focus({preventScroll:true});
    const slider = this.$("input[type=range]"), color = this.$("input[type=color]");
    const colors = target.filter(id => colored(this.state(id)));
    const brightness = target.filter(id => dimmable(this.state(id)));
    color.disabled = !colors.length;
    slider.disabled = !brightness.length;
    if (focused !== color && !this.manual && colors.length) color.value = hex(this.state(colors[0]));
    if (focused !== slider && !this.manual) {
      const values = brightness.map(id => Math.round((this.state(id).attributes.brightness || 0)*100/255));
      slider.value = String(values[0] || 1);
      this.$("output").textContent = !values.length ? "—" : new Set(values).size > 1 ? "Mixed" : values[0]+"%";
    }
    this.done.hidden = this.revert.hidden = !this.single;
    this.revert.disabled = !this.undo || !target.length;
    for (const tile of this.shadowRoot.querySelectorAll(".look")) tile.disabled = !colors.length;
  }
}
if (!customElements.get("citadel-light-studio")) {
  customElements.define("citadel-light-studio",LightStudio);
}
