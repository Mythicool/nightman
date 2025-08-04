import { InputManager } from './InputManager.js';
import { AssetManager } from './AssetManager.js';
import { InventorySystem } from '../systems/InventorySystem.js';
import { SkillTreeSystem } from '../systems/SkillTreeSystem.js';
import { SpriteRenderer } from '../graphics/SpriteRenderer.js';
import { AudioSystem } from '../audio/AudioSystem.js';
import { DialogueSystem } from '../systems/DialogueSystem.js';
import { StorySystem } from '../systems/StorySystem.js';
import { GameStateManager } from '../systems/GameStateManager.js';
import { PerformanceMonitor } from '../systems/PerformanceMonitor.js';

/**
 * Main Game Engine Class
 * Handles the core game loop, scene management, and system coordination
 */
export class Game {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');

    // Game state
    this.isRunning = false;
    this.lastTime = 0;
    this.deltaTime = 0;

    // Scene management
    this.currentScene = null;
    this.scenes = new Map();

    // Game systems
    this.inputManager = new InputManager();
    this.assetManager = new AssetManager();
    this.inventorySystem = new InventorySystem();
    this.skillTreeSystem = new SkillTreeSystem();
    this.spriteRenderer = new SpriteRenderer(this.ctx);
    this.audioSystem = new AudioSystem();
    this.dialogueSystem = new DialogueSystem();
    this.storySystem = new StorySystem();
    this.gameStateManager = new GameStateManager(this);
    this.performanceMonitor = new PerformanceMonitor();
    this.systems = [];

    // Game statistics
    this.statistics = {
      playtime: 0,
      combatsWon: 0,
      combatsLost: 0,
      perfectRhythmHits: 0,
      totalRhythmHits: 0,
      zonesCompleted: 0,
      questsCompleted: 0
    };

    this.playtime = 0;

    // Game data
    this.gameData = {
      playerFaction: null,
      playerParty: [],
      currentLevel: 1,
      worldProgression: null
    };

    this.init();
  }
  
  init() {
    this.setupCanvas();
    this.initializeAssets();
    console.log('🎮 Nightman vs. Dayman RPG - Game Engine Initialized');
  }

  initializeAssets() {
    // Initialize default sprites
    this.spriteRenderer.initializeDefaultSprites();

    // Audio will be initialized on first user interaction
    this.audioInitialized = false;
  }

  initializeAudioOnUserInteraction() {
    if (!this.audioInitialized && this.audioSystem) {
      this.audioSystem.resumeAudio();
      this.audioSystem.playProceduralMusic('ambient', 80);
      this.audioInitialized = true;
      console.log('🎵 Audio initialized after user interaction');
    }
  }

  setupCanvas() {
    // Set up pixel-perfect rendering
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.webkitImageSmoothingEnabled = false;
    this.ctx.mozImageSmoothingEnabled = false;
    this.ctx.msImageSmoothingEnabled = false;

    // Make canvas focusable and focus it
    this.canvas.tabIndex = 0;
    this.canvas.focus();

    // Add click handler to ensure focus
    this.canvas.addEventListener('click', () => {
      this.canvas.focus();
      this.initializeAudioOnUserInteraction();
    });
  }
  
  addScene(name, scene) {
    this.scenes.set(name, scene);
    scene.game = this;
  }
  
  setScene(name) {
    if (this.currentScene) {
      this.currentScene.exit();
    }
    
    this.currentScene = this.scenes.get(name);
    if (this.currentScene) {
      this.currentScene.enter();
    }
  }
  
  addSystem(system) {
    this.systems.push(system);
    system.game = this;
  }
  
  start() {
    this.isRunning = true;
    this.lastTime = performance.now();
    this.gameLoop();
  }
  
  stop() {
    this.isRunning = false;
  }
  
  gameLoop() {
    if (!this.isRunning) return;

    const currentTime = performance.now();
    this.deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    // Performance monitoring
    this.performanceMonitor.startFrame();

    // Update
    this.performanceMonitor.markUpdateStart();
    this.update(this.deltaTime);
    this.performanceMonitor.markUpdateEnd();

    // Render
    this.performanceMonitor.markRenderStart();
    this.render();
    this.performanceMonitor.markRenderEnd();

    // End performance monitoring
    this.performanceMonitor.endFrame();

    // Continue loop
    requestAnimationFrame(() => this.gameLoop());
  }
  
  update(deltaTime) {
    // Update playtime
    this.playtime += deltaTime;

    // Update input manager
    this.inputManager.update();

    // Update core systems
    this.dialogueSystem.update(deltaTime);
    this.gameStateManager.update(deltaTime);

    // Update systems
    for (const system of this.systems) {
      if (system.update) {
        system.update(deltaTime);
      }
    }

    // Update current scene
    if (this.currentScene) {
      this.currentScene.update(deltaTime);
    }

    // Handle global input
    this.handleGlobalInput();
  }

  handleGlobalInput() {
    // Initialize audio on first key press
    if (!this.audioInitialized && (
      this.isKeyJustPressed('ArrowUp') || this.isKeyJustPressed('ArrowDown') ||
      this.isKeyJustPressed('KeyW') || this.isKeyJustPressed('KeyS') ||
      this.isKeyJustPressed('Enter') || this.isKeyJustPressed('Space')
    )) {
      this.initializeAudioOnUserInteraction();
    }

    // Debug toggle
    if (this.isKeyJustPressed('F3')) {
      this.performanceMonitor.toggleDebugInfo();
    }

    // Quick save/load (only if we have a party)
    if (this.isKeyJustPressed('F5') && this.gameData.playerParty) {
      this.gameStateManager.saveGame(0);
    }

    if (this.isKeyJustPressed('F9')) {
      this.gameStateManager.loadGame(0);
    }
  }
  
  render() {
    // Clear canvas
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Render current scene
    if (this.currentScene) {
      this.currentScene.render(this.ctx);
    }

    // Render dialogue overlay
    if (this.dialogueSystem.isActive) {
      this.dialogueSystem.render(this.ctx);
    }

    // Render debug info
    this.performanceMonitor.renderDebugInfo(this.ctx);
  }
  
  isKeyPressed(keyCode) {
    return this.inputManager.isKeyPressed(keyCode);
  }

  isKeyJustPressed(keyCode) {
    return this.inputManager.isKeyJustPressed(keyCode);
  }

  isKeyJustReleased(keyCode) {
    return this.inputManager.isKeyJustReleased(keyCode);
  }

  getMousePosition() {
    return this.inputManager.getMousePosition(this.canvas);
  }

  isMouseClicked() {
    return this.inputManager.isMouseClicked();
  }

  isMouseJustClicked() {
    return this.inputManager.isMouseJustClicked();
  }
}
