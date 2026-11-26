// Pool of possible hidden solution words (all exactly 5 letters, uppercase).
export const SOLUTION_WORDS = [
  'REACT', 'STATE', 'HOOKS', 'CLONE', 'GAMES', 'PIXEL', 'LOGIC', 'BOARD',
  'GUESS', 'WORDS', 'TILES', 'CRANE', 'SLATE', 'PLANT', 'BRAVE', 'CHAIR',
  'FLAME', 'GRAPE', 'HOUSE', 'LIGHT', 'MONEY', 'NORTH', 'OCEAN', 'PRIDE',
  'QUEEN', 'RIVER', 'STONE', 'TRAIN', 'UNITY', 'VOICE', 'WATER', 'YOUTH',
  'APPLE', 'BREAD', 'CLOUD', 'DREAM', 'EARTH', 'FROST', 'GHOST', 'HEART',
];

// Picks a random solution word. A ?word=XXXXX URL parameter can override it
// for testing and demonstration purposes only.
export function getSolutionWord() {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get('word');
  if (forced && /^[a-zA-Z]{5}$/.test(forced)) return forced.toUpperCase();
  return SOLUTION_WORDS[Math.floor(Math.random() * SOLUTION_WORDS.length)];
}
