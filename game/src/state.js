// Game state for The Last Lantern: what the player carries, what is open,
// and which line Pip is saying. A fresh state is the opening scene.
import { LINES } from './config.js';

// Reset a state object in place, so input handlers that already hold it
// keep working after the player starts again.
export function resetState(state) {
  const fresh = freshState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

export function freshState() {
  return {
    hasKey: false,
    hasLantern: false,
    cabinetOpen: false,
    lanternHung: false,
    won: false,
    line: LINES.start,
    reply: LINES.startReply,
    // The hotspot the keyboard is pointing at (-1 = none yet).
    focusIndex: -1,
    // The hotspot the mouse is over right now (-1 = none).
    hoverIndex: -1,
    muted: false,
  };
}

// The two inventory objects, in the order their slots show them. A slot is
// filled only once its object is carried; the strip always shows both slots.
export function inventoryOf(state) {
  return [
    { id: 'key', name: 'Brass key', held: state.hasKey },
    { id: 'lantern', name: 'Paper lantern', held: state.hasLantern },
  ];
}

// Use a hotspot. Returns the sound to play: 'blip' for a plain look,
// 'jingle' for taking the key, 'clunk' for the cabinet, 'chime' for the
// lantern going up, 'win' for the ending.
export function useHotspot(state, id) {
  if (state.won) return 'blip';
  if (id === 'drawer') {
    if (!state.hasKey) {
      state.hasKey = true;
      state.line = LINES.gotKey;
      state.reply = '';
      return 'jingle';
    }
    state.line = LINES.drawerEmpty;
    state.reply = '';
    return 'blip';
  }
  if (id === 'cabinet') {
    if (!state.hasKey) {
      state.line = LINES.cabinetLocked;
      state.reply = '';
      return 'blip';
    }
    if (!state.hasLantern) {
      state.hasLantern = true;
      state.cabinetOpen = true;
      state.line = LINES.gotLantern;
      state.reply = '';
      return 'clunk';
    }
    state.line = LINES.cabinetEmpty;
    state.reply = '';
    return 'blip';
  }
  // The window hook.
  if (!state.hasLantern) {
    state.line = LINES.hookEmpty;
    state.reply = '';
    return 'blip';
  }
  if (!state.lanternHung) {
    state.lanternHung = true;
    state.won = true;
    state.line = LINES.won;
    state.reply = LINES.wonReply;
    return 'win';
  }
  return 'blip';
}
