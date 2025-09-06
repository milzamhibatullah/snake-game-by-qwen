// Game constants
export const BOARD_SIZE = 20;
export const CELL_SIZE = 20;
export const INITIAL_SPEED = 150; // milliseconds
export const SPEED_INCREMENT = 5; // milliseconds
export const MIN_SPEED = 50; // milliseconds
// Game directions
export const DIRECTIONS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
};
// Game states
export const GAME_STATES = {
    READY: 'ready',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'game-over'
};
