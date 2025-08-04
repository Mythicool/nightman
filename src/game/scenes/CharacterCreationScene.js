import { Scene } from '../engine/Scene.js';
import { PartySystem } from '../systems/PartySystem.js';
import { FACTIONS } from '../data/Factions.js';
import { CHARACTER_TEMPLATES } from '../data/CharacterClasses.js';

/**
 * Character Creation Scene
 * Allows players to create their party after choosing a faction
 */
export class CharacterCreationScene extends Scene {
  constructor() {
    super('CharacterCreation');
    
    this.selectedFaction = null;
    this.party = null;
    this.currentStep = 'faction'; // 'faction', 'characters', 'formation', 'confirm'
    this.selectedCharacterIndex = 0;
    this.availableTemplates = [];
    this.selectedTemplates = [];
    
    this.animationTime = 0;
  }
  
  enter() {
    super.enter();
    this.currentStep = 'faction';
    this.selectedCharacterIndex = 0;
    this.animationTime = 0;
  }
  
  setFaction(factionId) {
    this.selectedFaction = FACTIONS[factionId.toUpperCase()];
    this.availableTemplates = Object.values(CHARACTER_TEMPLATES).filter(
      template => template.faction === factionId
    );
    this.selectedTemplates = [];
    this.currentStep = 'characters';
    
    console.log(`🎭 Selected faction: ${this.selectedFaction.name}`);
  }
  
  update(deltaTime) {
    super.update(deltaTime);
    this.animationTime += deltaTime;
    this.handleInput();
  }
  
  handleInput() {
    if (!this.game) return;
    
    switch (this.currentStep) {
      case 'faction':
        this.handleFactionInput();
        break;
      case 'characters':
        this.handleCharacterInput();
        break;
      case 'formation':
        this.handleFormationInput();
        break;
      case 'confirm':
        this.handleConfirmInput();
        break;
    }
  }
  
  handleFactionInput() {
    if (this.game.isKeyJustPressed('Digit1')) {
      this.setFaction('nightman');
    } else if (this.game.isKeyJustPressed('Digit2')) {
      this.setFaction('dayman');
    }
  }
  
  handleCharacterInput() {
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedCharacterIndex = Math.max(0, this.selectedCharacterIndex - 1);
    }
    
    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedCharacterIndex = Math.min(
        this.availableTemplates.length - 1,
        this.selectedCharacterIndex + 1
      );
    }
    
    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      this.selectCharacter();
    }
    
    if (this.game.isKeyJustPressed('Backspace')) {
      this.removeLastCharacter();
    }
    
    if (this.game.isKeyJustPressed('KeyC') && this.selectedTemplates.length === 3) {
      this.currentStep = 'formation';
    }
  }
  
  handleFormationInput() {
    // Formation selection logic would go here
    if (this.game.isKeyJustPressed('Enter')) {
      this.currentStep = 'confirm';
    }
    
    if (this.game.isKeyJustPressed('Backspace')) {
      this.currentStep = 'characters';
    }
  }
  
  handleConfirmInput() {
    if (this.game.isKeyJustPressed('Enter')) {
      this.createPartyAndStart();
    }
    
    if (this.game.isKeyJustPressed('Backspace')) {
      this.currentStep = 'formation';
    }
  }
  
  selectCharacter() {
    if (this.selectedTemplates.length >= 3) return;
    
    const template = this.availableTemplates[this.selectedCharacterIndex];
    if (!this.selectedTemplates.includes(template)) {
      this.selectedTemplates.push(template);
      console.log(`✅ Selected: ${template.name}`);
    }
  }
  
  removeLastCharacter() {
    if (this.selectedTemplates.length > 0) {
      const removed = this.selectedTemplates.pop();
      console.log(`❌ Removed: ${removed.name}`);
    }
  }
  
  createPartyAndStart() {
    // Create the party
    this.party = new PartySystem();

    // Add selected characters
    this.selectedTemplates.forEach(template => {
      const character = PartySystem.createCharacterFromTemplate(template, this.selectedFaction);
      this.party.addMember(character);
    });

    // Set default formation
    this.party.setFormation(0, 1, 2);

    // Store party in game data
    this.game.gameData.playerFaction = this.selectedFaction.id;
    this.game.gameData.playerParty = this.party;

    console.log('🎉 Party created! Starting adventure...');

    // Transition to world map
    if (this.game.scenes.has('worldMap')) {
      this.game.setScene('worldMap');
      console.log('🗺️ Opening world map...');
    } else {
      console.log('🗺️ World map scene not found...');
    }
  }
  
  render(ctx) {
    super.render(ctx);
    
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Background
    this.renderBackground(ctx);
    
    switch (this.currentStep) {
      case 'faction':
        this.renderFactionSelection(ctx, centerX, centerY);
        break;
      case 'characters':
        this.renderCharacterSelection(ctx, centerX, centerY);
        break;
      case 'formation':
        this.renderFormationSelection(ctx, centerX, centerY);
        break;
      case 'confirm':
        this.renderConfirmation(ctx, centerX, centerY);
        break;
    }
  }
  
  renderBackground(ctx) {
    // Faction-themed background
    if (this.selectedFaction) {
      const colors = this.selectedFaction.colors;
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, colors.primary);
      gradient.addColorStop(1, colors.secondary);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    } else {
      // Neutral background
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }
  }
  
  renderFactionSelection(ctx, centerX, centerY) {
    // Title
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 28px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('CHOOSE YOUR FACTION', centerX, centerY - 100);
    
    // Faction options
    const factions = [
      { key: '1', faction: FACTIONS.NIGHTMAN },
      { key: '2', faction: FACTIONS.DAYMAN }
    ];
    
    factions.forEach((option, index) => {
      const y = centerY + (index - 0.5) * 80;
      
      // Faction box
      ctx.fillStyle = option.faction.colors.primary;
      ctx.fillRect(centerX - 200, y - 30, 400, 60);
      
      // Faction text
      ctx.fillStyle = option.faction.colors.text;
      ctx.font = 'bold 20px Courier New';
      ctx.fillText(`[${option.key}] ${option.faction.name}`, centerX, y - 5);
      
      ctx.font = '14px Courier New';
      ctx.fillText(option.faction.title, centerX, y + 15);
    });
    
    // Instructions
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.fillText('Press 1 or 2 to select your faction', centerX, centerY + 150);
  }
  
  renderCharacterSelection(ctx, centerX, centerY) {
    // Title
    ctx.fillStyle = this.selectedFaction.colors.accent;
    ctx.font = 'bold 24px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(`${this.selectedFaction.name} - Select Your Band`, centerX, 50);
    
    // Selected characters display
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '16px Courier New';
    ctx.fillText(`Selected: ${this.selectedTemplates.length}/3`, centerX - 250, 100);
    
    this.selectedTemplates.forEach((template, index) => {
      ctx.fillText(`${index + 1}. ${template.name}`, centerX - 250, 130 + index * 25);
    });
    
    // Available characters list
    const startY = 150;
    this.availableTemplates.forEach((template, index) => {
      const y = startY + index * 40;
      const isSelected = index === this.selectedCharacterIndex;
      const isChosen = this.selectedTemplates.includes(template);
      
      // Highlight current selection
      if (isSelected) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
        ctx.fillRect(50, y - 15, 700, 30);
      }
      
      // Character info
      ctx.fillStyle = isChosen ? '#888888' : '#FFFFFF';
      ctx.font = isSelected ? 'bold 16px Courier New' : '16px Courier New';
      ctx.textAlign = 'left';
      ctx.fillText(template.name, 70, y);
      
      ctx.font = '12px Courier New';
      ctx.fillText(`Class: ${template.class}`, 300, y);
      ctx.fillText(template.description, 450, y);
    });
    
    // Instructions
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('WASD/Arrows: Navigate | Enter: Select | Backspace: Remove | C: Continue (when 3 selected)', centerX, ctx.canvas.height - 30);
  }
  
  renderFormationSelection(ctx, centerX, centerY) {
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 24px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('Formation Setup', centerX, centerY - 100);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '16px Courier New';
    ctx.fillText('Formation system coming soon...', centerX, centerY);
    ctx.fillText('Press Enter to continue', centerX, centerY + 50);
  }
  
  renderConfirmation(ctx, centerX, centerY) {
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 24px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('Confirm Your Band', centerX, centerY - 100);
    
    // Show final party
    this.selectedTemplates.forEach((template, index) => {
      const y = centerY - 30 + index * 30;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '16px Courier New';
      ctx.fillText(`${index + 1}. ${template.name} (${template.class})`, centerX, y);
    });
    
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.fillText('Enter: Start Adventure | Backspace: Go Back', centerX, centerY + 100);
  }
}
