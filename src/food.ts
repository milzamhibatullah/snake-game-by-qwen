import { Position } from './position.js';
import { BOARD_SIZE } from './constants.js';

export class Food {
  private position: Position;

  constructor() {
    this.position = new Position(0, 0);
    this.generateNewPosition([]);
  }

  // Get the current position of the food
  getPosition(): Position {
    return this.position;
  }

  // Generate a new position for the food, avoiding the snake's body
  generateNewPosition(snakeBody: Position[]): void {
    let newPosition: Position;
    let overlapping: boolean;
    
    do {
      overlapping = false;
      // Generate random position within board boundaries
      newPosition = new Position(
        Math.floor(Math.random() * BOARD_SIZE),
        Math.floor(Math.random() * BOARD_SIZE)
      );
      
      // Check if new position overlaps with any part of the snake
      for (const segment of snakeBody) {
        if (segment.equals(newPosition)) {
          overlapping = true;
          break;
        }
      }
    } while (overlapping);
    
    this.position = newPosition;
  }
}