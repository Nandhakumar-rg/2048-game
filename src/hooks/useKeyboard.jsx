import { useEffect } from 'react';
import { DIRECTIONS } from '../utils/constants';

/**
 * Custom hook to handle keyboard input
 * Callback function when arrow key is pressed
 */
export const useKeyboard = (onMove) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      
      const keyMap = {
        'ArrowUp': DIRECTIONS.UP,
        'ArrowDown': DIRECTIONS.DOWN,
        'ArrowLeft': DIRECTIONS.LEFT,
        'ArrowRight': DIRECTIONS.RIGHT,
      };

      const direction = keyMap[e.key];
      
      if (direction) {
        e.preventDefault(); 
        onMove(direction);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onMove]);
};