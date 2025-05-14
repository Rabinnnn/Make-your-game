# Arkanoid / Brick Breaker Game

A classic Arkanoid/Brick Breaker game built with vanilla JavaScript and DOM manipulation. This game runs at 60+ FPS with smooth animations and includes features like power-ups, multiple levels, pause menu, and performance monitoring.

## Features

- 60+ FPS performance with smooth animations
- Multiple levels with different brick layouts
- Power-up system (expand paddle, speed up ball, extra life)
- Pause menu with continue and restart options
- Game over and level complete screens
- Score tracking and lives system
- Performance monitoring (FPS counter)
- Keyboard controls for smooth paddle movement

## How to Run

1. Clone this repository
2. Navigate to the project directory
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```
5. Open your browser and go to http://localhost:5000

## Game Controls

- **Arrow Left / A**: Move paddle left
- **Arrow Right / D**: Move paddle right
- **P / Escape**: Pause/Unpause game
- **R**: Restart game
- **Enter**: Start next level (when level complete) or restart (when game over)

## Game Rules

1. Break all the bricks to complete a level
2. You have 3 lives initially
3. If the ball falls below the paddle, you lose a life
4. Game ends when you run out of lives
5. Some bricks drop power-ups when destroyed:
   - **E**: Expands the paddle width
   - **S**: Speeds up the ball
   - **L**: Gives an extra life

## Project Structure

- `client/src/game`: Core game files
  - `game.js`: Main game logic and loop
  - `ball.js`: Ball physics and behavior
  - `paddle.js`: Paddle control and movement
  - `brick.js`: Brick creation and management
  - `collision.js`: Collision detection
  - `powerup.js`: Power-up system
  - `levels.js`: Level definitions
  - `ui.js`: Game UI elements
  - `performance.js`: Performance monitoring
  - `sounds.js`: Sound effects and music

## Implementation Details

The game is built using vanilla JavaScript and DOM manipulation without any game frameworks or canvas. The implementation focuses on performance optimization to achieve smooth 60+ FPS gameplay.

Key performance optimizations include:

1. Using `requestAnimationFrame` for the game loop
2. Efficient collision detection
3. CSS optimizations (transform, will-change)
4. Minimal DOM updates
5. Time-based movement (deltaTime) for consistent motion

## Technical Requirements

- Modern web browser with ES6 support
- Node.js and npm for development

## Credits

Created as part of a coding challenge to build a game with plain JS/DOM at 60+ FPS.

## License

MIT