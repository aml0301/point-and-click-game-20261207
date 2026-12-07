// The painted scene of The Last Lantern, drawn on one canvas with no image
// files at all: the dusk harbor through the window, Nia's workshop, Pip the
// moth, the three hotspots, the dialogue bar and the inventory strip.
import {
  COLORS, DIALOGUE_BOTTOM, DIALOGUE_TOP, HOTSPOTS, INVENTORY_TOP,
  NIA, PIP_REST, SCENE_BOTTOM, VIEW,
} from './config.js';
import { dialogueLines, hintFor } from './dialogue.js';
import { inventoryOf } from './state.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// The arched window's opening: straight sides up to y=230, then a
// semicircle over the top (apex y=60). Everything the harbor shows is
// clipped to this shape; the frame is stroked around it.
function windowPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(470, 360);
  ctx.lineTo(470, 230);
  ctx.arc(640, 230, 170, Math.PI, 0);
  ctx.lineTo(810, 360);
  ctx.closePath();
}

// ---- the harbor outside the window ----

function drawHarbor(ctx, state, t) {
  ctx.save();
  windowPath(ctx);
  ctx.clip();
  // Dusk sky: indigo down to amber at the horizon.
  const sky = ctx.createLinearGradient(0, 60, 0, 330);
  sky.addColorStop(0, COLORS.skyTop);
  sky.addColorStop(0.55, COLORS.skyMid);
  sky.addColorStop(1, COLORS.skyHorizon);
  ctx.fillStyle = sky;
  ctx.fillRect(470, 60, 340, 300);
  // Early stars.
  ctx.fillStyle = 'rgba(246,232,200,0.85)';
  const stars = [[510, 80], [560, 106], [640, 72], [700, 114], [762, 84], [600, 140], [720, 160]];
  for (const [x, y] of stars) ellipse(ctx, x, y, 1.6, 1.6);
  // The sea, with the sun's last light on it.
  ctx.fillStyle = COLORS.sea;
  ctx.fillRect(470, 262, 340, 98);
  ctx.fillStyle = 'rgba(232,163,92,0.55)';
  for (let i = 0; i < 5; i++) {
    const w = 60 - i * 8;
    ctx.fillRect(640 - w / 2, 270 + i * 13, w, 3);
  }
  // Two boats coming home, and the dark lighthouse.
  ctx.fillStyle = '#141021';
  ctx.beginPath();
  ctx.moveTo(512, 280); ctx.lineTo(522, 280); ctx.lineTo(517, 264); ctx.closePath(); ctx.fill();
  ctx.fillRect(508, 280, 22, 5);
  ctx.fillRect(742, 274, 4, 40);
  ctx.beginPath();
  ctx.moveTo(736, 274); ctx.lineTo(754, 274); ctx.lineTo(745, 252); ctx.closePath(); ctx.fill();
  // The lighthouse beam: dark until the lantern is hung, gold after.
  if (state.lanternHung) {
    const beam = ctx.createLinearGradient(745, 262, 800, 212);
    beam.addColorStop(0, 'rgba(255,214,106,0.7)');
    beam.addColorStop(1, 'rgba(255,214,106,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(745, 258); ctx.lineTo(800, 212); ctx.lineTo(800, 272); ctx.closePath(); ctx.fill();
    ctx.fillStyle = COLORS.ring;
    ellipse(ctx, 745, 258, 5, 5);
  } else {
    ctx.fillStyle = '#3a2f4d';
    ellipse(ctx, 745, 258, 4, 4);
  }
  // Fog drifting over the water.
  ctx.fillStyle = 'rgba(246,232,200,0.10)';
  ctx.fillRect(470, 304, 340, 12 + 4 * Math.sin(t * 0.6));
  ctx.fillRect(470, 324, 340, 8);
  ctx.restore();
}

// ---- the workshop ----

function drawWindow(ctx) {
  // Frame stroked around the opening, mullions, and the sill below.
  ctx.strokeStyle = COLORS.wood;
  ctx.lineWidth = 14;
  windowPath(ctx);
  ctx.stroke();
  ctx.fillStyle = COLORS.woodDark;
  ctx.fillRect(636, 64, 8, 296);
  ctx.fillRect(476, 210, 328, 8);
  ctx.fillStyle = COLORS.wood;
  ctx.fillRect(458, 360, 364, 18);
}

function drawWorkbench(ctx, state, t) {
  // Bench top, legs, and the drawer Nia keeps the brass key in.
  ctx.fillStyle = COLORS.wood;
  ctx.fillRect(60, 420, 340, 22);
  ctx.fillRect(76, 442, 18, 118);
  ctx.fillRect(366, 442, 18, 118);
  ctx.fillStyle = COLORS.woodDark;
  ctx.fillRect(92, 448, 256, 92);
  ctx.strokeStyle = '#2e2019';
  ctx.lineWidth = 3;
  ctx.strokeRect(92, 448, 256, 92);
  // Drawer knob, and the key's glint while it is still there.
  ctx.fillStyle = COLORS.brass;
  ellipse(ctx, 220, 494, 9, 9);
  if (!state.hasKey) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(242,201,107,${0.5 + 0.4 * glint})`;
    ctx.beginPath();
    ctx.moveTo(300, 470); ctx.lineTo(318, 470); ctx.lineTo(318, 478); ctx.lineTo(330, 478);
    ctx.lineTo(330, 484); ctx.lineTo(318, 484); ctx.lineTo(318, 492); ctx.lineTo(312, 492);
    ctx.lineTo(312, 478); ctx.lineTo(300, 478); ctx.closePath(); ctx.fill();
    ellipse(ctx, 304, 474, 6, 6);
  }
  // Tools on the bench: a hammer, a jar of wicks, a coiled wick.
  ctx.fillStyle = '#8a6a45';
  ctx.fillRect(120, 396, 10, 26);
  ctx.fillRect(108, 390, 34, 10);
  ctx.fillStyle = '#7a8a99';
  ctx.fillRect(330, 392, 26, 30);
  ctx.strokeStyle = COLORS.brassLight;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(270, 408, 12, 0, Math.PI * 2); ctx.stroke();
  // A painted sign above the bench.
  ctx.fillStyle = '#2e2019';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("NIA'S WORKSHOP", 226, 40);
}

function drawCabinet(ctx, state) {
  // Tall cabinet, two doors, a brass lock while it is shut.
  ctx.fillStyle = COLORS.wood;
  ctx.fillRect(896, 110, 330, 450);
  ctx.fillStyle = COLORS.woodDark;
  ctx.fillRect(912, 126, 298, 418);
  ctx.strokeStyle = '#2e2019';
  ctx.lineWidth = 3;
  ctx.strokeRect(912, 126, 146, 418);
  ctx.strokeRect(1058, 126, 146, 418);
  // Shelves inside, seen when the door stands open.
  if (state.cabinetOpen) {
    ctx.fillStyle = '#1c1426';
    ctx.fillRect(1058, 126, 146, 418);
    ctx.fillStyle = COLORS.wood;
    ctx.fillRect(1066, 220, 130, 8);
    ctx.fillRect(1066, 320, 130, 8);
    // The open door, swung out to the right.
    ctx.fillStyle = COLORS.woodDark;
    ctx.fillRect(1204, 126, 22, 418);
    ctx.strokeStyle = '#2e2019';
    ctx.strokeRect(1204, 126, 22, 418);
  } else {
    // The brass padlock on the closed doors.
    ctx.fillStyle = COLORS.brass;
    roundRect(ctx, 1046, 300, 32, 40, 6); ctx.fill();
    ctx.strokeStyle = COLORS.brassLight;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(1062, 300, 12, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#2e2019';
    ellipse(ctx, 1062, 322, 4, 4);
  }
  // Door handles.
  ctx.fillStyle = COLORS.brass;
  ellipse(ctx, 1044, 340, 5, 8);
  ellipse(ctx, 1076, 340, 5, 8);
}

function drawHookAndLantern(ctx, state, t) {
  // The brass hook under the window sill.
  ctx.strokeStyle = COLORS.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(640, 392, 10, 0.15 * Math.PI, 1.1 * Math.PI);
  ctx.stroke();
  if (!state.lanternHung) return;
  // The paper lantern, lit, hanging from the hook.
  const sway = Math.sin(t * 1.2) * 3;
  const glow = ctx.createRadialGradient(640 + sway, 440, 8, 640 + sway, 440, 120);
  glow.addColorStop(0, 'rgba(255,214,106,0.55)');
  glow.addColorStop(1, 'rgba(255,214,106,0)');
  ctx.fillStyle = glow;
  ellipse(ctx, 640 + sway, 440, 120, 120);
  ctx.strokeStyle = '#8a6a45';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 400); ctx.lineTo(640 + sway, 412); ctx.stroke();
  ctx.fillStyle = COLORS.paper;
  roundRect(ctx, 612 + sway, 412, 56, 66, 14); ctx.fill();
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 2;
  for (const y of [428, 444, 460]) {
    ctx.beginPath(); ctx.moveTo(614 + sway, y); ctx.lineTo(666 + sway, y); ctx.stroke();
  }
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(632 + sway, 408, 16, 6);
  ctx.fillRect(632 + sway, 476, 16, 6);
  // Moths, drawn to the light.
  ctx.fillStyle = 'rgba(246,232,200,0.9)';
  const moths = [[600, 430], [682, 448], [618, 470], [664, 420], [640, 486]];
  for (let i = 0; i < moths.length; i++) {
    const [mx, my] = moths[i];
    const flap = Math.sin(t * 9 + i * 1.7);
    ellipse(ctx, mx + flap * 3, my, 5, 3);
    ellipse(ctx, mx - flap * 3, my - 2, 4, 2.5);
  }
}

function drawNia(ctx, t) {
  const { x } = NIA;
  const breathe = Math.sin(t * 1.4) * 1.5;
  // Dress and apron: a silhouette that reads at a glance.
  ctx.fillStyle = '#3a6b6b';
  ctx.beginPath();
  ctx.moveTo(x - 26, 428);
  ctx.lineTo(x + 26, 428);
  ctx.lineTo(x + 40, 540);
  ctx.lineTo(x - 40, 540);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = COLORS.apron;
  ctx.beginPath();
  ctx.moveTo(x - 20, 436);
  ctx.lineTo(x + 20, 436);
  ctx.lineTo(x + 28, 536);
  ctx.lineTo(x - 28, 536);
  ctx.closePath(); ctx.fill();
  // Arms at her sides.
  ctx.strokeStyle = '#3a6b6b';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 24, 440); ctx.lineTo(x - 34, 500); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 24, 440); ctx.lineTo(x + 34, 500); ctx.stroke();
  // Head, hair bun, and the red scarf she is known by.
  ctx.fillStyle = COLORS.skin;
  ellipse(ctx, x, 396 + breathe, 24, 26);
  ctx.fillStyle = COLORS.hair;
  ellipse(ctx, x, 376 + breathe, 24, 14);
  ellipse(ctx, x, 356 + breathe, 10, 10);
  ctx.fillStyle = COLORS.scarf;
  roundRect(ctx, x - 26, 414 + breathe, 52, 14, 7); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 20, 424 + breathe); ctx.lineTo(x + 44, 448 + breathe); ctx.lineTo(x + 32, 452 + breathe);
  ctx.closePath(); ctx.fill();
  // Face: two eyes and a small smile.
  ctx.fillStyle = '#241c33';
  ellipse(ctx, x - 8, 394 + breathe, 2.4, 3);
  ellipse(ctx, x + 8, 394 + breathe, 2.4, 3);
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, 402 + breathe, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

function drawPip(ctx, state, t) {
  // Pip rests by the window, fluttering; after the lantern is hung he
  // circles it instead.
  let px = PIP_REST.x + Math.sin(t * 2.1) * 10;
  let py = PIP_REST.y + Math.cos(t * 1.7) * 8;
  if (state.lanternHung) {
    px = 640 + Math.sin(t * 2.4) * 74;
    py = 440 + Math.cos(t * 1.9) * 26;
  }
  const flap = Math.sin(t * 10);
  ctx.fillStyle = '#e8d9a8';
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(flap * 0.25);
  ellipse(ctx, -7 * (1 + flap * 0.3), -2, 9, 5);
  ellipse(ctx, 7 * (1 + flap * 0.3), -2, 9, 5);
  ctx.restore();
  ctx.fillStyle = '#5a4632';
  ellipse(ctx, px, py, 4, 8);
  ctx.fillStyle = '#241c33';
  ellipse(ctx, px - 1.6, py - 4, 1.2, 1.2);
  ellipse(ctx, px + 1.6, py - 4, 1.2, 1.2);
  ctx.fillStyle = COLORS.text;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Pip', px, py - 20);
}

// ---- hotspots, dialogue bar, inventory ----

function drawHotspots(ctx, state, t, mouse) {
  HOTSPOTS.forEach((spot, i) => {
    const active = state.hoverIndex === i || state.focusIndex === i;
    const pulse = 0.45 + 0.25 * Math.sin(t * 3 + i * 2);
    ctx.strokeStyle = active ? COLORS.ring : `rgba(255,215,106,${pulse})`;
    ctx.lineWidth = active ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(spot.ring.x, spot.ring.y, spot.ring.r + (active ? 4 : 0), 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = active ? COLORS.ring : `rgba(255,215,106,${0.7 + 0.3 * Math.sin(t * 3 + i)})`;
    ctx.beginPath();
    ctx.moveTo(spot.ring.x, spot.ring.y - 8);
    ctx.lineTo(spot.ring.x + 3, spot.ring.y - 2);
    ctx.lineTo(spot.ring.x + 8, spot.ring.y);
    ctx.lineTo(spot.ring.x + 3, spot.ring.y + 2);
    ctx.lineTo(spot.ring.x, spot.ring.y + 8);
    ctx.lineTo(spot.ring.x - 3, spot.ring.y + 2);
    ctx.lineTo(spot.ring.x - 8, spot.ring.y);
    ctx.lineTo(spot.ring.x - 3, spot.ring.y - 2);
    ctx.closePath(); ctx.fill();
    // The name of the hotspot, beside the cursor while it is over one.
    if (active && mouse && mouse.x > 0) {
      ctx.font = 'bold 15px Georgia, serif';
      const label = spot.name;
      const w = ctx.measureText(label).width + 20;
      let lx = Math.min(mouse.x + 16, VIEW.width - w - 8);
      let ly = Math.max(mouse.y - 34, 8);
      ctx.fillStyle = 'rgba(28,20,38,0.92)';
      roundRect(ctx, lx, ly, w, 26, 6); ctx.fill();
      ctx.fillStyle = COLORS.ring;
      ctx.textAlign = 'left';
      ctx.fillText(label, lx + 10, ly + 18);
    }
  });
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = COLORS.dialogueBg;
  ctx.fillRect(0, DIALOGUE_TOP, VIEW.width, DIALOGUE_BOTTOM - DIALOGUE_TOP);
  ctx.fillStyle = COLORS.dialogueLine;
  ctx.fillRect(0, DIALOGUE_TOP, VIEW.width, 2);
  ctx.fillRect(0, DIALOGUE_BOTTOM - 2, VIEW.width, 2);
  ctx.textAlign = 'left';
  const lines = dialogueLines(state);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = COLORS.text;
  const wrapped = wrapText(ctx, lines[0].text, VIEW.width - 80);
  wrapped.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 40, DIALOGUE_TOP + 30 + i * 26);
  });
  if (lines[1]) {
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillStyle = COLORS.textDim;
    const second = wrapText(ctx, lines[1].text, VIEW.width - 80);
    if (second[0]) ctx.fillText(second[0], 40, DIALOGUE_TOP + 30 + Math.min(wrapped.length, 2) * 26 - 6);
  }
}

function drawKeyIcon(ctx, x, y, size) {
  ctx.strokeStyle = COLORS.brassLight;
  ctx.fillStyle = COLORS.brass;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, size * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + size * 0.24, y);
  ctx.lineTo(x + size * 0.7, y);
  ctx.lineTo(x + size * 0.7, y + size * 0.18);
  ctx.lineTo(x + size * 0.52, y + size * 0.18);
  ctx.lineTo(x + size * 0.52, y + size * 0.3);
  ctx.lineTo(x + size * 0.7, y + size * 0.3);
  ctx.lineTo(x + size * 0.7, y + size * 0.42);
  ctx.lineTo(x + size * 0.24, y + size * 0.42);
  ctx.closePath(); ctx.fill();
}

function drawLanternIcon(ctx, x, y, size) {
  ctx.fillStyle = COLORS.paper;
  roundRect(ctx, x - size * 0.32, y - size * 0.34, size * 0.64, size * 0.68, size * 0.14); ctx.fill();
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 2;
  for (const dy of [-0.12, 0.06, 0.24]) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y + size * dy);
    ctx.lineTo(x + size * 0.3, y + size * dy);
    ctx.stroke();
  }
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - size * 0.14, y - size * 0.42, size * 0.28, size * 0.08);
}

function drawInventory(ctx, state) {
  ctx.fillStyle = COLORS.inventoryBg;
  ctx.fillRect(0, INVENTORY_TOP, VIEW.width, VIEW.height - INVENTORY_TOP);
  ctx.fillStyle = COLORS.textDim;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Inventory', 40, INVENTORY_TOP + 32);
  const items = inventoryOf(state);
  items.forEach((item, i) => {
    const sx = 150 + i * 84;
    const sy = INVENTORY_TOP + 8;
    ctx.fillStyle = item.held ? COLORS.inventorySlotLit : COLORS.inventorySlot;
    roundRect(ctx, sx, sy, 48, 48, 8); ctx.fill();
    ctx.strokeStyle = item.held ? COLORS.ring : '#4a3560';
    ctx.lineWidth = item.held ? 2.5 : 1.5;
    roundRect(ctx, sx, sy, 48, 48, 8); ctx.stroke();
    if (item.held) {
      if (item.id === 'key') drawKeyIcon(ctx, sx + 24, sy + 24, 38);
      else drawLanternIcon(ctx, sx + 24, sy + 24, 38);
    } else {
      ctx.fillStyle = '#4a3560';
      ctx.font = '20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', sx + 24, sy + 32);
    }
    ctx.fillStyle = item.held ? COLORS.text : COLORS.textDim;
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, sx + 24, sy + 64);
  });
  // The hint, on the right of the strip.
  ctx.fillStyle = COLORS.textDim;
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(hintFor(state), VIEW.width - 40, INVENTORY_TOP + 32);
  ctx.textAlign = 'left';
}

function drawWinBanner(ctx) {
  ctx.fillStyle = 'rgba(28,20,38,0.72)';
  ctx.fillRect(0, 80, VIEW.width, 80);
  ctx.fillStyle = COLORS.ring;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The harbor glows again.', VIEW.width / 2, 118);
  ctx.fillStyle = COLORS.textDim;
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('Press R to mend it once more.', VIEW.width / 2, 146);
  ctx.textAlign = 'left';
}

// ---- the whole frame ----

// Render one frame. `t` is seconds; in a staged screenshot it is fixed, so
// the same shot renders the same pixels every time.
export function render(ctx, state, t, mouse) {
  // Wall and floor.
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_BOTTOM);
  wall.addColorStop(0, COLORS.wallTop);
  wall.addColorStop(1, COLORS.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.width, SCENE_BOTTOM);
  const floor = ctx.createLinearGradient(0, 520, 0, SCENE_BOTTOM);
  floor.addColorStop(0, COLORS.floorTop);
  floor.addColorStop(1, COLORS.floorBottom);
  ctx.fillStyle = floor;
  ctx.fillRect(0, 520, VIEW.width, 40);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let x = 0; x < VIEW.width; x += 160) {
    ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x - 20, SCENE_BOTTOM); ctx.stroke();
  }

  drawHarbor(ctx, state, t);
  drawWindow(ctx);
  drawWorkbench(ctx, state, t);
  drawCabinet(ctx, state);
  drawNia(ctx, t);
  drawHookAndLantern(ctx, state, t);
  drawPip(ctx, state, t);
  drawHotspots(ctx, state, t, mouse);
  if (state.won) drawWinBanner(ctx);
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
}
