import { NEW_TILE_PROBABILITY } from './constants';

/**
 * Creates an empty board with the specified size
 * The size of the board (size x size)
 * Empty board filled with zeros
 */
export const createEmptyBoard = (size) => {
  return Array(size).fill(null).map(() => Array(size).fill(0));
};


export const addRandomTile = (board) => {
  const emptyPositions = [];
  
  
  board.forEach((row, i) => {
    row.forEach((cell, j) => {
      if (cell === 0) {
        emptyPositions.push([i, j]);
      }
    });
  });
  
  if (emptyPositions.length === 0) return board;
  
  
  const [i, j] = emptyPositions[Math.floor(Math.random() * emptyPositions.length)];
  
  
  const newBoard = board.map(row => [...row]);
  newBoard[i][j] = Math.random() < NEW_TILE_PROBABILITY ? 2 : 4;
  
  return newBoard;
};


export const initializeBoard = (size) => {
  let board = createEmptyBoard(size);
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
};


export const rotateBoard = (board) => {
  const size = board.length;
  const rotated = createEmptyBoard(size);
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      rotated[j][size - 1 - i] = board[i][j];
    }
  }
  
  return rotated;
};


export const boardsEqual = (board1, board2) => {
  return board1.every((row, i) =>
    row.every((cell, j) => cell === board2[i][j])
  );
};


export const canMove = (board) => {
  const size = board.length;
  
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (board[i][j] === 0) return true;
    }
  }
  
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size - 1; j++) {
      if (board[i][j] === board[i][j + 1]) return true;
    }
  }
  
  
  for (let i = 0; i < size - 1; i++) {
    for (let j = 0; j < size; j++) {
      if (board[i][j] === board[i + 1][j]) return true;
    }
  }
  
  return false;
};


export const hasWon = (board, winValue = 2048) => {
  return board.some(row => row.some(cell => cell >= winValue));
};