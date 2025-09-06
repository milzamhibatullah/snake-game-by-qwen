import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { GAME_STATES } from './constants.js';
class SnakeGameApp {
    constructor() {
        // Create canvas element
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'gameCanvas';
        document.body.appendChild(this.canvas);
        // Initialize game and renderer
        this.game = new Game();
        this.renderer = new Renderer(this.canvas, this.game);
        // Set up render callback
        this.game.setRenderCallback(() => this.renderer.render());
        // Add styles
        this.addStyles();
        // Setup event listeners
        this.setupEventListeners();
        // Initial render
        this.renderer.render();
    }
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
      body {
        margin: 0;
        padding: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: #34495e;
        font-family: Arial, sans-serif;
      }
      
      #gameCanvas {
        border: 2px solid #2c3e50;
        border-radius: 5px;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
      }
      
      .instructions {
        position: absolute;
        top: 20px;
        left: 0;
        width: 100%;
        text-align: center;
        color: #ecf0f1;
        font-size: 14px;
      }
    `;
        document.head.appendChild(style);
        // Add instructions
        const instructions = document.createElement('div');
        instructions.className = 'instructions';
        instructions.innerHTML = `
      <p>Controls: Arrow Keys to move | Space to start/restart | P to pause</p>
    `;
        document.body.appendChild(instructions);
    }
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowUp':
                case 'ArrowDown':
                case 'ArrowLeft':
                case 'ArrowRight':
                    e.preventDefault();
                    this.game.handleInput(e.key);
                    break;
                case ' ':
                    e.preventDefault();
                    if (this.game.getState() === GAME_STATES.READY ||
                        this.game.getState() === GAME_STATES.GAME_OVER) {
                        this.game.start();
                    }
                    break;
                case 'p':
                case 'P':
                    e.preventDefault();
                    this.game.pause();
                    break;
            }
            // Re-render after handling input
            this.renderer.render();
        });
        // Touch controls for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        this.canvas.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            e.preventDefault();
        });
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
        });
        this.canvas.addEventListener('touchend', (e) => {
            if (!touchStartX || !touchStartY)
                return;
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const dx = touchEndX - touchStartX;
            const dy = touchEndY - touchStartY;
            // Determine swipe direction
            if (Math.abs(dx) > Math.abs(dy)) {
                // Horizontal swipe
                if (dx > 0) {
                    this.game.handleInput('ArrowRight');
                }
                else {
                    this.game.handleInput('ArrowLeft');
                }
            }
            else {
                // Vertical swipe
                if (dy > 0) {
                    this.game.handleInput('ArrowDown');
                }
                else {
                    this.game.handleInput('ArrowUp');
                }
            }
            touchStartX = 0;
            touchStartY = 0;
            this.renderer.render();
            e.preventDefault();
        });
    }
}
// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', () => {
    new SnakeGameApp();
});
