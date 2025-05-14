// This file contains SVG-based sprite definitions for game elements
// These are designed to be lightweight and not require external image assets

// Create an SVG element with the given attributes
export function createSVG(width, height, path, fill) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  
  const pathElement = document.createElementNS(svgNS, "path");
  pathElement.setAttribute("d", path);
  pathElement.setAttribute("fill", fill);
  
  svg.appendChild(pathElement);
  return svg;
}

// Ball sprite (simple circle)
export function createBallSprite() {
  return createSVG(
    12, 12,
    "M6 0 A6 6 0 0 1 6 12 A6 6 0 0 1 6 0",
    "white"
  );
}

// Paddle sprite (rounded rectangle)
export function createPaddleSprite(width = 100, height = 15) {
  return createSVG(
    width, height,
    `M${height/2} 0 L${width - height/2} 0 A${height/2} ${height/2} 0 0 1 ${width - height/2} ${height} L${height/2} ${height} A${height/2} ${height/2} 0 0 1 ${height/2} 0`,
    "cyan"
  );
}

// Brick sprite (rounded rectangle with inset)
export function createBrickSprite(width = 70, height = 20, color = "red") {
  const inset = 3;
  
  return createSVG(
    width, height,
    `M${inset} 0 L${width - inset} 0 A${inset} ${inset} 0 0 1 ${width} ${inset} L${width} ${height - inset} A${inset} ${inset} 0 0 1 ${width - inset} ${height} L${inset} ${height} A${inset} ${inset} 0 0 1 0 ${height - inset} L0 ${inset} A${inset} ${inset} 0 0 1 ${inset} 0 Z
     M${inset * 2} ${inset * 2} L${width - inset * 2} ${inset * 2} L${width - inset * 2} ${height - inset * 2} L${inset * 2} ${height - inset * 2} Z`,
    color
  );
}

// Heart sprite (for lives)
export function createHeartSprite() {
  return createSVG(
    15, 15,
    "M7.5 13.5 C7.5 13.5 1 9 1 4.5 C1 3 2 1 4 1 C5.5 1 7 3 7.5 3.5 C8 3 9.5 1 11 1 C13 1 14 3 14 4.5 C14 9 7.5 13.5 7.5 13.5 Z",
    "cyan"
  );
}

// Power-up sprites
export function createPowerUpSprite(type) {
  let path;
  let color;
  
  switch (type) {
    case 'expand':
      path = "M5 7.5 L5 2.5 L1 7.5 L5 12.5 L5 7.5 Z M25 7.5 L25 12.5 L29 7.5 L25 2.5 L25 7.5 Z";
      color = "#00ffaa";
      break;
    case 'speed':
      path = "M5 7.5 L15 2.5 L15 12.5 Z M15 7.5 L25 2.5 L25 12.5 Z";
      color = "#ff0066";
      break;
    case 'life':
      path = "M15 2 C17.5 2 20 5 20 7 C20 10 15 14 15 14 C15 14 10 10 10 7 C10 5 12.5 2 15 2 Z";
      color = "#ffcc00";
      break;
    default:
      path = "M5 5 L25 5 L25 10 L5 10 Z";
      color = "white";
  }
  
  return createSVG(30, 15, path, color);
}
