import { getBallProperties, setBallVector } from './ball.js';
import { getPaddleProperties } from './paddle.js';
import { getBrickProperties, removeBrick } from './brick.js';
import { getPowerUpProperties, removePowerUp } from './powerup.js';
import { loseLife } from './game.js';
import { playSound } from './sounds.js';

// Check all game collisions
export function checkCollisions(gameState) {
  const ball = getBallProperties();
  const paddle = getPaddleProperties();
  
  // Check if ball is lost (bottom of screen)
  if (ball.y + ball.radius > paddle.bottom + 20) {
    loseLife();
    return;
  }
  
  // Check paddle collision
  checkPaddleCollision(ball, paddle);
  
  // Check brick collisions
  checkBrickCollisions(ball);
  
  // Check power-up collisions with paddle
  checkPowerUpCollisions(paddle);
}

// Check collision between ball and paddle
function checkPaddleCollision(ball, paddle) {
  // Check if ball is within paddle's horizontal bounds
  if (ball.x >= paddle.left && ball.x <= paddle.right) {
    // Check if ball is touching paddle's top
    const ballBottom = ball.y + ball.radius;
    if (ballBottom >= paddle.top && ball.y <= paddle.top && ball.speedY > 0) {
      // Ball hits paddle
      
      // Calculate ball bounce angle based on where it hit the paddle
      // Hitting the center sends the ball straight up
      // Hitting the edges sends the ball at an angle
      const hitPosition = (ball.x - paddle.x) / (paddle.width / 2); // -1 to 1
      const bounceAngle = hitPosition * Math.PI / 3; // -60° to 60°
      
      // Calculate new ball speed
      const speed = Math.sqrt(ball.speedX * ball.speedX + ball.speedY * ball.speedY);
      const newSpeedX = Math.sin(bounceAngle) * speed;
      const newSpeedY = -Math.cos(bounceAngle) * speed;
      
      // Update ball vector
      setBallVector(newSpeedX, newSpeedY);
      
      // Prevent ball from getting stuck in paddle by moving it above paddle
      ball.y = paddle.top - ball.radius;
      
      // Play paddle hit sound
      playSound('paddleHit');
    }
  }
}

// Check collisions between ball and all bricks
function checkBrickCollisions(ball) {
  const bricks = getBrickProperties();
  
  // For each brick, check collision with ball
  for (let i = 0; i < bricks.length; i++) {
    const brick = bricks[i];
    if (!brick) continue; // Skip null (removed) bricks
    
    // Find closest point on brick to ball center
    let closestX = Math.max(brick.left, Math.min(ball.x, brick.right));
    let closestY = Math.max(brick.top, Math.min(ball.y, brick.bottom));
    
    // Calculate distance between ball center and closest point
    const distanceX = ball.x - closestX;
    const distanceY = ball.y - closestY;
    const distanceSquared = distanceX * distanceX + distanceY * distanceY;
    
    // If distance is less than ball radius, collision occurred
    if (distanceSquared <= ball.radius * ball.radius) {
      // Remove brick
      removeBrick(i);
      
      // Determine if the collision was more horizontal or vertical
      // This affects how the ball bounces
      if (Math.abs(distanceX) < Math.abs(distanceY)) {
        // Vertical collision (top or bottom of brick)
        ball.speedY = -ball.speedY;
        
        if (ball.y < brick.top) {
          // Hit from top
          ball.y = brick.top - ball.radius;
        } else {
          // Hit from bottom
          ball.y = brick.bottom + ball.radius;
        }
      } else {
        // Horizontal collision (left or right of brick)
        ball.speedX = -ball.speedX;
        
        if (ball.x < brick.left) {
          // Hit from left
          ball.x = brick.left - ball.radius;
        } else {
          // Hit from right
          ball.x = brick.right + ball.radius;
        }
      }
      
      // Only handle one collision per frame for simplicity
      break;
    }
  }
}

// Check collisions between power-ups and paddle
function checkPowerUpCollisions(paddle) {
  const powerUps = getPowerUpProperties();
  
  // For each power-up, check collision with paddle
  powerUps.forEach(powerUp => {
    // Check if power-up is within paddle's horizontal bounds
    if (powerUp.x + powerUp.width / 2 >= paddle.left && 
        powerUp.x - powerUp.width / 2 <= paddle.right) {
      // Check if power-up is touching paddle
      if (powerUp.y + powerUp.height / 2 >= paddle.top && 
          powerUp.y - powerUp.height / 2 <= paddle.bottom) {
        // Activate power-up
        powerUp.activate();
        
        // Remove power-up
        removePowerUp(powerUp.id);
        
        // Play power-up sound
        playSound('powerUp');
      }
    }
  });
}
