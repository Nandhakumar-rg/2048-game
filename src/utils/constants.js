// Game configuration constants
export const DEFAULT_GRID_SIZE = 4;
export const WIN_VALUE = 2048;
export const NEW_TILE_VALUES = [2, 4];
export const NEW_TILE_PROBABILITY = 0.9; 

// Tile colors mapping
export const TILE_COLORS = {
  0: 'bg-gray-200',
  2: 'bg-yellow-100',
  4: 'bg-yellow-200',
  8: 'bg-orange-300',
  16: 'bg-orange-400',
  32: 'bg-orange-500',
  64: 'bg-red-400',
  128: 'bg-red-500',
  256: 'bg-red-600',
  512: 'bg-yellow-500',
  1024: 'bg-yellow-600',
  2048: 'bg-yellow-700',
};

// Game status
export const GAME_STATUS = {
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost',
};

// Movement directions
export const DIRECTIONS = {
  UP: 'up',
  DOWN: 'down',
  LEFT: 'left',
  RIGHT: 'right',
};