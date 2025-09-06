import { Position } from './position.js';
import { DIRECTIONS } from './constants.js';

export class Snake {
  private body: Position[];
  private direction: { x: number; y: number };
  private nextDirection: { x: number; y: number };
  private grow: boolean;

  constructor(initialX: number, initialY: number) {
    // Initialize snake with a few segments
    this.body = [
      new Position(initialX, initialY),
      new Position(initialX - 1, initialY),
      new Position(initialX - 2, initialY)
    ];
    
    this.direction = DIRECTIONS.RIGHT;
    this.nextDirection = DIRECTIONS.RIGHT;
    this.grow = false;
  }

  // Get the head position of the snake
  getHead(): Position {
    return this.body[0];
  }

  // Get the entire body of the snake
  getBody(): Position[] {
    return this.body;
  }

  // Change direction of the snake
  changeDirection(newDirection: { x: number; y: number }): void {
    // Prevent 180-degree turns
    if (
      (this.direction.x !== 0 && newDirection.x !== 0) ||
      (this.direction.y !== 0 && newDirection.y !== 0)
    ) {
      return;
    }
    
    this.nextDirection = newDirection;
  }

  // Move the snake in the current direction
  move(): void {
    // Update direction
    this.direction = this.nextDirection;
    
    // Create new head position
    const head = this.getHead();
    const newHead = new Position(
      head.x + this.direction.x,
      head.y + this.direction.y
    );
    
    // Add new head to the beginning of the body
    this.body.unshift(newHead);
    
    // If snake didn't eat food, remove the tail
    if (!this.grow) {
      this.body.pop();
    } else {
      this.grow = false;
    }
  }

  // Make the snake grow (when it eats food)
  setGrow(): void {
    this.grow = true;
  }

  // Check if snake has collided with itself
  checkSelfCollision(): boolean {
    const head = this.getHead();
    // Check collision with body (skip the head)
    for (let i = 1; i < this.body.length; i++) {
      if (head.equals(this.body[i])) {
        return true;
      }
    }
    return false;
  }
}