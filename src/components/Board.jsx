import Tile from './Tile';

/**
 * Game board component
 * Renders the grid of tiles
 */
const Board = ({ board, gridSize }) => {
  return (
    <div
      className="bg-gray-300 p-4 rounded-lg mx-auto"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        gap: '12px',
        width: 'fit-content',
      }}
    >
      {board.map((row, i) =>
        row.map((cell, j) => (
          <Tile key={`${i}-${j}`} value={cell} size={gridSize} />
        ))
      )}
    </div>
  );
};

export default Board;