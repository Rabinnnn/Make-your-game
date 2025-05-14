import { togglePause, restartGame, continueGame, restartLevel, startNextLevel } from './game.js';

// UI elements
let ui = {
  gameContainer: null,
  scoreElement: null,
  livesElement: null,
  timerElement: null,
  pauseMenu: null,
  gameOverScreen: null,
  levelCompleteScreen: null
};

// Initialize UI elements
export function initUI(container, gameState) {
  ui.gameContainer = container;
  
  // Create UI bar
  createUIBar(container, gameState);
  
  // Create pause menu
  createPauseMenu(container);
  
  // Create game over screen
  createGameOverScreen(container);
  
  // Create level complete screen
  createLevelCompleteScreen(container);
}

// Create the UI bar at the top
function createUIBar(container, gameState) {
  // Create UI bar
  const uiBar = document.createElement('div');
  uiBar.className = 'game-ui';
  
  // Create score display
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = 'score';
  scoreDisplay.textContent = `Score: ${gameState.score}`;
  ui.scoreElement = scoreDisplay;
  
  // Create timer display
  const timerDisplay = document.createElement('div');
  timerDisplay.className = 'timer';
  timerDisplay.textContent = `Time: 0s`;
  ui.timerElement = timerDisplay;
  
  // Create lives display
  const livesDisplay = document.createElement('div');
  livesDisplay.className = 'lives';
  livesDisplay.textContent = 'Lives: ';
  ui.livesElement = livesDisplay;
  
  // Add life indicators
  for (let i = 0; i < gameState.lives; i++) {
    const life = document.createElement('div');
    life.className = 'life';
    livesDisplay.appendChild(life);
  }
  
  // Add elements to UI bar
  uiBar.appendChild(scoreDisplay);
  uiBar.appendChild(timerDisplay);
  uiBar.appendChild(livesDisplay);
  
  // Add UI bar to container
  container.appendChild(uiBar);
}

// Create pause menu
function createPauseMenu(container) {
  // Create pause menu container
  const pauseMenu = document.createElement('div');
  pauseMenu.className = 'pause-menu';
  
  // Create title
  const title = document.createElement('h2');
  title.textContent = 'PAUSED';
  pauseMenu.appendChild(title);
  
  // Create continue button
  const continueBtn = document.createElement('button');
  continueBtn.className = 'menu-btn';
  continueBtn.textContent = 'Continue';
  continueBtn.addEventListener('click', continueGame);
  pauseMenu.appendChild(continueBtn);
  
  // Create restart button
  const restartBtn = document.createElement('button');
  restartBtn.className = 'menu-btn';
  restartBtn.textContent = 'Restart';
  restartBtn.addEventListener('click', restartLevel);
  pauseMenu.appendChild(restartBtn);
  
  // Store reference to pause menu
  ui.pauseMenu = pauseMenu;
  
  // Add to container
  container.appendChild(pauseMenu);
}

// Create game over screen
function createGameOverScreen(container) {
  // Create game over container
  const gameOverScreen = document.createElement('div');
  gameOverScreen.className = 'game-over';
  
  // Create title
  const title = document.createElement('h2');
  title.textContent = 'GAME OVER';
  gameOverScreen.appendChild(title);
  
  // Create score display
  const scoreDisplay = document.createElement('p');
  scoreDisplay.className = 'final-score';
  scoreDisplay.textContent = 'Final Score: 0';
  gameOverScreen.appendChild(scoreDisplay);
  
  // Create restart button
  const restartBtn = document.createElement('button');
  restartBtn.className = 'menu-btn';
  restartBtn.textContent = 'Restart Game';
  restartBtn.addEventListener('click', restartGame);
  gameOverScreen.appendChild(restartBtn);
  
  // Store reference to game over screen
  ui.gameOverScreen = gameOverScreen;
  
  // Add to container
  container.appendChild(gameOverScreen);
}

// Create level complete screen
function createLevelCompleteScreen(container) {
  // Create level complete container
  const levelCompleteScreen = document.createElement('div');
  levelCompleteScreen.className = 'level-complete';
  
  // Create title
  const title = document.createElement('h2');
  title.textContent = 'LEVEL COMPLETE!';
  levelCompleteScreen.appendChild(title);
  
  // Create level display
  const levelDisplay = document.createElement('p');
  levelDisplay.className = 'level-display';
  levelDisplay.textContent = 'Level: 1';
  levelCompleteScreen.appendChild(levelDisplay);
  
  // Create score display
  const scoreDisplay = document.createElement('p');
  scoreDisplay.className = 'level-score';
  scoreDisplay.textContent = 'Score: 0';
  levelCompleteScreen.appendChild(scoreDisplay);
  
  // Create next level button
  const nextLevelBtn = document.createElement('button');
  nextLevelBtn.className = 'menu-btn';
  nextLevelBtn.textContent = 'Next Level';
  nextLevelBtn.addEventListener('click', startNextLevel);
  levelCompleteScreen.appendChild(nextLevelBtn);
  
  // Store reference to level complete screen
  ui.levelCompleteScreen = levelCompleteScreen;
  
  // Add to container
  container.appendChild(levelCompleteScreen);
}

// Update UI elements
export function updateUI(gameState) {
  // Update score
  if (ui.scoreElement) {
    ui.scoreElement.textContent = `Score: ${gameState.score}`;
  }
  
  // Update timer (display seconds with one decimal place)
  if (ui.timerElement) {
    const timeDisplay = gameState.elapsedTime.toFixed(1);
    ui.timerElement.textContent = `Time: ${timeDisplay}s`;
  }
  
  // Update lives
  if (ui.livesElement) {
    // Remove all life indicators
    const lifeElements = ui.livesElement.querySelectorAll('.life');
    lifeElements.forEach(life => life.remove());
    
    // Add current life indicators
    ui.livesElement.textContent = 'Lives: ';
    for (let i = 0; i < gameState.lives; i++) {
      const life = document.createElement('div');
      life.className = 'life';
      ui.livesElement.appendChild(life);
    }
  }
}

// Show pause menu
export function showPauseMenu() {
  if (ui.pauseMenu) {
    ui.pauseMenu.classList.add('active');
  }
}

// Hide pause menu
export function hidePauseMenu() {
  if (ui.pauseMenu) {
    ui.pauseMenu.classList.remove('active');
  }
}

// Show game over screen
export function showGameOver(finalScore) {
  if (ui.gameOverScreen) {
    // Update final score
    const scoreDisplay = ui.gameOverScreen.querySelector('.final-score');
    if (scoreDisplay) {
      scoreDisplay.textContent = `Final Score: ${finalScore}`;
    }
    
    // Show screen
    ui.gameOverScreen.classList.add('active');
  }
}

// Hide game over screen
export function hideGameOver() {
  if (ui.gameOverScreen) {
    ui.gameOverScreen.classList.remove('active');
  }
}

// Show level complete screen
export function showLevelComplete(level, score) {
  if (ui.levelCompleteScreen) {
    // Update level and score
    const levelDisplay = ui.levelCompleteScreen.querySelector('.level-display');
    if (levelDisplay) {
      levelDisplay.textContent = `Level: ${level}`;
    }
    
    const scoreDisplay = ui.levelCompleteScreen.querySelector('.level-score');
    if (scoreDisplay) {
      scoreDisplay.textContent = `Score: ${score}`;
    }
    
    // Show screen
    ui.levelCompleteScreen.classList.add('active');
  }
}

// Hide level complete screen
export function hideLevelComplete() {
  if (ui.levelCompleteScreen) {
    ui.levelCompleteScreen.classList.remove('active');
  }
}
