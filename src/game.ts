import { Snake } from './snake.js';
import { Food } from './food.js';
import { Position } from './position.js';
import { BOARD_SIZE, GAME_STATES, DIRECTIONS, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from './constants.js';

export class Game {
  private snake: Snake;
  private food: Food;
  private score: number;
  private state: string;
  private speed: number;
  private lastUpdateTime: number;
  private gameLoop: number | null;
  private onRender: (() => void) | null;

  constructor() {
    this.snake = new Snake(Math.floor(BOARD_SIZE / 2), Math.floor(BOARD_SIZE / 2));
    this.food = new Food();
    this.score = 0;
    this.state = GAME_STATES.READY;
    this.speed = INITIAL_SPEED;
    this.lastUpdateTime = 0;
    this.gameLoop = null;
    this.onRender = null;
  }

  // Set render callback
  setRenderCallback(callback: () => void): void {
    this.onRender = callback;
  }

  // Initialize the game
  init(): void {
    this.snake = new Snake(Math.floor(BOARD_SIZE / 2), Math.floor(BOARD_SIZE / 2));
    this.food.generateNewPosition(this.snake.getBody());
    this.score = 0;
    this.state = GAME_STATES.READY;
    this.speed = INITIAL_SPEED;
  }

  // Start the game
  start(): void {
    if (this.state === GAME_STATES.READY || this.state === GAME_STATES.GAME_OVER) {
      this.init();
    }
    this.state = GAME_STATES.PLAYING;
    this.lastUpdateTime = Date.now();
    
    // Start the game loop
    if (this.gameLoop) {
      clearInterval(this.gameLoop);
    }
    this.gameLoop = window.setInterval(() => this.update(), this.speed);
  }

  // Pause the game
  pause(): void {
    if (this.state === GAME_STATES.PLAYING) {
      this.state = GAME_STATES.PAUSED;
      if (this.gameLoop) {
        clearInterval(this.gameLoop);
        this.gameLoop = null;
      }
    } else if (this.state === GAME_STATES.PAUSED) {
      this.state = GAME_STATES.PLAYING;
      this.lastUpdateTime = Date.now();
      this.gameLoop = window.setInterval(() => this.update(), this.speed);
    }
  }

  // Update game state
  update(): void {
    if (this.state !== GAME_STATES.PLAYING) return;

    // Move the snake
    this.snake.move();

    // Check for collisions
    if (this.checkCollision()) {
      this.gameOver();
      if (this.onRender) this.onRender();
      return;
    }

    // Check if snake ate the food
    if (this.snake.getHead().equals(this.food.getPosition())) {
      this.snake.setGrow();
      this.score += 10;
      this.increaseSpeed();
      this.food.generateNewPosition(this.snake.getBody());
    }
    
    // Call render callback if set
    if (this.onRender) this.onRender();
  }

  // Check for collisions (wall or self)
  private checkCollision(): boolean {
    const head = this.snake.getHead();
    
    // Wall collision
    if (
      head.x < 0 ||
      head.x >= BOARD_SIZE ||
      head.y < 0 ||
      head.y >= BOARD_SIZE
    ) {
      return true;
    }

    // Self collision
    return this.snake.checkSelfCollision();
  }

  // Increase game speed as score increases
  private increaseSpeed(): void {
    this.speed = Math.max(MIN_SPEED, this.speed - SPEED_INCREMENT);
    if (this.gameLoop) {
      clearInterval(this.gameLoop);
      this.gameLoop = window.setInterval(() => this.update(), this.speed);
    }
  }

  // Handle game over
  private gameOver(): void {
    this.state = GAME_STATES.GAME_OVER;
    if (this.gameLoop) {
      clearInterval(this.gameLoop);
      this.gameLoop = null;
    }
  }

  // Handle keyboard input
  handleInput(direction: string): void {
    if (this.state !== GAME_STATES.PLAYING) return;

    switch (direction) {
      case 'ArrowUp':
        this.snake.changeDirection(DIRECTIONS.UP);
        break;
      case 'ArrowDown':
        this.snake.changeDirection(DIRECTIONS.DOWN);
        break;
      case 'ArrowLeft':
        this.snake.changeDirection(DIRECTIONS.LEFT);
        break;
      case 'ArrowRight':
        this.snake.changeDirection(DIRECTIONS.RIGHT);
        break;
    }
  }

  // Getters for game state
  getSnake(): Snake {
    return this.snake;
  }

  getFood(): Food {
    return this.food;
  }

  getScore(): number {
    return this.score;
  }

  getState(): string {
    return this.state;
  }
}