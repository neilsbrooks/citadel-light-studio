(() => {
  const card = document.querySelector("citadel-light-studio");
  const fixtures = ["Pendant","Window","Orb","Table","Desk","Shelf"];
  const colors = [[255,173,110],[151,126,255],[101,225,180],[255,205,154],[175,160,254],[249,150,172]];
  const ids = fixtures.map((_,i) => "light.sample_" + (i+1));
  const states = Object.fromEntries(ids.map((id,i) => [id,{
    entity_id:id,state:"on",attributes:{
      friendly_name:fixtures[i],supported_color_modes:["rgb"],color_mode:"rgb",
      brightness:102,rgb_color:colors[i]
    }
  }]));
  let config = {type:"custom:citadel-light-studio",show_plan:true,rooms:[
    {name:"Gallery",entities:ids.slice(0,4)},
    {name:"Study",entities:ids.slice(4)}
  ]};
  card.setConfig(config);
  let mock = {states, async callService(domain,service,data) {
    const id = data.entity_id, before = mock.states[id];
    const attributes = {...before.attributes};
    if (data.rgb_color) attributes.rgb_color = data.rgb_color;
    if (data.brightness_pct) attributes.brightness = Math.round(data.brightness_pct * 2.55);
    const next = { ...before, state: service === "turn_off" ? "off" : "on", attributes };
    mock = {...mock,states:{...mock.states,[id]:next}};
    card.hass = mock;
  }};
  card.hass = mock;
  const dialog = document.querySelector("dialog");
  document.querySelector("#edit").onclick = () => {
    card.halt();
    const editor = card.constructor.getConfigElement();
    editor.demo = true;
    editor.setConfig(config);
    editor.hass = mock;
    editor.open(Math.max(0,card.room-1));
    document.querySelector("#designer").replaceChildren(editor);
    editor.addEventListener("config-changed", event => {
      config = event.detail.config;
      const nextStates = {...mock.states};
      for (const id of new Set(config.rooms.flatMap(room=>room.entities))) {
        const number = /^light\.preview_(\d+)$/.exec(id)?.[1];
        if (number && !nextStates[id]) nextStates[id] = {
          entity_id:id, state:"on", attributes:{
            friendly_name:"Preview light "+number, supported_color_modes:["rgb"], color_mode:"rgb",
            brightness:102, rgb_color:colors[(Number(number)-1)%colors.length]
          }
        };
      }
      mock = {...mock,states:nextStates};
      card.setConfig(config);
      card.hass = mock;
      card.select(editor.index+1);
      dialog.close();
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  document.querySelector("#cancel").onclick = () => dialog.close();
  dialog.onclose = () => document.querySelector("#designer").replaceChildren();
  if (location.hash === "#edit") document.querySelector("#edit").click();
})();
