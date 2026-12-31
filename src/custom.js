import { looks } from "./looks.js";

export function studioOptions({ custom_looks = [], appearance = {} } = {}) {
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
