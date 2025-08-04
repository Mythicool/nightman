import { Character } from './Character.js';

/**
 * Enemy Class
 * Represents hostile NPCs with AI behavior
 */
export class Enemy extends Character {
  constructor(name, enemyType, level = 1) {
    // Create a neutral faction for enemies
    const neutralFaction = {
      id: 'neutral',
      name: 'Neutral',
      bonuses: {},
      baseStats: {}
    };
    
    super(name, enemyType, neutralFaction);
    
    this.enemyType = enemyType;
    this.level = level;
    this.aiType = enemyType.aiType || 'aggressive';
    
    // Scale stats based on level
    this.scaleStatsForLevel(level);
    
    // AI state
    this.aiState = {
      target: null,
      lastAction: null,
      aggression: enemyType.aggression || 0.7,
      intelligence: enemyType.intelligence || 0.5
    };
  }
  
  scaleStatsForLevel(level) {
    const multiplier = 1 + (level - 1) * 0.2;
    
    this.stats.maxHealth = Math.floor(this.stats.maxHealth * multiplier);
    this.stats.health = this.stats.maxHealth;
    this.stats.attack = Math.floor(this.stats.attack * multiplier);
    this.stats.defense = Math.floor(this.stats.defense * multiplier);
    this.stats.speed = Math.floor(this.stats.speed * multiplier);
  }
  
  // AI decision making
  chooseAction(combatSystem) {
    const playerParty = combatSystem.playerParty.getAliveMembers();
    
    if (playerParty.length === 0) {
      return null;
    }
    
    // Choose target
    this.aiState.target = this.chooseTarget(playerParty);
    
    // Choose action based on AI type
    switch (this.aiType) {
      case 'aggressive':
        return this.chooseAggressiveAction();
      case 'defensive':
        return this.chooseDefensiveAction();
      case 'support':
        return this.chooseSupportAction(combatSystem);
      case 'random':
        return this.chooseRandomAction();
      default:
        return this.chooseBasicAction();
    }
  }
  
  chooseTarget(playerParty) {
    switch (this.aiState.aggression) {
      case 'lowest_health':
        return playerParty.reduce((lowest, current) => 
          current.stats.health < lowest.stats.health ? current : lowest
        );
      case 'highest_threat':
        return playerParty.reduce((highest, current) => 
          current.stats.attack > highest.stats.attack ? current : highest
        );
      case 'random':
        return playerParty[Math.floor(Math.random() * playerParty.length)];
      default:
        // Target first alive player
        return playerParty[0];
    }
  }
  
  chooseAggressiveAction() {
    // Aggressive enemies prefer attacks
    if (Math.random() < 0.8) {
      return {
        type: 'attack',
        name: 'Attack',
        target: this.aiState.target
      };
    } else {
      return {
        type: 'skill',
        name: 'Power Attack',
        target: this.aiState.target,
        effects: { damage: this.stats.attack * 1.5 }
      };
    }
  }
  
  chooseDefensiveAction() {
    // Defensive enemies sometimes defend
    if (this.stats.health < this.stats.maxHealth * 0.3) {
      return {
        type: 'defend',
        name: 'Defend',
        target: this
      };
    } else {
      return {
        type: 'attack',
        name: 'Attack',
        target: this.aiState.target
      };
    }
  }
  
  chooseSupportAction(combatSystem) {
    // Support enemies might heal allies or buff
    const aliveAllies = combatSystem.enemyParty.filter(enemy => 
      enemy.isAlive && enemy !== this
    );
    
    if (aliveAllies.length > 0) {
      const injuredAlly = aliveAllies.find(ally => 
        ally.stats.health < ally.stats.maxHealth * 0.5
      );
      
      if (injuredAlly && Math.random() < 0.6) {
        return {
          type: 'skill',
          name: 'Heal',
          target: injuredAlly,
          effects: { heal: 30 }
        };
      }
    }
    
    // Otherwise attack
    return {
      type: 'attack',
      name: 'Attack',
      target: this.aiState.target
    };
  }
  
  chooseRandomAction() {
    const actions = ['attack', 'defend', 'skill'];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    
    switch (randomAction) {
      case 'attack':
        return {
          type: 'attack',
          name: 'Attack',
          target: this.aiState.target
        };
      case 'defend':
        return {
          type: 'defend',
          name: 'Defend',
          target: this
        };
      case 'skill':
        return {
          type: 'skill',
          name: 'Random Skill',
          target: this.aiState.target,
          effects: { damage: Math.floor(Math.random() * 30) + 10 }
        };
    }
  }
  
  chooseBasicAction() {
    return {
      type: 'attack',
      name: 'Attack',
      target: this.aiState.target
    };
  }
}

// Enemy type definitions
export const ENEMY_TYPES = {
  TONE_DEAF_CRITIC: {
    id: 'toneDeafCritic',
    name: 'Tone-Deaf Critic',
    baseStats: {
      health: 60,
      attack: 12,
      defense: 8,
      speed: 6
    },
    aiType: 'aggressive',
    aggression: 0.8,
    intelligence: 0.6,
    description: 'A harsh critic who attacks with scathing reviews'
  },
  
  BACKUP_DANCER: {
    id: 'backupDancer',
    name: 'Backup Dancer',
    baseStats: {
      health: 40,
      attack: 8,
      defense: 5,
      speed: 12
    },
    aiType: 'support',
    aggression: 0.4,
    intelligence: 0.7,
    description: 'Supports other enemies with dance moves'
  },
  
  SOUND_ENGINEER: {
    id: 'soundEngineer',
    name: 'Sound Engineer',
    baseStats: {
      health: 80,
      attack: 10,
      defense: 12,
      speed: 4
    },
    aiType: 'defensive',
    aggression: 0.3,
    intelligence: 0.8,
    description: 'Controls the audio battlefield'
  },
  
  HECKLER: {
    id: 'heckler',
    name: 'Heckler',
    baseStats: {
      health: 50,
      attack: 15,
      defense: 3,
      speed: 8
    },
    aiType: 'random',
    aggression: 0.9,
    intelligence: 0.2,
    description: 'Unpredictable audience member who disrupts performances'
  },
  
  RIVAL_BAND_MEMBER: {
    id: 'rivalBandMember',
    name: 'Rival Band Member',
    baseStats: {
      health: 70,
      attack: 14,
      defense: 10,
      speed: 10
    },
    aiType: 'aggressive',
    aggression: 0.7,
    intelligence: 0.6,
    description: 'Member of a competing musical group'
  },

  // Boss enemies
  CHOIR_TEACHER: {
    id: 'choirTeacher',
    name: 'Stern Choir Teacher',
    baseStats: {
      health: 150,
      attack: 18,
      defense: 15,
      speed: 8
    },
    aiType: 'defensive',
    aggression: 0.4,
    intelligence: 0.9,
    description: 'A strict musical instructor who demands perfection',
    isBoss: true,
    specialAbilities: ['perfect_pitch_demand', 'harmony_disruption']
  },

  EVIL_BOWIE_PUPPET: {
    id: 'evilBowiePuppet',
    name: 'Evil Bowie Puppet',
    baseStats: {
      health: 200,
      attack: 22,
      defense: 12,
      speed: 15
    },
    aiType: 'aggressive',
    aggression: 0.8,
    intelligence: 0.7,
    description: 'A possessed marionette of the Starman himself',
    isBoss: true,
    specialAbilities: ['ziggy_stardust_blast', 'puppet_strings_control']
  },

  SAXOPHONE_DEVIL: {
    id: 'saxophoneDevil',
    name: 'Saxophone Devil',
    baseStats: {
      health: 250,
      attack: 25,
      defense: 18,
      speed: 12
    },
    aiType: 'support',
    aggression: 0.6,
    intelligence: 0.8,
    description: 'A demonic musician who trades souls for perfect pitch',
    isBoss: true,
    specialAbilities: ['soul_stealing_solo', 'jazz_improvisation_chaos']
  }
};

// Factory function to create enemies
export function createEnemy(typeId, level = 1, nameOverride = null) {
  const enemyType = ENEMY_TYPES[typeId.toUpperCase()];
  
  if (!enemyType) {
    console.error(`Unknown enemy type: ${typeId}`);
    return null;
  }
  
  const name = nameOverride || enemyType.name;
  const enemy = new Enemy(name, enemyType, level);
  
  // Apply base stats from enemy type
  Object.assign(enemy.stats, enemyType.baseStats);
  enemy.stats.maxHealth = enemy.stats.health;
  
  return enemy;
}

// Predefined enemy encounters
export const ENEMY_ENCOUNTERS = {
  tutorial: [
    { type: 'TONE_DEAF_CRITIC', level: 1 }
  ],
  
  harmonyHills: [
    { type: 'BACKUP_DANCER', level: 1 },
    { type: 'HECKLER', level: 1 }
  ],
  
  glamRockGorge: [
    { type: 'RIVAL_BAND_MEMBER', level: 2 },
    { type: 'SOUND_ENGINEER', level: 2 },
    { type: 'BACKUP_DANCER', level: 2 }
  ],
  
  darkJazzAlley: [
    { type: 'TONE_DEAF_CRITIC', level: 3 },
    { type: 'HECKLER', level: 3 },
    { type: 'RIVAL_BAND_MEMBER', level: 3 }
  ]
};
