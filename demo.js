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
  card.setConfig({rooms:[
    {name:"Gallery",entities:ids.slice(0,4)},
    {name:"Study",entities:ids.slice(4)}
  ]});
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
})();
