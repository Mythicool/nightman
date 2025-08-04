import { Game } from './game/engine/Game.js';
import { MainMenuScene } from './game/scenes/MainMenuScene.js';
import { CharacterCreationScene } from './game/scenes/CharacterCreationScene.js';
import { CombatScene } from './game/scenes/CombatScene.js';
import { WorldMapScene } from './game/scenes/WorldMapScene.js';

/**
 * Nightman vs. Dayman RPG
 * A pixel-art turn-based RPG set in the musical universe of It's Always Sunny
 */

// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', () => {
  console.log('🎭 Initializing Nightman vs. Dayman RPG...');

  // Create the main game instance
  const game = new Game('gameCanvas');

  // Create and add scenes
  const mainMenuScene = new MainMenuScene();
  const characterCreationScene = new CharacterCreationScene();
  const combatScene = new CombatScene();
  const worldMapScene = new WorldMapScene();

  game.addScene('mainMenu', mainMenuScene);
  game.addScene('characterCreation', characterCreationScene);
  game.addScene('combat', combatScene);
  game.addScene('worldMap', worldMapScene);

  // Start with the main menu
  game.setScene('mainMenu');

  // Start the game loop
  game.start();

  console.log('🎮 Game started! Welcome to the musical universe!');
});
