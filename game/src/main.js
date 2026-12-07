// The Last Lantern, bootstrap: one canvas, one loop, one state.
// A `?shot=` in the address sets a staged scene for screenshots, so the
// same game renders the same pixels every time a shot is taken.
import { VIEW } from './config.js';
import { freshState, resetState, useHotspot } from './state.js';
import { render } from './art.js';
import { attachInput } from './input.js';
import { playSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot') || '';
// In a staged shot the clock is frozen, so moths, glints and pulses never
// drift between two runs of the same shot.
const SHOT_TIME = 1.2;

let state = freshState();
let mouse = { x: -100, y: -100 };

// A read-only handle for play-testing: the page's own state, nothing more.
window.__gameState = state;

// Stage a scene for a screenshot: put the game in the state the shot's name
// promises, and hover the hotspot the shot wants to show off.
function stageShot(name) {
  if (name === 'start') {
    state.hoverIndex = 0;
    mouse = { x: 226, y: 474 };
  } else if (name === 'cover') {
    useHotspot(state, 'drawer');
    useHotspot(state, 'cabinet');
    state.hoverIndex = 2;
    mouse = { x: 640, y: 404 };
  } else if (name === 'cabinet') {
    useHotspot(state, 'drawer');
    useHotspot(state, 'cabinet');
    state.hoverIndex = 1;
    mouse = { x: 1063, y: 320 };
  } else if (name === 'end') {
    useHotspot(state, 'drawer');
    useHotspot(state, 'cabinet');
    useHotspot(state, 'hook');
  }
}

function draw(t) {
  render(ctx, state, t, mouse);
}

if (shot) {
  stageShot(shot);
  draw(SHOT_TIME);
  // The screenshot script waits for this flag before it takes the picture.
  window.__shotReady = true;
} else {
  const input = attachInput(canvas, state, () => draw(performance.now() / 1000), restart);
  mouse = input.mouse();
  canvas.tabIndex = 0;
  canvas.focus();
  (function loop() {
    draw(performance.now() / 1000);
    requestAnimationFrame(loop);
  })();
}

function restart() {
  resetState(state);
  playSound('blip', state.muted);
  draw(performance.now() / 1000);
}
