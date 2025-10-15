import React from 'react';
import Board from './components/Board';
import GameControls from './components/GameControls';
import GameOverModal from './components/GameOverModal';
import MovementButtons from './components/MovementButtons';
import { useGameState } from './hooks/useGameState';
import { useKeyboard } from './hooks/useKeyboard';
import './App.css';


function App() {
  const {
    board,
    score,
    gameStatus,
    gridSize,
    handleMove,
    restartGame,
    changeBoardSize,
    continueAfterWin,
  } = useGameState();

  // Setup keyboard controls
  useKeyboard(handleMove);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-gray-800 mb-2">2048</h1>
          <p className="text-gray-600">Join tiles to reach 2048!</p>
        </div>

        {/* Game Container */}
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-4">
          <GameControls
            score={score}
            gridSize={gridSize}
            onRestart={restartGame}
            onBoardSizeChange={changeBoardSize}
            onMove={handleMove}
          />

          <Board board={board} gridSize={gridSize} />

          <MovementButtons onMove={handleMove} />
        </div>

        {/* Game Over/Win Modal */}
        <GameOverModal
          gameStatus={gameStatus}
          score={score}
          onRestart={restartGame}
          onContinue={continueAfterWin}
        />
      </div>
    </div>
  );
}

export default App;