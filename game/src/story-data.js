// Story data: three painted scenes, their labelled hotspots, the inventory
// catalogue and the objective checklist. Puzzle rules live in puzzle-logic.js.

export const ITEM_CATALOGUE = {
  fish:    { icon: "🐟", name: "silver fish" },
  flask:   { icon: "🫙", name: "empty flask" },
  oil:     { icon: "🛢️", name: "flask of oil" },
  key:     { icon: "🗝️", name: "brass key" },
  crank:   { icon: "⚙️", name: "crank handle" },
  lens:    { icon: "🔍", name: "glass lens" },
  matches: { icon: "🔥", name: "dry matches" },
};

export const OBJECTIVES = [
  { flag: "metKeeper",  label: "Ask Keeper Wren what happened" },
  { flag: "fedCat",     label: "Trade a fish to Biscuit the cat" },
  { flag: "gotCrank",   label: "Unlock the harbour crate" },
  { flag: "gotLens",    label: "Wake the music box for a lens" },
  { flag: "gotOil",     label: "Fill the flask with lamp oil" },
  { flag: "litLantern", label: "Light the Memory Lantern" },
];

export const SCENES = {
  harbor: {
    badge: "🌅 Harbor at Dawn",
    hotspots: [
      { id: "keeper",  verb: "💬 Talk to Keeper Wren", tagY: 222, x: 255, y: 300, w: 150, h: 215, walkX: 390 },
      { id: "boat",    verb: "🐟 Search the fishing boat", x: 520, y: 300, w: 250, h: 160, walkX: 640 },
      { id: "crate",   verb: "📦 Locked harbour crate", x: 880, y: 340, w: 190, h: 150, walkX: 960 },
      { id: "toMarket", verb: "➡️ Path to the market", x: 1110, y: 300, w: 130, h: 200, walkX: 1160 },
    ],
  },
  market: {
    badge: "🎪 Market at Noon",
    hotspots: [
      { id: "toHarbor", verb: "⬅️ Back to the harbor", x: 10, y: 300, w: 110, h: 200, walkX: 90 },
      { id: "cat",     verb: "🐱 Biscuit the cat", x: 230, y: 360, w: 180, h: 130, walkX: 330 },
      { id: "music",   verb: "🎵 Silent music box", x: 520, y: 240, w: 260, h: 250, walkX: 640 },
      { id: "barrel",  verb: "🛢️ Lamp-oil barrel", tagY: 272, x: 900, y: 310, w: 180, h: 180, walkX: 970 },
      { id: "toLight", verb: "➡️ Cliff path to lighthouse", tagY: 368, x: 1110, y: 300, w: 130, h: 200, walkX: 1160 },
    ],
  },
  lighthouse: {
    badge: "🌙 Lighthouse at Night",
    hotspots: [
      { id: "toMarket2", verb: "⬅️ Back to the market", x: 10, y: 300, w: 110, h: 200, walkX: 90 },
      { id: "toolbox", verb: "🧰 Keeper's toolbox", x: 230, y: 370, w: 190, h: 120, walkX: 330 },
      { id: "lantern", verb: "🪔 The Memory Lantern", tagY: 14, x: 520, y: 90, w: 240, h: 330, walkX: 640 },
      { id: "bell",    verb: "🔔 Fog bell", x: 900, y: 260, w: 190, h: 230, walkX: 970 },
    ],
  },
};

export const OPENING_LINE =
  "Mira, the fog-moths drank the lantern's light in the night. " +
  "Ships will be blind by dark — unless someone small and stubborn relights it. That's you, I remember.";
