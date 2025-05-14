// Ball properties
let ball = {
  element: null,
  x: 0,
  y: 0,
  radius: 6,
  speedX: 0,
  speedY: 0,
  baseSpeed: 300, // Pixels per second
  container: null,
  containerWidth: 0,
  containerHeight: 0,
  isSpedUp: false,
  speedUpTimer: null
};

// Initialize the ball
export function initBall(container) {
  // Create ball element
  ball.element = document.createElement('div');
  ball.element.className = 'ball';
  container.appendChild(ball.element);
  
  // Save container reference and dimensions
  ball.container = container;
  updateContainerDimensions();
  
  // Reset ball to starting position
  resetBall();
  
  // Listen for window resize to update container dimensions
  window.addEventListener('resize', updateContainerDimensions);
  
  return ball;
}

// Update container dimensions on window resize
function updateContainerDimensions() {
  if (ball.container) {
    const rect = ball.container.getBoundingClientRect();
    ball.containerWidth = rect.width;
    ball.containerHeight = rect.height;
  }
}

// Update ball position based on current speed
export function updateBall(deltaTime) {
  if (!ball.element) return;
  
  // Move ball according to its speed and delta time
  ball.x += ball.speedX * deltaTime;
  ball.y += ball.speedY * deltaTime;
  
  // Bounce off walls
  if (ball.x - ball.radius < 0) {
    // Left wall collision
    ball.x = ball.radius;
    ball.speedX = -ball.speedX; // Reverse horizontal direction
  } else if (ball.x + ball.radius > ball.containerWidth) {
    // Right wall collision
    ball.x = ball.containerWidth - ball.radius;
    ball.speedX = -ball.speedX; // Reverse horizontal direction
  }
  
  if (ball.y - ball.radius < 0) {
    // Top wall collision
    ball.y = ball.radius;
    ball.speedY = -ball.speedY; // Reverse vertical direction
  }
  
  // No bottom wall collision here - handled in collision.js to detect when ball is lost
}

// Render ball at current position
export function renderBall() {
  if (!ball.element) return;
  
  // Use translate for better performance
  ball.element.style.left = `${ball.x}px`;
  ball.element.style.top = `${ball.y}px`;
}

// Reset ball to starting position
export function resetBall() {
  if (!ball.container) return;
  
  // Position ball in the middle of the container
  ball.x = ball.containerWidth / 2;
  ball.y = ball.containerHeight / 2;
  
  // Random starting angle (between -45° and 45° from straight up)
  const angle = (Math.random() * 90 - 45) * Math.PI / 180;
  
  // Set velocity based on angle and base speed
  ball.speedY = -Math.cos(angle) * ball.baseSpeed; // Negative to go up
  ball.speedX = Math.sin(angle) * ball.baseSpeed;
  
  // Reset speed-up if active
  if (ball.isSpedUp) {
    unspeedUpBall();
  }
}

// Speed up ball (power-up effect)
export function speedUpBall() {
  // Clear any existing speed-up timer
  if (ball.speedUpTimer) {
    clearTimeout(ball.speedUpTimer);
  }
  
  // Calculate current angle
  const currentSpeed = Math.sqrt(ball.speedX * ball.speedX + ball.speedY * ball.speedY);
  const angle = Math.atan2(ball.speedY, ball.speedX);
  
  // Increase speed by 50%
  const newSpeed = ball.isSpedUp ? currentSpeed : currentSpeed * 1.5;
  
  // Set new velocity based on angle and increased speed
  ball.speedX = Math.cos(angle) * newSpeed;
  ball.speedY = Math.sin(angle) * newSpeed;
  
  // Set sped-up state
  ball.isSpedUp = true;
  
  // Add visual indicator
  ball.element.style.boxShadow = '0 0 10px var(--color-ball)';
  
  // Set timer to revert back
  ball.speedUpTimer = setTimeout(unspeedUpBall, 10000); // 10 seconds
}

// Return ball to normal speed
function unspeedUpBall() {
  if (!ball.isSpedUp) return;
  
  // Calculate current angle
  const currentSpeed = Math.sqrt(ball.speedX * ball.speedX + ball.speedY * ball.speedY);
  const angle = Math.atan2(ball.speedY, ball.speedX);
  
  // Decrease speed back to base speed
  const newSpeed = currentSpeed / 1.5;
  
  // Set new velocity based on angle and decreased speed
  ball.speedX = Math.cos(angle) * newSpeed;
  ball.speedY = Math.sin(angle) * newSpeed;
  
  // Reset sped-up state
  ball.isSpedUp = false;
  
  // Remove visual indicator
  ball.element.style.boxShadow = '0 0 6px var(--color-ball)';
  
  // Clear timer
  if (ball.speedUpTimer) {
    clearTimeout(ball.speedUpTimer);
    ball.speedUpTimer = null;
  }
}

// Get ball properties for collision detection
export function getBallProperties() {
  return {
    x: ball.x,
    y: ball.y,
    radius: ball.radius,
    speedX: ball.speedX,
    speedY: ball.speedY
  };
}

// Set ball direction and speed
export function setBallVector(speedX, speedY) {
  ball.speedX = speedX;
  ball.speedY = speedY;
}
