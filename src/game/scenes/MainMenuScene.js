import { Scene } from '../engine/Scene.js';

/**
 * Main Menu Scene
 * The first scene players see - faction selection and game start
 */
export class MainMenuScene extends Scene {
  constructor() {
    super('MainMenu');
    
    this.selectedOption = 0;
    this.menuOptions = [
      { text: '🌙 JOIN THE NIGHTMAN', action: 'selectNightman' },
      { text: '☀️ JOIN THE DAYMAN', action: 'selectDayman' },
      { text: '❓ HOW TO PLAY', action: 'showHelp' },
      { text: '🎵 CREDITS', action: 'showCredits' }
    ];
    
    this.title = 'NIGHTMAN vs. DAYMAN RPG';
    this.subtitle = 'Master of Karate and Friendship for Everyone';
    
    this.animationTime = 0;
    this.keyPressed = false;
  }
  
  enter() {
    super.enter();
    this.selectedOption = 0;
    this.animationTime = 0;
  }
  
  update(deltaTime) {
    super.update(deltaTime);
    
    this.animationTime += deltaTime;
    
    // Handle input
    this.handleMenuInput();
  }
  
  handleMenuInput() {
    if (!this.game) return;

    // Check for key presses using improved input system
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedOption = Math.max(0, this.selectedOption - 1);
    }

    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedOption = Math.min(this.menuOptions.length - 1, this.selectedOption + 1);
    }

    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      this.selectOption();
    }
  }
  
  selectOption() {
    const option = this.menuOptions[this.selectedOption];
    console.log(`🎮 Selected: ${option.text}`);
    
    switch (option.action) {
      case 'selectNightman':
        this.startGame('nightman');
        break;
      case 'selectDayman':
        this.startGame('dayman');
        break;
      case 'showHelp':
        // TODO: Implement help scene
        console.log('📖 Help not implemented yet');
        break;
      case 'showCredits':
        // TODO: Implement credits scene
        console.log('🎵 Credits not implemented yet');
        break;
    }
  }
  
  startGame(faction) {
    console.log(`🎭 Starting game as ${faction.toUpperCase()}`);

    // Transition to character creation
    if (this.game.scenes.has('characterCreation')) {
      const charCreationScene = this.game.scenes.get('characterCreation');
      charCreationScene.setFaction(faction);
      this.game.setScene('characterCreation');
    } else {
      console.warn('Character creation scene not found!');
    }
  }
  
  render(ctx) {
    super.render(ctx);
    
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Background gradient effect
    const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    gradient.addColorStop(0, '#1a0033');
    gradient.addColorStop(0.5, '#000000');
    gradient.addColorStop(1, '#330a00');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Animated stars
    this.renderStars(ctx);
    
    // Title
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 32px Courier New';
    ctx.textAlign = 'center';
    
    const titleY = centerY - 150;
    ctx.fillText(this.title, centerX, titleY);
    
    // Subtitle
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '16px Courier New';
    ctx.fillText(this.subtitle, centerX, titleY + 40);
    
    // Menu options
    this.renderMenu(ctx, centerX, centerY);
    
    // Instructions
    ctx.fillStyle = '#888888';
    ctx.font = '12px Courier New';
    ctx.fillText('Use ARROW KEYS or WASD to navigate, ENTER/SPACE to select', centerX, ctx.canvas.height - 30);
  }
  
  renderStars(ctx) {
    // Simple animated star field
    const starCount = 50;
    for (let i = 0; i < starCount; i++) {
      const x = (i * 37) % ctx.canvas.width;
      const y = (i * 73 + this.animationTime * 20) % ctx.canvas.height;
      const brightness = Math.sin(this.animationTime * 2 + i) * 0.5 + 0.5;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.8})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  
  renderMenu(ctx, centerX, centerY) {
    const menuStartY = centerY - 20;
    const lineHeight = 40;
    
    for (let i = 0; i < this.menuOptions.length; i++) {
      const option = this.menuOptions[i];
      const y = menuStartY + i * lineHeight;
      const isSelected = i === this.selectedOption;
      
      // Selection highlight
      if (isSelected) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
        ctx.fillRect(centerX - 200, y - 20, 400, 30);
        
        // Selection arrows
        ctx.fillStyle = '#FFD700';
        ctx.font = '20px Courier New';
        ctx.fillText('►', centerX - 220, y);
        ctx.fillText('◄', centerX + 220, y);
      }
      
      // Menu text
      ctx.fillStyle = isSelected ? '#FFD700' : '#FFFFFF';
      ctx.font = isSelected ? 'bold 18px Courier New' : '16px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText(option.text, centerX, y);
    }
  }
}
