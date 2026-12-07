// Main loop and input: click a labelled hotspot, Mira walks there and uses
// it; click an inventory item first to use it on a hotspot. Dialogue choices
// and the objective checklist keep the story state visible at all times.
import { SCENES, ITEM_CATALOGUE, OBJECTIVES, OPENING_LINE } from "./story-data.js";
import {
  paintHarborScene, paintMarketScene, paintLighthouseScene, paintHotspotTags,
} from "./paint-scenes.js";
import { paintMira } from "./paint-people.js";
import {
  freshState, interactWithHotspot, keeperAnswer, wrongItemLine, hintFor, countSolved,
} from "./puzzle-logic.js";

const canvas = document.getElementById("sceneCanvas");
const ctx = canvas.getContext("2d");
const verbCursor = document.getElementById("verbCursor");
let state = freshState();
let hoverId = null;
let startTime = performance.now();

const PAINTERS = {
  harbor: paintHarborScene,
  market: paintMarketScene,
  lighthouse: paintLighthouseScene,
};
const GROUND_Y = 494;

function showDialogue(result) {
  document.getElementById("speakerName").textContent = result.speaker;
  document.getElementById("dialogueLine").textContent = result.line;
  const row = document.getElementById("choiceRow");
  row.innerHTML = "";
  for (const choice of result.choices || []) {
    const button = document.createElement("button");
    button.className = "choiceButton";
    button.textContent = choice.label;
    button.onclick = () => { showDialogue(keeperAnswer(state, choice.id)); refreshHud(); };
    row.appendChild(button);
  }
}

function refreshHud() {
  document.getElementById("sceneBadge").textContent = SCENES[state.scene].badge;
  document.getElementById("progressBadge").textContent =
    "Puzzles solved " + countSolved(state) + " / 6";
  const list = document.getElementById("objectiveList");
  list.innerHTML = "";
  for (const objective of OBJECTIVES) {
    const li = document.createElement("li");
    const done = Boolean(state.flags[objective.flag]);
    li.className = done ? "done" : "";
    li.textContent = (done ? "✅ " : "⬜ ") + objective.label;
    list.appendChild(li);
  }
  const strip = document.getElementById("inventoryStrip");
  strip.innerHTML = "";
  document.getElementById("inventoryCount").textContent =
    "(" + state.inventory.length + " items)";
  for (let slot = 0; slot < 5; slot++) {
    const item = state.inventory[slot];
    const div = document.createElement("div");
    div.className = "inventorySlot" + (item ? " filled" : "") +
      (item && state.selected === item ? " selected" : "");
    if (item) {
      div.innerHTML = '<div class="inventoryIcon">' + ITEM_CATALOGUE[item].icon +
        "</div><div>" + ITEM_CATALOGUE[item].name + "</div>";
      div.title = "Use the " + ITEM_CATALOGUE[item].name;
      div.onclick = () => {
        state.selected = state.selected === item ? null : item;
        document.getElementById("inventoryHint").textContent = state.selected
          ? "Using: " + ITEM_CATALOGUE[item].icon + " " + ITEM_CATALOGUE[item].name +
            " — now click where it belongs."
          : "Click an item, then click where to use it.";
        refreshHud();
      };
    } else {
      div.textContent = "· empty ·";
    }
    strip.appendChild(div);
  }
  document.getElementById("endingBanner").hidden = !state.finished;
}

function hotspotAt(x, y) {
  return SCENES[state.scene].hotspots.find(
    (spot) => x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h);
}

function useHotspotNow(spot) {
  // A selected item that does not belong here gets a story-logic nudge,
  // unless the hotspot interaction itself consumes it.
  const before = state.inventory.slice();
  const result = interactWithHotspot(state, spot.id);
  const consumed = before.some((item) => !state.inventory.includes(item));
  if (state.selected && !consumed && !spot.id.startsWith("to")) {
    showDialogue(wrongItemLine(state.selected));
  } else {
    showDialogue(result);
  }
  state.selected = null;
  document.getElementById("inventoryHint").textContent =
    "Click an item, then click where to use it.";
  refreshHud();
}

canvas.addEventListener("mousemove", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1240 / rect.width);
  const y = (event.clientY - rect.top) * (512 / rect.height);
  const spot = hotspotAt(x, y);
  hoverId = spot ? spot.id : null;
  canvas.style.cursor = spot ? "pointer" : "default";
  if (spot) {
    verbCursor.hidden = false;
    verbCursor.textContent = (state.selected
      ? "Use " + ITEM_CATALOGUE[state.selected].icon + " on: " : "") + spot.verb;
    verbCursor.style.left = Math.min(980, x + 18) + "px";
    verbCursor.style.top = Math.max(6, y - 44) + "px";
  } else {
    verbCursor.hidden = true;
  }
});

canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1240 / rect.width);
  const y = (event.clientY - rect.top) * (512 / rect.height);
  const spot = hotspotAt(x, y);
  if (spot) {
    state.pendingHotspot = spot;
    state.miraTargetX = spot.walkX;
  } else {
    state.pendingHotspot = null;
    state.miraTargetX = Math.max(70, Math.min(1170, x));
  }
});

document.addEventListener("keydown", (event) => {
  const exits = { ArrowRight: ["toMarket", "toLight"], ArrowLeft: ["toHarbor", "toMarket2"] };
  const wanted = exits[event.key];
  if (wanted) {
    const spot = SCENES[state.scene].hotspots.find((s) => wanted.includes(s.id));
    if (spot) { state.pendingHotspot = spot; state.miraTargetX = spot.walkX; }
  }
  if (event.key === "h" || event.key === "H") showHint();
});

function showHint() {
  showDialogue({ speaker: "💡 Hint", line: hintFor(state), choices: [] });
}
document.getElementById("hintButton").onclick = showHint;

function restartGame() {
  state = freshState();
  showDialogue({ speaker: "Keeper Wren", line: OPENING_LINE, choices: [] });
  refreshHud();
}
document.getElementById("restartButton").onclick = restartGame;
document.getElementById("playAgainButton").onclick = restartGame;

// Deterministic screenshot states (?shot=1..4): the busiest honest frame of
// each act, reached by setting the same flags real play would set.
function applyShotPreset(shot) {
  if (shot === "1") {
    state.flags = { metKeeper: true, gotFish: true, gotFlask: true, fedCat: true };
    state.inventory = ["flask", "key"];
    state.miraX = state.miraTargetX = 470;
    showDialogue({
      speaker: "Keeper Wren — she remembers",
      line: "You fed Biscuit and he paid you his brass key — I remember. Now open my crate, love, and take the flask to the market.",
      choices: [
        { id: "askCat", label: "🐱 Biscuit sends his regards" },
        { id: "askMoths", label: "🦋 What stole the light?" },
      ],
    });
  } else if (shot === "2") {
    state.scene = "market";
    state.flags = { metKeeper: true, gotFish: true, gotFlask: true, fedCat: true, crateOpen: true, gotCrank: true };
    state.inventory = ["flask", "crank", "matches"];
    state.miraX = state.miraTargetX = 470;
    showDialogue({
      speaker: "Stall-keeper Rosa",
      line: "Is that my music box's crank, from Keeper Wren's crate? Wind it up, Mira, and my glass lens is yours!",
      choices: [],
    });
  } else if (shot === "3") {
    state.scene = "lighthouse";
    state.flags = {
      metKeeper: true, fedCat: true, crateOpen: true, gotCrank: true,
      musicPlaying: true, gotLens: true, gotFlask: true, gotOil: true,
    };
    state.inventory = ["lens", "oil", "matches"];
    state.miraX = state.miraTargetX = 560;
    showDialogue({
      speaker: "Keeper Wren — she remembers everything",
      line: "Lens from Rosa's song, oil from the market, matches from my crate. Fit, pour, strike — I'll watch the beam remember you.",
      choices: [],
    });
  } else if (shot === "4") {
    state.scene = "lighthouse";
    state.flags = {
      metKeeper: true, fedCat: true, crateOpen: true, gotCrank: true, gotFlask: true, musicPlaying: true,
      gotLens: true, gotOil: true, lensInstalled: true, oilPoured: true, litLantern: true,
    };
    state.inventory = [];
    state.finished = true;
    state.miraX = state.miraTargetX = 560;
    showDialogue({
      speaker: "Keeper Wren",
      line: "WHOOMPH — the beam sweeps the bay! A fed cat, a woken song, a carried light. I remember it all, Mira. So will the sea. ✨",
      choices: [],
    });
  }
  refreshHud();
}

function frame(now) {
  const time = (now - startTime) / 1000;
  // Mira walks toward her target, then uses the pending hotspot on arrival.
  const dx = state.miraTargetX - state.miraX;
  if (Math.abs(dx) > 4) {
    state.facing = dx > 0 ? 1 : -1;
    state.miraX += Math.sign(dx) * Math.min(Math.abs(dx), 7);
    state.walkPhase += 0.32;
  } else if (state.pendingHotspot) {
    const spot = state.pendingHotspot;
    state.pendingHotspot = null;
    useHotspotNow(spot);
  }
  PAINTERS[state.scene](ctx, state, time);
  paintMira(ctx, state.miraX, GROUND_Y, Math.abs(dx) > 4 ? state.walkPhase : 0, state.facing);
  paintHotspotTags(ctx, SCENES[state.scene].hotspots, hoverId, time);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot) applyShotPreset(shot);
else showDialogue({ speaker: "Keeper Wren", line: OPENING_LINE, choices: [] });
refreshHud();
requestAnimationFrame(frame);
