// Mouse and keyboard for The Last Lantern. The canvas is the whole game:
// a click on a hotspot uses it, Tab walks the hotspots, Enter uses the
// focused one, M mutes, R starts again after the ending.
import { HOTSPOTS, VIEW } from './config.js';
import { useHotspot } from './state.js';
import { playSound } from './audio.js';

function inside(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
}

function hotspotAt(x, y) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    if (inside(HOTSPOTS[i].rect, x, y)) return i;
  }
  return -1;
}

// Canvas pixels from a pointer event (the canvas is shown at its own size).
function toCanvas(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (VIEW.width / box.width),
    y: (event.clientY - box.top) * (VIEW.height / box.height),
  };
}

// Wire the canvas up. `onChange` runs after anything the player does, so the
// renderer can repaint; `onRestart` runs when the player starts again.
export function attachInput(canvas, state, onChange, onRestart) {
  let mouse = { x: -100, y: -100 };

  function activate(index) {
    if (index < 0 || index >= HOTSPOTS.length) return;
    const sound = useHotspot(state, HOTSPOTS[index].id);
    playSound(sound, state.muted);
    onChange();
  }

  canvas.addEventListener('pointermove', (event) => {
    mouse = toCanvas(canvas, event);
    state.hoverIndex = hotspotAt(mouse.x, mouse.y);
    canvas.style.cursor = state.hoverIndex >= 0 ? 'pointer' : 'default';
    onChange();
  });
  canvas.addEventListener('pointerleave', () => {
    state.hoverIndex = -1;
    mouse = { x: -100, y: -100 };
    onChange();
  });
  canvas.addEventListener('pointerdown', (event) => {
    const at = toCanvas(canvas, event);
    const index = hotspotAt(at.x, at.y);
    if (index >= 0) {
      state.focusIndex = index;
      activate(index);
    }
  });
  canvas.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      state.focusIndex = (state.focusIndex + 1) % HOTSPOTS.length;
      state.hoverIndex = state.focusIndex;
      onChange();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (state.focusIndex < 0) state.focusIndex = 0;
      activate(state.focusIndex);
    } else if (event.key === 'm' || event.key === 'M') {
      state.muted = !state.muted;
      onChange();
    } else if ((event.key === 'r' || event.key === 'R') && state.won) {
      onRestart();
    }
  });

  // Where the mouse is now, for the hover label the renderer draws.
  return { mouse: () => mouse };
}
