import { RhythmSystem } from './RhythmSystem.js';

/**
 * Combat System
 * Handles turn-based combat mechanics, action resolution, and battle flow
 */
export class CombatSystem {
  constructor() {
    this.isActive = false;
    this.currentTurn = 0;
    this.turnOrder = [];
    this.currentActorIndex = 0;

    // Combat participants
    this.playerParty = null;
    this.enemyParty = [];

    // Combat state
    this.combatPhase = 'planning'; // 'planning', 'action', 'resolution', 'victory', 'defeat'
    this.selectedAction = null;
    this.selectedTarget = null;

    // Action queue for simultaneous resolution
    this.actionQueue = [];

    // Rhythm system integration
    this.rhythmSystem = new RhythmSystem();
    this.waitingForRhythmInput = false;
    this.rhythmAction = null;

    // Combat statistics
    this.combatStats = {
      turnCount: 0,
      damageDealt: 0,
      damageReceived: 0,
      skillsUsed: 0,
      perfectHits: 0,
      totalHits: 0
    };
  }
  
  // Combat initialization
  startCombat(playerParty, enemies) {
    this.isActive = true;
    this.playerParty = playerParty;
    this.enemyParty = enemies;
    this.currentTurn = 1;
    this.combatPhase = 'planning';

    // Initialize turn order based on speed
    this.calculateTurnOrder();

    // Reset all participants
    this.resetCombatants();

    // Start rhythm system
    this.rhythmSystem.start(120); // 120 BPM default

    console.log('⚔️ Combat started!');
    this.logCombatState();
  }
  
  endCombat(result) {
    this.isActive = false;
    this.combatPhase = result; // 'victory' or 'defeat'

    // Stop rhythm system
    this.rhythmSystem.stop();

    console.log(`🏁 Combat ended: ${result.toUpperCase()}`);
    this.logCombatStats();

    // Award experience if victory
    if (result === 'victory') {
      this.awardExperience();
    }
  }
  
  calculateTurnOrder() {
    const allCombatants = [
      ...this.playerParty.getAllMembers(),
      ...this.enemyParty
    ];
    
    // Sort by speed (highest first)
    this.turnOrder = allCombatants
      .filter(combatant => combatant.isAlive)
      .sort((a, b) => b.stats.speed - a.stats.speed);
    
    this.currentActorIndex = 0;
  }
  
  resetCombatants() {
    const allCombatants = [
      ...this.playerParty.getAllMembers(),
      ...this.enemyParty
    ];
    
    allCombatants.forEach(combatant => {
      combatant.turnTaken = false;
      combatant.startTurn();
    });
  }
  
  // Turn management
  getCurrentActor() {
    return this.turnOrder[this.currentActorIndex];
  }
  
  nextTurn() {
    const currentActor = this.getCurrentActor();
    if (currentActor) {
      currentActor.endTurn();
    }
    
    this.currentActorIndex++;
    
    // Check if round is complete
    if (this.currentActorIndex >= this.turnOrder.length) {
      this.nextRound();
    } else {
      // Start next actor's turn
      const nextActor = this.getCurrentActor();
      if (nextActor && nextActor.isAlive) {
        nextActor.startTurn();
        this.combatPhase = 'planning';
      } else {
        // Skip dead actors
        this.nextTurn();
      }
    }
  }
  
  nextRound() {
    this.currentTurn++;
    this.currentActorIndex = 0;
    this.combatStats.turnCount++;
    
    // Recalculate turn order (in case speeds changed)
    this.calculateTurnOrder();
    
    // Process round-based effects
    this.processRoundEffects();
    
    // Check win/lose conditions
    if (this.checkCombatEnd()) {
      return;
    }
    
    console.log(`🔄 Round ${this.currentTurn} begins!`);
    
    // Start first actor's turn
    const firstActor = this.getCurrentActor();
    if (firstActor && firstActor.isAlive) {
      firstActor.startTurn();
      this.combatPhase = 'planning';
    }
  }
  
  processRoundEffects() {
    const allCombatants = [
      ...this.playerParty.getAllMembers(),
      ...this.enemyParty
    ];
    
    allCombatants.forEach(combatant => {
      if (combatant.isAlive) {
        combatant.processStatusEffects();
      }
    });
  }
  
  checkCombatEnd() {
    const alivePlayerMembers = this.playerParty.getAliveMembers();
    const aliveEnemies = this.enemyParty.filter(enemy => enemy.isAlive);
    
    if (alivePlayerMembers.length === 0) {
      this.endCombat('defeat');
      return true;
    }
    
    if (aliveEnemies.length === 0) {
      this.endCombat('victory');
      return true;
    }
    
    return false;
  }
  
  // Action system
  selectAction(action, target = null) {
    this.selectedAction = action;
    this.selectedTarget = target;
    this.combatPhase = 'action';
  }
  
  executeAction() {
    const actor = this.getCurrentActor();
    const action = this.selectedAction;
    const target = this.selectedTarget;

    if (!actor || !action) {
      console.warn('Invalid action execution');
      return false;
    }

    // Check if this action requires rhythm input
    if (this.requiresRhythmInput(action)) {
      this.startRhythmInput(actor, action, target);
      return true;
    }

    console.log(`🎬 ${actor.name} uses ${action.name}!`);

    // Execute the action without rhythm
    const result = this.resolveAction(actor, action, target);

    // Update combat stats
    this.updateCombatStats(actor, action, result);

    // Move to next turn
    this.combatPhase = 'resolution';
    setTimeout(() => {
      this.nextTurn();
    }, 1000); // Brief pause for animation

    return true;
  }

  requiresRhythmInput(action) {
    // Most actions require rhythm input, except defend
    return action.type !== 'defend';
  }

  startRhythmInput(actor, action, target) {
    this.waitingForRhythmInput = true;
    this.rhythmAction = { actor, action, target };
    this.combatPhase = 'rhythm';

    console.log(`🎵 ${actor.name} prepares ${action.name}! Hit the beat!`);
  }

  handleRhythmInput() {
    if (!this.waitingForRhythmInput || !this.rhythmAction) {
      return false;
    }

    // Check rhythm timing
    const rhythmResult = this.rhythmSystem.checkTiming();

    console.log(`🎵 Rhythm result: ${rhythmResult.rating} (${rhythmResult.multiplier.toFixed(1)}x)`);

    // Execute the action with rhythm bonus
    const result = this.resolveActionWithRhythm(
      this.rhythmAction.actor,
      this.rhythmAction.action,
      this.rhythmAction.target,
      rhythmResult
    );

    // Update combat stats
    this.updateCombatStats(this.rhythmAction.actor, this.rhythmAction.action, result);
    this.updateRhythmStats(rhythmResult);

    // Clean up rhythm state
    this.waitingForRhythmInput = false;
    this.rhythmAction = null;

    // Move to next turn
    this.combatPhase = 'resolution';
    setTimeout(() => {
      this.nextTurn();
    }, 1000);

    return true;
  }
  
  resolveAction(actor, action, target) {
    const result = {
      success: false,
      damage: 0,
      healing: 0,
      effects: []
    };
    
    switch (action.type) {
      case 'attack':
        result = this.resolveAttack(actor, target);
        break;
      case 'skill':
        result = this.resolveSkill(actor, action, target);
        break;
      case 'item':
        result = this.resolveItem(actor, action, target);
        break;
      case 'defend':
        result = this.resolveDefend(actor);
        break;
    }
    
    return result;
  }
  
  resolveActionWithRhythm(actor, action, target, rhythmResult) {
    // Apply rhythm multiplier to the action
    const result = this.resolveAction(actor, action, target);

    if (result.damage > 0) {
      result.damage = Math.floor(result.damage * rhythmResult.multiplier);
    }

    if (result.healing > 0) {
      result.healing = Math.floor(result.healing * rhythmResult.multiplier);
    }

    result.rhythmBonus = rhythmResult;

    console.log(`🎬 ${actor.name} uses ${action.name} with ${rhythmResult.rating} timing!`);

    return result;
  }

  resolveAttack(attacker, target) {
    const result = { success: false, damage: 0, effects: [] };

    // Calculate hit chance
    const hitChance = attacker.stats.accuracy;
    const hit = Math.random() < hitChance;

    if (!hit) {
      console.log(`💨 ${attacker.name}'s attack missed!`);
      return result;
    }

    // Calculate damage
    let damage = attacker.stats.attack;

    // Critical hit check
    const critChance = attacker.stats.criticalChance;
    const isCritical = Math.random() < critChance;
    if (isCritical) {
      damage *= 2;
      console.log(`💥 Critical hit!`);
    }

    // Apply damage
    const actualDamage = target.takeDamage(damage);
    result.success = true;
    result.damage = actualDamage;

    console.log(`⚔️ ${target.name} takes ${actualDamage} damage!`);

    return result;
  }
  
  resolveSkill(actor, skill, target) {
    // Skill resolution would be more complex
    // For now, just a basic implementation
    const result = { success: true, damage: 0, healing: 0, effects: [] };
    
    if (skill.effects) {
      if (skill.effects.damage) {
        const damage = target.takeDamage(skill.effects.damage);
        result.damage = damage;
      }
      
      if (skill.effects.heal) {
        const healing = target.heal(skill.effects.heal);
        result.healing = healing;
      }
    }
    
    return result;
  }
  
  resolveItem(actor, item, target) {
    // Item usage resolution
    return { success: true, effects: [] };
  }
  
  resolveDefend(actor) {
    // Defending increases defense for the turn
    actor.defendingThisTurn = true;
    console.log(`🛡️ ${actor.name} is defending!`);
    return { success: true, effects: ['defending'] };
  }
  
  updateCombatStats(actor, action, result) {
    if (result.damage > 0) {
      if (this.playerParty.getAllMembers().includes(actor)) {
        this.combatStats.damageDealt += result.damage;
      } else {
        this.combatStats.damageReceived += result.damage;
      }
    }

    if (action.type === 'skill') {
      this.combatStats.skillsUsed++;
    }
  }

  updateRhythmStats(rhythmResult) {
    this.combatStats.totalHits++;

    if (rhythmResult.rating === 'perfect') {
      this.combatStats.perfectHits++;
    }
  }

  // Update method to include rhythm system
  update(deltaTime) {
    if (this.isActive) {
      this.rhythmSystem.update(deltaTime);
    }
  }
  
  awardExperience() {
    const baseExp = this.enemyParty.reduce((total, enemy) => {
      return total + (enemy.level * 25);
    }, 0);
    
    this.playerParty.gainExperience(baseExp);
    console.log(`🎉 Party gained ${baseExp} experience!`);
  }
  
  // Utility methods
  getValidTargets(action, actor) {
    switch (action.targetType) {
      case 'enemy':
        return this.enemyParty.filter(enemy => enemy.isAlive);
      case 'ally':
        return this.playerParty.getAliveMembers().filter(member => member !== actor);
      case 'self':
        return [actor];
      case 'all_enemies':
        return this.enemyParty.filter(enemy => enemy.isAlive);
      case 'all_allies':
        return this.playerParty.getAliveMembers();
      default:
        return [];
    }
  }
  
  logCombatState() {
    console.log('--- Combat State ---');
    console.log(`Turn: ${this.currentTurn}, Phase: ${this.combatPhase}`);
    console.log(`Current Actor: ${this.getCurrentActor()?.name || 'None'}`);
    console.log(`Player Party: ${this.playerParty.getAliveMembers().length} alive`);
    console.log(`Enemies: ${this.enemyParty.filter(e => e.isAlive).length} alive`);
  }
  
  logCombatStats() {
    console.log('--- Combat Statistics ---');
    console.log(`Turns: ${this.combatStats.turnCount}`);
    console.log(`Damage Dealt: ${this.combatStats.damageDealt}`);
    console.log(`Damage Received: ${this.combatStats.damageReceived}`);
    console.log(`Skills Used: ${this.combatStats.skillsUsed}`);
  }
}
