import { GAME_STATUS } from '../utils/gameLogic';

// Shown when the game ends. On a loss it reveals the hidden solution.
function GameOverModal({ gameStatus, solutionWord, attempts, onRestart }) {
  if (gameStatus === GAME_STATUS.IN_PROGRESS) return null;
  const won = gameStatus === GAME_STATUS.WON;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? 'You Win! 🎉' : 'Game Over'}</h2>
        {won ? (
          <p>
            You found the word in <strong>{attempts}</strong>{' '}
            {attempts === 1 ? 'guess' : 'guesses'}.
          </p>
        ) : (
          <p>You used all 6 guesses. The hidden word was:</p>
        )}
        <div className="solution-reveal">{solutionWord}</div>
        <button type="button" className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default GameOverModal;
