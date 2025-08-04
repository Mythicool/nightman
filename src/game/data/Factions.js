/**
 * Faction Definitions
 * Defines the Nightman and Dayman factions with their unique characteristics
 */

export const FACTIONS = {
  NIGHTMAN: {
    id: 'nightman',
    name: 'Nightman',
    title: 'Master of Karate and Darkness',
    description: 'Embrace the shadows and master the art of debuffs, manipulation, and dark energy.',
    
    // Visual theme
    colors: {
      primary: '#4A0E4E',    // Deep purple
      secondary: '#1A0033',  // Dark purple
      accent: '#8B008B',     // Dark magenta
      text: '#E6E6FA'        // Lavender
    },
    
    // Faction bonuses
    bonuses: {
      shadowMeter: 100,      // Special resource
      stealthBonus: 0.2,     // 20% stealth bonus
      debuffPower: 0.15,     // 15% stronger debuffs
      darkResistance: 0.25   // 25% dark damage resistance
    },
    
    // Starting skills
    startingSkills: [
      'trollToll',
      'shadowStep',
      'nightmareWhisper'
    ],
    
    // Faction-specific stats
    baseStats: {
      manipulation: 8,
      stealth: 7,
      darkness: 9,
      charisma: 5
    }
  },
  
  DAYMAN: {
    id: 'dayman',
    name: 'Dayman',
    title: 'Champion of the Sun',
    description: 'Harness the power of light and master buffs, healing, and radiant attacks.',
    
    // Visual theme
    colors: {
      primary: '#FFD700',    // Gold
      secondary: '#FFA500',  // Orange
      accent: '#FFFF00',     // Yellow
      text: '#000000'        // Black
    },
    
    // Faction bonuses
    bonuses: {
      harmonyBar: 100,       // Special resource
      healingBonus: 0.25,    // 25% healing bonus
      buffPower: 0.15,       // 15% stronger buffs
      lightResistance: 0.25  // 25% light damage resistance
    },
    
    // Starting skills
    startingSkills: [
      'championOfTheSun',
      'brightEyes',
      'solarFlare'
    ],
    
    // Faction-specific stats
    baseStats: {
      charisma: 9,
      healing: 8,
      light: 9,
      inspiration: 7
    }
  }
};

export const FACTION_SKILLS = {
  // Nightman Skills
  trollToll: {
    id: 'trollToll',
    name: 'Troll Toll',
    description: 'Drains enemy gold and energy while dealing dark damage',
    faction: 'nightman',
    cost: { shadowMeter: 20 },
    effects: {
      damage: 25,
      drainGold: 10,
      drainEnergy: 15
    },
    cooldown: 2
  },
  
  shadowStep: {
    id: 'shadowStep',
    name: 'Shadow Step',
    description: 'Dodge next attack and make your next hit critical',
    faction: 'nightman',
    cost: { shadowMeter: 30 },
    effects: {
      dodge: true,
      nextCritical: true
    },
    cooldown: 3
  },
  
  nightmareWhisper: {
    id: 'nightmareWhisper',
    name: 'Nightmare Whisper',
    description: 'Confuses enemies and reduces their accuracy',
    faction: 'nightman',
    cost: { shadowMeter: 25 },
    effects: {
      confusion: 3,
      accuracyDebuff: 0.3
    },
    cooldown: 2
  },
  
  // Dayman Skills
  championOfTheSun: {
    id: 'championOfTheSun',
    name: 'Champion of the Sun',
    description: 'Team-wide damage boost and light damage to all enemies',
    faction: 'dayman',
    cost: { harmonyBar: 40 },
    effects: {
      teamDamageBuff: 0.5,
      aoeDamage: 30
    },
    cooldown: 4
  },
  
  brightEyes: {
    id: 'brightEyes',
    name: 'Bright Eyes',
    description: 'Removes all debuffs from an ally and heals them',
    faction: 'dayman',
    cost: { harmonyBar: 25 },
    effects: {
      removeDebuffs: true,
      heal: 40
    },
    cooldown: 2
  },
  
  solarFlare: {
    id: 'solarFlare',
    name: 'Solar Flare',
    description: 'Blinds enemies and deals light damage over time',
    faction: 'dayman',
    cost: { harmonyBar: 30 },
    effects: {
      blind: 2,
      dotDamage: 15,
      dotDuration: 3
    },
    cooldown: 3
  }
};
