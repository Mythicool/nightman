import { Entity } from './Entity.js';

/**
 * Character Class
 * Represents a playable character with stats, skills, and equipment
 */
export class Character extends Entity {
  constructor(name, characterClass, faction) {
    super();
    
    this.name = name;
    this.characterClass = characterClass;
    this.faction = faction;
    this.level = 1;
    this.experience = 0;
    
    // Core stats
    this.stats = {
      health: 100,
      maxHealth: 100,
      energy: 50,
      maxEnergy: 50,
      attack: 10,
      defense: 5,
      speed: 8,
      accuracy: 0.85,
      criticalChance: 0.1,
      ...faction.baseStats
    };
    
    // Faction resources
    this.resources = {};
    if (faction.id === 'nightman') {
      this.resources.shadowMeter = faction.bonuses.shadowMeter;
      this.resources.maxShadowMeter = faction.bonuses.shadowMeter;
    } else if (faction.id === 'dayman') {
      this.resources.harmonyBar = faction.bonuses.harmonyBar;
      this.resources.maxHarmonyBar = faction.bonuses.harmonyBar;
    }
    
    // Skills and abilities
    this.skills = [...faction.startingSkills];
    this.activeSkills = []; // Skills equipped for combat
    this.skillCooldowns = new Map();
    
    // Equipment
    this.equipment = {
      weapon: null,
      armor: null,
      accessory: null
    };
    
    // Status effects
    this.statusEffects = [];
    
    // Combat state
    this.isAlive = true;
    this.turnTaken = false;
  }
  
  // Level up system
  levelUp() {
    this.level++;
    this.stats.maxHealth += 15;
    this.stats.maxEnergy += 5;
    this.stats.attack += 2;
    this.stats.defense += 1;

    // Heal to full on level up
    this.stats.health = this.stats.maxHealth;
    this.stats.energy = this.stats.maxEnergy;

    // Award skill point (handled by skill tree system)
    if (this.scene?.game?.skillTreeSystem) {
      this.scene.game.skillTreeSystem.awardSkillPoints(this, 1);
    }

    console.log(`🎉 ${this.name} reached level ${this.level}!`);
  }
  
  // Skill system
  learnSkill(skillId) {
    if (!this.skills.includes(skillId)) {
      this.skills.push(skillId);
      console.log(`📚 ${this.name} learned ${skillId}!`);
    }
  }
  
  equipSkill(skillId, slot) {
    if (this.skills.includes(skillId) && slot >= 0 && slot < 4) {
      this.activeSkills[slot] = skillId;
    }
  }
  
  canUseSkill(skillId) {
    const skill = this.getSkillData(skillId);
    if (!skill) return false;
    
    // Check cooldown
    if (this.skillCooldowns.has(skillId)) {
      return false;
    }
    
    // Check resource costs
    if (skill.cost) {
      for (const [resource, cost] of Object.entries(skill.cost)) {
        if (!this.resources[resource] || this.resources[resource] < cost) {
          return false;
        }
      }
    }
    
    return true;
  }
  
  useSkill(skillId, target = null) {
    if (!this.canUseSkill(skillId)) {
      return false;
    }
    
    const skill = this.getSkillData(skillId);
    
    // Pay resource costs
    if (skill.cost) {
      for (const [resource, cost] of Object.entries(skill.cost)) {
        this.resources[resource] -= cost;
      }
    }
    
    // Set cooldown
    if (skill.cooldown) {
      this.skillCooldowns.set(skillId, skill.cooldown);
    }
    
    // Apply skill effects (to be implemented in combat system)
    console.log(`⚡ ${this.name} used ${skill.name}!`);
    
    return true;
  }
  
  getSkillData(skillId) {
    // This would reference the FACTION_SKILLS data
    // For now, return a placeholder
    return {
      id: skillId,
      name: skillId,
      cost: {},
      cooldown: 0
    };
  }
  
  // Combat methods
  takeDamage(amount) {
    const actualDamage = Math.max(1, amount - this.stats.defense);
    this.stats.health = Math.max(0, this.stats.health - actualDamage);
    
    if (this.stats.health <= 0) {
      this.isAlive = false;
      console.log(`💀 ${this.name} has been defeated!`);
    }
    
    return actualDamage;
  }
  
  heal(amount) {
    const actualHealing = Math.min(amount, this.stats.maxHealth - this.stats.health);
    this.stats.health += actualHealing;
    return actualHealing;
  }
  
  // Status effect system
  addStatusEffect(effect) {
    this.statusEffects.push(effect);
  }
  
  removeStatusEffect(effectType) {
    this.statusEffects = this.statusEffects.filter(effect => effect.type !== effectType);
  }
  
  hasStatusEffect(effectType) {
    return this.statusEffects.some(effect => effect.type === effectType);
  }
  
  // Turn management
  startTurn() {
    this.turnTaken = false;
    
    // Update cooldowns
    for (const [skillId, cooldown] of this.skillCooldowns.entries()) {
      if (cooldown <= 1) {
        this.skillCooldowns.delete(skillId);
      } else {
        this.skillCooldowns.set(skillId, cooldown - 1);
      }
    }
    
    // Process status effects
    this.processStatusEffects();
  }
  
  endTurn() {
    this.turnTaken = true;
  }
  
  processStatusEffects() {
    for (let i = this.statusEffects.length - 1; i >= 0; i--) {
      const effect = this.statusEffects[i];
      
      // Apply effect
      if (effect.onTick) {
        effect.onTick(this);
      }
      
      // Reduce duration
      effect.duration--;
      
      // Remove expired effects
      if (effect.duration <= 0) {
        if (effect.onRemove) {
          effect.onRemove(this);
        }
        this.statusEffects.splice(i, 1);
      }
    }
  }
  
  // Equipment system
  equip(item, slot) {
    if (this.equipment[slot]) {
      this.unequip(slot);
    }
    
    this.equipment[slot] = item;
    this.applyItemStats(item, 1);
  }
  
  unequip(slot) {
    const item = this.equipment[slot];
    if (item) {
      this.applyItemStats(item, -1);
      this.equipment[slot] = null;
    }
    return item;
  }
  
  applyItemStats(item, multiplier) {
    if (item.stats) {
      for (const [stat, value] of Object.entries(item.stats)) {
        if (this.stats[stat] !== undefined) {
          this.stats[stat] += value * multiplier;
        }
      }
    }
  }
  
  // Serialization for save/load
  toJSON() {
    return {
      name: this.name,
      characterClass: this.characterClass,
      faction: this.faction.id,
      level: this.level,
      experience: this.experience,
      stats: this.stats,
      resources: this.resources,
      skills: this.skills,
      activeSkills: this.activeSkills,
      equipment: this.equipment
    };
  }
}
