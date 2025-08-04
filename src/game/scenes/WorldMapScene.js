import { Scene } from '../engine/Scene.js';
import { WORLD_ZONES, WorldProgression } from '../data/WorldZones.js';

/**
 * World Map Scene
 * Allows players to navigate between different musical zones
 */
export class WorldMapScene extends Scene {
  constructor() {
    super('WorldMap');
    
    this.worldProgression = new WorldProgression();
    this.selectedZoneIndex = 0;
    this.availableZones = [];
    
    // UI state
    this.animationTime = 0;
    this.cameraX = 0;
    this.cameraY = 0;
    this.targetCameraX = 0;
    this.targetCameraY = 0;
    
    // Zone positions on the map (for visual layout)
    this.zonePositions = {
      harmonyHills: { x: 400, y: 500 },
      glamRockGorge: { x: 200, y: 350 },
      darkJazzAlley: { x: 100, y: 200 },
      edmCitadel: { x: 700, y: 200 },
      grimePit: { x: 400, y: 150 },
      operaOfTheSoul: { x: 400, y: 50 }
    };
  }
  
  enter() {
    super.enter();
    this.updateAvailableZones();
    this.selectedZoneIndex = 0;
    this.animationTime = 0;
    
    // Center camera on first available zone
    if (this.availableZones.length > 0) {
      const firstZone = this.availableZones[0];
      const pos = this.zonePositions[firstZone.id];
      if (pos) {
        this.targetCameraX = pos.x - 400; // Center on screen
        this.targetCameraY = pos.y - 300;
      }
    }
  }
  
  updateAvailableZones() {
    const playerLevel = this.game?.gameData?.playerParty?.partyLevel || 1;
    const availableZoneIds = this.worldProgression.getAvailableZones(playerLevel);
    
    this.availableZones = availableZoneIds.map(zoneId => {
      const zone = WORLD_ZONES[zoneId.toUpperCase()];
      return {
        id: zoneId,
        ...zone,
        isCompleted: this.worldProgression.isZoneCompleted(zoneId)
      };
    });
  }
  
  update(deltaTime) {
    super.update(deltaTime);
    this.animationTime += deltaTime;
    
    // Smooth camera movement
    this.cameraX += (this.targetCameraX - this.cameraX) * deltaTime * 3;
    this.cameraY += (this.targetCameraY - this.cameraY) * deltaTime * 3;
    
    this.handleInput();
  }
  
  handleInput() {
    if (!this.game || this.availableZones.length === 0) return;
    
    // Zone selection
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedZoneIndex = Math.max(0, this.selectedZoneIndex - 1);
      this.updateCameraTarget();
    }
    
    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedZoneIndex = Math.min(this.availableZones.length - 1, this.selectedZoneIndex + 1);
      this.updateCameraTarget();
    }
    
    // Enter zone
    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      this.enterSelectedZone();
    }
    
    // Return to menu
    if (this.game.isKeyJustPressed('Escape') || this.game.isKeyJustPressed('Backspace')) {
      this.game.setScene('mainMenu');
    }
  }
  
  updateCameraTarget() {
    if (this.availableZones.length === 0) return;
    
    const selectedZone = this.availableZones[this.selectedZoneIndex];
    const pos = this.zonePositions[selectedZone.id];
    
    if (pos) {
      this.targetCameraX = pos.x - 400;
      this.targetCameraY = pos.y - 300;
    }
  }
  
  enterSelectedZone() {
    if (this.availableZones.length === 0) return;
    
    const selectedZone = this.availableZones[this.selectedZoneIndex];
    console.log(`🗺️ Entering zone: ${selectedZone.name}`);
    
    // Set current zone
    this.worldProgression.currentZone = selectedZone.id;
    
    // For now, start a combat encounter from this zone
    // In a full implementation, this would go to a zone-specific scene
    this.startZoneEncounter(selectedZone);
  }
  
  startZoneEncounter(zone) {
    if (!this.game.scenes.has('combat')) {
      console.warn('Combat scene not available');
      return;
    }
    
    // Get the first encounter from the zone
    const encounter = zone.encounters[0];
    if (!encounter) {
      console.warn('No encounters in zone');
      return;
    }
    
    // Transition to combat
    this.game.setScene('combat');
    
    // Start the encounter
    import('../entities/Enemy.js').then(({ createEnemy }) => {
      const enemies = encounter.enemies.map(enemyType => 
        createEnemy(enemyType, zone.difficulty)
      );
      
      const combatScene = this.game.scenes.get('combat');
      combatScene.startCombat(this.game.gameData.playerParty, enemies);
      
      console.log(`⚔️ Started encounter: ${encounter.name}`);
    });
  }
  
  render(ctx) {
    super.render(ctx);
    
    // Background
    this.renderBackground(ctx);
    
    // World map
    this.renderWorldMap(ctx);
    
    // Zone information
    this.renderZoneInfo(ctx);
    
    // UI elements
    this.renderUI(ctx);
  }
  
  renderBackground(ctx) {
    // Starry space background
    const gradient = ctx.createRadialGradient(
      ctx.canvas.width / 2, ctx.canvas.height / 2, 0,
      ctx.canvas.width / 2, ctx.canvas.height / 2, ctx.canvas.width
    );
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0f0f23');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Animated stars
    for (let i = 0; i < 100; i++) {
      const x = (i * 37 + this.cameraX * 0.1) % ctx.canvas.width;
      const y = (i * 73 + this.cameraY * 0.1) % ctx.canvas.height;
      const brightness = Math.sin(this.animationTime * 2 + i) * 0.5 + 0.5;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.8})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  
  renderWorldMap(ctx) {
    ctx.save();
    ctx.translate(-this.cameraX, -this.cameraY);
    
    // Render zone connections
    this.renderZoneConnections(ctx);
    
    // Render zones
    Object.entries(this.zonePositions).forEach(([zoneId, pos]) => {
      const zone = WORLD_ZONES[zoneId.toUpperCase()];
      const isUnlocked = this.worldProgression.isZoneUnlocked(zoneId);
      const isCompleted = this.worldProgression.isZoneCompleted(zoneId);
      const isSelected = this.availableZones[this.selectedZoneIndex]?.id === zoneId;
      
      this.renderZoneNode(ctx, zone, pos, isUnlocked, isCompleted, isSelected);
    });
    
    ctx.restore();
  }
  
  renderZoneConnections(ctx) {
    // Draw lines between connected zones
    Object.entries(WORLD_ZONES).forEach(([zoneKey, zone]) => {
      const fromPos = this.zonePositions[zone.id];
      if (!fromPos || !zone.unlocks) return;
      
      zone.unlocks.forEach(unlockZoneId => {
        const toPos = this.zonePositions[unlockZoneId.toLowerCase()];
        if (!toPos) return;
        
        const isUnlocked = this.worldProgression.isZoneUnlocked(unlockZoneId.toLowerCase());
        
        ctx.strokeStyle = isUnlocked ? '#444444' : '#222222';
        ctx.lineWidth = 2;
        ctx.setLineDash(isUnlocked ? [] : [5, 5]);
        
        ctx.beginPath();
        ctx.moveTo(fromPos.x, fromPos.y);
        ctx.lineTo(toPos.x, toPos.y);
        ctx.stroke();
        
        ctx.setLineDash([]);
      });
    });
  }
  
  renderZoneNode(ctx, zone, pos, isUnlocked, isCompleted, isSelected) {
    if (!zone) return;
    
    const radius = isSelected ? 35 : 30;
    
    // Zone circle
    ctx.fillStyle = isUnlocked ? 
      (isCompleted ? '#00AA00' : zone.theme.primaryColor) : 
      '#333333';
    
    if (isSelected) {
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius + 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Zone icon/text
    ctx.fillStyle = isUnlocked ? '#FFFFFF' : '#666666';
    ctx.font = 'bold 12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(zone.name.split(' ')[0], pos.x, pos.y + 4);
    
    // Completion indicator
    if (isCompleted) {
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 16px Courier New';
      ctx.fillText('★', pos.x, pos.y - 40);
    }
    
    // Difficulty indicator
    if (isUnlocked) {
      ctx.fillStyle = '#CCCCCC';
      ctx.font = '10px Courier New';
      ctx.fillText(`Lv.${zone.requiredLevel}`, pos.x, pos.y + 50);
    }
  }
  
  renderZoneInfo(ctx) {
    if (this.availableZones.length === 0) return;
    
    const selectedZone = this.availableZones[this.selectedZoneIndex];
    const infoX = 50;
    const infoY = 50;
    const infoWidth = 300;
    const infoHeight = 200;
    
    // Info panel background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(infoX, infoY, infoWidth, infoHeight);
    
    ctx.strokeStyle = selectedZone.theme.primaryColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(infoX, infoY, infoWidth, infoHeight);
    
    // Zone information
    ctx.fillStyle = selectedZone.theme.primaryColor;
    ctx.font = 'bold 18px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText(selectedZone.name, infoX + 10, infoY + 25);
    
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.fillText(`Genre: ${selectedZone.genre}`, infoX + 10, infoY + 45);
    ctx.fillText(`Difficulty: ${selectedZone.difficulty}`, infoX + 10, infoY + 60);
    ctx.fillText(`Required Level: ${selectedZone.requiredLevel}`, infoX + 10, infoY + 75);
    
    // Description (word wrapped)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px Courier New';
    this.wrapText(ctx, selectedZone.description, infoX + 10, infoY + 100, infoWidth - 20, 14);
    
    // Status
    const status = selectedZone.isCompleted ? 'COMPLETED' : 'AVAILABLE';
    ctx.fillStyle = selectedZone.isCompleted ? '#00FF00' : '#FFD700';
    ctx.font = 'bold 12px Courier New';
    ctx.fillText(status, infoX + 10, infoY + 180);
  }
  
  renderUI(ctx) {
    // Instructions
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(
      'WASD/Arrows: Navigate | Enter: Enter Zone | Esc: Return to Menu',
      ctx.canvas.width / 2,
      ctx.canvas.height - 20
    );
    
    // Party info
    if (this.game?.gameData?.playerParty) {
      const party = this.game.gameData.playerParty;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '14px Courier New';
      ctx.textAlign = 'right';
      ctx.fillText(`Party Level: ${party.partyLevel}`, ctx.canvas.width - 20, 30);
      ctx.fillText(`Members: ${party.getAliveMembers().length}/3`, ctx.canvas.width - 20, 50);
    }
  }
  
  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  }
}
