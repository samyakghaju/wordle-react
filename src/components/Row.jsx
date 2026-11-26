import Tile from './Tile';
import { WORD_LENGTH } from '../utils/gameLogic';

// One guess attempt: always renders exactly 5 tiles.
// `evaluation` is only passed for submitted rows.
function Row({ word = '', evaluation = null, isShaking = false }) {
  const letters = word.padEnd(WORD_LENGTH, ' ').split('');

  return (
    <div className={`row ${isShaking ? 'shake' : ''}`}>
      {letters.map((char, i) => {
        const letter = char.trim();
        let status = letter ? 'pending' : 'empty';
        if (evaluation) status = evaluation[i];
        return <Tile key={i} letter={letter} status={status} position={i} />;
      })}
    </div>
  );
}

export default Row;
