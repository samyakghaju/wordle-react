export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const GAME_STATUS = {
  IN_PROGRESS: 'IN_PROGRESS',
  WON: 'WON',
  LOST: 'LOST',
};

/**
 * Compares a guess with the solution and returns one status per letter:
 * 'correct' (green), 'present' (yellow) or 'absent' (gray).
 *
 * Two passes are used so that repeated letters are scored correctly:
 * pass 1 marks exact matches and removes them from the pool of letters,
 * pass 2 marks a letter as 'present' only while unused copies remain.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill('absent');
  const remaining = {};

  // Pass 1: exact matches (green)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  // Pass 2: right letter, wrong slot (yellow)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    const letter = guess[i];
    if (remaining[letter] > 0) {
      result[i] = 'present';
      remaining[letter] -= 1;
    }
  }

  return result;
}

const PRIORITY = { absent: 1, present: 2, correct: 3 };

/**
 * Builds a map of letter -> best status seen so far, used to colour
 * the on-screen keyboard. A green key never gets downgraded to yellow.
 */
export function getKeyStatuses(pastGuesses, solution) {
  const statuses = {};
  pastGuesses.forEach((guess) => {
    const evaluation = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, i) => {
      const next = evaluation[i];
      const current = statuses[letter];
      if (!current || PRIORITY[next] > PRIORITY[current]) {
        statuses[letter] = next;
      }
    });
  });
  return statuses;
}
