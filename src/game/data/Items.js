/**
 * Items and Equipment System
 * Defines weapons, armor, accessories, and consumables
 */

export const ITEM_TYPES = {
  WEAPON: 'weapon',
  ARMOR: 'armor',
  ACCESSORY: 'accessory',
  CONSUMABLE: 'consumable',
  MATERIAL: 'material',
  QUEST: 'quest'
};

export const ITEM_RARITY = {
  COMMON: { name: 'Common', color: '#FFFFFF', multiplier: 1.0 },
  UNCOMMON: { name: 'Uncommon', color: '#00FF00', multiplier: 1.2 },
  RARE: { name: 'Rare', color: '#0080FF', multiplier: 1.5 },
  EPIC: { name: 'Epic', color: '#8000FF', multiplier: 2.0 },
  LEGENDARY: { name: 'Legendary', color: '#FF8000', multiplier: 3.0 }
};

// Weapon definitions
export const WEAPONS = {
  // Microphones (Lead Vocalist weapons)
  BASIC_MICROPHONE: {
    id: 'basicMicrophone',
    name: 'Basic Microphone',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.COMMON,
    description: 'A simple microphone for aspiring vocalists',
    allowedClasses: ['leadVocalist'],
    stats: {
      attack: 8,
      charisma: 2
    },
    price: { notes: 100 }
  },
  
  GOLDEN_MICROPHONE: {
    id: 'goldenMicrophone',
    name: 'Golden Microphone',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.RARE,
    description: 'Casts "Aura of Fame" that attracts weaker foes',
    allowedClasses: ['leadVocalist'],
    stats: {
      attack: 18,
      charisma: 8,
      accuracy: 0.1
    },
    specialEffects: ['aura_of_fame'],
    price: { notes: 800, lyrics: 3 }
  },
  
  // Guitars (Instrumentalist weapons)
  SHREDCASTER_3000: {
    id: 'shredcaster3000',
    name: 'Shredcaster 3000',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.EPIC,
    description: 'Guitar that doubles damage on solo finishers',
    allowedClasses: ['instrumentalist'],
    stats: {
      attack: 25,
      criticalChance: 0.15,
      speed: 3
    },
    specialEffects: ['solo_finisher_bonus'],
    price: { notes: 1500, lyrics: 8 }
  },
  
  GLITTER_GUITAR: {
    id: 'glitterGuitar',
    name: 'Glitter Guitar',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.UNCOMMON,
    description: 'A dazzling guitar from Glam Rock Gorge',
    allowedClasses: ['instrumentalist'],
    stats: {
      attack: 15,
      charisma: 4,
      speed: 2
    },
    price: { notes: 400, lyrics: 2 }
  },
  
  // Hype Man weapons
  AIRHORN: {
    id: 'airhorn',
    name: 'Airhorn',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.COMMON,
    description: 'Makes a lot of noise, confuses enemies',
    allowedClasses: ['hypeMan'],
    stats: {
      attack: 6,
      weirdness: 5
    },
    specialEffects: ['confusion_chance'],
    price: { notes: 80 }
  },
  
  COWBELL: {
    id: 'cowbell',
    name: 'Cowbell',
    type: ITEM_TYPES.WEAPON,
    rarity: ITEM_RARITY.UNCOMMON,
    description: 'More cowbell is always the answer',
    allowedClasses: ['hypeMan'],
    stats: {
      attack: 12,
      weirdness: 8,
      teamMoraleBonus: 0.1
    },
    price: { notes: 300, lyrics: 1 }
  }
};

// Armor definitions
export const ARMOR = {
  LEATHER_JACKET: {
    id: 'leatherJacket',
    name: 'Leather Jacket',
    type: ITEM_TYPES.ARMOR,
    rarity: ITEM_RARITY.COMMON,
    description: 'Classic rock attire that boosts defense',
    allowedClasses: ['leadVocalist', 'instrumentalist'],
    stats: {
      defense: 5,
      charisma: 2
    },
    price: { notes: 200 }
  },
  
  SEQUINED_DRESS: {
    id: 'sequinedDress',
    name: 'Sequined Dress',
    type: ITEM_TYPES.ARMOR,
    rarity: ITEM_RARITY.RARE,
    description: 'Dazzling outfit that reflects attacks',
    allowedClasses: ['leadVocalist'],
    stats: {
      defense: 8,
      charisma: 10,
      reflectChance: 0.15
    },
    price: { notes: 600, lyrics: 4 }
  },
  
  TRACKSUIT: {
    id: 'tracksuit',
    name: 'Tracksuit',
    type: ITEM_TYPES.ARMOR,
    rarity: ITEM_RARITY.COMMON,
    description: 'Comfortable and allows for weird movements',
    allowedClasses: ['hypeMan'],
    stats: {
      defense: 3,
      speed: 4,
      weirdness: 3
    },
    price: { notes: 150 }
  }
};

// Accessories
export const ACCESSORIES = {
  SUNGLASSES: {
    id: 'sunglasses',
    name: 'Cool Sunglasses',
    type: ITEM_TYPES.ACCESSORY,
    rarity: ITEM_RARITY.COMMON,
    description: 'Makes you look cooler and harder to hit',
    stats: {
      charisma: 3,
      accuracy: 0.05
    },
    price: { notes: 100 }
  },
  
  GOLDEN_CHAIN: {
    id: 'goldenChain',
    name: 'Golden Chain',
    type: ITEM_TYPES.ACCESSORY,
    rarity: ITEM_RARITY.UNCOMMON,
    description: 'Bling that increases your stage presence',
    stats: {
      charisma: 6,
      attack: 2
    },
    price: { notes: 300, lyrics: 1 }
  }
};

// Consumables
export const CONSUMABLES = {
  ENERGY_DRINK: {
    id: 'energyDrink',
    name: 'Energy Drink',
    type: ITEM_TYPES.CONSUMABLE,
    rarity: ITEM_RARITY.COMMON,
    description: 'Restores 30 energy',
    effect: {
      type: 'restore_energy',
      amount: 30
    },
    price: { notes: 50 }
  },
  
  HEALING_POTION: {
    id: 'healingPotion',
    name: 'Healing Potion',
    type: ITEM_TYPES.CONSUMABLE,
    rarity: ITEM_RARITY.COMMON,
    description: 'Restores 50 health',
    effect: {
      type: 'heal',
      amount: 50
    },
    price: { notes: 75 }
  },
  
  INSPIRATION_PILL: {
    id: 'inspirationPill',
    name: 'Inspiration Pill',
    type: ITEM_TYPES.CONSUMABLE,
    rarity: ITEM_RARITY.UNCOMMON,
    description: 'Temporarily boosts all stats by 20%',
    effect: {
      type: 'stat_boost',
      stats: ['attack', 'defense', 'speed'],
      multiplier: 1.2,
      duration: 5
    },
    price: { notes: 200, lyrics: 1 }
  }
};

// Combine all items
export const ALL_ITEMS = {
  ...WEAPONS,
  ...ARMOR,
  ...ACCESSORIES,
  ...CONSUMABLES
};

// Item utility functions
export class ItemManager {
  static getItem(itemId) {
    return ALL_ITEMS[itemId.toUpperCase()];
  }
  
  static createItem(itemId, quantity = 1) {
    const template = this.getItem(itemId);
    if (!template) {
      console.error(`Unknown item: ${itemId}`);
      return null;
    }
    
    return {
      ...template,
      quantity,
      id: itemId,
      uniqueId: this.generateUniqueId()
    };
  }
  
  static generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
  
  static canEquip(item, character) {
    if (!item || !character) return false;
    
    // Check class restrictions
    if (item.allowedClasses && 
        !item.allowedClasses.includes(character.characterClass.id)) {
      return false;
    }
    
    // Check level requirements
    if (item.requiredLevel && character.level < item.requiredLevel) {
      return false;
    }
    
    return true;
  }
  
  static getItemsByType(type) {
    return Object.values(ALL_ITEMS).filter(item => item.type === type);
  }
  
  static getItemsByRarity(rarity) {
    return Object.values(ALL_ITEMS).filter(item => item.rarity === rarity);
  }
  
  static calculateItemValue(item) {
    const baseValue = item.price?.notes || 0;
    const rarityMultiplier = item.rarity?.multiplier || 1;
    return Math.floor(baseValue * rarityMultiplier);
  }
  
  static getItemDescription(item) {
    let description = item.description;
    
    if (item.stats) {
      description += '\n\nStats:';
      Object.entries(item.stats).forEach(([stat, value]) => {
        const sign = value > 0 ? '+' : '';
        description += `\n${stat}: ${sign}${value}`;
      });
    }
    
    if (item.specialEffects) {
      description += '\n\nSpecial Effects:';
      item.specialEffects.forEach(effect => {
        description += `\n• ${effect.replace(/_/g, ' ')}`;
      });
    }
    
    return description;
  }
}
