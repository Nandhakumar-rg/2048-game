# 2048 Game

A functional implementation of the popular 2048 puzzle game built with React, following functional programming principles and modular architecture.

## 🎮 Live Demo

[Coming soon - Will be deployed on Vercel]

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running the Game](#running-the-game)
- [Gameplay Instructions](#gameplay-instructions)
- [Project Structure](#project-structure)
- [Implementation Details](#implementation-details)
- [Functional Programming Principles](#functional-programming-principles)
- [Key Algorithms](#key-algorithms)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Classic 2048 gameplay mechanics**
- **Configurable board size** (3x3, 4x4, 5x5, 6x6)
- **Dual input methods**: Keyboard arrow keys and on-screen buttons
- **Real-time score tracking**
- **Win condition detection** (reaching 2048)
- **Game over detection** when no moves are available
- **Continue playing** after winning
- **Restart functionality**
- **Responsive design** that works on desktop and mobile
- **Clean, modular code architecture**

## 🛠️ Tech Stack

- **React 18** - UI framework
- **JavaScript (ES6+)** - Programming language
- **CSS3 / Tailwind CSS** - Styling
- **Create React App** - Build tooling
- **Git** - Version control

## 📦 Installation

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/2048-game.git
   cd 2048-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🚀 Running the Game

### Development Mode

Start the development server:
```bash
npm start
```

The game will automatically open in your browser at [http://localhost:3000](http://localhost:3000)

### Production Build

Create an optimized production build:
```bash
npm run build
```

The build folder will contain optimized files ready for deployment.

### Run Tests

```bash
npm test
```

## 🎯 Gameplay Instructions

### Objective
Combine tiles with the same number to create a tile with the value **2048**.

### How to Play

1. **Use arrow keys** (↑ ↓ ← →) or click the **direction buttons** to move tiles
2. When two tiles with the same number touch, they **merge into one**
3. After each move, a new tile (2 or 4) appears in a random empty spot
4. Keep combining tiles to reach **2048**
5. The game ends when:
   - You reach 2048 (You Win! 🎉) - You can continue playing
   - No more moves are possible (Game Over 😢)

### Controls

- **Keyboard**: Arrow keys (↑ ↓ ← →)
- **Mouse/Touch**: Click/tap the directional buttons
- **New Game**: Click the "New Game" button to restart
- **Board Size**: Select from dropdown (3x3, 4x4, 5x5, 6x6)

### Scoring

- Each time tiles merge, the value of the new tile is added to your score
- Try to achieve the highest score possible!

## 📁 Project Structure

```
2048-game/
├── public/
│   └── index.html
├── src/
│   ├── components/           # React components
│   │   ├── Board.jsx        # Game board grid
│   │   ├── Tile.jsx         # Individual tile component
│   │   ├── GameControls.jsx # Score and controls
│   │   ├── GameOverModal.jsx # Win/lose modal
│   │   └── MovementButtons.jsx # Direction buttons
│   ├── hooks/               # Custom React hooks
│   │   ├── useGameState.js  # Game state management
│   │   └── useKeyboard.js   # Keyboard input handling
│   ├── utils/               # Pure utility functions
│   │   ├── constants.js     # Game constants
│   │   ├── boardUtils.js    # Board manipulation functions
│   │   └── gameLogic.js     # Core game logic
│   ├── App.js               # Main app component
│   ├── App.css              # Styles
│   └── index.js             # Entry point
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Implementation Details

### Architecture Overview

This project follows a **modular, functional architecture** with clear separation of concerns:

- **Components**: Pure presentational components for UI
- **Hooks**: Custom hooks for state management and side effects
- **Utils**: Pure functions for game logic and board operations

### Component Breakdown

#### `App.js`
- Main orchestrator component
- Manages high-level state using custom hooks
- Renders game layout and child components

#### `Board.jsx`
- Renders the game grid
- Displays tiles in a CSS Grid layout
- Dynamically adjusts size based on grid configuration

#### `Tile.jsx`
- Individual tile component
- Handles tile styling based on value
- Responsive sizing and color mapping

#### `GameControls.jsx`
- Displays current score
- Board size selector
- Restart button

#### `MovementButtons.jsx`
- On-screen directional controls
- Provides alternative to keyboard input
- Mobile-friendly interface

#### `GameOverModal.jsx`
- Displays win/lose modal
- Options to restart or continue playing
- Shows final score

### Custom Hooks

#### `useGameState()`
Encapsulates all game state logic:
- Board state management
- Score tracking
- Game status (playing, won, lost)
- Move handling and validation
- Board size configuration

#### `useKeyboard(onMove)`
Handles keyboard input:
- Listens for arrow key events
- Prevents default scrolling behavior
- Calls move handler with appropriate direction

## 🧮 Functional Programming Principles

This implementation strictly follows functional programming best practices:

### 1. **Pure Functions**
All utility functions are pure (no side effects, same input = same output):
```javascript
// Example: slideRow is a pure function
export const slideRow = (row) => {
  // No external state modification
  // Returns new array, doesn't mutate input
  return { row: newRow, score };
};
```

### 2. **Immutability**
State is never mutated directly:
```javascript
// Always create new arrays/objects
const newBoard = board.map(row => [...row]);
```

### 3. **Function Composition**
Complex operations built from simple functions:
```javascript
// move() combines rotateBoard() and slideRow()
export const move = (board, direction) => {
  workingBoard = rotateBoard(workingBoard);
  workingBoard = workingBoard.map(row => slideRow(row).row);
  return { board: workingBoard, score };
};
```

### 4. **Declarative Code**
UI updates automatically based on state (React's declarative nature):
```javascript
// State changes trigger re-renders
setBoard(newBoard);
```

## 🎲 Key Algorithms

### Movement Algorithm

Instead of writing separate logic for each direction, the implementation uses **rotation**:

1. Rotate the board so the desired direction faces left
2. Apply left-slide logic to all rows (reusable function)
3. Rotate back to original orientation

**Example**: Moving UP
- Rotate 90° clockwise (UP becomes LEFT)
- Slide left
- Rotate 270° clockwise (back to original)

**Benefits**:
- Code reusability (only need to implement left-slide once)
- Easier to test and maintain
- Reduces bugs

### Merge Algorithm

**Input**: `[2, 2, 4, 4]`  
**Output**: `[4, 8, 0, 0]`

**Process**:
1. Filter out zeros: `[2, 2, 4, 4]`
2. Merge adjacent equal values: `[4, 0, 8, 0]`
3. Filter zeros again: `[4, 8]`
4. Pad with zeros: `[4, 8, 0, 0]`

**Time Complexity**: O(n) where n is the row length

### Random Tile Spawn

1. Find all empty positions: O(n²)
2. Select random empty position
3. Place 2 (90% chance) or 4 (10% chance)

### Game Over Detection

Checks two conditions:
1. Are there any empty cells? (Quick check)
2. Are there any adjacent equal values? (Horizontal + Vertical)

**Time Complexity**: O(n²) where n is grid size

### Win Detection

Scans board for any tile ≥ 2048

**Time Complexity**: O(n²)

## 🔄 State Management

### State Flow

```
User Input (Arrow Key / Button Click)
    ↓
handleMove(direction)
    ↓
processMove() - Pure function calculates new board
    ↓
Board changed? → Yes → Add random tile
    ↓
Update state (board, score)
    ↓
Check win/lose conditions
    ↓
React re-renders UI
```

### Why `useState` vs `useReducer`?

Currently uses `useState` for simplicity. For more complex state management (like undo/redo), could migrate to `useReducer`:

```javascript
// Potential useReducer structure
const gameReducer = (state, action) => {
  switch (action.type) {
    case 'MOVE': return handleMoveLogic(state, action.direction);
    case 'RESTART': return initialState;
    case 'UNDO': return state.history[state.history.length - 1];
    default: return state;
  }
};
```

## 🎨 Styling Approach

- **Tailwind CSS** via CDN for utility classes
- **CSS Grid** for board layout (responsive)
- **Dynamic inline styles** for configurable tile sizes
- **CSS transitions** for smooth hover effects
- **Color mapping** based on tile values

## 🧪 Testing Strategy

### Unit Tests (Recommended)
- Test pure functions in `utils/` folder
- Example: `slideRow()`, `rotateBoard()`, `canMove()`

### Integration Tests
- Test custom hooks behavior
- Test component interactions

### E2E Tests (Optional)
- Test complete game flow
- Win/lose scenarios

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login and Deploy**
   ```bash
   vercel login
   vercel
   ```

3. **Follow prompts** (defaults work great for React apps)

Your game will be live at: `https://2048-game-yourusername.vercel.app`

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `build`
7. Deploy!

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/2048-game",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 📈 Future Enhancements

Potential features to add:

- [ ] **Undo/Redo functionality** (history stack)
- [ ] **Animations** for tile movements (smooth transitions)
- [ ] **Touch gestures** for mobile (swipe)
- [ ] **Local storage** for high scores and game state persistence
- [ ] **Sound effects** for moves and merges
- [ ] **Different game modes**:
  - Time attack mode
  - Limited moves challenge
  - Larger goals (4096, 8192)
- [ ] **Leaderboard** with backend integration
- [ ] **Themes** (dark mode, custom colors)
- [ ] **Multiplayer** mode
- [ ] **Game statistics** (moves count, time played)
- [ ] **Hints system** for suggesting best moves
- [ ] **Accessibility improvements** (ARIA labels, keyboard navigation)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@Nandhakumar-rg](https://github.com/Nandhakumar-rg)

## 🙏 Acknowledgments

- Original 2048 game by Gabriele Cirulli
- React documentation and community
- Functional programming principles from various sources

---

**Built with ❤️ using React and Functional Programming**

If you found this project helpful, please give it a ⭐️!