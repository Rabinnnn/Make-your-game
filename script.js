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
        lastTime: 0,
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

      // Game Loop (60 FPS)
      // let lastTime = 0;
      // function gameLoop(timestamp) {
      //   const deltaTime = timestamp - lastTime;
      //   if (deltaTime >= 16.67) {
      //     if (!game.isPaused && !game.gameOver && gameStarted) {
      //       update();
      //       render();
      //     }
      //     lastTime = timestamp;
      //   }
      //   animationId = requestAnimationFrame(gameLoop);
      // }

      // Game Loop (Optimized for 60 FPS)
      let lastTime = 0;
      const targetFPS = 60;
      const targetDelta = 1000 / targetFPS;
      let accumulatedTime = 0;

      function gameLoop(timestamp) {
        if (!game.isPaused && !game.gameOver && gameStarted) {
          const deltaTime = timestamp - lastTime;
          accumulatedTime += deltaTime;
          lastTime = timestamp;

          while (accumulatedTime >= targetDelta) {
            update();
            accumulatedTime -= targetDelta;
          }
          render();
        }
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
        if (
          game.ball.y + game.ball.diameter >= 600 - 30 - game.paddle.height &&
          game.ball.y + game.ball.diameter <= 600 - 30 &&
          game.ball.x + game.ball.diameter >= game.paddle.x &&
          game.ball.x <= game.paddle.x + game.paddle.width
        ) {
          const hitPosition = (game.ball.x - game.paddle.x) / game.paddle.width;
          game.ball.speedX = (hitPosition - 0.5) * 8;
          game.ball.speedY *= -1;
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
        // Check win condition
        if (game.bricks.every(brick => !brick.active)) {
          game.score += 100;
          endGame(true);
        }
      }

      // Render Game
      function render() {
        elements.paddle.style.left = `${game.paddle.x}px`;
        elements.ball.style.left = `${game.ball.x}px`;
        elements.ball.style.top = `${game.ball.y}px`;
      }

      // Reset Ball
      function resetBall() {
        game.ball.x = 390;
        game.ball.y = 300;
        game.ball.speedX = 7 * (Math.random() > 0.5 ? 1 : -1);
        game.ball.speedY = -7;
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
        // Keyboard controls to start the game
        document.addEventListener('keydown', (e) => {
          if (!gameStarted) {
            startGame();
            gameStarted = true;
          }
          // Regular game controls (only active after the game has started)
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

      // Pause Game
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

      // Restart Game
      function restartGame() {
        location.reload();
      }

      // Start Game
      function startGame() {
        startScreen.classList.add('hidden');
        gameDiv.classList.remove('hidden');
        gameLoop(performance.now());
        startTimer();
      }

      // Initialize the game
      initGame();