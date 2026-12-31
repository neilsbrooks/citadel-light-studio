// Citadel Light Studio | Personal self-hosting beta | See terms.txt

const skin = ":host {\n  display:block;\n  min-width:0;\n  color-scheme:dark;\n  --night:#0b0e17;\n  --surface:#161c2b;\n  --line:#323a51;\n  --ink:#f3f5ff;\n  --dim:#b3bed6;\n  --mint:#65e1b4;\n  --lilac:#b4a4ff;\n}\n* {box-sizing:border-box}\n[hidden] {display:none!important}\nha-card {\n  display:block;\n  overflow:hidden;\n  border:1px solid var(--line);\n  border-radius:1.25rem;\n  background:radial-gradient(ellipse 90% 18rem at 15% 0,#1e2542,transparent),var(--night);\n  color:var(--ink);\n}\n.studio {\n  container-type:inline-size;\n  display:grid;\n  grid-template-columns:minmax(0,1fr);\n  gap:.85rem;\n  padding:clamp(.8rem,3vw,1.5rem);\n  font:400 .94rem/1.45 \"Segoe UI\",system-ui,sans-serif;\n  overflow-wrap:anywhere;\n}\nh2,p,section,header,nav {margin:0}\nh2 {font-size:1.65rem;line-height:1.12;font-weight:650;letter-spacing:-.04em}\n.mast,.rooms,.lamps,.tools,.controls,.controls label {\n  display:flex;\n  align-items:center;\n  flex-wrap:wrap;\n  min-width:0;\n  gap:.48rem;\n}\n.mast {justify-content:space-between}\n.wordmark {font:italic 900 1rem \"Segoe UI\",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}\n.status {\n  font:.76rem/1.5 \"Cascadia Mono\",Consolas,monospace;\n  color:var(--mint);\n  background:#153236;\n  border:1px solid #29504f;\n  border-radius:2rem;\n  padding:.18rem .65rem;\n}\n.scene {\n  position:relative;\n  isolation:isolate;\n  overflow:hidden;\n  border-radius:1rem;\n  background:var(--night);\n  border:1px solid #3b435f;\n}\n.scene>svg {display:block;width:100%;height:auto}\n.markers {position:absolute;inset:0;pointer-events:none}\nbutton,input {font:inherit;color:inherit;accent-color:var(--mint)}\nbutton {\n  min-height:44px;\n  max-width:100%;\n  padding:.55rem .85rem;\n  font-size:.875rem;\n  font-weight:600;\n  border-radius:.8rem;\n  background:var(--surface);\n  border:1px solid var(--line);\n  cursor:pointer;\n  touch-action:manipulation;\n}\nbutton[aria-pressed=true] {\n  background:#1b343e;\n  border-color:var(--mint);\n  color:var(--mint);\n}\nbutton.primary {background:var(--mint);color:#0a2422;border-color:transparent}\nbutton:disabled,input:disabled {opacity:.55;cursor:default}\n:focus-visible {outline:3px solid var(--lilac);outline-offset:2px}\n.dot,.dot[aria-pressed=true] {\n  position:absolute;\n  transform:translate(-50%,-50%);\n  width:44px;\n  height:44px;\n  background:none;\n  border:0;\n  border-radius:50%;\n  padding:0;\n  display:grid;\n  place-items:center;\n  pointer-events:auto;\n}\n.dot::before {\n  content:\"\";\n  width:14px;\n  height:14px;\n  background:var(--color,var(--mint));\n  border-radius:50%;\n  border:2px solid #fff;\n  box-shadow:0 0 0 3px #090d17bd,0 0 17px 3px var(--color,var(--mint));\n}\n.dot[aria-pressed=true]::after {\n  content:\"\";\n  position:absolute;\n  inset:6px;\n  border:2px solid white;\n  box-shadow:0 0 0 2px #090d17ab;\n  border-radius:50%;\n}\n.dot:focus-visible {outline-color:white;outline-offset:-2px;z-index:1}\n.controls {\n  padding:.55rem .85rem;\n  border:1px solid var(--line);\n  border-radius:.9rem;\n  background:linear-gradient(115deg,#162933,#171d30);\n  gap:.5rem 1rem;\n}\n.controls label {font-size:.86rem;flex-wrap:nowrap}\n.controls label:has(input[type=range]) {flex:1 1 14rem}\ninput[type=range] {min-width:4rem;flex:1;width:100%;height:44px;margin:0}\ninput[type=color] {width:48px;height:44px;padding:3px;border:1px solid #515975;border-radius:.6rem;background:var(--night)}\ninput:not(:disabled) {cursor:pointer}\n.looks {\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));\n  gap:.55rem;\n}\nbutton.look {\n  display:grid;\n  grid-template-columns:minmax(0,1fr);\n  align-content:start;\n  padding:0 0 .65rem;\n  overflow:hidden;\n  text-align:left;\n}\n.look[aria-pressed=true] {box-shadow:inset 0 -3px var(--mint)}\n.wave {display:block;width:100%;height:auto;margin:0 0 .55rem}\n.look strong,.look small {padding:0 .7rem}\n.look small {margin-top:.15rem;color:var(--dim);font-size:.76rem;font-weight:400}\n.notice,.muted {color:var(--dim);font-size:.86rem}\n.floor {border:1px solid var(--line);background:var(--surface);border-radius:.9rem;padding:0 .8rem .6rem}\n.floor:not([open]) {padding-bottom:0}\n.floor summary {cursor:pointer;padding:.7rem 0;font-weight:600;color:var(--mint)}\n.floor select {font:inherit;color:var(--ink);background:var(--night);border-radius:.65rem;padding:.5rem;max-width:100%;margin-bottom:.7rem}\n.map {position:relative;aspect-ratio:2/1;isolation:isolate;border-radius:.7rem;background-color:var(--night);background-image:radial-gradient(var(--line) 1px,transparent 1.2px);background-size:16px 16px}\n.zone {position:absolute;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-height:0;border:3px solid var(--night);box-shadow:inset 0 0 0 1px var(--line);border-radius:.8rem;padding:.12rem;font-weight:600}\n.zone[aria-pressed=true] {border:3px solid var(--night);box-shadow:inset 0 0 0 2px var(--mint);z-index:1}\n.zone:focus-visible {outline-offset:-5px;z-index:2}\n.notice {border-top:1px solid var(--line);padding-top:.8rem}\n.notice:empty {display:none}\n.error {color:#ffbfa9}\n@container (max-width:24rem) {\n  .tools button,.rooms button {flex:1 1 auto}\n  .looks {grid-template-columns:repeat(2,minmax(0,1fr))}\n  .controls {padding:.4rem .6rem}\n  .controls label {flex-wrap:wrap}\n  .controls input[type=range] {flex-basis:5rem}\n}\n@media (hover:hover) {\n  button:enabled:hover {border-color:var(--lilac);filter:brightness(1.15)}\n}\n@media (prefers-reduced-motion:no-preference) {\n  button {transition:background-color .16s,border-color .16s,filter .16s}\n  .dot::before {transition:background-color .25s,box-shadow .25s}\n}\n";

const designerSkin = ".design {background:var(--night);color:var(--ink);border:1px solid var(--line);border-radius:1.2rem;padding:clamp(.75rem,2vw,1.25rem);gap:.75rem}\n.design .between,.design .pair {display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;justify-content:space-between}\n.design .pair>* {flex:1 1 8rem}\n.design label {display:grid;gap:.3rem;font-size:.85rem;color:var(--dim);min-width:0}\n.design :is(select,input:not([type=checkbox])) {min-width:0;width:100%;max-width:100%;min-height:44px;border:1px solid var(--line);color:var(--ink);background:var(--surface);padding:.48rem .6rem;font:inherit;border-radius:.66rem}\n.design .between>:first-child {min-width:0;flex:1 1 8rem}\n.design .switch {display:flex;align-items:center;min-height:44px;gap:.35rem}\n.design .switch input {width:1.3rem;height:1.3rem}\n.design .scene {isolation:isolate}\n.design .pin {position:absolute;transform:translate(-50%,-50%);cursor:grab;touch-action:none;border:none;padding:0;display:grid;place-items:center;min-height:0;height:42px;width:42px;color:var(--night);background:radial-gradient(circle closest-side,var(--mint) 0 58%,#0b0e17c0 60% 73%,transparent 75%);filter:drop-shadow(0 0 8px #65e1b476)}\n.design .pin:focus-visible {border-radius:50%;z-index:2}\n.design #members {display:grid;gap:.28rem}\n.design #members:empty {display:none}\n.design #members span {padding-inline-start:.4rem;font-size:.9rem}\n.design #members button,.design #remove {font-size:.82rem;color:var(--dim);background:transparent}\n.design .map {aspect-ratio:2/1;box-shadow:0 0 0 1px var(--line)}\n.design .zone {touch-action:none;cursor:grab}\n.design .grip {position:absolute;bottom:0;right:0;width:26px;height:26px;cursor:nwse-resize}\n.design .grip:after {content:\"\";position:absolute;bottom:5px;right:5px;width:9px;height:9px;border:solid currentColor;border-width:0 2px 2px 0}\n.design :is(.zone,.pin):active {cursor:grabbing}\n.design #apply {width:100%}\n.design .mast {margin-bottom:.2rem}\n.design .muted {font-size:.82rem}\n.adjust {border-radius:.85rem;padding-inline:.75rem;background:var(--surface);border:1px solid var(--line)}\n.adjust summary {cursor:pointer;min-height:44px;padding-block:.72rem;color:var(--lilac);font-weight:600;font-size:.9rem}\n.steps {display:grid;grid-template-columns:repeat(4,minmax(44px,1fr));gap:.3rem;margin-top:.5rem}\n.steps button {padding:0;min-height:44px;min-width:44px;background:var(--night);color:var(--ink);font-size:1rem}\n.adjust {container-type:inline-size}\n@container (max-width:14rem){.steps{grid-template-columns:repeat(2,minmax(44px,1fr))}}\n@container (max-width:95px){.steps{grid-template-columns:1fr}}\n.steps button:active {border-color:var(--mint);color:var(--mint)}\n.readout {font-size:.84rem;color:var(--dim);padding:.55rem 0;font-variant-numeric:tabular-nums}\n.design:has(#pinControls[open]) .pin.picked {outline:2px solid white;border-radius:50%;outline-offset:-4px;z-index:1}\n#coordinates {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.design .templates {border:1px solid var(--line);border-radius:.8rem;padding:0 .8rem;min-width:0}\n.design .templates summary {cursor:pointer;line-height:1.4;padding:.75rem 0;font-weight:650;color:var(--mint)}\n.design .templates summary:focus-visible {outline:2px solid var(--mint);outline-offset:2px}\n.design .templates[open] {padding-bottom:.85rem}\n.design .templates :is(button,label) {margin:.7rem 0;width:100%}\n.design .templates #openTemplate {padding:.25rem;overflow:hidden;text-overflow:ellipsis}\n.design #openTemplate::file-selector-button {border:0;border-radius:.48rem;background:var(--line);color:var(--ink);font:inherit;min-height:36px;padding:.3rem .65rem;cursor:pointer}\n.design #templateStatus:not(:empty) {color:var(--mint);font-size:.85rem;margin-top:.55rem}\n.design #assign {font-size:.84rem;color:var(--mint)}\n.design #dropSlots {font-size:inherit}\n.design .pin.vacant {width:28px;height:28px;border-radius:50%;border:1px dashed var(--lilac);font-size:.82rem;font-weight:600;color:var(--ink);background:var(--night);filter:none;pointer-events:none}\n@container(max-width:21rem){.design .pair > * {flex-basis:100%}.design .map{aspect-ratio:1.45}}\n";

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


const roomTypes = [];
const spaceScenes = new Map();
function addSpaceTypes(group, scene, entries) {
  for (const [id, label] of Object.entries(entries)) {
    roomTypes.push(Object.freeze({id, label, group}));
    spaceScenes.set(id, scene);
  }
}

addSpaceTypes('Living spaces', 'indoor', {
  living:'Living room', kitchen:'Kitchen', dining:'Dining room', family:'Family room',
  lounge:'Lounge', den:'Den', breakfast:'Breakfast nook', sunroom:'Sunroom',
  conservatory:'Conservatory', library:'Library', media:'Media room', games:'Games room',
  playroom:'Playroom', bar:'Home bar', studio:'Studio apartment', open:'Open plan'
});
addSpaceTypes('Sleeping & bathing', 'indoor', {
  bedroom:'Bedroom', guest:'Guest room', nursery:'Nursery', bunk:'Bunk room',
  dressing:'Dressing room', closet:'Walk-in closet', bathroom:'Bathroom',
  ensuite:'En suite', powder:'Powder room', shower:'Shower room', sauna:'Sauna'
});
addSpaceTypes('Work & hobbies', 'indoor', {
  office:'Home office', study:'Study', music:'Music room', gym:'Gym',
  yoga:'Yoga room', craft:'Craft room', art:'Art studio', cinema:'Home theater'
});
addSpaceTypes('Circulation', 'indoor', {
  entry:'Entryway', foyer:'Foyer', hall:'Hallway', stairs:'Staircase', landing:'Landing',
  corridor:'Corridor', mezzanine:'Mezzanine', vestibule:'Vestibule', mudroom:'Mudroom'
});
addSpaceTypes('Utility & storage', 'indoor', {
  laundry:'Laundry room', utility:'Utility room', pantry:'Pantry', basement:'Basement',
  cellar:'Cellar', storage:'Storage room', mechanical:'Mechanical room', cupboard:'Cupboard'
});
addSpaceTypes('Roof spaces', 'attic', {
  attic:'Attic', loft:'Loft', eaves:'Eaves', garret:'Roof studio'
});
addSpaceTypes('Garage & workshop', 'garage', {
  garage:'Garage', workshop:'Workshop', carport:'Carport', bay:'Service bay',
  toolroom:'Tool room', bike:'Bike store'
});
addSpaceTypes('Outdoor living', 'outdoor', {
  patio:'Patio', terrace:'Terrace', balcony:'Balcony', deck:'Deck', porch:'Porch',
  veranda:'Veranda', courtyard:'Courtyard', pergola:'Pergola', rooftop:'Roof terrace',
  outdoor:'Outdoor area', grill:'Outdoor kitchen', firepit:'Fire pit'
});
addSpaceTypes('Garden & grounds', 'outdoor', {
  garden:'Garden', yard:'Backyard', front:'Front yard', lawn:'Lawn', orchard:'Orchard',
  beds:'Planting beds', pathway:'Garden path', pond:'Pond', woodland:'Woodland'
});
addSpaceTypes('Exterior & access', 'outdoor', {
  exterior:'Building exterior', facade:'Facade', driveway:'Driveway', gate:'Gate',
  fence:'Fence line', walkway:'Walkway', entrance:'Front door', steps:'Outdoor steps',
  parking:'Parking area', side:'Side yard'
});
addSpaceTypes('Outbuildings', 'garage', {
  shed:'Shed', barn:'Barn', stable:'Stable', outbuilding:'Outbuilding'
});
addSpaceTypes('Outbuildings', 'outdoor', {greenhouse:'Greenhouse', gazebo:'Gazebo', pavilion:'Pavilion'});
addSpaceTypes('Outbuildings', 'indoor', {cabin:'Cabin', guesthouse:'Guesthouse', gardenoffice:'Garden office'});
addSpaceTypes('Pool & spa', 'pool', {pool:'Swimming pool', spa:'Hot tub', poolside:'Pool deck', poolhouse:'Pool house'});
addSpaceTypes('Other', 'indoor', {indoor:'Indoor area', custom:'Custom space'});
addSpaceTypes('Other', 'outdoor', {customoutdoor:'Custom outdoor space'});

Object.freeze(roomTypes);
let spaceSerial = 0;
function spaceArt(type, colors) {
  const scene = spaceScenes.get(typeof type === 'string' ? type : type?.id);
  if (!scene || scene === 'indoor') return roomArt(colors);
  const safe = Array.isArray(colors)
    ? colors.filter(c => typeof c === 'string' && /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(c)) : [];

  const [warm = '#ffb670', cool = safe[0] || '#ab92ff', edge = safe[1] || safe[0] || '#61deb9'] = safe;
  const id = 'space' + ++spaceSerial + '-';
  const url = name => 'url(#' + id + name + ')';
  const repeat = (n, render) => Array.from({length:n}, (_, i) => render(i)).join('');
  const glow = (name, x, y, rx, ry = rx, opacity = 1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${url(name)}" opacity="${opacity}"/>`;
  const defs = `<defs>
    ${[warm,cool,edge,'#fff5cf'].map((color,i) => `<radialGradient id="${id}${i}">
      <stop stop-color="${color}"/><stop offset=".42" stop-color="${color}" stop-opacity=".44"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`).join('')}
    <linearGradient id="${id}sky" x2="0" y2="1">
      <stop stop-color="#0a1134"/><stop offset=".45" stop-color="#353664"/>
      <stop offset=".86" stop-color="${cool}"/><stop offset="1" stop-color="${warm}"/>
    </linearGradient>
    <linearGradient id="${id}water" x2="0" y2="1">
      <stop stop-color="#161b39"/><stop offset=".23" stop-color="${edge}"/><stop offset="1" stop-color="#183250"/>
    </linearGradient>
    <linearGradient id="${id}wall" x2=".45" y2="1">
      <stop stop-color="#15162b"/><stop offset=".48" stop-color="#3c344d"/><stop offset="1" stop-color="#191f37"/>
    </linearGradient>
  </defs>`;
  const sky = `<path fill="${url('sky')}" d="M0 0H940V277H0Z"/>
    <g fill="#fff9e2">${repeat(116,i=>`<circle cx="${i*263%940}" cy="${6+i*i*31%174}" r="${i%9 ? .84 : 1.6}" opacity="${.24+i%6/8}"/>`)}</g>
    ${glow(3,646,126,78,78,.51)}<circle cx="646" cy="126" r="24" fill="#fff3d3"/>
    <path d="M0 135L90 147L163 111L285 181L394 147L511 189L599 157L643 174L782 124L900 164L940 140V288H0Z" fill="#4c4677"/>
    <path d="M0 145Q135 231 279 181T569 213L723 169L865 190L940 143V288H0Z" fill="#272848"/>
    ${glow(1,464,220,436,40,.68)}
    <path d="M0 175Q119 173 218 212T570 221L663 231L804 186L940 198V287H0Z" fill="#111a32"/>
    ${repeat(48,i=>`<path stroke="${i%4?warm:edge}" stroke-width="2" d="M${i*119%940} ${234+i*53%24}h${i%4+1}"/>`)}`;
  const floor = `<path fill="#131528" d="M0 300H940V400H0Z"/>
    ${glow(1,400,328,453,130,.42)}
    <g stroke="#090e20" stroke-width="2" opacity=".7">
      ${repeat(13,i=>`<path d="M${10+i*80} 300L${i*120-230} 400"/>`)}
      <path d="M0 314H940M0 335H940M0 365H940"/>
    </g>`;
  const lantern = (x,y) => `<g transform="translate(${x} ${y})">
    ${glow(0,0,-17,76,65,.89)}
    <path d="M-15 0V-38L0-49L15-38V0Z" fill="#101226"/>
    <path d="M-10-5V-33H10V-5Z" fill="${warm}"/>
    <path stroke="#fff6cd" stroke-width="6" d="M0-8V-28"/>
    ${glow(0,0,4,44,9,.51)}</g>`;
  const tree = (x,h,s) => `<g transform="translate(${x} ${h}) scale(${s})" fill="#0b1525">
    <path d="M-5 0V-87L-45-131L-7-104L0-200L8-110L51-154L8-88L5 0Z"/>
    <path d="M0-263L-61-168L-37-173L-88-111L-40-128L-101-62L-14-82L57-64L41-87L93-72L37-146L67-132Z"/>
  </g>`;
  const outdoor = () => `${sky}${tree(110,284,1.21)}${tree(225,270,.66)}${tree(799,281,.81)}${tree(898,277,1.31)}
    <path fill="#0b1221" d="M0 249H940V307H0Z"/>
    <path d="M0 249H940" stroke="${edge}" stroke-width="2" opacity=".72"/>
    ${floor}
    <path fill="none" stroke="#111229" stroke-width="3" d="M0 5Q245 167 490 12Q715 166 940 8"/>
    ${repeat(19,i=>{
      const t = (i%10+.5)/10;
      const x = i<10 ? 490*t : 490+450*t;
      const y = i<10 ? 5+324*t-317*t*t : 12+308*t-312*t*t;
      return `<g transform="translate(${x} ${y})">
        <path stroke="#0c0e1d" stroke-width="4" d="M0 0v12"/>
        ${glow(i%3,0,18,36)}<circle cy="18" r="7" fill="${[warm,cool,edge][i%3]}"/>
        <circle cy="18" r="4" fill="#fff7cf"/></g>`;
    })}
    ${scene==='pool' ? `<path fill="${url('water')}" stroke="#a4e6f5" stroke-width="4" d="M261 280H815L927 400H118Z"/>
      ${repeat(32,i=>`<path stroke="#f9f7ff" stroke-width="2" opacity=".43" d="M${267+i*129%505} ${295+i*37%101}h${6+i*5%45}"/>`)}
      <path d="M253 319v-44a14 14 0 0 0-28 0v11M306 319v-44a14 14 0 0 0-28 0v11" fill="none" stroke="#c0d1e5" stroke-width="6"/>` :
      `<ellipse cx="460" cy="349" rx="302" ry="29" fill="#0e1122"/>
      <path fill="#2d2a46" stroke="#101327" stroke-width="7" d="M188 212Q191 200 210 200H555Q570 200 574 215L601 326H210Z"/>
      <path stroke="${cool}" stroke-width="3" d="M204 204H555"/>
      <path d="M209 285H605L651 308V331H219Z" fill="#4f435e"/>
      <path d="M221 309H649V335H633V351H621V335H252V351H240V335H221Z" fill="#19172a"/>
      <path d="M252 215L330 225L320 280L247 275Z" fill="${edge}" opacity=".72"/>
      <path d="M488 230L551 219L564 275L497 280Z" fill="${warm}" opacity=".75"/>
      <path d="M452 313L442 373M624 313L638 373" stroke="#090c1a" stroke-width="12"/>
      <ellipse cx="540" cy="316" rx="114" ry="15" fill="#171426"/>
      <ellipse cx="540" cy="309" rx="114" ry="15" fill="#634154"/>${lantern(539,307)}`}
    ${lantern(96,328)}${lantern(838,270)}`;
  const attic = () => `${sky}
    <path fill="${url('wall')}" fill-rule="evenodd" d="M0 0H940V306H0ZM346 26H723L812 209H286Z"/>
    <path d="M346 26H723L812 209H286ZM503 26L483 209M345 108H759" fill="none" stroke="#101324" stroke-width="14"/>
    <path d="M291 217H822L730 22" fill="none" stroke="${cool}" stroke-width="3"/>
    ${glow(1,553,240,310,129,.45)}
    <path fill="#141629" d="M0 0H330L0 296ZM736 0H940V276Z"/>
    <path d="M0 300L346 0M-45 200L201-20M721 0L940 297M812 0L958 204M0 18H940" stroke="#080e1d" stroke-width="25"/>
    <path d="M0 318L356 10M714 14L936 316" stroke="${warm}" stroke-width="2" opacity=".64"/>
    ${floor}
    ${glow(0,227,226,217,169)}
    <path stroke="#111426" stroke-width="4" d="M226 104V182"/>
    <path d="M181 216L205 168H247L271 216Z" fill="#71455a"/>
    <ellipse cx="226" cy="216" rx="45" ry="7" fill="${warm}"/>
    <path fill="#111326" d="M94 267H395V285H377V358H364V285H119V358H104V285H94Z"/>
    <path stroke="${warm}" stroke-width="4" d="M94 266H395"/>
    ${repeat(7,i=>`<rect x="${139+i*13}" y="${250-i*17%27}" width="11" height="${14+i*17%27}" fill="${[cool,'#765574',edge][i%3]}"/>`)}
    ${glow(2,740,284,246,120,.66)}
    <path d="M442 312L593 263L751 248Q836 226 850 276L873 338H451Z" fill="#38335b"/>
    <path d="M461 317L606 277L779 282L872 335L893 374H462Z" fill="#222336"/>
    <path d="M466 313Q515 279 672 277Q694 271 720 288L792 338H460Z" fill="#625678"/>
    <path d="M662 258L757 237L800 278L703 292Z" fill="${edge}" opacity=".85"/>
    <path d="M450 320L652 319L743 331L761 383H450Z" fill="#3d365c"/>
    <path d="M461 330H654L734 343M460 337H654L734 350" fill="none" stroke="${cool}" stroke-width="2"/>
    ${lantern(398,336)}`;
  const garage = () => `<path fill="${url('wall')}" d="M0 0H940V311H0Z"/>
    ${floor}
    <path fill="#101327" d="M0 12H940V32H0ZM34 32H51V309H34ZM880 32H902V314H880Z"/>
    <rect x="67" y="63" width="463" height="249" rx="3" fill="#111626" stroke="#080f1f" stroke-width="13"/>
    ${repeat(9,i=>`<path fill="#30364e" d="M72 ${68+i*26}h453v23H72Z"/>`)}
    ${repeat(5,i=>`<rect x="${83+i*89}" y="100" width="74" height="33" rx="5" fill="${url('sky')}" stroke="#0a1020" stroke-width="6"/>`)}
    <path d="M252 252H346" stroke="#111729" stroke-width="11"/>
    ${glow(1,292,56,311,185,.87)}
    <path d="M127 45H462" stroke="${cool}" stroke-width="12"/>
    <path d="M127 45H462" stroke="#fff" stroke-width="4"/>
    ${glow(2,245,334,306,68,.57)}
    <path d="M75 310H525" stroke="${edge}" stroke-width="4"/>
    <rect x="562" y="80" width="302" height="134" rx="5" fill="#17192b" stroke="#0a1020" stroke-width="5"/>
    ${repeat(7,i=>`<path d="M575 ${93+i*18}h278" stroke="#51536c" stroke-width="4" stroke-linecap="round" stroke-dasharray=".2 18"/>`)}
    ${glow(0,716,106,214,155,.71)}
    <path d="M560 74H866" stroke="${warm}" stroke-width="9"/>
    <path d="M561 73H865" stroke="#fff4d6" stroke-width="3"/>
    <g fill="#101527">
      <path d="M595 104H655L672 122H633V186H620V122H595Z"/>
      ${repeat(3,i=>`<path transform="translate(${699+i*33} 111) scale(${1-i*.12})" d="M-12 0L-6-4V8H6V-4L12 0V14L5 22V76H-5V22L-12 14Z"/>`)}
      <path d="M805 102H829V140H820V192H814V140H805Z"/>
    </g>
    <path fill="#0a1020" d="M538 217H886V239H870V333H856V239H569V333H552V239H538Z"/>
    <path d="M538 217H886" stroke="${warm}" stroke-width="4"/>
    <path fill="#20283a" d="M701 240H847V327H701Z"/>
    ${repeat(3,i=>`<path d="M709 ${248+i*26}h130v18H709Z" fill="#58425a"/><path stroke="#dbc0ab" stroke-width="3" d="M747 ${254+i*26}h55"/>`)}
    <g fill="none" stroke="#090e1b" stroke-width="16"><circle cx="131" cy="308" r="55"/><circle cx="353" cy="308" r="55"/></g>
    <path fill="none" stroke="${edge}" stroke-linejoin="round" stroke-width="7" d="M131 308L194 230L230 308H131M194 230L310 223L230 308M353 308L292 187H335"/>
    <path stroke="#080f1d" stroke-width="10" d="M157 207H211M183 207L194 230M302 187H338"/>
    <circle cx="230" cy="308" r="15" fill="#0f1524" stroke="#6b7787" stroke-width="4"/>
    ${lantern(907,344)}`;
  return `<svg class="roomArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" width="100%" aria-hidden="true" focusable="false">${defs}${scene==='attic'?attic():scene==='garage'?garage():outdoor()}</svg>`;
}


const defaultPins = Object.freeze([
  [25,28], [66,42], [82,55], [49,68], [24,70], [45,26], [85,23], [10,50]
].map(Object.freeze));

function studioPins(room) {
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

function studioRooms(rooms) {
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

function parseStudioTemplate(payload) {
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

function studioTemplate(rooms) {
  // Only room geometry and anonymous positions cross the installer boundary.
  const plans = studioRooms(rooms).map(room => {
    const { floor,type,x,y,w,h } = room.layout;
    const slots = studioPins(room).map((point,i) => point ??
      [8 + 12*(i%8), 8 + 12*Math.floor(i/8)]);
    return { name:room.name, floor,type,x,y,w,h,slots };
  });
  return parseStudioTemplate({version:1, rooms:plans});
}


function studioOptions({ custom_looks = [], appearance = {} } = {}) {
  const hex = value => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
  const record = value => value && typeof value === "object" && !Array.isArray(value);
  const allowed = ["mint", "lilac", "night", "surface", "ink", "dim", "line"];
  const colors = {};
  if (!record(appearance)) throw new Error("Use a map of appearance colors.");
  for (const [key, value] of Object.entries(appearance)) {
    if (!allowed.includes(key) || !hex(value)) {
      throw new Error("Use #rrggbb for appearance keys " + allowed.join(", ") + ".");
    }
    colors["--" + key] = value;
  }

  if (!Array.isArray(custom_looks)) throw new Error("Use a list for custom_looks.");
  const palettes = looks.map(look => ({ ...look, colors: [...look.colors] }));
  const names = new Set(looks.map(look => look.name.toLowerCase()));
  for (const [index, look] of custom_looks.entries()) {
    const label = "Custom look " + (index + 1);
    if (!record(look) || Object.keys(look).some(key => !["name", "colors", "brightness", "seconds"].includes(key))) {
      throw new Error(label + " accepts only name, colors, brightness and seconds.");
    }
    const name = typeof look.name === "string" ? look.name.trim().replace(/\s+/gu, " ") : "";
    if (!name || /[<>&"'\p{C}]/u.test(name) || names.has(name.toLowerCase())) {
      throw new Error(label + " needs a unique plain-text name.");
    }
    names.add(name.toLowerCase());
    const { colors: swatches, brightness, seconds } = look;
    if (!Array.isArray(swatches) || swatches.length !== 4 || ![...swatches].every(hex)) {
      throw new Error(label + " needs four #rrggbb colors.");
    }
    if (!Number.isInteger(brightness) || brightness < 1 || brightness > 100) {
      throw new Error(label + " needs whole-number brightness from 1 to 100.");
    }
    if (seconds !== 0 && (!Number.isInteger(seconds) || seconds < 8 || seconds > 3600)) {
      throw new Error(label + " needs 0 seconds or a whole number from 8 to 3600.");
    }
    palettes.push({ id: "custom_" + (index + 1), name, category: "Custom",
      colors: [...swatches], brightness, seconds });
  }
  return { palettes, colors };
}


function button(label, run, selected) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = label;
  el.onclick = run;
  if (selected !== undefined) el.setAttribute("aria-pressed", String(selected));
  return el;
}

// Coordinates stay in percentages. The same map supports selection and editing.
function studioPosition(el, rect) {
  el.style.left = rect.x + "%";
  el.style.top = rect.y + "%";
  if (rect.w) {
    el.style.width = rect.w + "%";
    el.style.height = rect.h + "%";
  }
}
function movable(el, rect, changed) {
  const bound = (n,a,b) => Math.max(a, Math.min(b, Math.round(n)));
  const move = (start, dx, dy, resize) => {
    if (resize && rect.w) {
      rect.w = bound(start.w + dx,12,100-start.x);
      rect.h = bound(start.h + dy,12,100-start.y);
    } else {
      rect.x = bound(start.x + dx,rect.w ? 0 : 5,rect.w ? 100-start.w : 95);
      rect.y = bound(start.y + dy,rect.h ? 0 : 9,rect.h ? 100-start.h : 91);
    }
    studioPosition(el,rect);
    changed(rect);
  };
  el.nudge = (dx,dy,resize=false) => move({...rect},dx,dy,resize);
  el.onkeydown = e => {
    const d = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if (!d) return;
    e.preventDefault();
    el.nudge(...d,e.shiftKey);
  };
  el.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    const box = el.parentElement.getBoundingClientRect(), start = {...rect};
    const resize = e.target.classList.contains("grip");
    el.setPointerCapture(e.pointerId);
    el.onpointermove = event => {
      if (event.pointerId === e.pointerId) {
        move(start,100*(event.clientX-e.clientX)/box.width,100*(event.clientY-e.clientY)/box.height,resize);
      }
    };
    el.onlostpointercapture = () => {el.onpointermove = null;};
  };
}
function renderFloor(container, rooms, floor, current, select, change) {
  container.replaceChildren();
  rooms.forEach((room,i) => {
    if (room.layout.floor !== floor) return;
    const zone = button(room.name, () => select(i), current === i);
    zone.className = "zone";
    zone.title = room.name;
    studioPosition(zone,room.layout);
    if (change) {
      const grip = document.createElement("span");
      grip.className = "grip";
      zone.append(grip);
      movable(zone,room.layout,rect=>change(rect,i));
    }
    container.append(zone);
  });
}

class StudioDesigner extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:"open"});
  }
  $(s) {return this.shadowRoot.querySelector(s);}
  get current() {return this.rooms[this.index];}
  get lights() {return this.states ?? {};}
  label(id) {
    if (this.demo === true && /^light\.preview_\d+$/.test(id)) return "Preview light "+id.slice(14);
    return String(this.lights[id]?.attributes?.friendly_name || id);
  }
  set hass(api) {
    if (this.states && this.states === api?.states) return;
    this.states = api?.states;
    if (this.rooms) this.choices();
  }
  setConfig(config) {
    if (this.config && JSON.stringify(this.config) === JSON.stringify(config)) return;
    this.config = structuredClone(config);
    this.reset();
  }
  reset() {
    this.slots = new WeakMap();
    this.rooms = [];
    this.rooms = this.config.rooms?.length ? studioRooms(this.config.rooms) : [this.blank("Ground")];
    this.index = 0;
    this.draw();
  }
  blank(floor) {
    const used = (this.rooms ?? []).filter(r=>r.layout.floor===floor);
    const rect = {x:3,y:5,w:45,h:42};
    // Find a free corner before asking the user to refine the layout.
    outer: for (const y of [5,53]) for (const x of [3,52]) {
      if (used.every(({layout:r})=>r.x>=x+45 || r.x+r.w<=x || r.y>=y+42 || r.y+r.h<=y)) {
        Object.assign(rect,{x,y});
        break outer;
      }
    }
    return {name:"",entities:[],layout:{floor,type:"living",...rect,pins:{}}};
  }
  draw() {
    this.shadowRoot.innerHTML = `<style>${skin}\n${designerSkin}</style>
    <section class="studio design" aria-label="Edit layout">
      <header class="mast"><span class="wordmark">Citadel</span><span class="status">Layout editor</span></header>
      <details class="templates">
        <summary>Room templates</summary>
        <p class="muted">Use generic names before sharing. The file includes room and floor names and positions, without device IDs or light labels.</p>
        <button id="saveTemplate">Save template</button>
        <label>Open template<input id="openTemplate" type="file" accept=".json,application/json" aria-describedby="templateHelp"></label>
        <p class="muted" id="templateHelp">Opening a file replaces your unsaved draft. Reset edits restores the last applied layout.</p>
        <p role="status" id="templateStatus"></p>
      </details>
      <div class="between"><select id="room" aria-label="Current room"></select><button id="addRoom">+ Room</button></div>
      <div class="pair">
        <label>Room name<input id="name" placeholder="Living room" autocomplete="off"></label>
        <label>Room type<select id="kind"></select></label>
      </div>
      <div class="scene" aria-label="Light positions"></div>
      <details id="pinControls" class="adjust" hidden>
        <summary>Position a light</summary>
        <select aria-label="Light to position" id="pinSelect"></select>
        <div class="steps"></div><p class="readout"></p>
      </details>
      <span id="coordinates" role="status" aria-atomic="true"></span>
      <div class="between" id="assign" hidden>
        <p id="slotHint" role="status"></p>
        <button id="dropSlots">Skip unused positions</button>
      </div>
      <div class="between">
        <select id="picker" aria-label="Choose a light"></select>
        <button id="addLamp">Add light</button>
      </div>
      <div id="members"></div>
      <p class="muted" id="hint"></p>
      <div class="between"><label>Floor<input id="floor" list="levels" autocomplete="off"></label>
        <label class="switch"><input type="checkbox" id="show"> Show floor plan</label></div>
      <datalist id="levels"></datalist>
      <div class="map" role="group" aria-label="Room positions"></div>
      <details id="roomControls" class="adjust">
        <summary>Room position &amp; size</summary>
        <div class="steps"></div><p class="readout"></p>
      </details>
      <button id="tidy">Arrange this floor</button>
      <p class="muted">Drag a room or lamp to move it. Resize a room by its corner. Use arrow keys to move or Shift + arrows to resize.</p>
      <div class="between"><button id="remove">Remove room</button><button id="discard">Reset edits</button></div>
      <p role="status" class="notice"></p>
      <button class="primary" id="apply">Apply layout</button>
    </section>`;
    const $ = id => this.$("#"+id);
    this.steps("pinControls", "light", () => this.pins[Number($("pinSelect").value)]);
    this.steps("roomControls", "room", () => this.$('.zone[aria-pressed="true"]'));
    $("pinSelect").onchange = () => this.pickPin(Number($("pinSelect").value), true);
    const groups = new Map();
    for (const {id,label,group} of roomTypes) {
      if (!groups.has(group)) {
        const g = document.createElement("optgroup");
        g.label = group; groups.set(group,g); $("kind").append(g);
      }
      groups.get(group).append(new Option(label,id));
    }
    $("show").checked = this.config.show_plan === true;
    $("saveTemplate").onclick = () => this.saveTemplate();
    $("openTemplate").onchange = () => this.openTemplate($("openTemplate"));
    $("dropSlots").onclick = () => {
      this.slots.delete(this.current);
      this.refresh();
      $("picker").focus();
    };
    $("room").onchange = () => this.open(Number($("room").value));
    $("kind").onchange = () => {this.current.layout.type = $("kind").value; this.visual();};
    $("name").oninput = () => {this.current.name = $("name").value; this.plan();};
    $("floor").oninput = () => {this.current.layout.floor = $("floor").value; this.plan();};
    $("addRoom").onclick = () => {
      this.rooms.push(this.blank(this.current.layout.floor || "Ground"));
      this.open(this.rooms.length-1);
      $("name").focus();
    };
    $("remove").onclick = () => {
      if (this.rooms.length < 2) return;
      this.rooms.splice(this.index,1);
      this.open(Math.max(0,this.index-1));
      $("room").focus();
    };
    $("picker").onchange = () => { $("addLamp").disabled = !$("picker").value; };
    $("addLamp").onclick = () => {
      const id = $("picker").value;
      if (!/^light\.[a-z0-9_]+$/.test(id) || !Object.hasOwn(this.lights,id) || this.current.entities.includes(id)) return;
      const slots = this.slots.get(this.current);
      const slot = slots?.find(s=>!s.id);
      if (slot) {
        slot.id = id;
        this.current.layout.pins[id] = slot.point;
        this.current.entities = slots.map(s=>s.id).filter(Boolean);
        if (slots.every(s=>s.id)) this.slots.delete(this.current);
      } else this.current.entities.push(id);
      this.refresh();
      $("picker").focus();
    };
    $("apply").onclick = () => this.apply();
    $("discard").onclick = () => { this.reset(); $("name").focus(); };
    $("tidy").onclick = () => {
      const level = this.rooms.filter(r=>r.layout.floor===this.current.layout.floor);
      if (level.length > 64) {
        this.$(".notice").textContent = "Split this floor into smaller groups before arranging.";
        return;
      }
      const cols = Math.ceil(Math.sqrt(level.length)), rows = Math.ceil(level.length/cols);
      level.forEach(({layout},i)=>{
        const x = Math.floor(100*(i%cols)/cols), y = Math.floor(100*Math.floor(i/cols)/rows);
        Object.assign(layout,{x,y,w:Math.floor(100/cols),h:Math.floor(100/rows)});
      });
      this.dirty(); this.plan();
    };
    this.shadowRoot.querySelector("section").oninput = () => this.dirty();
    this.open(this.index);
  }
  saveTemplate() {
    const status = this.$("#templateStatus");
    try {
      if (this.rooms.some(room=>this.slots.has(room)))
        throw new Error("Assign or skip unused positions before saving a template.");
      const plan = studioTemplate(this.rooms);
      const blob = new Blob([JSON.stringify(plan,null,2)], {type:"application/json"});
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "citadel-rooms.json";
      try { link.click(); } finally { setTimeout(()=>URL.revokeObjectURL(link.href),30000); }
      status.textContent = "Template prepared. Check the names before sharing.";
    } catch (error) {
      status.textContent = error.message;
    }
  }
  async openTemplate(input) {
    const file = input.files[0];
    if (!file) return;
    const status = this.$("#templateStatus");
    input.value = "";
    input.disabled = true;
    try {
      if (file.size > 1024*1024) throw new Error();
      const plan = parseStudioTemplate(JSON.parse(await file.text()));
      if (this.$("#openTemplate") !== input) return;
      const pending = new WeakMap();
      let serial = 0;
      const rooms = plan.rooms.map(({name,slots,...layout})=>{
        const room = {name,entities:[],layout:{...layout,pins:{}}};
        if (this.demo === true) {
          for (const point of slots) {
            const id = "light.preview_"+(++serial);
            room.entities.push(id);
            room.layout.pins[id] = point;
          }
        } else pending.set(room,slots.map(point=>({point,id:null})));
        return room;
      });
      this.slots = pending;
      this.rooms = rooms;
      this.open(0);
      status.textContent = this.demo === true ? "Draft opened with simulated lights." :
        "Draft opened. Assign lights in each room, then apply and save in Home Assistant.";
    } catch {
      status.textContent = "Could not open this file. Choose a valid Citadel room template up to 1 MB.";
    } finally { input.disabled = false; }
  }
  apply() {
    const notice = this.$(".notice");
    try {
      for (const [i,r] of this.rooms.entries()) {
        if (this.slots.has(r)) {
          this.open(i);
          this.$("#picker").focus();
          throw new Error("Assign or skip the remaining positions in this room.");
        }
        if (!r.name.trim() || !r.entities.length || !r.layout.floor.trim()) {
          this.open(i);
          const [id,tip] = !r.name.trim() ? ["#name","Name this room."] : !r.entities.length ?
            ["#picker","Choose a light and tap Add light."] : ["#floor","Name this floor."];
          this.$(id).focus();
          throw new Error(tip);
        }
      }
      const config = {...this.config,rooms:studioRooms(this.rooms),show_plan:this.$("#show").checked};
      delete config.setup;
      studioOptions(config);
      this.config = structuredClone(config);
      notice.classList.remove("error");
      notice.textContent = "Ready. Save the card in Home Assistant to keep this layout.";
      this.dispatchEvent(new CustomEvent("config-changed",{bubbles:true,composed:true,detail:{config}}));
    } catch (error) {
      notice.classList.add("error");
      notice.textContent = error.message;
    }
  }
  open(index) {
    this.index = index;
    this.$("#name").value = this.current.name;
    this.$("#floor").value = this.current.layout.floor;
    this.$("#kind").value = this.current.layout.type;
    this.$("#remove").disabled = this.rooms.length < 2;
    this.$("#pinControls").open = false;
    this.$(".notice").textContent = "";
    this.refresh();
  }
  plan() {
    const titles = this.rooms.map((r,i)=>r.name || "Room "+(i+1));
    this.$("#room").replaceChildren(...titles.map((t,i)=>new Option(t,String(i))));
    this.$("#room").value = String(this.index);
    const floors = [...new Set(this.rooms.map(r=>r.layout.floor))];
    this.$("#levels").replaceChildren(...floors.map(f=>new Option(f,f)));
    renderFloor(this.$(".map"),this.rooms.map((r,i)=>({...r,name:titles[i]})),this.current.layout.floor,
      this.index,i=>{if (i!==this.index) this.open(i);},(rect,i)=>{
        this.dirty();
        this.readout("roomControls", titles[i], rect, true, i===this.index);
      });
    this.readout("roomControls",titles[this.index],this.current.layout,false);
  }
  steps(panel, subject, target) {
    const grid=this.$("#"+panel+" .steps");
    const controls=[["←","left",-1,0],["→","right",1,0],["↑","up",0,-1],["↓","down",0,1]];
    if (subject==="room") controls.push(["W−","narrower",-1,0,true],["W+","wider",1,0,true],
      ["H−","shorter",0,-1,true],["H+","taller",0,1,true]);
    for (const [symbol,word,dx,dy,resize] of controls) {
      const label = (resize?"Make ":"Move ")+subject+" "+word;
      const action=button(symbol,()=>target()?.nudge(dx,dy,resize));
      action.setAttribute("aria-label",label);
      action.title=label;
      grid.append(action);
    }
  }
  readout(panel,name,rect,announce,visible=true) {
    const percent=x=>Math.round(x*10)/10+"%";
    let text="Left "+percent(rect.x)+", top "+percent(rect.y);
    if (rect.w) text+=", width "+percent(rect.w)+", height "+percent(rect.h);
    if (visible) this.$("#"+panel+" .readout").textContent=text;
    if (!announce) return;
    clearTimeout(this.sayPosition);
    this.sayPosition=setTimeout(()=>{this.$("#coordinates").textContent=name+". "+text;},140);
  }
  pickPin(index, expand) {
    const dot=this.pins[index];
    if (!dot) return;
    const controls=this.$("#pinControls");
    if (expand) controls.open=true;
    this.$("#pinSelect").value=String(index);
    this.pins.forEach(p=>p.classList.toggle("picked",dot===p));
    this.readout("pinControls",dot.getAttribute("aria-label"),dot.position,expand);
  }
  dirty() { this.$(".notice").textContent = ""; }
  choices() {
    const available = Object.keys(this.lights).filter(id=>/^light\.[a-z0-9_]+$/.test(id));
    const options = available.filter(id=>!this.current.entities.includes(id)).sort((a,b)=>this.label(a).localeCompare(this.label(b)));
    const picker = this.$("#picker"), selected = picker.value;
    const labels = options.map(id=>this.label(id)+" · "+id);
    const signature = JSON.stringify(labels);
    if (signature !== this.signature || !picker.options.length) {
      this.signature = signature;
      picker.replaceChildren(new Option("Choose a light",""),...options.map((id,i)=>new Option(labels[i],id)));
      picker.value = options.includes(selected) ? selected : "";
    }
    picker.disabled = options.length === 0;
    this.$("#addLamp").disabled = !picker.value;
    this.$("#hint").textContent = !available.length ? "Add a light to Home Assistant first, then reopen this editor." :
      options.length ? "Pick individual bulbs in playback order. Avoid mixing a light group with its members." :
      "All available lights are in this room.";
  }
  visual() {
    const scene = this.$(".scene"), r = this.current, points = studioPins(r);
    this.pins=[];
    const picker=this.$("#pinSelect");
    picker.replaceChildren();
    scene.innerHTML = spaceArt(r.layout.type,["#ffad6e","#977eff","#65e1b4"]);
    const slots = this.slots.get(r);
    this.$("#assign").hidden = !slots;
    if (slots) {
      const next = slots.findIndex(s=>!s.id);
      this.$("#slotHint").textContent = "Next light → position "+(next+1)+" of "+slots.length;
      slots.forEach(({point,id},i)=>{
        if (id) return;
        const ghost = document.createElement("span");
        ghost.className = "pin vacant";
        ghost.textContent = String(i+1);
        ghost.setAttribute("aria-hidden","true");
        studioPosition(ghost,{x:point[0],y:point[1]});
        scene.append(ghost);
      });
    }
    points.forEach((p,i)=>{
      if (!p) return;
      const id = r.entities[i];
      const number = slots ? slots.findIndex(s=>s.id===id)+1 : i+1;
      const index=this.pins.length, name=number+" · "+this.label(id);
      const dot = button(String(number),()=>this.pickPin(index,true));
      this.pins.push(dot);
      picker.add(new Option(name,String(index)));
      dot.className = "pin";
      dot.setAttribute("aria-label",name+" · Position light");
      dot.setAttribute("aria-controls","pinControls");
      dot.position={x:p[0],y:p[1]};
      studioPosition(dot,dot.position);
      movable(dot,dot.position,rect=>{
        r.layout.pins[id]=[rect.x,rect.y];
        this.dirty();
        this.pickPin(index,false);
        this.readout("pinControls",name,rect,true);
      });
      scene.append(dot);
    });
    this.$("#pinControls").hidden=!this.pins.length;
    this.pickPin(0,false);
  }
  refresh() {
    this.dirty(); this.plan(); this.visual(); this.choices();
    const list = this.$("#members"), r = this.current;
    list.replaceChildren();
    r.entities.forEach((id,i)=>{
      const row = document.createElement("div");
      row.className = "between";
      const label = document.createElement("span");
      const slots = this.slots.get(r);
      label.textContent = (slots ? slots.findIndex(s=>s.id===id)+1 : i+1)+" · "+this.label(id);
      label.title = id;
      const remove = button("Remove",()=>{
        if (slots) slots.find(s=>s.id===id).id = null;
        r.entities.splice(i,1); delete r.layout.pins[id]; this.refresh(); this.$("#picker").focus();
      });
      remove.setAttribute("aria-label","Remove "+this.label(id));
      row.append(label,remove); list.append(row);
    });
  }
}
if (!customElements.get("citadel-light-studio-editor"))
  customElements.define("citadel-light-studio-editor", StudioDesigner);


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
  static getStubConfig() {
    return { type:"custom:citadel-light-studio", setup:true, show_plan:true, rooms:[] };
  }
  static getConfigElement() {
    return document.createElement("citadel-light-studio-editor");
  }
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
    if (config?.setup === true && Array.isArray(config.rooms) && !config.rooms.length) {
      this.rooms = null;
      this.shadowRoot.innerHTML = `<style>${skin}</style><ha-card><section class="studio">
        <header class="mast"><span class="wordmark">Citadel</span></header><h2>Light Studio</h2>
        <p>Choose a light in the editor, then select Add light and Apply layout.</p>
      </section></ha-card>`;
      return;
    }
    const rooms = studioRooms(config?.rooms);
    const {palettes, colors} = studioOptions(config);
    this.palettes = palettes;
    this.colors = colors;
    this.showPlan = config.show_plan === true;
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
    if (!this.isConnected || document.hidden || !commands.length || this.preview) return;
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
    const surface = this.$("ha-card");
    for (const [key,value] of Object.entries(this.colors)) surface.style.setProperty(key,value);
    this.rooms.forEach((room,index) => this.$(".rooms").append(button(room.name,() => this.select(index))));
    if (this.showPlan) {
      const plan = document.createElement("details");
      plan.className = "floor";
      plan.innerHTML = '<summary>Floor plan</summary><select aria-label="Floor"></select><div class="map"></div>';
      this.$(".rooms").after(plan);
      const floors = [...new Set(this.rooms.slice(1).map(r => r.layout.floor))];
      const select = plan.querySelector("select");
      floors.forEach(label => select.add(new Option(label,label)));
      select.hidden = floors.length === 1;
      select.onchange = () => this.drawPlan(select.value);
      this.drawPlan(floors[0]);
    }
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
      for (const look of this.palettes.filter(item => item.seconds)) {
        this.$("#" + look.id + " small").textContent = look.seconds / this.speed + " s / step · " + look.brightness + "%";
      }
      if (this.active?.seconds) this.start(this.active);
    });
    this.$(".tools").append(this.revert,this.done,tempo,button("Stop",() => {
      this.halt(); this.note("Motion stopped. Lights keep their last setting.");
    }));
    for (const look of this.palettes) {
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
  drawPlan(floor) {
    this.$(".floor select").value = floor;
    renderFloor(this.$(".map"),this.rooms.slice(1),floor,this.room-1,i => {
      this.select(i+1);
      this.$(".floor").open = false;
      this.$(".floor summary").focus({preventScroll:true});
    });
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
    const room = this.rooms[this.room];
    if (this.showPlan && this.mappedRoom !== room) {
      this.drawPlan(room.layout?.floor ?? this.$(".floor select").value);
      this.mappedRoom = room;
    }
    scene.insertAdjacentHTML("afterbegin",spaceArt(room.layout?.type,this.ids.map(id => hex(this.state(id)))));
    const focused = this.shadowRoot.activeElement;
    const refocus = focused?.dataset.ref;
    markers.replaceChildren();
    lamps.replaceChildren();
    const positions = studioPins(room);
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
      const clipped = room.layout?.pins?.[id];
      const place = value => clipped && (value<10 || value>90)
        ? "clamp(18px,"+value+"%,100% - 18px)" : value+"%";
      dot.style.left = place(positions[i][0]);
      dot.style.top = place(positions[i][1]);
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
    if (this.preview) {
      this.$(".muted").textContent = "Preview only. Save and leave the editor to control lights.";
      for (const el of this.shadowRoot.querySelectorAll(".controls input,.tools button,.look")) el.disabled = true;
    }
  }
}
if (!customElements.get("citadel-light-studio")) {
  customElements.define("citadel-light-studio",LightStudio);
  window.customCards ??= [];
  if (!window.customCards.some(item => item.type === "citadel-light-studio"))
    window.customCards.push({type:"citadel-light-studio", name:"Citadel Light Studio",
      description:"Choose your lights, arrange a room and play color palettes.", preview:false});
}
