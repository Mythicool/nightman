/**
 * Game State Manager
 * Handles save/load functionality, game persistence, and state management
 */
export class GameStateManager {
  constructor(game) {
    this.game = game;
    this.saveSlots = 3;
    this.autoSaveInterval = 300000; // Auto-save every 5 minutes
    this.lastAutoSave = 0;
  }
  
  // Save game state
  saveGame(slotIndex = 0) {
    try {
      const gameState = this.createGameState();
      const saveKey = `nightman_dayman_save_${slotIndex}`;
      
      localStorage.setItem(saveKey, JSON.stringify(gameState));
      localStorage.setItem(`${saveKey}_timestamp`, Date.now().toString());
      
      console.log(`💾 Game saved to slot ${slotIndex}`);
      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  }
  
  // Load game state
  loadGame(slotIndex = 0) {
    try {
      const saveKey = `nightman_dayman_save_${slotIndex}`;
      const saveData = localStorage.getItem(saveKey);
      
      if (!saveData) {
        console.warn(`No save data found in slot ${slotIndex}`);
        return false;
      }
      
      const gameState = JSON.parse(saveData);
      this.restoreGameState(gameState);
      
      console.log(`📁 Game loaded from slot ${slotIndex}`);
      return true;
    } catch (error) {
      console.error('Failed to load game:', error);
      return false;
    }
  }
  
  // Check if save exists
  hasSave(slotIndex = 0) {
    const saveKey = `nightman_dayman_save_${slotIndex}`;
    return localStorage.getItem(saveKey) !== null;
  }
  
  // Get save info
  getSaveInfo(slotIndex = 0) {
    const saveKey = `nightman_dayman_save_${slotIndex}`;
    const timestampKey = `${saveKey}_timestamp`;
    
    const saveData = localStorage.getItem(saveKey);
    const timestamp = localStorage.getItem(timestampKey);
    
    if (!saveData) return null;
    
    try {
      const gameState = JSON.parse(saveData);
      return {
        timestamp: timestamp ? parseInt(timestamp) : 0,
        playerLevel: gameState.playerParty?.partyLevel || 1,
        currentZone: gameState.worldProgression?.currentZone || 'harmonyHills',
        playtime: gameState.playtime || 0,
        faction: gameState.playerFaction || 'unknown'
      };
    } catch (error) {
      console.error('Failed to parse save info:', error);
      return null;
    }
  }
  
  // Delete save
  deleteSave(slotIndex = 0) {
    const saveKey = `nightman_dayman_save_${slotIndex}`;
    const timestampKey = `${saveKey}_timestamp`;
    
    localStorage.removeItem(saveKey);
    localStorage.removeItem(timestampKey);
    
    console.log(`🗑️ Deleted save slot ${slotIndex}`);
  }
  
  // Auto-save functionality
  update(deltaTime) {
    const currentTime = Date.now();
    
    if (currentTime - this.lastAutoSave > this.autoSaveInterval) {
      this.autoSave();
      this.lastAutoSave = currentTime;
    }
  }
  
  autoSave() {
    // Only auto-save if we have a party (game has actually started)
    if (this.game.gameData.playerParty) {
      if (this.saveGame(0)) {
        console.log('💾 Auto-saved');
      }
    }
  }
  
  // Create complete game state
  createGameState() {
    const gameState = {
      version: '1.0.0',
      timestamp: Date.now(),
      playtime: this.game.playtime || 0,
      
      // Core game data
      playerFaction: this.game.gameData.playerFaction,
      currentLevel: this.game.gameData.currentLevel,
      
      // Party data
      playerParty: this.game.gameData.playerParty?.toJSON ? this.game.gameData.playerParty.toJSON() : null,

      // World progression
      worldProgression: this.game.gameData.worldProgression?.toJSON ? this.game.gameData.worldProgression.toJSON() : null,
      
      // Systems data
      inventory: this.game.inventorySystem?.toJSON(),
      skillTrees: this.game.skillTreeSystem?.toJSON(),
      story: this.game.storySystem?.toJSON(),
      
      // Settings
      audioSettings: {
        masterVolume: this.game.audioSystem?.masterVolume || 0.7,
        musicVolume: this.game.audioSystem?.musicVolume || 0.5,
        sfxVolume: this.game.audioSystem?.sfxVolume || 0.8
      },
      
      // Statistics
      statistics: this.game.statistics || {}
    };
    
    return gameState;
  }
  
  // Restore game state
  restoreGameState(gameState) {
    // Restore core game data
    this.game.gameData.playerFaction = gameState.playerFaction;
    this.game.gameData.currentLevel = gameState.currentLevel;
    this.game.playtime = gameState.playtime || 0;
    
    // Restore party data
    if (gameState.playerParty && this.game.gameData.playerParty) {
      this.game.gameData.playerParty.fromJSON(gameState.playerParty);
    }
    
    // Restore world progression
    if (gameState.worldProgression && this.game.gameData.worldProgression) {
      this.game.gameData.worldProgression.fromJSON(gameState.worldProgression);
    }
    
    // Restore systems
    if (gameState.inventory && this.game.inventorySystem) {
      this.game.inventorySystem.fromJSON(gameState.inventory);
    }
    
    if (gameState.skillTrees && this.game.skillTreeSystem) {
      this.game.skillTreeSystem.fromJSON(gameState.skillTrees);
    }
    
    if (gameState.story && this.game.storySystem) {
      this.game.storySystem.fromJSON(gameState.story);
    }
    
    // Restore audio settings
    if (gameState.audioSettings && this.game.audioSystem) {
      this.game.audioSystem.setMasterVolume(gameState.audioSettings.masterVolume);
      this.game.audioSystem.setMusicVolume(gameState.audioSettings.musicVolume);
      this.game.audioSystem.setSfxVolume(gameState.audioSettings.sfxVolume);
    }
    
    // Restore statistics
    this.game.statistics = gameState.statistics || {};
  }
  
  // Export save data (for sharing/backup)
  exportSave(slotIndex = 0) {
    const saveKey = `nightman_dayman_save_${slotIndex}`;
    const saveData = localStorage.getItem(saveKey);
    
    if (!saveData) {
      console.warn('No save data to export');
      return null;
    }
    
    return btoa(saveData); // Base64 encode for sharing
  }
  
  // Import save data
  importSave(encodedData, slotIndex = 0) {
    try {
      const saveData = atob(encodedData); // Base64 decode
      const gameState = JSON.parse(saveData);
      
      // Validate save data
      if (!this.validateSaveData(gameState)) {
        console.error('Invalid save data');
        return false;
      }
      
      const saveKey = `nightman_dayman_save_${slotIndex}`;
      localStorage.setItem(saveKey, saveData);
      localStorage.setItem(`${saveKey}_timestamp`, Date.now().toString());
      
      console.log(`📥 Save imported to slot ${slotIndex}`);
      return true;
    } catch (error) {
      console.error('Failed to import save:', error);
      return false;
    }
  }
  
  // Validate save data structure
  validateSaveData(gameState) {
    const requiredFields = ['version', 'timestamp', 'playerFaction'];
    
    for (const field of requiredFields) {
      if (!(field in gameState)) {
        console.error(`Missing required field: ${field}`);
        return false;
      }
    }
    
    // Check version compatibility
    if (gameState.version !== '1.0.0') {
      console.warn(`Save version mismatch: ${gameState.version} vs 1.0.0`);
      // Could implement version migration here
    }
    
    return true;
  }
  
  // Get all save slots info
  getAllSaveInfo() {
    const saves = [];
    
    for (let i = 0; i < this.saveSlots; i++) {
      const info = this.getSaveInfo(i);
      saves.push({
        slot: i,
        exists: info !== null,
        ...info
      });
    }
    
    return saves;
  }
  
  // Clear all saves (for testing/reset)
  clearAllSaves() {
    for (let i = 0; i < this.saveSlots; i++) {
      this.deleteSave(i);
    }
    console.log('🗑️ All saves cleared');
  }
}
