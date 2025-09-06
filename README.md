# Snake Game

A classic Snake game implemented in TypeScript with HTML5 Canvas.

## Features

- Classic Snake gameplay
- Responsive controls (keyboard and touch)
- Increasing difficulty as your score rises
- Visual design with grid-based board
- Game states (ready, playing, paused, game over)

## How to Run

### Prerequisites

- Node.js (version 12 or higher)
- npm (usually comes with Node.js)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

### Running the Game

You can run the game in two ways:

#### Option 1: Using a local server (recommended)
```bash
npx http-server . -p 8080
```
Then open your browser and navigate to `http://localhost:8080`

#### Option 2: Direct HTML file opening
Open the `index.html` file directly in your browser.

### Development

To run in development mode with automatic rebuilding:
```bash
npm run dev
```

## How to Play

- **Start Game**: Press SPACE
- **Controls**: Use Arrow Keys to move the snake
- **Pause/Resume**: Press P
- **Restart**: Press SPACE after game over
- **Objective**: Eat food (red circles) to grow and earn points without hitting walls or yourself

## Project Structure

```
src/
├── constants.ts    # Game constants and configurations
├── position.ts     # Position class for coordinates
├── snake.ts        # Snake class and movement logic
├── food.ts         # Food generation and positioning
├── game.ts         # Core game logic and state management
├── renderer.ts     # Canvas rendering and visual elements
└── index.ts        # Main application entry point
```

## Technical Details

- Written in TypeScript
- Uses HTML5 Canvas for rendering
- Object-oriented design
- Responsive controls for both desktop and mobile
- Progressive difficulty (speed increases with score)