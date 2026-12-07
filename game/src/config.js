// The Last Lantern: layout, hotspots and the words Pip remembers.
// One scene, one canvas (1280x720): a workshop wall above, a dialogue bar
// in the middle, an inventory strip along the bottom.

export const VIEW = { width: 1280, height: 720 };
export const SCENE_BOTTOM = 560; // wall and floor end here
export const DIALOGUE_TOP = 560;
export const DIALOGUE_BOTTOM = 640;
export const INVENTORY_TOP = 640;

// The three hotspots the player can use. Each has a name the cursor shows,
// a rectangle on the canvas, and the verb the game performs on it.
export const HOTSPOTS = [
  {
    id: 'drawer',
    name: 'Workbench drawer',
    rect: { x: 92, y: 428, width: 268, height: 92 },
    ring: { x: 226, y: 474, r: 34 },
  },
  {
    id: 'cabinet',
    name: 'Locked cabinet',
    rect: { x: 1004, y: 268, width: 118, height: 104 },
    ring: { x: 1063, y: 320, r: 34 },
  },
  {
    id: 'hook',
    name: 'Window hook',
    rect: { x: 596, y: 372, width: 88, height: 64 },
    ring: { x: 640, y: 404, r: 30 },
  },
];

// Where Nia stands, and where Pip the moth rests between flutters.
export const NIA = { x: 452, y: 556, scale: 1 };
export const PIP_REST = { x: 742, y: 168 };

// Pip's lines. He remembers what the player has done: each line is chosen
// by the flags in state, so returning to him after a step says something new.
export const LINES = {
  start:
    'Pip: "The harbor lantern is dark, Nia. Tonight is the festival — no light, no boats home."',
  startReply: 'Nia: "Then we mend it. Key first. Check the workbench drawer."',
  drawerLocked: 'Pip: "The drawer sticks. Pull it like you mean it."',
  gotKey:
    'Pip: "A brass key! You always lose it in the drawer. The cabinet keeps my lantern."',
  cabinetLocked:
    'Pip: "Locked tight. The brass key is in the workbench drawer."',
  gotLantern:
    'Pip: "My paper lantern! Hang it on the window hook — the moths will follow the light."',
  drawerEmpty: 'Pip: "Only sawdust and spare wicks left in there now."',
  cabinetEmpty: 'Pip: "The cabinet is open. My lantern is already in your hands."',
  hookEmpty:
    'Pip: "Nothing to hang yet. The cabinet keeps my lantern."',
  won:
    'Pip: "Look — the harbor glows again. You remembered, and so did I."',
  wonReply: 'Nia: "Every light in the harbor is a promise kept."',
};

// Dusk palette for the painted scene.
export const COLORS = {
  wallTop: '#3a2f4d',
  wallBottom: '#241c33',
  floorTop: '#5a3d28',
  floorBottom: '#3a2617',
  skyTop: '#1d2340',
  skyMid: '#7a4a63',
  skyHorizon: '#e8a35c',
  sea: '#2c3a5e',
  seaLight: '#e8a35c',
  wood: '#6b4a2f',
  woodDark: '#4a3120',
  brass: '#d9a441',
  brassLight: '#f2c96b',
  paper: '#f6e8c8',
  scarf: '#c0392b',
  apron: '#7a6a53',
  skin: '#f0c8a0',
  hair: '#2e2019',
  dialogueBg: '#1c1426',
  dialogueLine: '#8a7a5c',
  inventoryBg: '#171021',
  inventorySlot: '#2a1f3a',
  inventorySlotLit: '#4a3560',
  text: '#f6e8c8',
  textDim: '#b8a888',
  ring: '#ffd76a',
};
