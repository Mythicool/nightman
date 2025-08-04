/**
 * Character Classes
 * Defines the three main character classes: Lead Vocalist, Instrumentalist, Hype Man
 */

export const CHARACTER_CLASSES = {
  LEAD_VOCALIST: {
    id: 'leadVocalist',
    name: 'Lead Vocalist',
    description: 'Masters of buffs, debuffs, and crowd control. Can inspire allies or demoralize enemies.',
    
    // Base stat modifiers
    statModifiers: {
      health: 0,
      energy: 10,
      attack: -2,
      defense: 0,
      speed: 2,
      charisma: 5,
      accuracy: 0.05
    },
    
    // Class-specific abilities
    classSkills: [
      'inspiringSong',
      'demoralizeChant',
      'crowdControl',
      'harmonyBoost'
    ],
    
    // Equipment restrictions
    allowedWeapons: ['microphone', 'megaphone', 'vocalCords'],
    allowedArmor: ['stage_outfit', 'leather_jacket', 'sequined_dress'],
    
    // Special mechanics
    specialMechanics: {
      crowdHype: true,        // Can build crowd hype for team bonuses
      vocalRange: 3,          // Can target multiple enemies/allies
      stagePresence: 0.2      // 20% bonus to all social interactions
    }
  },
  
  INSTRUMENTALIST: {
    id: 'instrumentalist',
    name: 'Instrumentalist',
    description: 'High damage dealers with rhythm-based attacks. Masters of musical weapons.',
    
    // Base stat modifiers
    statModifiers: {
      health: 5,
      energy: 0,
      attack: 5,
      defense: 2,
      speed: 0,
      dexterity: 4,
      accuracy: 0.1
    },
    
    // Class-specific abilities
    classSkills: [
      'powerChord',
      'rhythmCombo',
      'soloFinisher',
      'instrumentalFury'
    ],
    
    // Equipment restrictions
    allowedWeapons: ['guitar', 'bass', 'drums', 'keyboard', 'saxophone'],
    allowedArmor: ['band_shirt', 'leather_jacket', 'stage_outfit'],
    
    // Special mechanics
    specialMechanics: {
      rhythmBonus: true,      // Bonus damage for perfect timing
      comboSystem: true,      // Can chain attacks for increasing damage
      instrumentMastery: 0.25 // 25% bonus with equipped instrument type
    }
  },
  
  HYPE_MAN: {
    id: 'hypeMan',
    name: 'Hype Man',
    description: 'Support class with weird powers and energy manipulation. Unpredictable but powerful.',
    
    // Base stat modifiers
    staticModifiers: {
      health: 10,
      energy: 15,
      attack: -1,
      defense: 3,
      speed: 3,
      luck: 6,
      weirdness: 8
    },
    
    // Class-specific abilities
    classSkills: [
      'energyBoost',
      'randomChaos',
      'weirdPower',
      'hypeBuildup'
    ],
    
    // Equipment restrictions
    allowedWeapons: ['megaphone', 'airhorn', 'cowbell', 'mysterious_artifact'],
    allowedArmor: ['tracksuit', 'hawaiian_shirt', 'cape', 'weird_costume'],
    
    // Special mechanics
    specialMechanics: {
      randomEffects: true,    // Some abilities have random outcomes
      energyManipulation: 0.3, // 30% bonus to energy-based effects
      weirdnessBonus: true,   // Weird stat affects many abilities
      supportRange: 4         // Extended range for support abilities
    }
  }
};

export const CLASS_SKILLS = {
  // Lead Vocalist Skills
  inspiringSong: {
    id: 'inspiringSong',
    name: 'Inspiring Song',
    description: 'Boosts all allies\' attack and morale for 3 turns',
    class: 'leadVocalist',
    cost: { energy: 20 },
    effects: {
      teamAttackBuff: 0.3,
      teamMoraleBuff: 0.2,
      duration: 3
    },
    cooldown: 4
  },
  
  demoralizeChant: {
    id: 'demoralizeChant',
    name: 'Demoralize Chant',
    description: 'Reduces enemy attack and accuracy',
    class: 'leadVocalist',
    cost: { energy: 15 },
    effects: {
      enemyAttackDebuff: 0.25,
      enemyAccuracyDebuff: 0.2,
      duration: 2
    },
    cooldown: 3
  },
  
  crowdControl: {
    id: 'crowdControl',
    name: 'Crowd Control',
    description: 'Taunts enemies or rallies allies based on crowd hype',
    class: 'leadVocalist',
    cost: { energy: 25 },
    effects: {
      taunt: true,
      crowdHypeBonus: true
    },
    cooldown: 2
  },
  
  // Instrumentalist Skills
  powerChord: {
    id: 'powerChord',
    name: 'Power Chord',
    description: 'High damage attack with chance to stun',
    class: 'instrumentalist',
    cost: { energy: 15 },
    effects: {
      damage: 45,
      stunChance: 0.3
    },
    cooldown: 2
  },
  
  rhythmCombo: {
    id: 'rhythmCombo',
    name: 'Rhythm Combo',
    description: 'Multi-hit attack that gets stronger with perfect timing',
    class: 'instrumentalist',
    cost: { energy: 20 },
    effects: {
      hits: 3,
      baseDamage: 20,
      rhythmBonus: true
    },
    cooldown: 3
  },
  
  soloFinisher: {
    id: 'soloFinisher',
    name: 'Solo Finisher',
    description: 'Powerful single-target attack that ends combos',
    class: 'instrumentalist',
    cost: { energy: 30 },
    effects: {
      damage: 80,
      comboFinisher: true,
      criticalBonus: 0.5
    },
    cooldown: 5
  },
  
  // Hype Man Skills
  energyBoost: {
    id: 'energyBoost',
    name: 'Energy Boost',
    description: 'Restores energy to all allies and grants speed boost',
    class: 'hypeMan',
    cost: { energy: 10 },
    effects: {
      teamEnergyRestore: 25,
      teamSpeedBuff: 0.2,
      duration: 2
    },
    cooldown: 3
  },
  
  randomChaos: {
    id: 'randomChaos',
    name: 'Random Chaos',
    description: 'Unpredictable effect that could help or hinder',
    class: 'hypeMan',
    cost: { energy: 15 },
    effects: {
      randomEffect: true,
      weirdnessScaling: true
    },
    cooldown: 1
  },
  
  weirdPower: {
    id: 'weirdPower',
    name: 'Weird Power',
    description: 'Bizarre ability that confuses enemies and empowers allies',
    class: 'hypeMan',
    cost: { energy: 20 },
    effects: {
      enemyConfusion: 2,
      allyWeirdnessBuff: 0.3,
      duration: 3
    },
    cooldown: 4
  }
};

// Predefined character templates
export const CHARACTER_TEMPLATES = {
  // Nightman faction characters
  nightman_charlie: {
    name: 'Charlie (Nightman)',
    class: 'leadVocalist',
    faction: 'nightman',
    description: 'The original Nightman, master of karate and darkness',
    specialTraits: ['karate_master', 'cat_food_powered']
  },
  
  nightman_mac: {
    name: 'Mac (Dark Guitarist)',
    class: 'instrumentalist',
    faction: 'nightman',
    description: 'Plays dark, brooding guitar solos',
    specialTraits: ['karate_moves', 'ocular_patdown']
  },
  
  nightman_frank: {
    name: 'Frank (Chaos Goblin)',
    class: 'hypeMan',
    faction: 'nightman',
    description: 'Brings unpredictable chaos to every battle',
    specialTraits: ['rat_summoner', 'trash_man']
  },
  
  // Dayman faction characters
  dayman_dennis: {
    name: 'Dennis (Golden God)',
    class: 'leadVocalist',
    faction: 'dayman',
    description: 'The self-proclaimed Golden God and champion of the sun',
    specialTraits: ['golden_god', 'implication_master']
  },
  
  dayman_dee: {
    name: 'Dee (Siren Bird)',
    class: 'instrumentalist',
    faction: 'dayman',
    description: 'Her shrill voice can shatter glass and eardrums',
    specialTraits: ['bird_screech', 'terrible_acting']
  },
  
  dayman_cricket: {
    name: 'Cricket (Fallen Priest)',
    class: 'hypeMan',
    faction: 'dayman',
    description: 'Once holy, now brings divine chaos',
    specialTraits: ['divine_intervention', 'street_rat']
  }
};
