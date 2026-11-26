const KEY_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

// On-screen virtual keyboard. Each key is coloured from keyStatuses
// so the player can see which letters are used up or still available.
function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.map((key) => {
            const status = keyStatuses[key] || '';
            const wide = key.length > 1 ? 'wide' : '';
            return (
              <button
                key={key}
                type="button"
                className={`key ${status} ${wide}`}
                data-key={key}
                onClick={() => onKeyPress(key)}
              >
                {key === 'BACKSPACE' ? '⌫' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
