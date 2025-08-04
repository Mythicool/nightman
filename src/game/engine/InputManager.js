/**
 * Enhanced Input Manager
 * Handles keyboard and mouse input with proper "just pressed" detection
 */
export class InputManager {
  constructor() {
    this.keys = {};
    this.keysJustPressed = {};
    this.keysJustReleased = {};
    this.mouse = {
      x: 0,
      y: 0,
      clicked: false,
      justClicked: false,
      rightClicked: false
    };
    
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    // Keyboard events
    window.addEventListener('keydown', (e) => {
      if (!this.keys[e.code]) {
        this.keysJustPressed[e.code] = true;
      }
      this.keys[e.code] = true;
      e.preventDefault();
    });
    
    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      this.keysJustReleased[e.code] = true;
      e.preventDefault();
    });
    
    // Mouse events
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    
    window.addEventListener('mousedown', (e) => {
      if (e.button === 0) { // Left click
        this.mouse.clicked = true;
        this.mouse.justClicked = true;
      } else if (e.button === 2) { // Right click
        this.mouse.rightClicked = true;
      }
      e.preventDefault();
    });
    
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouse.clicked = false;
      } else if (e.button === 2) {
        this.mouse.rightClicked = false;
      }
      e.preventDefault();
    });
    
    // Prevent context menu
    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }
  
  update() {
    // Clear "just pressed" states
    this.keysJustPressed = {};
    this.keysJustReleased = {};
    this.mouse.justClicked = false;
  }
  
  isKeyPressed(keyCode) {
    return !!this.keys[keyCode];
  }
  
  isKeyJustPressed(keyCode) {
    return !!this.keysJustPressed[keyCode];
  }
  
  isKeyJustReleased(keyCode) {
    return !!this.keysJustReleased[keyCode];
  }
  
  getMousePosition(canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: this.mouse.x - rect.left,
      y: this.mouse.y - rect.top
    };
  }
  
  isMouseClicked() {
    return this.mouse.clicked;
  }
  
  isMouseJustClicked() {
    return this.mouse.justClicked;
  }
}
