import Row from './Row';
import { MAX_GUESSES, evaluateGuess } from '../utils/gameLogic';

// Renders the 6 x 5 matrix: submitted rows, the active row, then empty rows.
function GameBoard({ pastGuesses, currentGuess, solutionWord, isShaking, isActive }) {
  const rows = [];

  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      rows.push(
        <Row
          key={i}
          word={pastGuesses[i]}
          evaluation={evaluateGuess(pastGuesses[i], solutionWord)}
        />
      );
    } else if (i === pastGuesses.length && isActive) {
      rows.push(<Row key={i} word={currentGuess} isShaking={isShaking} />);
    } else {
      rows.push(<Row key={i} />);
    }
  }

  return <div className="game-board">{rows}</div>;
}

export default GameBoard;
