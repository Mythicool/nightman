/**
 * Sprite Renderer
 * Handles pixel art rendering and sprite management
 */
export class SpriteRenderer {
  constructor(ctx) {
    this.ctx = ctx;
    this.sprites = new Map();
    
    // Pixel art settings
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.webkitImageSmoothingEnabled = false;
    this.ctx.mozImageSmoothingEnabled = false;
    this.ctx.msImageSmoothingEnabled = false;
  }
  
  // Create simple pixel art sprites programmatically
  createCharacterSprite(name, colors, size = 32) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    // Disable smoothing for pixel art
    ctx.imageSmoothingEnabled = false;
    
    // Draw simple character sprite
    this.drawPixelCharacter(ctx, colors, size);
    
    this.sprites.set(name, canvas);
    return canvas;
  }
  
  drawPixelCharacter(ctx, colors, size) {
    const pixelSize = Math.floor(size / 16); // 16x16 pixel grid
    
    // Character outline (simple humanoid shape)
    const pattern = [
      '0000111100000000',
      '0001111110000000',
      '0011111111000000',
      '0011111111000000',
      '0001111110000000',
      '0001111110000000',
      '0011111111000000',
      '0111111111100000',
      '0111111111100000',
      '0011111111000000',
      '0001111110000000',
      '0001100110000000',
      '0001100110000000',
      '0011100111000000',
      '0011000011000000',
      '0110000001100000'
    ];
    
    for (let y = 0; y < pattern.length; y++) {
      for (let x = 0; x < pattern[y].length; x++) {
        if (pattern[y][x] === '1') {
          ctx.fillStyle = colors.primary || '#FFFFFF';
          ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
      }
    }
    
    // Add some details with secondary color
    ctx.fillStyle = colors.secondary || '#CCCCCC';
    // Eyes
    ctx.fillRect(5 * pixelSize, 3 * pixelSize, pixelSize, pixelSize);
    ctx.fillRect(9 * pixelSize, 3 * pixelSize, pixelSize, pixelSize);
    
    // Accent color for details
    if (colors.accent) {
      ctx.fillStyle = colors.accent;
      // Simple clothing/accessory detail
      ctx.fillRect(6 * pixelSize, 7 * pixelSize, 4 * pixelSize, 2 * pixelSize);
    }
  }
  
  createEnemySprite(name, colors, size = 32) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    ctx.imageSmoothingEnabled = false;
    
    // Draw enemy sprite (more angular/threatening)
    this.drawPixelEnemy(ctx, colors, size);
    
    this.sprites.set(name, canvas);
    return canvas;
  }
  
  drawPixelEnemy(ctx, colors, size) {
    const pixelSize = Math.floor(size / 16);
    
    // Enemy pattern (more angular)
    const pattern = [
      '0000011110000000',
      '0001111111100000',
      '0011111111110000',
      '0111111111111000',
      '0111111111111000',
      '0011111111110000',
      '0111111111111000',
      '1111111111111100',
      '1111111111111100',
      '0111111111111000',
      '0011111111110000',
      '0001111111100000',
      '0001111111100000',
      '0011111111110000',
      '0011000000110000',
      '0110000000011000'
    ];
    
    for (let y = 0; y < pattern.length; y++) {
      for (let x = 0; x < pattern[y].length; x++) {
        if (pattern[y][x] === '1') {
          ctx.fillStyle = colors.primary || '#FF4444';
          ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
      }
    }
    
    // Red eyes
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(4 * pixelSize, 3 * pixelSize, 2 * pixelSize, pixelSize);
    ctx.fillRect(10 * pixelSize, 3 * pixelSize, 2 * pixelSize, pixelSize);
  }
  
  createUISprite(name, type, colors, size = 32) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    ctx.imageSmoothingEnabled = false;
    
    switch (type) {
      case 'button':
        this.drawPixelButton(ctx, colors, size);
        break;
      case 'icon':
        this.drawPixelIcon(ctx, colors, size);
        break;
      case 'frame':
        this.drawPixelFrame(ctx, colors, size);
        break;
    }
    
    this.sprites.set(name, canvas);
    return canvas;
  }
  
  drawPixelButton(ctx, colors, size) {
    const border = 2;
    
    // Button background
    ctx.fillStyle = colors.background || '#444444';
    ctx.fillRect(0, 0, size, size);
    
    // Button border
    ctx.fillStyle = colors.border || '#FFFFFF';
    ctx.fillRect(0, 0, size, border);
    ctx.fillRect(0, 0, border, size);
    ctx.fillRect(size - border, 0, border, size);
    ctx.fillRect(0, size - border, size, border);
    
    // Inner area
    ctx.fillStyle = colors.inner || '#666666';
    ctx.fillRect(border, border, size - border * 2, size - border * 2);
  }
  
  drawPixelIcon(ctx, colors, size) {
    // Simple icon (musical note)
    const pixelSize = Math.floor(size / 8);
    
    ctx.fillStyle = colors.primary || '#FFD700';
    
    // Note stem
    ctx.fillRect(2 * pixelSize, 1 * pixelSize, pixelSize, 5 * pixelSize);
    
    // Note head
    ctx.fillRect(1 * pixelSize, 5 * pixelSize, 2 * pixelSize, 2 * pixelSize);
    
    // Note flag
    ctx.fillRect(3 * pixelSize, 1 * pixelSize, 2 * pixelSize, pixelSize);
    ctx.fillRect(3 * pixelSize, 2 * pixelSize, 3 * pixelSize, pixelSize);
  }
  
  drawPixelFrame(ctx, colors, size) {
    const border = 3;
    
    // Outer border
    ctx.fillStyle = colors.outer || '#000000';
    ctx.fillRect(0, 0, size, size);
    
    // Inner border
    ctx.fillStyle = colors.inner || '#FFFFFF';
    ctx.fillRect(border, border, size - border * 2, size - border * 2);
    
    // Center (transparent)
    ctx.clearRect(border * 2, border * 2, size - border * 4, size - border * 4);
  }
  
  // Render sprite at position
  drawSprite(spriteName, x, y, scale = 1) {
    const sprite = this.sprites.get(spriteName);
    if (!sprite) {
      console.warn(`Sprite not found: ${spriteName}`);
      return;
    }
    
    const width = sprite.width * scale;
    const height = sprite.height * scale;
    
    this.ctx.drawImage(sprite, x, y, width, height);
  }
  
  // Draw sprite with rotation
  drawSpriteRotated(spriteName, x, y, rotation, scale = 1) {
    const sprite = this.sprites.get(spriteName);
    if (!sprite) return;
    
    this.ctx.save();
    this.ctx.translate(x + sprite.width * scale / 2, y + sprite.height * scale / 2);
    this.ctx.rotate(rotation);
    this.ctx.drawImage(sprite, -sprite.width * scale / 2, -sprite.height * scale / 2, 
                      sprite.width * scale, sprite.height * scale);
    this.ctx.restore();
  }
  
  // Draw sprite with tint
  drawSpriteTinted(spriteName, x, y, tintColor, scale = 1) {
    const sprite = this.sprites.get(spriteName);
    if (!sprite) return;
    
    // Create tinted version
    const tintedCanvas = document.createElement('canvas');
    tintedCanvas.width = sprite.width;
    tintedCanvas.height = sprite.height;
    const tintCtx = tintedCanvas.getContext('2d');
    
    // Draw original sprite
    tintCtx.drawImage(sprite, 0, 0);
    
    // Apply tint
    tintCtx.globalCompositeOperation = 'multiply';
    tintCtx.fillStyle = tintColor;
    tintCtx.fillRect(0, 0, sprite.width, sprite.height);
    
    // Draw tinted sprite
    this.ctx.drawImage(tintedCanvas, x, y, sprite.width * scale, sprite.height * scale);
  }
  
  // Initialize default sprites
  initializeDefaultSprites() {
    // Character sprites
    this.createCharacterSprite('nightman_leader', {
      primary: '#4A0E4E',
      secondary: '#1A0033',
      accent: '#8B008B'
    });
    
    this.createCharacterSprite('dayman_leader', {
      primary: '#FFD700',
      secondary: '#FFA500',
      accent: '#FFFF00'
    });
    
    // Enemy sprites
    this.createEnemySprite('critic', {
      primary: '#8B4513',
      secondary: '#654321'
    });
    
    this.createEnemySprite('heckler', {
      primary: '#FF4444',
      secondary: '#CC2222'
    });
    
    // UI sprites
    this.createUISprite('button_normal', 'button', {
      background: '#444444',
      border: '#FFFFFF',
      inner: '#666666'
    });
    
    this.createUISprite('button_selected', 'button', {
      background: '#FFD700',
      border: '#FFFFFF',
      inner: '#FFA500'
    });
    
    this.createUISprite('music_note', 'icon', {
      primary: '#FFD700'
    });
    
    console.log('🎨 Default sprites initialized');
  }
  
  // Get sprite for debugging
  getSprite(name) {
    return this.sprites.get(name);
  }
  
  // List all sprites
  listSprites() {
    return Array.from(this.sprites.keys());
  }
}
