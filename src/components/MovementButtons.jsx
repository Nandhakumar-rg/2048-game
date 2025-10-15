import { DIRECTIONS } from '../utils/constants';

const MovementButtons = ({ onMove }) => {
  return (
    <div className="mt-6 text-center text-gray-600">
      <p className="mb-2">Use arrow keys or buttons to play</p>
      <div className="flex justify-center gap-2 mb-2">
        <button
          onClick={() => onMove(DIRECTIONS.UP)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
        >
          ↑
        </button>
      </div>
      <div className="flex justify-center gap-2">
        <button
          onClick={() => onMove(DIRECTIONS.LEFT)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
        >
          ←
        </button>
        <button
          onClick={() => onMove(DIRECTIONS.DOWN)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
        >
          ↓
        </button>
        <button
          onClick={() => onMove(DIRECTIONS.RIGHT)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default MovementButtons;