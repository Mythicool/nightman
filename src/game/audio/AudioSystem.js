/**
 * Audio System
 * Handles music, sound effects, and procedural audio generation
 */
export class AudioSystem {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    
    // Audio settings
    this.masterVolume = 0.7;
    this.musicVolume = 0.5;
    this.sfxVolume = 0.8;
    
    // Currently playing audio
    this.currentMusic = null;
    this.activeSounds = new Map();
    
    // Audio buffers
    this.audioBuffers = new Map();
    
    this.initializeAudio();
  }
  
  async initializeAudio() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create gain nodes for volume control
      this.masterGain = this.audioContext.createGain();
      this.musicGain = this.audioContext.createGain();
      this.sfxGain = this.audioContext.createGain();
      
      // Connect gain nodes
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.audioContext.destination);
      
      // Set initial volumes
      this.updateVolumes();
      
      console.log('🎵 Audio system initialized');
      
      // Generate some basic sounds
      this.generateBasicSounds();
      
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }
  
  updateVolumes() {
    if (!this.audioContext) return;
    
    this.masterGain.gain.value = this.masterVolume;
    this.musicGain.gain.value = this.musicVolume;
    this.sfxGain.gain.value = this.sfxVolume;
  }
  
  // Generate procedural sound effects
  generateBasicSounds() {
    if (!this.audioContext) return;
    
    // Generate basic sound effects
    this.generateSound('beep', this.createBeepSound.bind(this));
    this.generateSound('click', this.createClickSound.bind(this));
    this.generateSound('success', this.createSuccessSound.bind(this));
    this.generateSound('error', this.createErrorSound.bind(this));
    this.generateSound('hit', this.createHitSound.bind(this));
    this.generateSound('heal', this.createHealSound.bind(this));
    
    console.log('🔊 Basic sounds generated');
  }
  
  async generateSound(name, generatorFunction) {
    try {
      const buffer = await generatorFunction();
      this.audioBuffers.set(name, buffer);
    } catch (error) {
      console.warn(`Failed to generate sound: ${name}`, error);
    }
  }
  
  createBeepSound() {
    return new Promise((resolve) => {
      const duration = 0.2;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        data[i] = Math.sin(2 * Math.PI * 800 * t) * Math.exp(-t * 5) * 0.3;
      }
      
      resolve(buffer);
    });
  }
  
  createClickSound() {
    return new Promise((resolve) => {
      const duration = 0.1;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 20) * 0.2;
      }
      
      resolve(buffer);
    });
  }
  
  createSuccessSound() {
    return new Promise((resolve) => {
      const duration = 0.5;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        const freq1 = 523.25; // C5
        const freq2 = 659.25; // E5
        const freq3 = 783.99; // G5
        
        const envelope = Math.exp(-t * 2);
        data[i] = (
          Math.sin(2 * Math.PI * freq1 * t) +
          Math.sin(2 * Math.PI * freq2 * t) +
          Math.sin(2 * Math.PI * freq3 * t)
        ) * envelope * 0.1;
      }
      
      resolve(buffer);
    });
  }
  
  createErrorSound() {
    return new Promise((resolve) => {
      const duration = 0.3;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        const freq = 200 - t * 100; // Descending tone
        data[i] = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 3) * 0.3;
      }
      
      resolve(buffer);
    });
  }
  
  createHitSound() {
    return new Promise((resolve) => {
      const duration = 0.15;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        // Punchy hit sound with noise and tone
        const noise = (Math.random() * 2 - 1) * 0.5;
        const tone = Math.sin(2 * Math.PI * 150 * t) * 0.3;
        data[i] = (noise + tone) * Math.exp(-t * 15);
      }
      
      resolve(buffer);
    });
  }
  
  createHealSound() {
    return new Promise((resolve) => {
      const duration = 0.4;
      const sampleRate = this.audioContext.sampleRate;
      const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < buffer.length; i++) {
        const t = i / sampleRate;
        // Gentle ascending tones
        const freq1 = 440 + t * 220; // Rising tone
        const freq2 = 880 + t * 110; // Higher harmony
        
        const envelope = Math.sin(Math.PI * t / duration) * Math.exp(-t * 1);
        data[i] = (
          Math.sin(2 * Math.PI * freq1 * t) * 0.3 +
          Math.sin(2 * Math.PI * freq2 * t) * 0.2
        ) * envelope;
      }
      
      resolve(buffer);
    });
  }
  
  // Play sound effect
  playSound(soundName, volume = 1.0, pitch = 1.0) {
    if (!this.audioContext || !this.audioBuffers.has(soundName)) {
      console.warn(`Sound not found: ${soundName}`);
      return null;
    }
    
    const buffer = this.audioBuffers.get(soundName);
    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    source.playbackRate.value = pitch;
    gainNode.gain.value = volume;
    
    source.connect(gainNode);
    gainNode.connect(this.sfxGain);
    
    const soundId = Date.now() + Math.random();
    this.activeSounds.set(soundId, { source, gainNode });
    
    source.onended = () => {
      this.activeSounds.delete(soundId);
    };
    
    source.start();
    return soundId;
  }
  
  // Stop a specific sound
  stopSound(soundId) {
    const sound = this.activeSounds.get(soundId);
    if (sound) {
      sound.source.stop();
      this.activeSounds.delete(soundId);
    }
  }
  
  // Stop all sounds
  stopAllSounds() {
    this.activeSounds.forEach((sound, id) => {
      sound.source.stop();
    });
    this.activeSounds.clear();
  }
  
  // Generate and play procedural music
  playProceduralMusic(style = 'ambient', tempo = 120) {
    if (!this.audioContext) return;
    
    this.stopMusic();
    
    // Create a simple procedural music loop
    const musicNode = this.createProceduralMusic(style, tempo);
    if (musicNode) {
      musicNode.connect(this.musicGain);
      this.currentMusic = musicNode;
    }
  }
  
  createProceduralMusic(style, tempo) {
    // Simple procedural music generation
    const duration = 8; // 8 second loop
    const sampleRate = this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(2, duration * sampleRate, sampleRate);
    
    const leftChannel = buffer.getChannelData(0);
    const rightChannel = buffer.getChannelData(1);
    
    // Generate music based on style
    for (let i = 0; i < buffer.length; i++) {
      const t = i / sampleRate;
      let sample = 0;
      
      switch (style) {
        case 'nightman':
          sample = this.generateNightmanMusic(t, tempo);
          break;
        case 'dayman':
          sample = this.generateDaymanMusic(t, tempo);
          break;
        case 'combat':
          sample = this.generateCombatMusic(t, tempo);
          break;
        default:
          sample = this.generateAmbientMusic(t, tempo);
      }
      
      leftChannel[i] = sample * 0.3;
      rightChannel[i] = sample * 0.3;
    }
    
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.start();
    
    return source;
  }
  
  generateNightmanMusic(t, tempo) {
    // Dark, mysterious music
    const bassFreq = 55; // Low A
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * 0.4;
    
    const melodyFreq = 220 + Math.sin(t * 0.5) * 50; // Wavering melody
    const melody = Math.sin(2 * Math.PI * melodyFreq * t) * 0.3;
    
    return bass + melody;
  }
  
  generateDaymanMusic(t, tempo) {
    // Bright, uplifting music
    const chordFreqs = [261.63, 329.63, 392.00]; // C major chord
    let chord = 0;
    
    chordFreqs.forEach(freq => {
      chord += Math.sin(2 * Math.PI * freq * t) * 0.2;
    });
    
    const melody = Math.sin(2 * Math.PI * 523.25 * t) * 0.3; // High C melody
    
    return chord + melody;
  }
  
  generateCombatMusic(t, tempo) {
    // Intense, rhythmic music
    const beat = Math.floor(t * tempo / 60 * 4) % 4;
    const intensity = beat === 0 ? 1.0 : 0.5;
    
    const drum = (Math.random() * 2 - 1) * intensity * 0.3;
    const bass = Math.sin(2 * Math.PI * 110 * t) * intensity * 0.4;
    
    return drum + bass;
  }
  
  generateAmbientMusic(t, tempo) {
    // Gentle ambient music
    const freq1 = 220 + Math.sin(t * 0.3) * 20;
    const freq2 = 330 + Math.sin(t * 0.2) * 15;
    
    const wave1 = Math.sin(2 * Math.PI * freq1 * t) * 0.2;
    const wave2 = Math.sin(2 * Math.PI * freq2 * t) * 0.15;
    
    return wave1 + wave2;
  }
  
  // Stop current music
  stopMusic() {
    if (this.currentMusic) {
      this.currentMusic.stop();
      this.currentMusic = null;
    }
  }
  
  // Volume controls
  setMasterVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    this.updateVolumes();
  }
  
  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    this.updateVolumes();
  }
  
  setSfxVolume(volume) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
    this.updateVolumes();
  }
  
  // Audio context management
  resumeAudio() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }
  
  suspendAudio() {
    if (this.audioContext && this.audioContext.state === 'running') {
      this.audioContext.suspend();
    }
  }
}
