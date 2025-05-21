// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameDiv = document.getElementById('game');
const elements = {
  paddle: document.getElementById('paddle'),
  ball: document.getElementById('ball'),
  bricksContainer: document.getElementById('bricks-container'),
  scoreDisplay: document.getElementById('score'),
  livesDisplay: document.getElementById('lives'),
  timerDisplay: document.getElementById('timer'),
  pauseMenu: document.getElementById('pause-menu'),
  continueBtn: document.getElementById('continue-btn'),
  restartBtn: document.getElementById('restart-btn'),
  gameOverMenu: document.getElementById('game-over-menu'),
  finalScore: document.getElementById('final-score'),
  playAgainBtn: document.getElementById('play-again-btn')
};

// Game State
const game = {
  score: 0,
  lives: 3,
  timeLeft: 180, // seconds
  isPaused: false,
  gameOver: false,
  ball: {
    x: 390,
    y: 300,
    speedX: 6 * (Math.random() > 0.5 ? 1 : -1),
    speedY: -6,
    diameter: 18
  },
  paddle: {
    x: 350,
    width: 100,
    height: 15
  },
  bricks: [],
  keys: {
    left: false,
    right: false
  },
  brickConfig: {
    rows: 5,
    cols: 10,
    width: 76,
    height: 26,
    padding: 2,
    offsetTop: 60,
    offsetLeft: 15
  }
};

let animationId;
let gameStarted = false;
let timerInterval;

function initGame() {
  createBricks();
  setupEventListeners();
}

function createBricks() {
  const { rows, cols, width, height, padding, offsetTop, offsetLeft } = game.brickConfig;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const brick = document.createElement('div');
      brick.className = 'brick';
      brick.style.left = `${c * (width + padding) + offsetLeft}px`;
      brick.style.top = `${r * (height + padding) + offsetTop}px`;
      elements.bricksContainer.appendChild(brick);
      game.bricks.push({
        element: brick,
        active: true
      });
    }
  }
}

// Game Loop - 60 FPS using requestAnimationFrame and deltaTime
let lastTime = 0;
function gameLoop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const deltaTime = (timestamp - lastTime) / 1000; // in seconds
  lastTime = timestamp;

  if (!game.isPaused && !game.gameOver && gameStarted) {
    update(deltaTime);
    render();
  }
  animationId = requestAnimationFrame(gameLoop);
}

function update(deltaTime) {
  // Paddle movement - time based for smoothness
  const paddleSpeed = 450; // pixels/second
  if (game.keys.left && game.paddle.x > 0) {
    game.paddle.x -= paddleSpeed * deltaTime;
    if (game.paddle.x < 0) game.paddle.x = 0;
  }
  if (game.keys.right && game.paddle.x < 800 - game.paddle.width) {
    game.paddle.x += paddleSpeed * deltaTime;
    if (game.paddle.x > 800 - game.paddle.width) game.paddle.x = 800 - game.paddle.width;
  }
  // Ball movement (keep speed similar to previous frame-based, adjust as needed)
  game.ball.x += game.ball.speedX * deltaTime * 60;
  game.ball.y += game.ball.speedY * deltaTime * 60;

  // Wall collisions
  if (game.ball.x <= 0) {
    game.ball.x = 0;
    game.ball.speedX *= -1;
  }
  if (game.ball.x >= 800 - game.ball.diameter) {
    game.ball.x = 800 - game.ball.diameter;
    game.ball.speedX *= -1;
  }
  if (game.ball.y <= 0) {
    game.ball.y = 0;
    game.ball.speedY *= -1;
  }

  // Paddle collision
  if (
    game.ball.y + game.ball.diameter >= 600 - 30 - game.paddle.height &&
    game.ball.y + game.ball.diameter <= 600 - 30 &&
    game.ball.x + game.ball.diameter >= game.paddle.x &&
    game.ball.x <= game.paddle.x + game.paddle.width
  ) {
    // Angle based on where ball hits paddle
    const hitPosition = (game.ball.x - game.paddle.x) / game.paddle.width;
    game.ball.speedX = (hitPosition - 0.5) * 10; // more spread
    game.ball.speedY *= -1;
    game.ball.y = 600 - 30 - game.paddle.height - game.ball.diameter; // prevent sticking
  }

  // Brick collisions
  game.bricks.forEach(brick => {
    if (brick.active) {
      const brickRect = brick.element.getBoundingClientRect();
      const ballRect = elements.ball.getBoundingClientRect();
      if (
        ballRect.right > brickRect.left &&
        ballRect.left < brickRect.right &&
        ballRect.bottom > brickRect.top &&
        ballRect.top < brickRect.bottom
      ) {
        brick.active = false;
        brick.element.style.display = 'none';
        game.ball.speedY *= -1;
        game.score += 10;
        elements.scoreDisplay.textContent = `Score: ${game.score}`;
      }
    }
  });

  // Ball out of bounds (lose life)
  if (game.ball.y > 600) {
    game.lives--;
    elements.livesDisplay.textContent = `Lives: ${game.lives}`;
    if (game.lives <= 0) {
      endGame();
    } else {
      resetBall();
    }
  }

  // Win condition
  if (game.bricks.every(brick => !brick.active)) {
    game.score += 100;
    endGame(true);
  }
}

function render() {
  // Paddle
  elements.paddle.style.left = `${game.paddle.x}px`;
  // Ball
  elements.ball.style.left = `${game.ball.x}px`;
  elements.ball.style.top = `${game.ball.y}px`;
}

// -- Timer, Pause, and UI Functions --

function resetBall() {
  game.ball.x = 390;
  game.ball.y = 300;
  game.ball.speedX = 7 * (Math.random() > 0.5 ? 1 : -1);
  game.ball.speedY = -7;
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!game.isPaused && !game.gameOver && gameStarted) {
      game.timeLeft--;
      elements.timerDisplay.textContent = `Time: ${game.timeLeft}`;
      if (game.timeLeft <= 0) {
        clearInterval(timerInterval);
        endGame();
      }
    }
    if (game.gameOver) {
      clearInterval(timerInterval);
    }
  }, 1000);
}

function endGame(win = false) {
  game.gameOver = true;
  elements.finalScore.textContent = `Score: ${game.score}`;
  elements.gameOverMenu.querySelector('h1').textContent = win ? 'YOU WIN!' : 'GAME OVER';
  elements.gameOverMenu.classList.remove('hidden');
}

function setupEventListeners() {
  // Keyboard controls
  document.addEventListener('keydown', (e) => {
    if (!gameStarted) {
      startGame();
      gameStarted = true;
    }
    if (gameStarted) {
      if (e.key === 'ArrowLeft') game.keys.left = true;
      if (e.key === 'ArrowRight') game.keys.right = true;
      if (e.key === 'Escape') togglePause();
    }
  });

  document.addEventListener('keyup', (e) => {
    if (gameStarted) {
      if (e.key === 'ArrowLeft') game.keys.left = false;
      if (e.key === 'ArrowRight') game.keys.right = false;
    }
  });

  // Pause menu
  elements.continueBtn.addEventListener('click', togglePause);
  elements.restartBtn.addEventListener('click', restartGame);
  elements.playAgainBtn.addEventListener('click', restartGame);
}

function togglePause() {
  if (gameStarted) {
    game.isPaused = !game.isPaused;
    if (game.isPaused) {
      cancelAnimationFrame(animationId);
      clearInterval(timerInterval);
      elements.pauseMenu.classList.remove('hidden');
    } else {
      lastTime = performance.now();
      animationId = requestAnimationFrame(gameLoop);
      startTimer();
      elements.pauseMenu.classList.add('hidden');
    }
  }
}

function restartGame() {
  // Reset everything by reloading
  window.location.reload();
}

function startGame() {
  startScreen.classList.add('hidden');
  gameDiv.classList.remove('hidden');
  elements.gameOverMenu.classList.add('hidden');
  gameLoop(performance.now());
  startTimer();
}

// Initialize the game
initGame();