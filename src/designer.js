import { roomTypes, spaceArt } from "./spaces.js";
import { studioRooms, studioPins, studioTemplate, parseStudioTemplate } from "./layout.js";
import { studioOptions } from "./custom.js";

export function button(label, run, selected) {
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
export function renderFloor(container, rooms, floor, current, select, change) {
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
