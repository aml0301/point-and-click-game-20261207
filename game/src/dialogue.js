// Pip's memory, as the dialogue bar shows it: the line he is saying now,
// and Nia's reply underneath when she has one. The state already picks the
// line for the moment; this file only shapes it for the renderer.
export function dialogueLines(state) {
  const lines = [{ speaker: '', text: state.line }];
  if (state.reply) lines.push({ speaker: '', text: state.reply });
  return lines;
}

// The one-line hint under the inventory strip: what the player can do next.
export function hintFor(state) {
  if (state.won) return 'The harbor glows again — press R to mend it once more.';
  if (!state.hasKey) return 'Click a glowing hotspot — or press Tab, then Enter.';
  if (!state.hasLantern) return 'The brass key fits the cabinet lock.';
  return 'Hang the paper lantern on the window hook.';
}
