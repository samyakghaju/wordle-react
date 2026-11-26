// A single letter cell. The status prop drives the CSS colour class.
function Tile({ letter = '', status = 'empty', position = 0 }) {
  const filled = letter ? 'filled' : '';
  return (
    <div
      className={`tile ${status} ${filled}`}
      style={{ animationDelay: `${position * 250}ms` }}
      data-status={status}
    >
      {letter}
    </div>
  );
}

export default Tile;
