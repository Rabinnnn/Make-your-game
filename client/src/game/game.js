import { initBall, resetBall, updateBall, renderBall } from './ball.js';
import { initPaddle, updatePaddle, renderPaddle, resetPaddle } from './paddle.js';
import { initBricks, renderBricks, resetBricks } from './brick.js';
import { checkCollisions } from './collision.js';
import { startPerformanceMonitoring, updatePerformance, renderPerformance } from './performance.js';
import { initSounds, playSound } from './sounds.js';
import { updatePowerUps, renderPowerUps, clearPowerUps } from './powerup.js';
import { initUI, updateUI, showPauseMenu, hidePauseMenu, showGameOver, hideGameOver, showLevelComplete, hideLevelComplete } from './ui.js';
import { levels } from './levels.js';
import { setRandomBackground } from '../assets/backgrounds.js';

// Game state
let gameState = {
  score: 0,
  lives: 3,
  level: 1,
  maxLevel: levels.length,
  isRunning: false,
  isPaused: false,
  isGameOver: false,
  isLevelComplete: false,
  elapsedTime: 0,
  lastTime: 0,
  deltaTime: 0,
  keysPressed: {
    left: false,
    right: false
  }
};

// DOM elements
let gameContainer;

// Initialize the game
export function initGame() {
  console.log('Initializing game...');
  
  // Get the game container
  gameContainer = document.getElementById('game-container');
  if (!gameContainer) {
    console.error('Game container not found!');
    return;
  }
  
  // Set random background
  setRandomBackground(gameContainer);
  
  // Initialize game components
  initSounds();
  initUI(gameContainer, gameState);
  initBall(gameContainer);
  initPaddle(gameContainer);
  initBricks(gameContainer, levels[gameState.level - 1]);
  startPerformanceMonitoring();
  
  // Event listeners
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  
  // Start the game loop after a short delay
  setTimeout(() => {
    gameState.lastTime = performance.now();
    gameState.isRunning = true;
    requestAnimationFrame(gameLoop);
    
    console.log('Game started!');
  }, 500);
}

// Main game loop
function gameLoop(timestamp) {
  // Calculate delta time (time since last frame in seconds)
  gameState.deltaTime = (timestamp - gameState.lastTime) / 1000;
  gameState.lastTime = timestamp;
  
  // Update performance metrics
  updatePerformance(gameState.deltaTime);
  
  // Skip updates if game is paused or over, but continue rendering
  if (!gameState.isPaused && !gameState.isGameOver && !gameState.isLevelComplete) {
    // Update game state
    updateGame();
    
    // Update game time
    gameState.elapsedTime += gameState.deltaTime;
  }
  
  // Always render (even when paused)
  renderGame();
  
  // Continue the game loop
  if (gameState.isRunning) {
    requestAnimationFrame(gameLoop);
  }
}

// Update game state
function updateGame() {
  // Update paddle
  updatePaddle(gameState.keysPressed, gameState.deltaTime);
  
  // Update ball
  updateBall(gameState.deltaTime);
  
  // Update power-ups
  updatePowerUps(gameState.deltaTime);
  
  // Check collisions
  checkCollisions(gameState);
  
  // Update UI
  updateUI(gameState);
  
  // Check for level completion (all bricks destroyed)
  const bricksRemaining = document.querySelectorAll('.brick').length;
  if (bricksRemaining === 0 && !gameState.isLevelComplete) {
    levelComplete();
  }
}

// Render game elements
function renderGame() {
  renderBall();
  renderPaddle();
  renderBricks();
  renderPowerUps();
  renderPerformance();
}

// Handle key down events
function handleKeyDown(e) {
  // Movement keys
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
    gameState.keysPressed.left = true;
  } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
    gameState.keysPressed.right = true;
  }
  
  // Pause/unpause on 'p' or 'Escape' key
  if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && !gameState.isGameOver && !gameState.isLevelComplete) {
    togglePause();
  }
  
  // Restart game with 'r' key
  if (e.key === 'r' || e.key === 'R') {
    restartGame();
  }
  
  // Start new level (when level complete) or restart (when game over) with 'Enter' key
  if (e.key === 'Enter') {
    if (gameState.isLevelComplete) {
      startNextLevel();
    } else if (gameState.isGameOver) {
      restartGame();
    }
  }
}

// Handle key up events
function handleKeyUp(e) {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
    gameState.keysPressed.left = false;
  } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
    gameState.keysPressed.right = false;
  }
}

// Toggle pause state
export function togglePause() {
  gameState.isPaused = !gameState.isPaused;
  
  if (gameState.isPaused) {
    showPauseMenu();
    playSound('pause');
  } else {
    hidePauseMenu();
    playSound('resume');
  }
  
  console.log(`Game ${gameState.isPaused ? 'paused' : 'resumed'}`);
}

// Restart the current level
export function restartLevel() {
  resetGame(gameState.level);
  hidePauseMenu();
  gameState.isPaused = false;
  playSound('start');
  
  console.log(`Restarted level ${gameState.level}`);
}

// Restart the entire game
export function restartGame() {
  resetGame(1);
  hidePauseMenu();
  hideGameOver();
  hideLevelComplete();
  gameState.isPaused = false;
  gameState.isGameOver = false;
  gameState.isLevelComplete = false;
  playSound('start');
  
  console.log('Game restarted');
}

// Reset game state to start a level
function resetGame(level) {
  // Reset game state
  gameState.score = level > 1 ? gameState.score : 0;
  gameState.level = level;
  gameState.elapsedTime = 0;
  
  // If it's a new game, reset lives
  if (level === 1) {
    gameState.lives = 3;
  }
  
  // Make sure the game container is available
  if (!gameContainer) {
    gameContainer = document.getElementById('game-container');
    if (!gameContainer) {
      console.error('Game container not found during reset!');
      return;
    }
  }
  
  // Reset game elements
  resetBall();
  resetPaddle();
  resetBricks(levels[level - 1]);
  clearPowerUps();
  
  // Set a new random background
  setRandomBackground(gameContainer);
}

// Called when player loses a life
export function loseLife() {
  // Only process if game is not already over
  if (gameState.isGameOver) return;
  
  gameState.lives--;
  playSound('loseLife');
  
  console.log(`Life lost! Remaining: ${gameState.lives}`);
  
  if (gameState.lives <= 0) {
    gameState.lives = 0; // Ensure lives don't go below 0
    gameOver();
  } else {
    resetBall();
    resetPaddle();
  }
}

// Called when game is over
function gameOver() {
  gameState.isGameOver = true;
  showGameOver(gameState.score);
  playSound('gameOver');
  
  console.log('Game Over!');
}

// Called when level is complete
function levelComplete() {
  gameState.isLevelComplete = true;
  showLevelComplete(gameState.level, gameState.score);
  playSound('levelComplete');
  
  console.log(`Level ${gameState.level} completed!`);
}

// Start the next level
export function startNextLevel() {
  gameState.level++;
  
  if (gameState.level > gameState.maxLevel) {
    // Player completed all levels
    gameState.level = 1;
    // Add bonus points for completing all levels
    gameState.score += 5000;
  }
  
  resetGame(gameState.level);
  hideLevelComplete();
  gameState.isLevelComplete = false;
  playSound('start');
  
  console.log(`Starting level ${gameState.level}`);
}

// Continue the game (unpause)
export function continueGame() {
  if (gameState.isPaused) {
    gameState.isPaused = false;
    hidePauseMenu();
    playSound('resume');
    
    console.log('Game continued');
  }
}

// Export game state for other modules
export function getGameState() {
  return gameState;
}

// Add points to score
export function addPoints(points) {
  gameState.score += points;
  console.log(`Added ${points} points. Total score: ${gameState.score}`);
}

// Add a life
export function addLife() {
  if (gameState.lives < 5) { // Maximum 5 lives
    gameState.lives++;
    playSound('extraLife');
    console.log(`Extra life gained! Total lives: ${gameState.lives}`);
  }
}
