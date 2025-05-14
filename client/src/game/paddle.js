// Paddle properties
let paddle = {
  element: null,
  width: 100,
  height: 15,
  x: 0,
  speed: 500, // Pixels per second
  container: null,
  containerWidth: 0,
  isExpanded: false,
  expandTimer: null
};

// Initialize the paddle
export function initPaddle(container) {
  // Create paddle element
  paddle.element = document.createElement('div');
  paddle.element.className = 'paddle';
  container.appendChild(paddle.element);
  
  // Save container reference and dimensions
  paddle.container = container;
  updateContainerDimensions();
  
  // Position paddle initially
  resetPaddle();
  
  // Update paddle size
  updatePaddleSize();
  
  // Listen for window resize to update container dimensions
  window.addEventListener('resize', updateContainerDimensions);
  
  return paddle;
}

// Update container dimensions on window resize
function updateContainerDimensions() {
  if (paddle.container) {
    const rect = paddle.container.getBoundingClientRect();
    paddle.containerWidth = rect.width;
  }
}

// Update paddle size and style
function updatePaddleSize() {
  if (paddle.element) {
    paddle.element.style.width = `${paddle.width}px`;
    paddle.element.style.height = `${paddle.height}px`;
  }
}

// Update paddle position based on keyboard input
export function updatePaddle(keysPressed, deltaTime) {
  if (!paddle.element) return;
  
  let movement = 0;
  
  // Left and right movement based on key presses
  if (keysPressed.left) {
    movement -= paddle.speed * deltaTime;
  }
  
  if (keysPressed.right) {
    movement += paddle.speed * deltaTime;
  }
  
  // Update paddle position
  paddle.x += movement;
  
  // Constrain paddle to container bounds
  const halfPaddleWidth = paddle.width / 2;
  const minX = halfPaddleWidth;
  const maxX = paddle.containerWidth - halfPaddleWidth;
  
  if (paddle.x < minX) paddle.x = minX;
  if (paddle.x > maxX) paddle.x = maxX;
}

// Render paddle at current position
export function renderPaddle() {
  if (!paddle.element) return;
  
  // Use transform for better performance
  paddle.element.style.left = `${paddle.x}px`;
}

// Reset paddle to starting position
export function resetPaddle() {
  if (!paddle.container) return;
  
  // Center paddle horizontally
  paddle.x = paddle.containerWidth / 2;
  
  // Reset paddle size if it was expanded
  if (paddle.isExpanded) {
    unexpandPaddle();
  }
}

// Expand paddle (power-up effect)
export function expandPaddle() {
  // Clear any existing expand timer
  if (paddle.expandTimer) {
    clearTimeout(paddle.expandTimer);
  }
  
  // Set expanded state
  paddle.isExpanded = true;
  paddle.width = 160; // Expanded width
  updatePaddleSize();
  
  // Add visual indicator
  paddle.element.style.boxShadow = '0 0 15px var(--color-paddle)';
  
  // Set timer to revert back
  paddle.expandTimer = setTimeout(unexpandPaddle, 10000); // 10 seconds
}

// Unexpand paddle (revert to normal size)
function unexpandPaddle() {
  paddle.isExpanded = false;
  paddle.width = 100; // Normal width
  updatePaddleSize();
  
  // Remove visual indicator
  paddle.element.style.boxShadow = '0 0 10px var(--color-paddle)';
  
  // Clear timer
  if (paddle.expandTimer) {
    clearTimeout(paddle.expandTimer);
    paddle.expandTimer = null;
  }
}

// Get paddle properties for collision detection
export function getPaddleProperties() {
  return {
    x: paddle.x,
    y: paddle.container.clientHeight - 20 - paddle.height / 2, // Bottom of container minus offset and half height
    width: paddle.width,
    height: paddle.height,
    left: paddle.x - paddle.width / 2,
    right: paddle.x + paddle.width / 2,
    top: paddle.container.clientHeight - 20 - paddle.height,
    bottom: paddle.container.clientHeight - 20
  };
}
