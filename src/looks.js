// Swatches are ordered by palette position. Brightness is a percentage.
function palette(id, name, category, colors, brightness, seconds = 0) {
  return { id, name, category, colors, brightness, seconds };
}

const glass = ["#65e1b4", "#414d96", "#b4a4ff", "#247e86"];

export const looks = [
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
export function frame(look, index, count, step = 0) {
  const { id, colors, seconds } = look;
  if (!seconds) return colors[id === "citadel_glass" ? index % colors.length : 0];
  const position = id === "orchid_tide" ? index * 2 : index;
  const reverse = id === "lantern_walk" || id === "orchid_tide";
  const offset = (position + (reverse ? step : -step)) % colors.length;
  return colors[(offset + colors.length) % colors.length];
}
