// Define background images
// These are from the pre-fetched stock photos
const backgrounds = [
  // Retro grid background
  "https://pixabay.com/get/ge5b88d6e8f1cdad04b3c444a0f46e7630b061870d1c63757e86a5a75d1cfa82cc4132c80002656d68f640ae8b4585f9f000ac1680c86f8983419835f464e45c8_1280.jpg",
  
  // Dark space background
  "https://pixabay.com/get/g58b00ab43e6c9941a0fd18d995c982f40f464fb38bafd42d451650f1af97b54e7573e94d87c7abdf88178dcf5a2f18695e633281b47b4d3f43f787a825d18b4e_1280.jpg",
  
  // Blue abstract background
  "https://pixabay.com/get/g4c5bb55658ce3b2c2e4aa40e8c67ffb8c90e7997635a56a3e77514ff2044ab911b18d819dab5c35cf8f32aad77160e7c41f81b5bbc8a3d4d412463e70e191dd1_1280.jpg",
  
  // Digital wave background
  "https://pixabay.com/get/g71a9cf4cdd4ccd054dd23dc30ded636f2a594cd72bb0186fc7e0084e5488ab258c0cbfc3b45c7f9b2da97689277852fda6ba748e98804656b0e7b1473d99c2ef_1280.jpg"
];

// Pre-load images
const preloadedBackgrounds = backgrounds.map(src => {
  const img = new Image();
  img.src = src;
  return img;
});

// Used backgrounds tracker to avoid repeating the same background
let lastBackgroundIndex = -1;

// Set a random background on the game container
export function setRandomBackground(container) {
  // Get a random background (different from the last one if possible)
  let randomIndex;
  
  if (backgrounds.length > 1) {
    do {
      randomIndex = Math.floor(Math.random() * backgrounds.length);
    } while (randomIndex === lastBackgroundIndex);
    
    lastBackgroundIndex = randomIndex;
  } else {
    randomIndex = 0;
  }
  
  // Apply the background
  container.style.backgroundImage = `url('${backgrounds[randomIndex]}')`;
  
  // Apply a dark overlay to ensure game elements are visible
  container.style.backgroundBlendMode = 'multiply';
  container.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
}
