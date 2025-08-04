/**
 * Skill Tree System
 * Manages character progression, skill unlocking, and talent trees
 */

export const SKILL_TREES = {
  // Lead Vocalist skill tree
  LEAD_VOCALIST: {
    id: 'leadVocalist',
    name: 'Vocal Mastery',
    description: 'Master the art of voice and crowd control',
    
    skills: {
      // Tier 1 (Level 1)
      basicSong: {
        id: 'basicSong',
        name: 'Basic Song',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'A simple song that boosts ally morale',
        effects: {
          type: 'buff',
          target: 'all_allies',
          moraleBuff: 0.1,
          duration: 3
        }
      },
      
      loudVoice: {
        id: 'loudVoice',
        name: 'Loud Voice',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'Increases vocal range and intimidation',
        effects: {
          type: 'passive',
          charismaBonus: 2,
          intimidationBonus: 0.15
        }
      },
      
      // Tier 2 (Level 3)
      inspiringSong: {
        id: 'inspiringSong',
        name: 'Inspiring Song',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['basicSong'],
        description: 'Boosts all allies\' attack and morale',
        effects: {
          type: 'buff',
          target: 'all_allies',
          attackBuff: 0.3,
          moraleBuff: 0.2,
          duration: 3
        }
      },
      
      crowdControl: {
        id: 'crowdControl',
        name: 'Crowd Control',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['loudVoice'],
        description: 'Taunts enemies or rallies allies',
        effects: {
          type: 'control',
          taunt: true,
          crowdHypeBonus: true
        }
      },
      
      // Tier 3 (Level 6)
      powerBallad: {
        id: 'powerBallad',
        name: 'Power Ballad',
        tier: 3,
        requiredLevel: 6,
        cost: { skillPoints: 3 },
        prerequisites: ['inspiringSong', 'crowdControl'],
        description: 'Ultimate vocal performance that affects the entire battlefield',
        effects: {
          type: 'ultimate',
          target: 'battlefield',
          allyBuff: 0.5,
          enemyDebuff: 0.3,
          duration: 5
        }
      }
    }
  },
  
  // Instrumentalist skill tree
  INSTRUMENTALIST: {
    id: 'instrumentalist',
    name: 'Musical Mastery',
    description: 'Master various instruments and rhythm techniques',
    
    skills: {
      // Tier 1
      basicRiff: {
        id: 'basicRiff',
        name: 'Basic Riff',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'A simple musical attack',
        effects: {
          type: 'attack',
          damage: 20,
          rhythmBonus: true
        }
      },
      
      steadyRhythm: {
        id: 'steadyRhythm',
        name: 'Steady Rhythm',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'Improves timing accuracy',
        effects: {
          type: 'passive',
          rhythmAccuracyBonus: 0.2
        }
      },
      
      // Tier 2
      powerChord: {
        id: 'powerChord',
        name: 'Power Chord',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['basicRiff'],
        description: 'High damage attack with stun chance',
        effects: {
          type: 'attack',
          damage: 45,
          stunChance: 0.3,
          rhythmBonus: true
        }
      },
      
      rhythmCombo: {
        id: 'rhythmCombo',
        name: 'Rhythm Combo',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['steadyRhythm'],
        description: 'Multi-hit attack that gets stronger with perfect timing',
        effects: {
          type: 'combo',
          hits: 3,
          baseDamage: 20,
          rhythmScaling: true
        }
      },
      
      // Tier 3
      soloFinisher: {
        id: 'soloFinisher',
        name: 'Solo Finisher',
        tier: 3,
        requiredLevel: 6,
        cost: { skillPoints: 3 },
        prerequisites: ['powerChord', 'rhythmCombo'],
        description: 'Devastating attack that ends combos',
        effects: {
          type: 'finisher',
          damage: 80,
          comboFinisher: true,
          criticalBonus: 0.5
        }
      }
    }
  },
  
  // Hype Man skill tree
  HYPE_MAN: {
    id: 'hypeMan',
    name: 'Chaos Mastery',
    description: 'Harness the power of weirdness and unpredictability',
    
    skills: {
      // Tier 1
      energyBoost: {
        id: 'energyBoost',
        name: 'Energy Boost',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'Restores energy to all allies',
        effects: {
          type: 'support',
          target: 'all_allies',
          energyRestore: 25,
          speedBuff: 0.2,
          duration: 2
        }
      },
      
      weirdAura: {
        id: 'weirdAura',
        name: 'Weird Aura',
        tier: 1,
        requiredLevel: 1,
        cost: { skillPoints: 1 },
        prerequisites: [],
        description: 'Passive weirdness affects nearby enemies',
        effects: {
          type: 'passive',
          weirdnessBonus: 3,
          enemyConfusionChance: 0.1
        }
      },
      
      // Tier 2
      randomChaos: {
        id: 'randomChaos',
        name: 'Random Chaos',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['weirdAura'],
        description: 'Unpredictable effect that could help or hinder',
        effects: {
          type: 'random',
          randomEffect: true,
          weirdnessScaling: true
        }
      },
      
      hypeBuildup: {
        id: 'hypeBuildup',
        name: 'Hype Buildup',
        tier: 2,
        requiredLevel: 3,
        cost: { skillPoints: 2 },
        prerequisites: ['energyBoost'],
        description: 'Builds team energy over multiple turns',
        effects: {
          type: 'buildup',
          target: 'all_allies',
          energyPerTurn: 10,
          duration: 5
        }
      },
      
      // Tier 3
      ultimateChaos: {
        id: 'ultimateChaos',
        name: 'Ultimate Chaos',
        tier: 3,
        requiredLevel: 6,
        cost: { skillPoints: 3 },
        prerequisites: ['randomChaos', 'hypeBuildup'],
        description: 'Unleashes maximum weirdness on the battlefield',
        effects: {
          type: 'ultimate',
          target: 'battlefield',
          chaosEffect: true,
          weirdnessExplosion: true
        }
      }
    }
  }
};

export class SkillTreeSystem {
  constructor() {
    this.characterSkillTrees = new Map(); // characterId -> skill tree progress
  }
  
  // Initialize skill tree for a character
  initializeSkillTree(character) {
    const classId = character.characterClass.id;
    const skillTree = SKILL_TREES[classId.toUpperCase()];
    
    if (!skillTree) {
      console.warn(`No skill tree found for class: ${classId}`);
      return;
    }
    
    const progress = {
      classId: classId,
      unlockedSkills: [],
      skillPoints: 1, // Start with 1 skill point
      totalSkillPoints: 1
    };
    
    this.characterSkillTrees.set(character.name, progress);
    console.log(`🌳 Initialized skill tree for ${character.name}`);
  }
  
  // Award skill points (usually on level up)
  awardSkillPoints(character, points = 1) {
    const progress = this.characterSkillTrees.get(character.name);
    if (!progress) {
      this.initializeSkillTree(character);
      return;
    }
    
    progress.skillPoints += points;
    progress.totalSkillPoints += points;
    
    console.log(`🌟 ${character.name} gained ${points} skill points! Total: ${progress.skillPoints}`);
  }
  
  // Check if a skill can be learned
  canLearnSkill(character, skillId) {
    const progress = this.characterSkillTrees.get(character.name);
    if (!progress) return false;
    
    const skillTree = SKILL_TREES[progress.classId.toUpperCase()];
    if (!skillTree) return false;
    
    const skill = skillTree.skills[skillId];
    if (!skill) return false;
    
    // Check if already learned
    if (progress.unlockedSkills.includes(skillId)) {
      return false;
    }
    
    // Check level requirement
    if (character.level < skill.requiredLevel) {
      return false;
    }
    
    // Check skill point cost
    if (progress.skillPoints < skill.cost.skillPoints) {
      return false;
    }
    
    // Check prerequisites
    for (const prereq of skill.prerequisites) {
      if (!progress.unlockedSkills.includes(prereq)) {
        return false;
      }
    }
    
    return true;
  }
  
  // Learn a skill
  learnSkill(character, skillId) {
    if (!this.canLearnSkill(character, skillId)) {
      console.warn(`Cannot learn skill: ${skillId}`);
      return false;
    }
    
    const progress = this.characterSkillTrees.get(character.name);
    const skillTree = SKILL_TREES[progress.classId.toUpperCase()];
    const skill = skillTree.skills[skillId];
    
    // Pay skill point cost
    progress.skillPoints -= skill.cost.skillPoints;
    
    // Add to unlocked skills
    progress.unlockedSkills.push(skillId);
    
    // Apply skill effects to character
    this.applySkillEffects(character, skill);
    
    // Add to character's skill list
    character.learnSkill(skillId);
    
    console.log(`📚 ${character.name} learned ${skill.name}!`);
    return true;
  }
  
  // Apply skill effects to character
  applySkillEffects(character, skill) {
    if (skill.effects.type === 'passive') {
      // Apply passive bonuses to character stats
      Object.entries(skill.effects).forEach(([key, value]) => {
        if (key === 'type') return;
        
        if (key.endsWith('Bonus') && typeof value === 'number') {
          const statName = key.replace('Bonus', '');
          if (character.stats[statName] !== undefined) {
            character.stats[statName] += value;
          }
        }
      });
    }
    
    // Active skills are handled during combat
  }
  
  // Get available skills for a character
  getAvailableSkills(character) {
    const progress = this.characterSkillTrees.get(character.name);
    if (!progress) return [];
    
    const skillTree = SKILL_TREES[progress.classId.toUpperCase()];
    if (!skillTree) return [];
    
    return Object.values(skillTree.skills).filter(skill => 
      this.canLearnSkill(character, skill.id)
    );
  }
  
  // Get learned skills for a character
  getLearnedSkills(character) {
    const progress = this.characterSkillTrees.get(character.name);
    if (!progress) return [];
    
    const skillTree = SKILL_TREES[progress.classId.toUpperCase()];
    if (!skillTree) return [];
    
    return progress.unlockedSkills.map(skillId => skillTree.skills[skillId]);
  }
  
  // Get skill tree progress
  getSkillTreeProgress(character) {
    return this.characterSkillTrees.get(character.name);
  }
  
  // Reset skill tree (for respec)
  resetSkillTree(character, refundPoints = true) {
    const progress = this.characterSkillTrees.get(character.name);
    if (!progress) return;
    
    if (refundPoints) {
      progress.skillPoints = progress.totalSkillPoints;
    }
    
    progress.unlockedSkills = [];
    
    // Remove learned skills from character
    character.skills = character.faction.startingSkills.slice();
    
    console.log(`🔄 Reset skill tree for ${character.name}`);
  }
  
  // Serialization
  toJSON() {
    return {
      characterSkillTrees: Array.from(this.characterSkillTrees.entries())
    };
  }
  
  fromJSON(data) {
    this.characterSkillTrees = new Map(data.characterSkillTrees || []);
  }
}
