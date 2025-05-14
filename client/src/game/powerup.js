import { expandPaddle } from './paddle.js';
import { speedUpBall } from './ball.js';
import { addLife } from './game.js';

// Power-up types
const PowerUpType = {
  EXPAND: 'expand',   // Expands the paddle
  SPEED: 'speed',     // Speeds up the ball
  LIFE: 'life'        // Extra life
};

// Power-up properties
let powerUps = {
  active: [],
  container: null,
  fallSpeed: 100, // Pixels per second
  nextId: 1       // For unique identification
};

// Initialize power-ups
export function initPowerUps(container) {
  powerUps.container = container;
  powerUps.active = [];
}

// Create a new power-up at the given position
export function createPowerUp(x, y) {
  if (!powerUps.container) {
    powerUps.container = document.getElementById('game-container');
  }
  
  // Determine power-up type (random)
  const types = Object.values(PowerUpType);
  const type = types[Math.floor(Math.random() * types.length)];
  
  // Create power-up element
  const element = document.createElement('div');
  element.className = `powerup powerup-${type}`;
  
  // Add icon based on type
  let icon = '';
  switch (type) {
    case PowerUpType.EXPAND:
      icon = 'E';
      break;
    case PowerUpType.SPEED:
      icon = 'S';
      break;
    case PowerUpType.LIFE:
      icon = 'L';
      break;
  }
  element.textContent = icon;
  
  // Add to container
  powerUps.container.appendChild(element);
  
  // Create power-up object
  const id = powerUps.nextId++;
  const powerUp = {
    id,
    element,
    type,
    x,
    y,
    width: 30,
    height: 15,
    activate: () => activatePowerUp(type)
  };
  
  // Add to active power-ups
  powerUps.active.push(powerUp);
}

// Update power-ups positions
export function updatePowerUps(deltaTime) {
  // Move power-ups down
  powerUps.active.forEach(powerUp => {
    powerUp.y += powerUps.fallSpeed * deltaTime;
    
    // Remove if below bottom of container
    if (powerUp.y > powerUps.container.clientHeight) {
      removePowerUp(powerUp.id);
    }
  });
}

// Render power-ups
export function renderPowerUps() {
  powerUps.active.forEach(powerUp => {
    powerUp.element.style.left = `${powerUp.x - powerUp.width / 2}px`;
    powerUp.element.style.top = `${powerUp.y - powerUp.height / 2}px`;
  });
}

// Remove a power-up by ID
export function removePowerUp(id) {
  const index = powerUps.active.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const powerUp = powerUps.active[index];
    
    // Remove from DOM
    if (powerUp.element.parentNode) {
      powerUp.element.parentNode.removeChild(powerUp.element);
    }
    
    // Remove from array
    powerUps.active.splice(index, 1);
  }
}

// Clear all power-ups
export function clearPowerUps() {
  // Remove all power-up elements
  powerUps.active.forEach(powerUp => {
    if (powerUp.element.parentNode) {
      powerUp.element.parentNode.removeChild(powerUp.element);
    }
  });
  
  // Clear the array
  powerUps.active = [];
}

// Activate a power-up effect
function activatePowerUp(type) {
  switch (type) {
    case PowerUpType.EXPAND:
      expandPaddle();
      console.log('Power-up: Paddle expanded');
      break;
    case PowerUpType.SPEED:
      speedUpBall();
      console.log('Power-up: Ball speed increased');
      break;
    case PowerUpType.LIFE:
      addLife();
      console.log('Power-up: Extra life gained');
      break;
  }
}

// Get power-up properties for collision detection
export function getPowerUpProperties() {
  return powerUps.active.map(powerUp => ({
    id: powerUp.id,
    x: powerUp.x,
    y: powerUp.y,
    width: powerUp.width,
    height: powerUp.height,
    activate: powerUp.activate
  }));
}
