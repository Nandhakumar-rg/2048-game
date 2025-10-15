import { TILE_COLORS } from '../utils/constants';

/**
 * Individual tile component
 * Displays a single tile with appropriate styling based on value
 */
const Tile = ({ value, size }) => {
  const getTileColor = (val) => {
    return TILE_COLORS[val] || 'bg-purple-600';
  };

  const getFontSize = (val) => {
    if (val >= 1024) return '1.5rem';
    if (val >= 128) return '1.75rem';
    return '2rem';
  };

  const tileSize = Math.max(60, 320 / size);

  return (
    <div
      className={`${getTileColor(value)} rounded-lg font-bold flex items-center justify-center transition-all duration-150 ${
        value === 0 ? 'text-transparent' : 'text-gray-800'
      }`}
      style={{
        width: `${tileSize}px`,
        height: `${tileSize}px`,
        fontSize: getFontSize(value),
      }}
    >
      {value !== 0 ? value : ''}
    </div>
  );
};

export default Tile;