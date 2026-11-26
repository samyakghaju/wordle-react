import { useState, useEffect, useCallback, useMemo } from 'react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import GameOverModal from './components/GameOverModal';
import { getSolutionWord } from './utils/words';
import {
  WORD_LENGTH,
  MAX_GUESSES,
  GAME_STATUS,
  getKeyStatuses,
} from './utils/gameLogic';
import './App.css';

function App() {
  // ---- Centralised game state ----
  const [solutionWord, setSolutionWord] = useState(() => getSolutionWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.IN_PROGRESS);
  const [message, setMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  // Keyboard colours are derived data, recomputed only when guesses change.
  const keyStatuses = useMemo(
    () => getKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const showMessage = (text) => {
    setMessage(text);
    setIsShaking(true);
  };

  const submitGuess = useCallback(() => {
    if (currentGuess.length < WORD_LENGTH) {
      showMessage('Not enough letters');
      return;
    }
    const updated = [...pastGuesses, currentGuess];
    setPastGuesses(updated);
    setCurrentGuess('');

    if (currentGuess === solutionWord) {
      setGameStatus(GAME_STATUS.WON);
    } else if (updated.length === MAX_GUESSES) {
      setGameStatus(GAME_STATUS.LOST);
    }
  }, [currentGuess, pastGuesses, solutionWord]);

  // Single entry point for BOTH physical and virtual keyboard input.
  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== GAME_STATUS.IN_PROGRESS) return; // halt input

      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((prev) =>
          prev.length < WORD_LENGTH ? prev + key : prev
        );
      }
    },
    [gameStatus, submitGuess]
  );

  // Physical keyboard listener. The cleanup removes the old listener each
  // time handleKey changes, so there is never more than one attached.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') handleKey('ENTER');
      else if (event.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(event.key)) handleKey(event.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  // Clear the warning toast and shake animation after a short delay.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage('');
      setIsShaking(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [message]);

  const restartGame = () => {
    setSolutionWord(getSolutionWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus(GAME_STATUS.IN_PROGRESS);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Wordle</h1>
        <p className="subtitle">React Clone</p>
      </header>

      {message && <div className="toast">{message}</div>}

      <main className="main">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
          isShaking={isShaking}
          isActive={gameStatus === GAME_STATUS.IN_PROGRESS}
        />
        <Keyboard onKeyPress={handleKey} keyStatuses={keyStatuses} />
      </main>

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        attempts={pastGuesses.length}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
