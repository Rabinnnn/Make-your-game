import { createPowerUp } from './powerup.js';
import { playSound } from './sounds.js';
import { addPoints } from './game.js';

// Brick properties
const brickColors = [
  'var(--color-brick-1)',
  'var(--color-brick-2)',
  'var(--color-brick-3)',
  'var(--color-brick-4)'
];

let bricks = {
  elements: [],
  width: 70,
  height: 20,
  padding: 10,
  offsetTop: 50,
  offsetLeft: 30,
  container: null
};

// Initialize bricks based on level layout
export function initBricks(container, level) {
  bricks.container = container;
  bricks.elements = [];
  
  // Create brick layout based on level
  createBrickLayout(level);
}

// Create brick elements based on level layout
function createBrickLayout(level) {
  if (!level || !level.layout) return;
  
  const containerWidth = bricks.container.clientWidth;
  
  // Calculate brick dimensions based on container width
  const totalBricksWidth = containerWidth - 2 * bricks.offsetLeft;
  const cols = Math.min(level.columns, Math.floor((totalBricksWidth + bricks.padding) / (bricks.width + bricks.padding)));
  bricks.width = (totalBricksWidth - (cols - 1) * bricks.padding) / cols;
  
  // Process level layout
  for (let row = 0; row < level.layout.length; row++) {
    for (let col = 0; col < level.layout[row].length; col++) {
      const brickType = level.layout[row][col];
      
      // Skip empty spaces (0)
      if (brickType === 0) continue;
      
      // Calculate brick position
      const x = col * (bricks.width + bricks.padding) + bricks.offsetLeft;
      const y = row * (bricks.height + bricks.padding) + bricks.offsetTop;
      
      // Create brick element with type (1-based index)
      createBrick(x, y, brickType);
    }
  }
}

// Create a single brick element
function createBrick(x, y, type) {
  // Create brick DOM element
  const brick = document.createElement('div');
  brick.className = 'brick';
  brick.dataset.type = type;
  
  // Position brick
  brick.style.left = `${x}px`;
  brick.style.top = `${y}px`;
  brick.style.width = `${bricks.width}px`;
  brick.style.height = `${bricks.height}px`;
  
  // Set brick color based on type
  const colorIndex = (type - 1) % brickColors.length;
  brick.style.backgroundColor = brickColors[colorIndex];
  
  // Add brick to DOM
  bricks.container.appendChild(brick);
  
  // Store brick element and properties for collision detection
  bricks.elements.push({
    element: brick,
    left: x,
    right: x + bricks.width,
    top: y,
    bottom: y + bricks.height,
    type: type,
    hit: false
  });
}

// Render bricks (mostly for handling animations and effects)
export function renderBricks() {
  // Since bricks are static, there's not much to do here
  // This function is mainly for consistent structure with other game objects
}

// Remove a brick when hit
export function removeBrick(index) {
  const brick = bricks.elements[index];
  
  // Skip if brick is null or was already hit
  if (!brick || brick.hit) return;
  
  // Mark as hit
  brick.hit = true;
  
  // Play hit animation
  brick.element.classList.add('hit');
  
  // Play sound
  playSound('brickHit');
  
  // Add points based on brick type
  addPoints(brick.type * 10);
  
  // Remove after animation completes
  setTimeout(() => {
    // Check if brick still exists (could be cleared by level change)
    if (!bricks.elements[index]) return;
    
    // Random chance to spawn a power-up (20%)
    if (Math.random() < 0.2) {
      const brickCenter = {
        x: (brick.left + brick.right) / 2,
        y: (brick.top + brick.bottom) / 2
      };
      
      createPowerUp(brickCenter.x, brickCenter.y);
    }
    
    // Remove from DOM
    if (brick.element && brick.element.parentNode) {
      brick.element.parentNode.removeChild(brick.element);
    }
    
    // Remove from array (replaced with null to maintain indices)
    bricks.elements[index] = null;
  }, 100);
}

// Reset bricks for a new level
export function resetBricks(level) {
  // Remove all existing bricks
  bricks.elements.forEach(brick => {
    if (brick && brick.element && brick.element.parentNode) {
      brick.element.parentNode.removeChild(brick.element);
    }
  });
  
  // Clear the bricks array
  bricks.elements = [];
  
  // Create new brick layout
  createBrickLayout(level);
}

// Get brick properties for collision detection
export function getBrickProperties() {
  // Filter out null entries (removed bricks)
  return bricks.elements.filter(brick => brick !== null);
}
