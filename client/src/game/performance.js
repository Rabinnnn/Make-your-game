// Performance tracking variables
let fps = 0;
let frameCount = 0;
let lastFpsUpdate = 0;
let fpsUpdateInterval = 500; // Update FPS display every 500ms
let fpsCounter;

// Initialize performance monitoring
export function startPerformanceMonitoring() {
  // Create FPS counter element
  fpsCounter = document.createElement('div');
  fpsCounter.className = 'fps-counter';
  fpsCounter.textContent = 'FPS: 0';
  document.getElementById('game-container').appendChild(fpsCounter);
}

// Update performance measurements
export function updatePerformance(deltaTime) {
  // Update frame count
  frameCount++;
  
  // Calculate FPS every fpsUpdateInterval
  const now = performance.now();
  if (now - lastFpsUpdate >= fpsUpdateInterval) {
    // Calculate FPS: frames / seconds
    fps = Math.round((frameCount * 1000) / (now - lastFpsUpdate));
    
    // Reset frame count and update timestamp
    frameCount = 0;
    lastFpsUpdate = now;
  }
}

// Render performance metrics
export function renderPerformance() {
  if (fpsCounter) {
    // Update FPS counter text
    fpsCounter.textContent = `FPS: ${fps}`;
    
    // Color-code based on performance
    if (fps >= 58) {
      fpsCounter.style.color = '#00ff00'; // Green
    } else if (fps >= 45) {
      fpsCounter.style.color = '#ffff00'; // Yellow
    } else {
      fpsCounter.style.color = '#ff0000'; // Red
    }
  }
}

// Get current FPS
export function getFPS() {
  return fps;
}

// Debug performance
export function logPerformance() {
  console.log(`Current FPS: ${fps}`);
}
