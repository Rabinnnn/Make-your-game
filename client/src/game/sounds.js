// Sound definitions
const soundPaths = {
  paddleHit: '/sounds/hit.mp3',     // Use the provided hit.mp3
  brickHit: '/sounds/hit.mp3',      // Use the provided hit.mp3
  loseLife: '/sounds/hit.mp3',      // Use the provided hit.mp3
  gameOver: '/sounds/hit.mp3',      // Use the provided hit.mp3 (different use)
  levelComplete: '/sounds/success.mp3', // Use the provided success.mp3
  powerUp: '/sounds/success.mp3',   // Use the provided success.mp3
  extraLife: '/sounds/success.mp3', // Use the provided success.mp3
  start: '/sounds/hit.mp3',         // Use the provided hit.mp3 (different use)
  pause: '/sounds/hit.mp3',         // Use the provided hit.mp3 (different use)
  resume: '/sounds/hit.mp3'         // Use the provided hit.mp3 (different use)
};

// Sound objects
const sounds = {};

// Initialize sound system
export function initSounds() {
  // Preload all sounds
  for (const [key, path] of Object.entries(soundPaths)) {
    try {
      const audio = new Audio(path);
      audio.volume = 0.3; // Set lower volume by default
      sounds[key] = audio;
    } catch (error) {
      console.error(`Error loading sound ${key} from ${path}:`, error);
    }
  }
  
  // Special handling for background music
  try {
    const bgMusic = new Audio('/sounds/background.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.1; // Lower volume for background music
    sounds.background = bgMusic;
    
    // Start background music on first user interaction (browser policy)
    document.addEventListener('click', startBackgroundMusic, { once: true });
    document.addEventListener('keydown', startBackgroundMusic, { once: true });
  } catch (error) {
    console.error('Error loading background music:', error);
  }
}

// Start playing background music
function startBackgroundMusic() {
  if (sounds.background) {
    sounds.background.play().catch(error => {
      console.warn('Could not play background music:', error);
    });
  }
}

// Play a sound effect
export function playSound(soundName) {
  const sound = sounds[soundName];
  
  if (!sound) {
    console.warn(`Sound "${soundName}" not found`);
    return;
  }
  
  // For non-looping sounds, reset to beginning and play
  if (soundName !== 'background') {
    sound.currentTime = 0;
    sound.play().catch(error => {
      console.warn(`Could not play sound "${soundName}":`, error);
    });
  }
}

// Pause all sounds
export function pauseAllSounds() {
  for (const sound of Object.values(sounds)) {
    sound.pause();
  }
}

// Resume background music
export function resumeBackgroundMusic() {
  if (sounds.background) {
    sounds.background.play().catch(error => {
      console.warn('Could not resume background music:', error);
    });
  }
}

// Set sound volume
export function setSoundVolume(volume) {
  for (const sound of Object.values(sounds)) {
    sound.volume = volume;
  }
  
  // Set background music volume to lower value
  if (sounds.background) {
    sounds.background.volume = volume * 0.4;
  }
}
