import { CELL_SIZE, BOARD_SIZE, GAME_STATES } from './constants.js';
export class Renderer {
    constructor(canvas, game) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.game = game;
        // Set canvas dimensions
        this.canvas.width = BOARD_SIZE * CELL_SIZE;
        this.canvas.height = BOARD_SIZE * CELL_SIZE;
    }
    // Render the entire game
    render() {
        // Clear the canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        // Draw the game based on its state
        switch (this.game.getState()) {
            case GAME_STATES.READY:
                this.drawReadyScreen();
                break;
            case GAME_STATES.PLAYING:
            case GAME_STATES.PAUSED:
                this.drawGame();
                if (this.game.getState() === GAME_STATES.PAUSED) {
                    this.drawPauseOverlay();
                }
                break;
            case GAME_STATES.GAME_OVER:
                this.drawGame();
                this.drawGameOverScreen();
                break;
        }
        // Draw the score
        this.drawScore();
    }
    // Draw the ready screen
    drawReadyScreen() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Snake Game', this.canvas.width / 2, this.canvas.height / 2 - 30);
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Press SPACE to start', this.canvas.width / 2, this.canvas.height / 2 + 10);
    }
    // Draw the game board, snake, and food
    drawGame() {
        // Draw background
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        // Draw grid
        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 0.5;
        for (let x = 0; x <= BOARD_SIZE; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * CELL_SIZE, 0);
            this.ctx.lineTo(x * CELL_SIZE, BOARD_SIZE * CELL_SIZE);
            this.ctx.stroke();
        }
        for (let y = 0; y <= BOARD_SIZE; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * CELL_SIZE);
            this.ctx.lineTo(BOARD_SIZE * CELL_SIZE, y * CELL_SIZE);
            this.ctx.stroke();
        }
        // Draw snake
        const snakeBody = this.game.getSnake().getBody();
        this.ctx.fillStyle = '#27ae60';
        // Draw head differently
        if (snakeBody.length > 0) {
            const head = snakeBody[0];
            this.ctx.fillStyle = '#2ecc71';
            this.ctx.fillRect(head.x * CELL_SIZE, head.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            // Draw body
            this.ctx.fillStyle = '#27ae60';
            for (let i = 1; i < snakeBody.length; i++) {
                const segment = snakeBody[i];
                this.ctx.fillRect(segment.x * CELL_SIZE, segment.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            }
        }
        // Draw food
        const food = this.game.getFood().getPosition();
        this.ctx.fillStyle = '#e74c3c';
        this.ctx.beginPath();
        this.ctx.arc(food.x * CELL_SIZE + CELL_SIZE / 2, food.y * CELL_SIZE + CELL_SIZE / 2, CELL_SIZE / 2, 0, Math.PI * 2);
        this.ctx.fill();
    }
    // Draw pause overlay
    drawPauseOverlay() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', this.canvas.width / 2, this.canvas.height / 2);
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Press P to resume', this.canvas.width / 2, this.canvas.height / 2 + 30);
    }
    // Draw game over screen
    drawGameOverScreen() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 30);
        this.ctx.font = '18px Arial';
        this.ctx.fillText(`Score: ${this.game.getScore()}`, this.canvas.width / 2, this.canvas.height / 2 + 10);
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Press SPACE to restart', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }
    // Draw the current score
    drawScore() {
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Score: ${this.game.getScore()}`, 10, 20);
    }
}
