import { Scene } from '../engine/Scene.js';
import { CombatSystem } from '../systems/CombatSystem.js';

/**
 * Combat Scene
 * Handles the combat interface and player input during battles
 */
export class CombatScene extends Scene {
  constructor() {
    super('Combat');
    
    this.combatSystem = new CombatSystem();
    this.selectedMenuOption = 0;
    this.selectedTarget = 0;
    this.currentMenu = 'main'; // 'main', 'skills', 'items', 'targets'
    
    // UI state
    this.animationTime = 0;
    this.messageLog = [];
    this.showingMessage = false;
    
    // Combat menus
    this.mainMenu = [
      { text: 'Attack', action: 'attack' },
      { text: 'Skills', action: 'skills' },
      { text: 'Items', action: 'items' },
      { text: 'Defend', action: 'defend' }
    ];
  }
  
  enter() {
    super.enter();
    this.selectedMenuOption = 0;
    this.currentMenu = 'main';
    this.animationTime = 0;
    this.messageLog = [];
  }
  
  startCombat(playerParty, enemies) {
    this.combatSystem.startCombat(playerParty, enemies);
    this.addMessage('⚔️ Combat begins!');

    // Start combat music
    if (this.game?.audioSystem) {
      this.game.audioSystem.playProceduralMusic('combat', 140);
    }
  }
  
  update(deltaTime) {
    super.update(deltaTime);
    this.animationTime += deltaTime;

    if (this.combatSystem.isActive) {
      // Update combat system (includes rhythm system)
      this.combatSystem.update(deltaTime);

      this.handleCombatInput();
    }
  }
  
  handleCombatInput() {
    if (!this.game) return;

    // Handle rhythm input if waiting for it
    if (this.combatSystem.combatPhase === 'rhythm') {
      this.handleRhythmInput();
      return;
    }

    const currentActor = this.combatSystem.getCurrentActor();

    // Only handle input for player characters during planning phase
    if (!currentActor ||
        !this.game.gameData.playerParty.getAllMembers().includes(currentActor) ||
        this.combatSystem.combatPhase !== 'planning') {
      return;
    }

    switch (this.currentMenu) {
      case 'main':
        this.handleMainMenuInput();
        break;
      case 'skills':
        this.handleSkillMenuInput();
        break;
      case 'items':
        this.handleItemMenuInput();
        break;
      case 'targets':
        this.handleTargetMenuInput();
        break;
    }
  }

  handleRhythmInput() {
    // Any key press during rhythm phase triggers timing check
    if (this.game.isKeyJustPressed('Space') ||
        this.game.isKeyJustPressed('Enter') ||
        this.game.isKeyJustPressed('KeyZ') ||
        this.game.isKeyJustPressed('KeyX')) {

      this.combatSystem.handleRhythmInput();
    }
  }
  
  handleMainMenuInput() {
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedMenuOption = Math.max(0, this.selectedMenuOption - 1);
    }
    
    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedMenuOption = Math.min(this.mainMenu.length - 1, this.selectedMenuOption + 1);
    }
    
    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      this.selectMainMenuOption();
    }
  }
  
  selectMainMenuOption() {
    const option = this.mainMenu[this.selectedMenuOption];

    // Play menu sound
    if (this.game?.audioSystem) {
      this.game.audioSystem.playSound('click');
    }

    switch (option.action) {
      case 'attack':
        this.selectAction({ type: 'attack', name: 'Attack', targetType: 'enemy' });
        break;
      case 'skills':
        this.currentMenu = 'skills';
        this.selectedMenuOption = 0;
        break;
      case 'items':
        this.currentMenu = 'items';
        this.selectedMenuOption = 0;
        break;
      case 'defend':
        this.selectAction({ type: 'defend', name: 'Defend', targetType: 'self' });
        break;
    }
  }
  
  selectAction(action) {
    if (action.targetType === 'self') {
      // No target selection needed
      this.combatSystem.selectAction(action, this.combatSystem.getCurrentActor());
      this.combatSystem.executeAction();
      this.currentMenu = 'main';
      this.selectedMenuOption = 0;
    } else {
      // Need to select target
      this.pendingAction = action;
      this.currentMenu = 'targets';
      this.selectedTarget = 0;
    }
  }
  
  handleSkillMenuInput() {
    const currentActor = this.combatSystem.getCurrentActor();
    const availableSkills = currentActor.activeSkills.filter(skillId => 
      currentActor.canUseSkill(skillId)
    );
    
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedMenuOption = Math.max(0, this.selectedMenuOption - 1);
    }
    
    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedMenuOption = Math.min(availableSkills.length - 1, this.selectedMenuOption + 1);
    }
    
    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      if (availableSkills.length > 0) {
        const skillId = availableSkills[this.selectedMenuOption];
        const skillData = currentActor.getSkillData(skillId);
        this.selectAction({ 
          type: 'skill', 
          name: skillData.name, 
          targetType: skillData.targetType || 'enemy',
          skillId: skillId
        });
      }
    }
    
    if (this.game.isKeyJustPressed('Backspace') || this.game.isKeyJustPressed('Escape')) {
      this.currentMenu = 'main';
      this.selectedMenuOption = 0;
    }
  }
  
  handleItemMenuInput() {
    // Item menu implementation would go here
    if (this.game.isKeyJustPressed('Backspace') || this.game.isKeyJustPressed('Escape')) {
      this.currentMenu = 'main';
      this.selectedMenuOption = 0;
    }
  }
  
  handleTargetMenuInput() {
    const validTargets = this.combatSystem.getValidTargets(
      this.pendingAction, 
      this.combatSystem.getCurrentActor()
    );
    
    if (this.game.isKeyJustPressed('ArrowUp') || this.game.isKeyJustPressed('KeyW')) {
      this.selectedTarget = Math.max(0, this.selectedTarget - 1);
    }
    
    if (this.game.isKeyJustPressed('ArrowDown') || this.game.isKeyJustPressed('KeyS')) {
      this.selectedTarget = Math.min(validTargets.length - 1, this.selectedTarget + 1);
    }
    
    if (this.game.isKeyJustPressed('Enter') || this.game.isKeyJustPressed('Space')) {
      if (validTargets.length > 0) {
        const target = validTargets[this.selectedTarget];
        this.combatSystem.selectAction(this.pendingAction, target);
        this.combatSystem.executeAction();
        this.currentMenu = 'main';
        this.selectedMenuOption = 0;
      }
    }
    
    if (this.game.isKeyJustPressed('Backspace') || this.game.isKeyJustPressed('Escape')) {
      this.currentMenu = 'main';
      this.selectedMenuOption = 0;
    }
  }
  
  addMessage(message) {
    this.messageLog.push(message);
    if (this.messageLog.length > 5) {
      this.messageLog.shift();
    }
  }
  
  render(ctx) {
    super.render(ctx);

    // Background
    this.renderBackground(ctx);

    // Combat participants
    this.renderCombatants(ctx);

    // Rhythm UI (if active)
    if (this.combatSystem.combatPhase === 'rhythm') {
      this.renderRhythmUI(ctx);
    }

    // UI elements
    this.renderUI(ctx);

    // Messages
    this.renderMessages(ctx);
  }

  renderRhythmUI(ctx) {
    // Render rhythm system UI
    this.combatSystem.rhythmSystem.render(ctx);

    // Rhythm instructions
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 20px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('HIT THE BEAT!', ctx.canvas.width / 2, ctx.canvas.height - 150);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px Courier New';
    ctx.fillText('Press SPACE, ENTER, Z, or X on the beat!', ctx.canvas.width / 2, ctx.canvas.height - 120);
  }
  
  renderBackground(ctx) {
    // Simple combat background
    const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    gradient.addColorStop(0, '#2a1810');
    gradient.addColorStop(1, '#1a0f08');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Stage lighting effect
    ctx.fillStyle = 'rgba(255, 255, 0, 0.1)';
    ctx.beginPath();
    ctx.arc(ctx.canvas.width / 2, 100, 200, 0, Math.PI * 2);
    ctx.fill();
  }
  
  renderCombatants(ctx) {
    if (!this.combatSystem.isActive) return;
    
    // Player party (left side)
    const playerMembers = this.combatSystem.playerParty.getAllMembers();
    playerMembers.forEach((member, index) => {
      const x = 100;
      const y = 150 + index * 80;
      this.renderCharacter(ctx, member, x, y, true);
    });
    
    // Enemy party (right side)
    this.combatSystem.enemyParty.forEach((enemy, index) => {
      const x = 600;
      const y = 150 + index * 80;
      this.renderCharacter(ctx, enemy, x, y, false);
    });
  }
  
  renderCharacter(ctx, character, x, y, isPlayer) {
    const currentActor = this.combatSystem.getCurrentActor();
    const isCurrentActor = character === currentActor;

    // Draw character sprite
    if (this.game?.spriteRenderer) {
      let spriteName = 'nightman_leader'; // Default

      if (character.faction) {
        if (character.faction.id === 'nightman') {
          spriteName = 'nightman_leader';
        } else if (character.faction.id === 'dayman') {
          spriteName = 'dayman_leader';
        }
      } else {
        // Enemy
        spriteName = character.enemyType?.id === 'heckler' ? 'heckler' : 'critic';
      }

      // Highlight current actor
      if (isCurrentActor) {
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - 20, y - 20, 40, 40);
      }

      this.game.spriteRenderer.drawSprite(spriteName, x - 16, y - 16, 1);
    } else {
      // Fallback to simple box
      ctx.fillStyle = character.isAlive ?
        (isCurrentActor ? '#FFD700' : '#333333') :
        '#666666';
      ctx.fillRect(x - 40, y - 30, 80, 60);
    }

    // Character name
    ctx.fillStyle = character.isAlive ? '#FFFFFF' : '#888888';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(character.name, x, y + 40);

    // Health bar
    const healthPercent = character.stats.health / character.stats.maxHealth;
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(x - 35, y + 50, 70, 8);
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(x - 35, y + 50, 70 * healthPercent, 8);

    // Health text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '10px Courier New';
    ctx.fillText(`${character.stats.health}/${character.stats.maxHealth}`, x, y + 70);
  }
  
  renderUI(ctx) {
    if (!this.combatSystem.isActive) return;
    
    const currentActor = this.combatSystem.getCurrentActor();
    const isPlayerTurn = currentActor && 
      this.game.gameData.playerParty.getAllMembers().includes(currentActor);
    
    if (!isPlayerTurn || this.combatSystem.combatPhase !== 'planning') {
      // Show waiting message
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '16px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText('Waiting for turn...', ctx.canvas.width / 2, ctx.canvas.height - 100);
      return;
    }
    
    // Combat menu
    this.renderCombatMenu(ctx);
  }
  
  renderCombatMenu(ctx) {
    const menuX = 50;
    const menuY = ctx.canvas.height - 200;
    const menuWidth = 200;
    const menuHeight = 150;
    
    // Menu background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(menuX, menuY, menuWidth, menuHeight);
    
    // Menu border
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.strokeRect(menuX, menuY, menuWidth, menuHeight);
    
    // Menu title
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 14px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText(`${this.currentMenu.toUpperCase()} MENU`, menuX + 10, menuY + 20);
    
    // Menu options
    let options = [];
    switch (this.currentMenu) {
      case 'main':
        options = this.mainMenu;
        break;
      case 'skills':
        const currentActor = this.combatSystem.getCurrentActor();
        options = currentActor.activeSkills.map(skillId => ({
          text: skillId,
          action: skillId
        }));
        break;
      case 'targets':
        const validTargets = this.combatSystem.getValidTargets(
          this.pendingAction,
          this.combatSystem.getCurrentActor()
        );
        options = validTargets.map(target => ({
          text: target.name,
          action: target
        }));
        break;
    }
    
    options.forEach((option, index) => {
      const y = menuY + 40 + index * 20;
      const isSelected = index === this.selectedMenuOption;
      
      ctx.fillStyle = isSelected ? '#FFD700' : '#FFFFFF';
      ctx.font = isSelected ? 'bold 12px Courier New' : '12px Courier New';
      ctx.fillText(
        isSelected ? `► ${option.text}` : `  ${option.text}`,
        menuX + 10,
        y
      );
    });
  }
  
  renderMessages(ctx) {
    const messageX = 300;
    const messageY = ctx.canvas.height - 150;
    
    // Message background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(messageX, messageY, 450, 120);
    
    // Messages
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'left';
    
    this.messageLog.forEach((message, index) => {
      ctx.fillText(message, messageX + 10, messageY + 20 + index * 15);
    });
  }
}
