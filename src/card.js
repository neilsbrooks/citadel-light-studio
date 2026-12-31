import { frame } from "./looks.js";
import { spaceArt } from "./spaces.js";
import { studioRooms, studioPins } from "./layout.js";
import { studioOptions } from "./custom.js";
import { renderFloor, button } from "./designer.js";
import { Playback } from "./engine.js";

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
