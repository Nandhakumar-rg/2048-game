import { useState, useCallback } from 'react';
import { initializeBoard, addRandomTile, canMove, hasWon } from '../utils/boardUtils';
import { processMove } from '../utils/gameLogic';
import { DEFAULT_GRID_SIZE, WIN_VALUE, GAME_STATUS } from '../utils/constants';

/**
 * Custom hook to manage game state
 * Encapsulates all game logic and state management
 */
export const useGameState = () => {
  const [board, setBoard] = useState(() => initializeBoard(DEFAULT_GRID_SIZE));
  const [score, setScore] = useState(0);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.PLAYING);
  const [gridSize, setGridSize] = useState(DEFAULT_GRID_SIZE);
  const [hasShownWin, setHasShownWin] = useState(false);

 
  const handleMove = useCallback((direction) => {
    if (gameStatus === GAME_STATUS.LOST) return;
    
    const result = processMove(board, direction);
    
    
    if (result.moved) {
      const newBoard = addRandomTile(result.board);
      setBoard(newBoard);
      setScore(prev => prev + result.score);
      
      
      if (!hasShownWin && hasWon(newBoard, WIN_VALUE)) {
        setGameStatus(GAME_STATUS.WON);
        setHasShownWin(true);
      }
      
      
      if (!canMove(newBoard)) {
        setGameStatus(GAME_STATUS.LOST);
      }
    }
  }, [board, gameStatus, hasShownWin]);

  
  const restartGame = useCallback(() => {
    setBoard(initializeBoard(gridSize));
    setScore(0);
    setGameStatus(GAME_STATUS.PLAYING);
    setHasShownWin(false);
  }, [gridSize]);

 
  const changeBoardSize = useCallback((size) => {
    setGridSize(size);
    setBoard(initializeBoard(size));
    setScore(0);
    setGameStatus(GAME_STATUS.PLAYING);
    setHasShownWin(false);
  }, []);

  
  const continueAfterWin = useCallback(() => {
    setGameStatus(GAME_STATUS.PLAYING);
  }, []);

  return {
    board,
    score,
    gameStatus,
    gridSize,
    handleMove,
    restartGame,
    changeBoardSize,
    continueAfterWin,
  };
};