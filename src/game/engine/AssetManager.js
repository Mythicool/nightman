/**
 * Asset Manager
 * Handles loading and caching of game assets (images, audio, etc.)
 */
export class AssetManager {
  constructor() {
    this.images = new Map();
    this.audio = new Map();
    this.loadingPromises = [];
  }
  
  loadImage(name, path) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.images.set(name, img);
        console.log(`🖼️ Loaded image: ${name}`);
        resolve(img);
      };
      img.onerror = () => {
        console.error(`❌ Failed to load image: ${name} from ${path}`);
        reject(new Error(`Failed to load image: ${path}`));
      };
      img.src = path;
    });
  }
  
  loadAudio(name, path) {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.oncanplaythrough = () => {
        this.audio.set(name, audio);
        console.log(`🎵 Loaded audio: ${name}`);
        resolve(audio);
      };
      audio.onerror = () => {
        console.error(`❌ Failed to load audio: ${name} from ${path}`);
        reject(new Error(`Failed to load audio: ${path}`));
      };
      audio.src = path;
    });
  }
  
  async loadAssets(assetList) {
    const promises = [];
    
    for (const asset of assetList) {
      if (asset.type === 'image') {
        promises.push(this.loadImage(asset.name, asset.path));
      } else if (asset.type === 'audio') {
        promises.push(this.loadAudio(asset.name, asset.path));
      }
    }
    
    try {
      await Promise.all(promises);
      console.log('✅ All assets loaded successfully');
    } catch (error) {
      console.error('❌ Error loading assets:', error);
      throw error;
    }
  }
  
  getImage(name) {
    return this.images.get(name);
  }
  
  getAudio(name) {
    return this.audio.get(name);
  }
  
  hasImage(name) {
    return this.images.has(name);
  }
  
  hasAudio(name) {
    return this.audio.has(name);
  }
  
  playAudio(name, volume = 1.0, loop = false) {
    const audio = this.getAudio(name);
    if (audio) {
      audio.volume = volume;
      audio.loop = loop;
      audio.currentTime = 0;
      audio.play().catch(e => console.warn('Audio play failed:', e));
    }
  }
  
  stopAudio(name) {
    const audio = this.getAudio(name);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }
}
