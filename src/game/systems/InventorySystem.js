import { ItemManager, ITEM_TYPES } from '../data/Items.js';

/**
 * Inventory System
 * Manages player inventory, equipment, and item usage
 */
export class InventorySystem {
  constructor() {
    this.items = new Map(); // itemId -> { item, quantity }
    this.maxSlots = 50;
    
    // Currency
    this.currency = {
      notes: 0,
      lyrics: 0
    };
    
    // Equipment slots per character are managed by the Character class
    // This system handles the shared inventory
  }
  
  // Currency management
  addCurrency(type, amount) {
    if (this.currency[type] !== undefined) {
      this.currency[type] += amount;
      console.log(`💰 Gained ${amount} ${type}! Total: ${this.currency[type]}`);
    }
  }
  
  removeCurrency(type, amount) {
    if (this.currency[type] !== undefined && this.currency[type] >= amount) {
      this.currency[type] -= amount;
      return true;
    }
    return false;
  }
  
  canAfford(price) {
    if (!price) return true;
    
    for (const [currency, amount] of Object.entries(price)) {
      if (!this.currency[currency] || this.currency[currency] < amount) {
        return false;
      }
    }
    return true;
  }
  
  payCost(price) {
    if (!this.canAfford(price)) return false;
    
    for (const [currency, amount] of Object.entries(price)) {
      this.removeCurrency(currency, amount);
    }
    return true;
  }
  
  // Item management
  addItem(itemId, quantity = 1) {
    const item = ItemManager.createItem(itemId, quantity);
    if (!item) return false;
    
    // Check if we already have this item
    if (this.items.has(itemId)) {
      const existing = this.items.get(itemId);
      existing.quantity += quantity;
    } else {
      // Check inventory space
      if (this.items.size >= this.maxSlots) {
        console.warn('Inventory full!');
        return false;
      }
      
      this.items.set(itemId, item);
    }
    
    console.log(`📦 Gained ${quantity}x ${item.name}`);
    return true;
  }
  
  removeItem(itemId, quantity = 1) {
    if (!this.items.has(itemId)) return false;
    
    const item = this.items.get(itemId);
    if (item.quantity < quantity) return false;
    
    item.quantity -= quantity;
    
    if (item.quantity <= 0) {
      this.items.delete(itemId);
    }
    
    return true;
  }
  
  hasItem(itemId, quantity = 1) {
    const item = this.items.get(itemId);
    return item && item.quantity >= quantity;
  }
  
  getItem(itemId) {
    return this.items.get(itemId);
  }
  
  getAllItems() {
    return Array.from(this.items.values());
  }
  
  getItemsByType(type) {
    return this.getAllItems().filter(item => item.type === type);
  }
  
  // Equipment management
  equipItem(character, itemId, slot) {
    const item = this.getItem(itemId);
    if (!item) {
      console.warn(`Item not found: ${itemId}`);
      return false;
    }
    
    if (!ItemManager.canEquip(item, character)) {
      console.warn(`Cannot equip ${item.name} on ${character.name}`);
      return false;
    }
    
    // Remove from inventory
    if (!this.removeItem(itemId, 1)) {
      return false;
    }
    
    // Unequip current item if any
    const currentItem = character.equipment[slot];
    if (currentItem) {
      this.addItem(currentItem.id, 1);
      character.unequip(slot);
    }
    
    // Equip new item
    character.equip(item, slot);
    
    console.log(`⚔️ ${character.name} equipped ${item.name}`);
    return true;
  }
  
  unequipItem(character, slot) {
    const item = character.equipment[slot];
    if (!item) return false;
    
    // Add to inventory
    this.addItem(item.id, 1);
    
    // Remove from character
    character.unequip(slot);
    
    console.log(`📦 ${character.name} unequipped ${item.name}`);
    return true;
  }
  
  // Item usage
  useItem(itemId, target = null) {
    const item = this.getItem(itemId);
    if (!item || item.type !== ITEM_TYPES.CONSUMABLE) {
      return false;
    }
    
    if (!this.removeItem(itemId, 1)) {
      return false;
    }
    
    // Apply item effect
    this.applyItemEffect(item, target);
    
    console.log(`💊 Used ${item.name}`);
    return true;
  }
  
  applyItemEffect(item, target) {
    if (!item.effect || !target) return;
    
    switch (item.effect.type) {
      case 'heal':
        target.heal(item.effect.amount);
        break;
        
      case 'restore_energy':
        target.stats.energy = Math.min(
          target.stats.maxEnergy,
          target.stats.energy + item.effect.amount
        );
        break;
        
      case 'stat_boost':
        this.applyStatBoost(target, item.effect);
        break;
        
      default:
        console.warn(`Unknown item effect: ${item.effect.type}`);
    }
  }
  
  applyStatBoost(target, effect) {
    const statusEffect = {
      type: 'stat_boost',
      duration: effect.duration,
      stats: effect.stats,
      multiplier: effect.multiplier,
      onTick: (character) => {
        // Effect is passive, applied when calculating stats
      },
      onRemove: (character) => {
        console.log(`📉 Stat boost expired on ${character.name}`);
      }
    };
    
    target.addStatusEffect(statusEffect);
    console.log(`📈 ${target.name} gained stat boost!`);
  }
  
  // Shop system
  buyItem(itemId, quantity = 1) {
    const itemTemplate = ItemManager.getItem(itemId);
    if (!itemTemplate) return false;
    
    const totalCost = {};
    if (itemTemplate.price) {
      for (const [currency, cost] of Object.entries(itemTemplate.price)) {
        totalCost[currency] = cost * quantity;
      }
    }
    
    if (!this.canAfford(totalCost)) {
      console.warn('Cannot afford this item!');
      return false;
    }
    
    if (!this.payCost(totalCost)) {
      return false;
    }
    
    return this.addItem(itemId, quantity);
  }
  
  sellItem(itemId, quantity = 1) {
    const item = this.getItem(itemId);
    if (!item || item.quantity < quantity) return false;
    
    // Calculate sell value (usually 50% of buy price)
    const sellValue = {};
    if (item.price) {
      for (const [currency, cost] of Object.entries(item.price)) {
        sellValue[currency] = Math.floor(cost * 0.5 * quantity);
      }
    }
    
    if (!this.removeItem(itemId, quantity)) {
      return false;
    }
    
    // Add currency
    for (const [currency, amount] of Object.entries(sellValue)) {
      this.addCurrency(currency, amount);
    }
    
    console.log(`💰 Sold ${quantity}x ${item.name}`);
    return true;
  }
  
  // Utility methods
  getInventoryValue() {
    let totalValue = 0;
    
    this.getAllItems().forEach(item => {
      totalValue += ItemManager.calculateItemValue(item) * item.quantity;
    });
    
    return totalValue;
  }
  
  getInventoryWeight() {
    // Simple weight system based on item count
    return this.items.size;
  }
  
  isInventoryFull() {
    return this.items.size >= this.maxSlots;
  }
  
  // Serialization
  toJSON() {
    return {
      items: Array.from(this.items.entries()),
      currency: this.currency,
      maxSlots: this.maxSlots
    };
  }
  
  fromJSON(data) {
    this.items = new Map(data.items || []);
    this.currency = data.currency || { notes: 0, lyrics: 0 };
    this.maxSlots = data.maxSlots || 50;
  }
}
