import './index.css';

// Load game script after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Create and add game container to the DOM
  const gameContainer = document.createElement('div');
  gameContainer.id = 'game-container';
  document.getElementById('root')?.appendChild(gameContainer);

  // Dynamically import game modules
  import('./game/game.js').then(module => {
    const { initGame } = module;
    initGame();
  }).catch(error => {
    console.error('Failed to load game:', error);
    
    // Display error to user
    const errorElement = document.createElement('div');
    errorElement.className = 'game-error';
    errorElement.textContent = 'Failed to load game. Please refresh the page and try again.';
    document.getElementById('root')?.appendChild(errorElement);
  });
});
