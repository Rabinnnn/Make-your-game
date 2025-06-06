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
    timeLeft: 60,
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

// Initialize Game
function initGame() {
    createBricks();
    setupEventListeners();
}

// Create Bricks
function createBricks() {
    const { rows, cols, width, height, padding, offsetTop, offsetLeft } = game.brickConfig;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const brick = document.createElement('div');
            brick.className = 'brick';
            const x = c * (width + padding) + offsetLeft;
            const y = r * (height + padding) + offsetTop;
            brick.style.left = `${x}px`;
            brick.style.top = `${y}px`;
            brick.style.width = `${width}px`;
            brick.style.height = `${height}px`;
            elements.bricksContainer.appendChild(brick);
            game.bricks.push({ x, y, width, height, element: brick, active: true });
        }
    }
}

// Optimized Game Loop (60 FPS)
let lastTime = 0;
function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;

    // Only update and render if the game is not paused and not over
    if (!game.isPaused && !game.gameOver && gameStarted) {
        update();
        render();
    }

    lastTime = timestamp;
    // IMPORTANT: Always request next frame to maintain FPS, even when paused
    animationId = requestAnimationFrame(gameLoop);
}

// Update Game State
function update() {
    // Paddle movement
    if (game.keys.left && game.paddle.x > 0) {
        game.paddle.x -= 7;
    }
    if (game.keys.right && game.paddle.x < 800 - game.paddle.width) {
        game.paddle.x += 7;
    }

    // Ball movement
    game.ball.x += game.ball.speedX;
    game.ball.y += game.ball.speedY;

    // Wall collisions
    if (game.ball.x <= 0 || game.ball.x >= 800 - game.ball.diameter) {
        game.ball.speedX *= -1;
    }
    if (game.ball.y <= 0) {
        game.ball.speedY *= -1;
    }

    // Paddle collision
    const paddleY = 600 - 30 - game.paddle.height;
    if (
        game.ball.y + game.ball.diameter >= paddleY &&
        game.ball.y + game.ball.diameter <= paddleY + game.paddle.height &&
        game.ball.x + game.ball.diameter >= game.paddle.x &&
        game.ball.x <= game.paddle.x + game.paddle.width
    ) {
        const hitPosition = (game.ball.x - game.paddle.x) / game.paddle.width;
        game.ball.speedX = (hitPosition - 0.5) * 8;
        game.ball.speedY *= -1;
    }

    // Brick collisions (manual bounds check, no DOM read)
    for (const brick of game.bricks) {
        if (brick.active) {
            if (
                game.ball.x + game.ball.diameter > brick.x &&
                game.ball.x < brick.x + brick.width &&
                game.ball.y + game.ball.diameter > brick.y &&
                game.ball.y < brick.y + brick.height
            ) {
                brick.active = false;
                brick.element.style.display = 'none';
                game.ball.speedY *= -1;
                game.score += 10;
                elements.scoreDisplay.textContent = `Score: ${game.score}`;
                break; // Prevent multiple brick hits per frame
            }
        }
    }

    // Ball out of bounds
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

// Render Game (only essential DOM changes)
function render() {
    elements.paddle.style.left = `${game.paddle.x}px`;
    elements.ball.style.left = `${game.ball.x}px`;
    elements.ball.style.top = `${game.ball.y}px`;
}

// Reset Ball
function resetBall() {
    game.ball.x = 390;
    game.ball.y = 300;
    game.ball.speedX = 6 * (Math.random() > 0.5 ? 1 : -1);
    game.ball.speedY = -6;
}

// Timer
function startTimer() {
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

// End Game
function endGame(win = false) {
    game.gameOver = true;
    elements.finalScore.textContent = `Score: ${game.score}`;
    elements.gameOverMenu.querySelector('h1').textContent = win ? 'YOU WIN!' : 'GAME OVER';
    elements.gameOverMenu.classList.remove('hidden');
}

// Event Listeners
function setupEventListeners() {
    document.addEventListener('keydown', e => {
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

    document.addEventListener('keyup', e => {
        if (gameStarted) {
            if (e.key === 'ArrowLeft') game.keys.left = false;
            if (e.key === 'ArrowRight') game.keys.right = false;
        }
    });

    elements.continueBtn.addEventListener('click', togglePause);
    elements.restartBtn.addEventListener('click', restartGame);
    elements.playAgainBtn.addEventListener('click', restartGame);
}

// Pause Game - MODIFIED
function togglePause() {
    if (gameStarted && !game.gameOver) {
        game.isPaused = !game.isPaused;
        if (game.isPaused) {
            // DO NOT cancelAnimationFrame(animationId); - Keep it running for 60 FPS
            clearInterval(timerInterval);
            elements.pauseMenu.classList.remove('hidden');
            elements.pauseMenu.classList.add('glowing'); // Add class to start glow animation
        } else {
            // DO NOT restart animationId = requestAnimationFrame(gameLoop); - Already running
            startTimer();
            elements.pauseMenu.classList.add('hidden');
            elements.pauseMenu.classList.remove('glowing'); // Remove class to stop glow
        }
    }
}

// Restart Game
function restartGame() {
    location.reload();
}

// Start Game
function startGame() {
    startScreen.classList.add('hidden');
    gameDiv.classList.remove('hidden');
    // Call gameLoop for the first time; it will then perpetually schedule itself
    gameLoop(performance.now());
    startTimer();
}

// Init
initGame();