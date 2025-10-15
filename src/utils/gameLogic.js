import { rotateBoard } from './boardUtils';
import { DIRECTIONS } from './constants';


export const slideRow = (row) => {
  // Remove zeros (slide tiles left)
  let filtered = row.filter(val => val !== 0);
  let score = 0;
  
  // Merge adjacent equal tiles
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] *= 2;
      score += filtered[i];
      filtered[i + 1] = 0;
    }
  }
  
  // Remove zeros again after merging
  filtered = filtered.filter(val => val !== 0);
  
  // Pad with zeros to maintain row length
  while (filtered.length < row.length) {
    filtered.push(0);
  }
  
  return { row: filtered, score };
};


export const move = (board, direction) => {
  let workingBoard = board.map(row => [...row]);
  let totalScore = 0;
  let rotations = 0;
  
  // Determine how many rotations needed to make direction face left
  switch (direction) {
    case DIRECTIONS.UP:
      rotations = 1;
      break;
    case DIRECTIONS.RIGHT:
      rotations = 2;
      break;
    case DIRECTIONS.DOWN:
      rotations = 3;
      break;
    case DIRECTIONS.LEFT:
    default:
      rotations = 0;
      break;
  }
  
  // Rotate board so desired direction faces left
  for (let i = 0; i < rotations; i++) {
    workingBoard = rotateBoard(workingBoard);
  }
  
  // Slide all rows left and accumulate score
  workingBoard = workingBoard.map(row => {
    const result = slideRow(row);
    totalScore += result.score;
    return result.row;
  });
  
  // Rotate back to original orientation
  const rotationsBack = (4 - rotations) % 4;
  for (let i = 0; i < rotationsBack; i++) {
    workingBoard = rotateBoard(workingBoard);
  }
  
  return { board: workingBoard, score: totalScore };
};


export const processMove = (board, direction) => {
  const result = move(board, direction);
  
  // Check if board actually changed
  const boardChanged = !board.every((row, i) =>
    row.every((cell, j) => cell === result.board[i][j])
  );
  
  return {
    ...result,
    moved: boardChanged
  };
};