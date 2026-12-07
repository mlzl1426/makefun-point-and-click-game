// Character painting: Mira (the player), Keeper Wren, the market cat and
// small props. Everyone is drawn from silhouettes so they read at thumbnail size.

export function paintMira(ctx, x, groundY, walkPhase, facing) {
  const bob = Math.abs(Math.sin(walkPhase)) * 5;
  const legSwing = Math.sin(walkPhase) * 16;
  ctx.save();
  ctx.translate(x, groundY - bob);
  ctx.scale(facing, 1);
  // legs and boots
  ctx.strokeStyle = "#26355e"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(legSwing, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-legSwing, -6); ctx.stroke();
  // red coat (her silhouette colour in every scene)
  ctx.fillStyle = "#d63c3c";
  ctx.beginPath();
  ctx.moveTo(-24, -58); ctx.lineTo(-18, -128); ctx.quadraticCurveTo(0, -142, 18, -128);
  ctx.lineTo(26, -58); ctx.quadraticCurveTo(0, -46, -24, -58); ctx.fill();
  // satchel
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-34, -96, 26, 30);
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(-34, -96, 26, 8);
  // arm reaching forward
  ctx.strokeStyle = "#d63c3c"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(12, -118); ctx.lineTo(34, -86 + Math.sin(walkPhase) * 6); ctx.stroke();
  // head, hair bun, teal scarf
  ctx.fillStyle = "#f2c49b"; ctx.beginPath(); ctx.arc(2, -152, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3a2415"; ctx.beginPath(); ctx.arc(-4, -166, 19, Math.PI * 0.9, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.arc(-20, -172, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#173d3a"; ctx.beginPath(); ctx.arc(14, -152, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1f8a80"; ctx.fillRect(-16, -134, 36, 11);
  ctx.beginPath(); ctx.moveTo(-14, -124); ctx.lineTo(-30, -92); ctx.lineTo(-12, -90); ctx.fill();
  ctx.restore();
}

export function paintKeeperWren(ctx, x, groundY, time) {
  const sway = Math.sin(time * 1.4) * 2;
  ctx.save(); ctx.translate(x + sway, groundY);
  // long indigo keeper's coat with brass buttons
  ctx.fillStyle = "#2c3e7a";
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.lineTo(-24, -150); ctx.quadraticCurveTo(0, -166, 24, -150);
  ctx.lineTo(34, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd76a";
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, -128 + i * 30, 4.5, 0, Math.PI * 2); ctx.fill(); }
  // arm holding a small hand-lantern that glows
  ctx.strokeStyle = "#2c3e7a"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(20, -138); ctx.lineTo(52, -96); ctx.stroke();
  const glow = ctx.createRadialGradient(58, -78, 2, 58, -78, 52);
  glow.addColorStop(0, "rgba(255,214,106,0.85)"); glow.addColorStop(1, "rgba(255,214,106,0)");
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(58, -78, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#40260a"; ctx.fillRect(46, -96, 24, 34);
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(51, -90, 14, 20);
  // head, grey braid, keeper's cap
  ctx.fillStyle = "#e8b58c"; ctx.beginPath(); ctx.arc(0, -182, 23, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d9d9e3"; ctx.beginPath(); ctx.arc(-2, -196, 21, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#d9d9e3"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-20, -188); ctx.quadraticCurveTo(-34, -140, -26, -104); ctx.stroke();
  ctx.fillStyle = "#173d3a"; ctx.fillRect(-24, -212, 48, 14); ctx.fillRect(-30, -200, 60, 7);
  ctx.fillStyle = "#173d3a"; ctx.beginPath(); ctx.arc(9, -182, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(8, -168, 8, 0.2, Math.PI * 0.8); ctx.stroke();
  ctx.restore();
}

export function paintMarketCat(ctx, x, groundY, time, hasKey) {
  const tail = Math.sin(time * 2.2) * 10;
  ctx.save(); ctx.translate(x, groundY);
  ctx.fillStyle = "#e8833a";
  ctx.beginPath(); ctx.ellipse(0, -34, 52, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(44, -66, 27, 0, Math.PI * 2); ctx.fill();
  // ears
  ctx.beginPath(); ctx.moveTo(26, -86); ctx.lineTo(30, -112); ctx.lineTo(46, -90); ctx.fill();
  ctx.beginPath(); ctx.moveTo(48, -90); ctx.lineTo(64, -110); ctx.lineTo(68, -84); ctx.fill();
  // stripes
  ctx.strokeStyle = "#b85c1e"; ctx.lineWidth = 6;
  for (let i = -1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(i * 22 - 8, -64); ctx.lineTo(i * 22 - 2, -30); ctx.stroke(); }
  // tail
  ctx.strokeStyle = "#e8833a"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-48, -40); ctx.quadraticCurveTo(-86, -70, -78 + tail, -116); ctx.stroke();
  // face
  ctx.fillStyle = "#173d3a";
  ctx.beginPath(); ctx.arc(36, -68, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(56, -68, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d63c6e"; ctx.beginPath(); ctx.arc(47, -56, 4, 0, Math.PI * 2); ctx.fill();
  if (hasKey) {
    // the brass key Biscuit is guarding, between his paws
    ctx.strokeStyle = "#ffd76a"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(52, -12, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(62, -12); ctx.lineTo(92, -12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(84, -12); ctx.lineTo(84, 0); ctx.moveTo(93, -12); ctx.lineTo(93, 2); ctx.stroke();
  }
  ctx.restore();
}

export function paintMusicNotes(ctx, x, y, time) {
  ctx.fillStyle = "#fff7e0"; ctx.font = "bold 40px Georgia, serif";
  for (let i = 0; i < 5; i++) {
    const rise = ((time * 34 + i * 46) % 150);
    ctx.globalAlpha = 1 - rise / 170;
    ctx.fillText(i % 2 ? "♫" : "♪", x + Math.sin(time * 2 + i * 1.7) * 46 + i * 8, y - rise);
  }
  ctx.globalAlpha = 1;
}
