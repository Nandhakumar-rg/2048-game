
/**
 * Game controls component
 * Displays score, board size selector, and restart button
 */
const GameControls = ({ score, gridSize, onRestart, onBoardSizeChange }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div className="bg-gray-800 text-white px-6 py-3 rounded-lg">
        <div className="text-sm opacity-80">Score</div>
        <div className="text-2xl font-bold">{score}</div>
      </div>

      <div className="flex gap-2">
        <select
          value={gridSize}
          onChange={(e) => onBoardSizeChange(Number(e.target.value))}
          className="px-4 py-2 bg-gray-200 rounded-lg font-semibold cursor-pointer hover:bg-gray-300"
        >
          <option value={3}>3x3</option>
          <option value={4}>4x4</option>
          <option value={5}>5x5</option>
          <option value={6}>6x6</option>
        </select>

        <button
          onClick={onRestart}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition"
        >
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameControls;