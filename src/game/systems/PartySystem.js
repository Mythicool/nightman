import { Character } from '../entities/Character.js';
import { FACTIONS } from '../data/Factions.js';
import { CHARACTER_CLASSES, CHARACTER_TEMPLATES } from '../data/CharacterClasses.js';

/**
 * Party System
 * Manages the player's 3-character party and party-wide mechanics
 */
export class PartySystem {
  constructor() {
    this.members = [];
    this.maxSize = 3;
    this.faction = null;
    this.partyLevel = 1;
    this.partyExperience = 0;
    
    // Party-wide bonuses
    this.partyBonuses = {
      harmonyBonus: 0,      // Bonus when all members are same faction
      diversityBonus: 0,    // Bonus when members are different classes
      experienceMultiplier: 1.0
    };
    
    // Formation system
    this.formation = {
      front: null,    // Takes more damage, deals more damage
      middle: null,   // Balanced position
      back: null      // Takes less damage, better for support
    };
  }
  
  // Party management
  addMember(character) {
    if (this.members.length >= this.maxSize) {
      console.warn('Party is full!');
      return false;
    }
    
    this.members.push(character);
    this.updatePartyBonuses();
    
    // Set faction if this is the first member
    if (this.members.length === 1) {
      this.faction = character.faction;
    }
    
    console.log(`🎭 ${character.name} joined the party!`);
    return true;
  }
  
  removeMember(index) {
    if (index >= 0 && index < this.members.length) {
      const character = this.members.splice(index, 1)[0];
      this.updatePartyBonuses();
      console.log(`👋 ${character.name} left the party!`);
      return character;
    }
    return null;
  }
  
  getMember(index) {
    return this.members[index] || null;
  }
  
  getLeader() {
    return this.members[0] || null;
  }
  
  getAllMembers() {
    return [...this.members];
  }
  
  getAliveMembers() {
    return this.members.filter(member => member.isAlive);
  }
  
  isPartyDefeated() {
    return this.getAliveMembers().length === 0;
  }
  
  // Formation system
  setFormation(frontIndex, middleIndex, backIndex) {
    this.formation.front = this.getMember(frontIndex);
    this.formation.middle = this.getMember(middleIndex);
    this.formation.back = this.getMember(backIndex);
    
    this.applyFormationBonuses();
  }
  
  applyFormationBonuses() {
    // Reset formation bonuses
    this.members.forEach(member => {
      member.formationBonus = { damage: 0, defense: 0, accuracy: 0 };
    });
    
    // Apply position-specific bonuses
    if (this.formation.front) {
      this.formation.front.formationBonus = {
        damage: 0.2,    // +20% damage
        defense: -0.1,  // -10% defense
        accuracy: 0.1   // +10% accuracy
      };
    }
    
    if (this.formation.middle) {
      this.formation.middle.formationBonus = {
        damage: 0,      // Balanced
        defense: 0,     // Balanced
        accuracy: 0.05  // +5% accuracy
      };
    }
    
    if (this.formation.back) {
      this.formation.back.formationBonus = {
        damage: -0.1,   // -10% damage
        defense: 0.2,   // +20% defense
        accuracy: 0.15  // +15% accuracy
      };
    }
  }
  
  // Party bonuses calculation
  updatePartyBonuses() {
    this.partyBonuses = {
      harmonyBonus: 0,
      diversityBonus: 0,
      experienceMultiplier: 1.0
    };
    
    if (this.members.length === 0) return;
    
    // Harmony bonus (same faction)
    const sameFaction = this.members.every(member => 
      member.faction.id === this.members[0].faction.id
    );
    if (sameFaction && this.members.length === 3) {
      this.partyBonuses.harmonyBonus = 0.15; // 15% bonus to all stats
    }
    
    // Diversity bonus (different classes)
    const classes = new Set(this.members.map(member => member.characterClass));
    if (classes.size === 3) {
      this.partyBonuses.diversityBonus = 0.1; // 10% experience bonus
      this.partyBonuses.experienceMultiplier += 0.1;
    }
    
    // Apply bonuses to all members
    this.applyPartyBonuses();
  }
  
  applyPartyBonuses() {
    this.members.forEach(member => {
      member.partyBonuses = { ...this.partyBonuses };
    });
  }
  
  // Experience and leveling
  gainExperience(amount) {
    const adjustedAmount = Math.floor(amount * this.partyBonuses.experienceMultiplier);
    
    this.members.forEach(member => {
      if (member.isAlive) {
        member.experience += adjustedAmount;
        this.checkLevelUp(member);
      }
    });
    
    this.partyExperience += adjustedAmount;
    this.checkPartyLevelUp();
  }
  
  checkLevelUp(character) {
    const expNeeded = this.getExpNeededForLevel(character.level + 1);
    if (character.experience >= expNeeded) {
      character.experience -= expNeeded;
      character.levelUp();
    }
  }
  
  checkPartyLevelUp() {
    const expNeeded = this.getPartyExpNeededForLevel(this.partyLevel + 1);
    if (this.partyExperience >= expNeeded) {
      this.partyExperience -= expNeeded;
      this.partyLevel++;
      this.unlockPartyAbility();
      console.log(`🎉 Party reached level ${this.partyLevel}!`);
    }
  }
  
  getExpNeededForLevel(level) {
    return level * 100; // Simple formula
  }
  
  getPartyExpNeededForLevel(level) {
    return level * 300; // Party levels require more experience
  }
  
  unlockPartyAbility() {
    // Unlock party-wide abilities at certain levels
    const partyAbilities = {
      2: 'harmonic_resonance',
      3: 'group_performance',
      5: 'encore_power',
      7: 'legendary_performance'
    };
    
    const newAbility = partyAbilities[this.partyLevel];
    if (newAbility) {
      console.log(`🌟 Party unlocked: ${newAbility}!`);
    }
  }
  
  // Party actions
  healAllMembers(amount) {
    this.members.forEach(member => {
      if (member.isAlive) {
        member.heal(amount);
      }
    });
  }
  
  restoreAllEnergy(amount) {
    this.members.forEach(member => {
      if (member.isAlive) {
        member.stats.energy = Math.min(
          member.stats.maxEnergy,
          member.stats.energy + amount
        );
      }
    });
  }
  
  removeAllDebuffs() {
    this.members.forEach(member => {
      member.statusEffects = member.statusEffects.filter(
        effect => effect.type !== 'debuff'
      );
    });
  }
  
  // Factory methods for creating parties
  static createStarterParty(factionId) {
    const party = new PartySystem();
    const faction = FACTIONS[factionId.toUpperCase()];
    
    if (!faction) {
      console.error(`Unknown faction: ${factionId}`);
      return party;
    }
    
    // Create default party based on faction
    const templates = Object.values(CHARACTER_TEMPLATES).filter(
      template => template.faction === factionId
    );
    
    templates.slice(0, 3).forEach(template => {
      const character = PartySystem.createCharacterFromTemplate(template, faction);
      party.addMember(character);
    });
    
    // Set default formation
    party.setFormation(0, 1, 2);
    
    return party;
  }
  
  static createCharacterFromTemplate(template, faction) {
    const characterClass = CHARACTER_CLASSES[template.class.toUpperCase()];
    const character = new Character(template.name, characterClass, faction);
    
    // Apply template-specific modifications
    if (template.specialTraits) {
      character.specialTraits = template.specialTraits;
    }
    
    return character;
  }
  
  // Serialization
  toJSON() {
    return {
      members: this.members.map(member => member.toJSON()),
      faction: this.faction?.id,
      partyLevel: this.partyLevel,
      partyExperience: this.partyExperience,
      formation: {
        front: this.members.indexOf(this.formation.front),
        middle: this.members.indexOf(this.formation.middle),
        back: this.members.indexOf(this.formation.back)
      }
    };
  }
}
