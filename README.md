# Wordle Clone (React)

A functional clone of the Wordle word game built with React 19 and Vite.

## Features
- 6 x 5 game grid built from reusable `GameBoard`, `Row` and `Tile` components
- Physical keyboard (`keydown`) and on-screen virtual keyboard input
- A-Z only, max 5 letters per row, Backspace and Enter handling
- Green / yellow / gray tile feedback with correct duplicate-letter handling
- Virtual keyboard keys coloured to match tile feedback
- Win and loss detection; game-over modal reveals the hidden word
- Play Again button to start a new round

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173. For testing, `?word=REACT` forces a specific solution.

## Project structure
```
src/
  App.jsx                 # central state + input handling
  components/
    GameBoard.jsx         # 6 x 5 matrix
    Row.jsx               # one guess row (5 tiles)
    Tile.jsx              # single letter cell
    Keyboard.jsx          # on-screen keyboard
    GameOverModal.jsx     # win / loss modal
  utils/
    gameLogic.js          # evaluateGuess, getKeyStatuses, constants
    words.js              # solution word list
  App.css, index.css      # styles and tile/key state classes
```
