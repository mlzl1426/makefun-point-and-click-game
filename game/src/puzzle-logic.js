// Puzzle logic: every solution follows the story, never random combining.
// Chain: fish -> cat's key -> crate's crank -> music box's lens, plus
// flask -> oil, then lens + oil + matches relight the Memory Lantern.
// Keeper Wren's dialogue reads the flags, so she remembers what Mira did.

export function freshState() {
  return {
    scene: "harbor",
    inventory: [],
    selected: null,
    flags: {},
    miraX: 470, miraTargetX: 470, facing: 1, walkPhase: 0,
    pendingHotspot: null, solved: 0, finished: false,
  };
}

function give(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}
function take(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selected === item) state.selected = null;
}
function say(speaker, line, choices) {
  return { speaker, line, choices: choices || [] };
}

export function keeperChoices(state) {
  const f = state.flags;
  const choices = [{ id: "askMoths", label: "🦋 What stole the light?" }];
  if (f.fedCat) choices.push({ id: "askCat", label: "🐱 Biscuit sends his regards" });
  if (f.musicPlaying) choices.push({ id: "askMusic", label: "🎵 The music box sings again" });
  if (f.gotLens && !f.litLantern) choices.push({ id: "askReady", label: "🪔 I have the lens!" });
  choices.push({ id: "askBye", label: "➡️ Back to work" });
  return choices;
}

export function keeperAnswer(state, choiceId) {
  const f = state.flags;
  if (choiceId === "askMoths")
    return say("Keeper Wren",
      "Fog-moths, love. They nest in the market cat's cushion and hoard shiny things — keys, lenses, light itself. " +
      "Feed Biscuit and he'll trade. He always remembers a kindness. So do I.");
  if (choiceId === "askCat")
    return say("Keeper Wren",
      "Ha! I remember when Biscuit stole my brass key last spring. You fed him a silver fish and he paid you back — " +
      "that cat keeps better accounts than the harbourmaster.");
  if (choiceId === "askMusic")
    return say("Keeper Wren",
      "I heard it from the cliff path! You wound the old music box with the crate's crank, and the stall-keeper " +
      "gave you her glass lens. The whole market hummed along. I remember every note.");
  if (choiceId === "askReady")
    return say("Keeper Wren",
      "Lens in hand, oil in flask, matches dry — I remember this part. Fit the lens, pour the oil, " +
      "then strike the match at the lighthouse. I'll meet you there.");
  return say("Keeper Wren",
    f.litLantern
      ? "Look at that beam, Mira. I remember the dark, and I remember who ended it."
      : "Off you go. Harbor, market, lighthouse — and mind Biscuit, he remembers everything too.");
}

export function interactWithHotspot(state, hotspotId) {
  const f = state.flags;
  const held = (item) => state.inventory.includes(item);

  if (hotspotId === "toMarket" || hotspotId === "toMarket2") {
    state.scene = "market";
    return say("Mira", "The market square, loud with gulls and bargaining. Biscuit is watching me from his cushion.");
  }
  if (hotspotId === "toHarbor") {
    state.scene = "harbor";
    return say("Mira", "Back to the harbor. Keeper Wren is still by the houses, lantern in hand.");
  }
  if (hotspotId === "toLight") {
    state.scene = "lighthouse";
    return say("Mira", "The cliff path climbs to the lighthouse. The lantern room is dark as a pocket.");
  }

  if (hotspotId === "keeper") {
    if (!f.metKeeper) {
      f.metKeeper = true;
      return say("Keeper Wren",
        "You came. I remember you, Mira — you relit my porch lamp in the storm. " +
        "The fog-moths drank the Memory Lantern dry. It needs a lens, lamp oil, and a brave match.",
        keeperChoices(state));
    }
    const memories = [];
    if (f.fedCat) memories.push("you fed Biscuit");
    if (f.crateOpen) memories.push("you opened my old crate");
    if (f.musicPlaying) memories.push("you woke the music box");
    if (f.gotOil) memories.push("your flask smells of lamp oil");
    return say("Keeper Wren",
      memories.length
        ? "I remember: " + memories.join(", ") + ". The lantern remembers kindnesses too — that's its fuel."
        : "Start at the fishing boat, love. And take the empty flask by my crate.",
      keeperChoices(state));
  }

  if (hotspotId === "boat") {
    if (!f.gotFish && !f.fedCat) {
      f.gotFish = true; give(state, "fish");
      return say("Mira", "A silver fish, still shining in the crate. Biscuit the market cat would trade his whiskers for this. 🐟 +1");
    }
    return say("Mira", "Nets, rope, and the smell of salt. The boat has given what it can.");
  }

  if (hotspotId === "crate") {
    if (!f.gotFlask) {
      f.gotFlask = true; give(state, "flask");
      return say("Mira", "An empty oil flask beside the crate — Keeper Wren leaves it here for lantern work. The crate itself is padlocked. 🫙 +1");
    }
    if (f.crateOpen)
      return say("Mira", "The open crate smells of cedar. The crank and matches are already in my satchel.");
    if (held("key")) {
      take(state, "key"); f.crateOpen = true; f.gotCrank = true;
      give(state, "crank"); give(state, "matches");
      return say("Mira", "Biscuit's brass key turns with a happy click! Inside: a crank handle and dry matches, wrapped in oilcloth. ⚙️🔥 +2");
    }
    return say("Mira", "Padlocked tight. A cat-sized keyhole… Biscuit has been guarding something brass at the market.");
  }

  if (hotspotId === "cat") {
    if (f.fedCat)
      return say("Biscuit the cat", "Purrrr. Biscuit remembers the fish. He head-butts Mira's boot and goes back to sleep.");
    if (held("fish")) {
      take(state, "fish"); f.fedCat = true; give(state, "key");
      return say("Biscuit the cat",
        "Biscuit trades like a merchant prince: one silver fish in, one brass key out. He'd been sleeping on it. 🗝️ +1");
    }
    return say("Biscuit the cat", "Biscuit stares at Mira, then at the brass key under his paws, then back. A fish would settle this.");
  }

  if (hotspotId === "music") {
    if (f.gotLens)
      return say("Stall-keeper Rosa", "The music box plays on. Rosa waves: “Take the lens, hero — the harbor needs it more than my stall.”");
    if (held("crank")) {
      take(state, "crank"); f.musicPlaying = true; f.gotLens = true; give(state, "lens");
      return say("Stall-keeper Rosa",
        "The crate's crank fits! The music box wakes, the square dances, and Rosa presses her glass lens into Mira's hand. “For the lantern.” 🎵🔍 +1");
    }
    return say("Stall-keeper Rosa",
      "“My music box lost its crank years ago,” Rosa sighs. “Wind it up and my spare glass lens is yours. Keeper Wren stored a crank somewhere…”");
  }

  if (hotspotId === "barrel") {
    if (f.gotOil)
      return say("Mira", "The flask is full of golden lamp oil. No need to gild the lily — or the lantern.");
    if (held("flask")) {
      take(state, "flask"); f.gotOil = true; give(state, "oil");
      return say("Mira", "Glug, glug. The empty flask fills with lamp oil from the market barrel. 🛢️ +1");
    }
    return say("Mira", "A whole barrel of lamp oil, and nothing to carry it in. Keeper Wren's empty flask is by her crate at the harbor.");
  }

  if (hotspotId === "toolbox") {
    if (!f.toolboxOpen) {
      f.toolboxOpen = true;
      if (!held("matches")) give(state, "matches");
      return say("Mira", "Keeper Wren's toolbox: gloves, a screwdriver, and spare dry matches — she really does remember everything. 🔥");
    }
    return say("Mira", "Gloves and tools, neatly kept. Wren would know if I borrowed anything. She always knows.");
  }

  if (hotspotId === "bell") {
    return say("Mira", f.litLantern
      ? "Ding! The fog bell answers the beam. Somewhere below, a ship's horn thanks us."
      : "Ding… The fog bell sounds lonely without the light. Ring it again when the lantern burns.");
  }

  if (hotspotId === "lantern") {
    if (f.litLantern)
      return say("Keeper Wren", "There it is — the Memory Lantern, remembering every kindness at once. Ships will find their way home tonight.");
    if (!f.lensInstalled) {
      if (held("lens")) {
        take(state, "lens"); f.lensInstalled = true;
        return say("Mira", "Rosa's glass lens clicks into the lantern frame. Now it needs fuel: lamp oil from the market barrel.");
      }
      return say("Mira", "The lantern's lens is gone — the fog-moths hoarded it. Rosa at the market has a spare, if her music box ever sings again.");
    }
    if (!f.oilPoured) {
      if (held("oil")) {
        take(state, "oil"); f.oilPoured = true;
        return say("Mira", "Golden oil pours into the reservoir. One dry match and the harbor remembers the light.");
      }
      return say("Mira", "Lens fitted, reservoir dry. Fill Keeper Wren's flask at the market oil barrel.");
    }
    if (held("matches")) {
      take(state, "matches"); f.litLantern = true; state.finished = true;
      return say("Keeper Wren",
        "Strike… WHOOMPH. The beam sweeps the bay! You fed a cat, woke a song, and carried the light home. I remember it all, Mira. So will the sea. ✨");
    }
    return say("Mira", "Lens in, oil poured — I just need a dry match. The crate had some; Wren's toolbox too.");
  }

  return say("Mira", "Nothing to do there but admire the paintwork.");
}

export function wrongItemLine(item) {
  const lines = {
    fish: "The fish is for someone with whiskers and a brass key.",
    flask: "The empty flask wants the market's oil barrel.",
    oil: "Lamp oil belongs in the lantern reservoir, up the cliff.",
    key: "This key smells of cat cushion and harbour crate.",
    crank: "A crank wants something silent that used to sing.",
    lens: "The lens belongs in the lantern room, high above the bay.",
    matches: "Save the matches for a lantern that's ready to burn.",
  };
  return say("Mira", lines[item] || "That doesn't belong there — think about the story.");
}

export function hintFor(state) {
  const f = state.flags;
  if (!f.metKeeper) return "Talk to Keeper Wren at the harbor — she remembers how this works.";
  if (!f.fedCat) return "Take a silver fish from the fishing boat, then trade it to Biscuit at the market.";
  if (!f.crateOpen) return "Biscuit's brass key opens the harbour crate. Take the empty flask beside it too.";
  if (!f.gotLens) return "Wind Rosa's music box with the crate's crank — she'll trade her glass lens.";
  if (!f.gotOil) return "Fill the empty flask at the market lamp-oil barrel.";
  if (!f.litLantern) return "At the lighthouse: fit the lens, pour the oil, strike a match.";
  return "The lantern burns. Play again and choose different dialogue — Wren remembers.";
}

export function countSolved(state) {
  const f = state.flags;
  return [f.metKeeper, f.fedCat, f.crateOpen, f.gotLens, f.gotOil, f.litLantern]
    .filter(Boolean).length;
}
