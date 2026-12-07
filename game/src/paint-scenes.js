// Painted backgrounds: dawn harbor (teal and amber), noon market (magenta
// and gold), night lighthouse (indigo). Each scene's props sit exactly on
// its hotspots so what looks usable is usable.
import { paintKeeperWren, paintMarketCat, paintMusicNotes } from "./paint-people.js";

function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1240, 512);
}
function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function paintBunting(ctx, y, colours) {
  ctx.strokeStyle = "rgba(20,20,40,0.55)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(620, y + 74, 1240, y); ctx.stroke();
  for (let i = 0; i < 22; i++) {
    const t = i / 21, x = t * 1240, sag = Math.sin(t * Math.PI) * 56;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath(); ctx.moveTo(x - 17, y + sag); ctx.lineTo(x + 17, y + sag); ctx.lineTo(x, y + sag + 40); ctx.fill();
  }
}

export function paintHarborScene(ctx, state, time) {
  skyGradient(ctx, [[0, "#2e6f8e"], [0.45, "#e8906a"], [0.72, "#ffd76a"], [1, "#f7b267"]]);
  // rising sun and gulls
  const sun = ctx.createRadialGradient(620, 300, 10, 620, 300, 190);
  sun.addColorStop(0, "rgba(255,240,190,0.95)"); sun.addColorStop(1, "rgba(255,240,190,0)");
  ctx.fillStyle = sun; ctx.fillRect(400, 90, 440, 380);
  ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(620, 300, 56, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#173d3a"; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (const [gx, gy] of [[180, 90], [300, 60], [950, 80], [1060, 120]]) {
    const flap = Math.sin(time * 3 + gx) * 7;
    ctx.beginPath(); ctx.moveTo(gx - 20, gy + flap); ctx.quadraticCurveTo(gx, gy - 10, gx, gy);
    ctx.quadraticCurveTo(gx, gy - 10, gx + 20, gy + flap); ctx.stroke();
  }
  // sea with sun path, distant lighthouse silhouette
  ctx.fillStyle = "#1d5f73"; ctx.fillRect(0, 330, 1240, 96);
  ctx.fillStyle = "rgba(255,214,106,0.55)";
  for (let i = 0; i < 9; i++) ctx.fillRect(560 + Math.sin(time * 2 + i) * 26, 340 + i * 10, 120 - i * 8, 5);
  ctx.fillStyle = "#274b63";
  ctx.beginPath(); ctx.moveTo(1080, 332); ctx.lineTo(1112, 170); ctx.lineTo(1144, 332); ctx.fill();
  ctx.fillRect(1100, 140, 26, 34);
  // stone quay
  ctx.fillStyle = "#6b5a4e"; ctx.fillRect(0, 426, 1240, 86);
  ctx.fillStyle = "#7d6a5c"; ctx.fillRect(0, 426, 1240, 14);
  ctx.strokeStyle = "rgba(40,30,20,0.4)"; ctx.lineWidth = 3;
  for (let x = 60; x < 1240; x += 120) { ctx.beginPath(); ctx.moveTo(x, 440); ctx.lineTo(x - 18, 512); ctx.stroke(); }
  // harbour houses left
  for (const [hx, colour] of [[36, "#c95d4e"], [150, "#e0a458"]]) {
    ctx.fillStyle = colour; ctx.fillRect(hx, 250, 104, 178);
    ctx.fillStyle = "#5b2a3a"; ctx.beginPath();
    ctx.moveTo(hx - 12, 252); ctx.lineTo(hx + 52, 196); ctx.lineTo(hx + 116, 252); ctx.fill();
    ctx.fillStyle = "#ffe89a"; ctx.fillRect(hx + 18, 286, 26, 34); ctx.fillRect(hx + 60, 286, 26, 34);
    ctx.fillStyle = "#40260a"; ctx.fillRect(hx + 38, 356, 30, 72);
  }
  paintKeeperWren(ctx, 318, 492, time);
  // fishing boat with mast, sail, crates of fish
  ctx.save(); ctx.translate(645, 428);
  ctx.fillStyle = "#7a3b2e";
  ctx.beginPath(); ctx.moveTo(-150, -36); ctx.lineTo(150, -36); ctx.lineTo(108, 22); ctx.lineTo(-104, 22); ctx.fill();
  ctx.fillStyle = "#a34a38"; ctx.fillRect(-150, -52, 300, 18);
  ctx.strokeStyle = "#40260a"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(-10, -236); ctx.stroke();
  ctx.fillStyle = "#fff7e0";
  ctx.beginPath(); ctx.moveTo(0, -230); ctx.quadraticCurveTo(96, -160, 6, -66); ctx.fill();
  ctx.fillStyle = "#d63c3c"; ctx.beginPath(); ctx.moveTo(-18, -224); ctx.lineTo(-84, -150); ctx.lineTo(-18, -78); ctx.fill();
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-128, -92, 66, 42); ctx.fillRect(52, -92, 66, 42);
  ctx.font = "30px Georgia, serif"; ctx.fillText("🐟🐟", -122, -58); ctx.fillText("🐟", 66, -58);
  ctx.restore();
  // locked crate with padlock (opens with Biscuit's key)
  ctx.save(); ctx.translate(975, 492);
  ctx.fillStyle = state.flags.crateOpen ? "#9a6b3a" : "#8a5a2b";
  ctx.fillRect(-92, -118, 184, 118);
  ctx.strokeStyle = "#5e3c1a"; ctx.lineWidth = 7; ctx.strokeRect(-92, -118, 184, 118);
  ctx.beginPath(); ctx.moveTo(-92, -118); ctx.lineTo(92, 0); ctx.moveTo(92, -118); ctx.lineTo(-92, 0); ctx.stroke();
  if (state.flags.crateOpen) {
    ctx.fillStyle = "#6e4a22"; ctx.fillRect(-92, -152, 184, 36);
    ctx.font = "34px Georgia, serif"; ctx.fillText("⚙️ 🔥", -52, -122);
  } else {
    ctx.fillStyle = "#c9ccd6"; roundedRect(ctx, -24, -78, 48, 44, 8);
    ctx.strokeStyle = "#c9ccd6"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, -78, 20, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = "#40260a"; ctx.beginPath(); ctx.arc(0, -58, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // empty flask waiting by the crates, signpost to market
  if (!state.flags.gotFlask) { ctx.font = "44px Georgia, serif"; ctx.fillText("🫙", 838, 492); }
  ctx.fillStyle = "#5e3c1a"; ctx.fillRect(1168, 330, 12, 162);
  ctx.fillStyle = "#ffd76a"; roundedRect(ctx, 1096, 318, 148, 40, 9);
  ctx.fillStyle = "#40260a"; ctx.font = "bold 24px Georgia, serif"; ctx.fillText("MARKET ➜", 1106, 346);
}

export function paintMarketScene(ctx, state, time) {
  skyGradient(ctx, [[0, "#7ec8e3"], [0.5, "#cdeffd"], [0.78, "#fff3c4"], [1, "#ffe0a3"]]);
  ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(1120, 74, 44, 0, Math.PI * 2); ctx.fill();
  // magenta and gold rooftops
  for (const [hx, wall, roof] of [[20, "#f2d5a0", "#a63d63"], [210, "#f7e3c3", "#7a3b8f"], [830, "#f2d5a0", "#a63d63"], [1020, "#f7e3c3", "#c95d2e"]]) {
    ctx.fillStyle = wall; ctx.fillRect(hx, 190, 190, 238);
    ctx.fillStyle = roof; ctx.beginPath();
    ctx.moveTo(hx - 16, 194); ctx.lineTo(hx + 95, 112); ctx.lineTo(hx + 206, 194); ctx.fill();
    ctx.fillStyle = "#5b7a99"; ctx.fillRect(hx + 26, 240, 40, 52); ctx.fillRect(hx + 122, 240, 40, 52);
    ctx.fillStyle = "#40260a"; ctx.fillRect(hx + 74, 340, 44, 88);
  }
  paintBunting(ctx, 96, ["#d63c6e", "#ffd76a", "#1f8a80", "#7a3b8f"]);
  // cobbled square
  ctx.fillStyle = "#b08968"; ctx.fillRect(0, 428, 1240, 84);
  ctx.fillStyle = "rgba(90,60,30,0.35)";
  for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(30 + i * 48, 452 + (i % 3) * 20, 20, 8, 0, 0, Math.PI * 2); ctx.fill(); }
  // Biscuit on his cushion
  ctx.fillStyle = "#7a3b8f"; ctx.beginPath(); ctx.ellipse(320, 488, 96, 20, 0, 0, Math.PI * 2); ctx.fill();
  paintMarketCat(ctx, 320, 492, time, !state.flags.fedCat);
  ctx.font = "30px Georgia, serif";
  if (!state.flags.fedCat) ctx.fillText("💭🐟", 372, 356);
  // music-box stall: striped awning, big crank music box, lens on a cushion
  ctx.save(); ctx.translate(650, 492);
  ctx.fillStyle = "#6e4a22"; ctx.fillRect(-150, -120, 300, 120);
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-150, -140, 300, 24);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fff7e0" : "#d63c6e";
    ctx.beginPath(); ctx.moveTo(-168 + i * 56, -238); ctx.lineTo(-112 + i * 56, -238);
    ctx.lineTo(-100 + i * 56, -196); ctx.lineTo(-180 + i * 56, -196); ctx.fill();
  }
  ctx.strokeStyle = "#40260a"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-150, -140); ctx.lineTo(-150, -238); ctx.moveTo(150, -140); ctx.lineTo(150, -238); ctx.stroke();
  // the music box itself
  ctx.fillStyle = "#7a3b8f"; roundedRect(ctx, -78, -232, 156, 96, 14);
  ctx.fillStyle = "#ffd76a"; ctx.beginPath(); ctx.arc(0, -184, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#40260a"; ctx.font = "bold 40px Georgia, serif"; ctx.fillText("♪", -13, -170);
  if (state.flags.musicPlaying) paintMusicNotes(ctx, -30, -250, time);
  if (!state.flags.gotLens) { ctx.font = "40px Georgia, serif"; ctx.fillText("🔍", 96, -150); }
  ctx.font = "34px Georgia, serif"; ctx.fillText("🍎🍐🍇", -138, -148);
  ctx.restore();
  // lamp-oil barrel with tap
  ctx.save(); ctx.translate(990, 492);
  ctx.fillStyle = "#5e3c1a"; ctx.beginPath(); ctx.ellipse(0, -172, 74, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-74, -172, 148, 172);
  ctx.fillStyle = "#40260a"; ctx.fillRect(-74, -132, 148, 14); ctx.fillRect(-74, -52, 148, 14);
  ctx.fillStyle = "#ffd76a"; ctx.font = "bold 30px Georgia, serif"; ctx.fillText("OIL", -26, -82);
  ctx.fillStyle = "#c9ccd6"; ctx.fillRect(58, -96, 34, 14); ctx.fillRect(84, -96, 12, 30);
  if (state.flags.gotOil) { ctx.font = "34px Georgia, serif"; ctx.fillText("✓", -12, -196); }
  ctx.restore();
  // exit signs both ways
  ctx.fillStyle = "#ffd76a"; roundedRect(ctx, 14, 318, 118, 40, 9); roundedRect(ctx, 1086, 318, 146, 40, 9);
  ctx.fillStyle = "#40260a"; ctx.font = "bold 23px Georgia, serif";
  ctx.fillText("⬅ HARBOR", 20, 346); ctx.fillText("LIGHT ➜", 1106, 346);
}

export function paintLighthouseScene(ctx, state, time) {
  skyGradient(ctx, [[0, "#141a3d"], [0.55, "#2c3e7a"], [0.82, "#5b4a8a"], [1, "#8a5a7a"]]);
  // stars and moon
  ctx.fillStyle = "#fff7e0";
  for (let i = 0; i < 90; i++) {
    const sx = (i * 137) % 1240, sy = (i * 71) % 300;
    ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(time * 1.6 + i));
    ctx.fillRect(sx, sy, 3, 3);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#f7ead0"; ctx.beginPath(); ctx.arc(150, 88, 40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2c3e7a"; ctx.beginPath(); ctx.arc(172, 76, 34, 0, Math.PI * 2); ctx.fill();
  // sea and cliff
  ctx.fillStyle = "#16294d"; ctx.fillRect(0, 360, 1240, 70);
  ctx.strokeStyle = "rgba(180,220,255,0.5)"; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(40 + i * 180, 384 + (i % 3) * 14); ctx.lineTo(130 + i * 180, 384 + (i % 3) * 14); ctx.stroke(); }
  ctx.fillStyle = "#3d3358"; ctx.beginPath();
  ctx.moveTo(0, 512); ctx.lineTo(0, 448); ctx.quadraticCurveTo(620, 404, 1240, 448); ctx.lineTo(1240, 512); ctx.fill();
  // the lighthouse tower with the Memory Lantern room
  ctx.save(); ctx.translate(640, 492);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? "#e8e3d8" : "#c94a4a";
    const wTop = 64 - i * 5, wBot = 70 - i * 5, yTop = -330 + i * 66;
    ctx.beginPath(); ctx.moveTo(-wBot, yTop + 66); ctx.lineTo(-wTop, yTop);
    ctx.lineTo(wTop, yTop); ctx.lineTo(wBot, yTop + 66); ctx.fill();
  }
  ctx.fillStyle = "#40260a"; roundedRect(ctx, -26, -74, 52, 74, 10);
  ctx.fillStyle = "#ffe89a"; ctx.fillRect(-14, -262, 28, 36); ctx.fillRect(-14, -160, 28, 36);
  // lantern room: glass, lens, flame state
  ctx.fillStyle = "#26355e"; ctx.fillRect(-72, -356, 144, 20);
  const lit = state.flags.litLantern;
  if (lit) {
    const beam = ctx.createLinearGradient(0, -392, 620, -392);
    beam.addColorStop(0, "rgba(255,230,150,0.85)"); beam.addColorStop(1, "rgba(255,230,150,0)");
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(30, -392); ctx.lineTo(620, -470); ctx.lineTo(620, -300); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-30, -392); ctx.lineTo(-620, -460); ctx.lineTo(-620, -310); ctx.fill();
  }
  ctx.fillStyle = lit ? "#ffd76a" : "#9db8cc";
  ctx.beginPath(); ctx.arc(0, -392, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#26355e"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, -392, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, -392); ctx.lineTo(44, -392); ctx.moveTo(0, -436); ctx.lineTo(0, -348); ctx.stroke();
  if (state.flags.lensInstalled) {
    ctx.strokeStyle = "#fff7e0"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, -392, 30, 0, Math.PI * 2); ctx.stroke();
  }
  if (lit) { ctx.font = "40px Georgia, serif"; ctx.fillText("🔥", -20, -378); }
  ctx.fillStyle = "#26355e";
  ctx.beginPath(); ctx.moveTo(-58, -432); ctx.lineTo(0, -486); ctx.lineTo(58, -432); ctx.fill();
  ctx.restore();
  // keeper waits here too once the lantern is ready — she remembers everything
  if (state.flags.gotLens || state.flags.litLantern) paintKeeperWren(ctx, 452, 492, time);
  // toolbox and fog bell
  ctx.save(); ctx.translate(325, 492);
  ctx.fillStyle = "#b03a3a"; roundedRect(ctx, -88, -74, 176, 74, 10);
  ctx.fillStyle = "#7a2626"; ctx.fillRect(-88, -88, 176, 20);
  ctx.strokeStyle = "#40260a"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, -88, 34, Math.PI, 0); ctx.stroke();
  ctx.font = "36px Georgia, serif"; ctx.fillText(state.flags.toolboxOpen ? "🧤🪛" : "🔧", -34, -26);
  ctx.restore();
  ctx.save(); ctx.translate(995, 492);
  ctx.strokeStyle = "#5e3c1a"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(-56, -196); ctx.moveTo(72, 0); ctx.lineTo(56, -196);
  ctx.moveTo(-84, -196); ctx.lineTo(84, -196); ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath(); ctx.moveTo(-46, -96); ctx.quadraticCurveTo(-46, -182, 0, -188);
  ctx.quadraticCurveTo(46, -182, 46, -96); ctx.lineTo(58, -74); ctx.lineTo(-58, -74); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -58, 13, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#ffd76a"; roundedRect(ctx, 14, 318, 122, 40, 9);
  ctx.fillStyle = "#40260a"; ctx.font = "bold 23px Georgia, serif"; ctx.fillText("⬅ MARKET", 20, 346);
}

export function paintHotspotTags(ctx, hotspots, hoverId, time) {
  ctx.font = "bold 21px Georgia, serif";
  for (const spot of hotspots) {
    const label = spot.verb;
    const w = ctx.measureText(label).width + 26;
    const x = Math.max(8, Math.min(1240 - w - 8, spot.x + spot.w / 2 - w / 2));
    const y = spot.tagY !== undefined ? spot.tagY : Math.max(8, spot.y - 14);
    const pulse = hoverId === spot.id ? 1 : 0.82 + Math.sin(time * 3) * 0.1;
    ctx.globalAlpha = pulse;
    ctx.fillStyle = hoverId === spot.id ? "#ffd76a" : "#10182ed9";
    ctx.beginPath(); ctx.roundRect(x, y, w, 36, 18); ctx.fill();
    ctx.strokeStyle = "#ffd76a"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = hoverId === spot.id ? "#40260a" : "#fff7e0";
    ctx.fillText(label, x + 13, y + 25);
    // pulsing ring at the hotspot centre
    ctx.strokeStyle = "#ffd76a"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(spot.x + spot.w / 2, spot.y + spot.h - 18, 13 + Math.sin(time * 4) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
