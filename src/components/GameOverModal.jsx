import { GAME_STATUS, WIN_VALUE } from '../utils/constants';

/**
 * Game over/win modal component
 * Shows when game ends (win or lose)
 */
const GameOverModal = ({ gameStatus, score, onRestart, onContinue }) => {
  if (gameStatus === GAME_STATUS.PLAYING) return null;

  const isWon = gameStatus === GAME_STATUS.WON;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 text-center max-w-md">
        <h2 className="text-4xl font-bold mb-4">
          {isWon ? '🎉 You Won!' : '😢 Game Over'}
        </h2>
        <p className="text-2xl mb-2">Final Score: {score}</p>
        {isWon && <p className="text-gray-600 mb-6">You reached {WIN_VALUE}!</p>}
        {!isWon && <p className="text-gray-600 mb-6">No more moves possible</p>}
        
        <div className="flex gap-4 justify-center">
          {isWon && (
            <button
              onClick={onContinue}
              className="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition text-lg"
            >
              Keep Playing
            </button>
          )}
          <button
            onClick={onRestart}
            className="px-8 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-lg"
          >
            New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;