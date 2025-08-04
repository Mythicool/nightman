/**
 * Rhythm System
 * Handles beat-timing mechanics, combo system, and rhythm-based bonuses
 */
export class RhythmSystem {
  constructor() {
    this.isActive = false;
    this.currentBPM = 120; // Beats per minute
    this.beatInterval = 60 / this.currentBPM; // Time between beats in seconds
    
    // Timing state
    this.lastBeatTime = 0;
    this.nextBeatTime = 0;
    this.beatCount = 0;
    
    // Rhythm tracking
    this.perfectWindow = 0.1; // Perfect timing window (±0.1 seconds)
    this.goodWindow = 0.2;    // Good timing window (±0.2 seconds)
    this.okWindow = 0.3;      // OK timing window (±0.3 seconds)
    
    // Combo system
    this.currentCombo = 0;
    this.maxCombo = 0;
    this.comboMultiplier = 1.0;
    this.comboDecayTime = 2.0; // Seconds before combo starts decaying
    this.lastHitTime = 0;
    
    // Visual feedback
    this.beatIndicators = [];
    this.hitFeedback = null;
    
    // Audio context for precise timing
    this.audioContext = null;
    this.metronome = null;
    
    this.initAudio();
  }
  
  initAudio() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      console.log('🎵 Audio context initialized for rhythm system');
    } catch (error) {
      console.warn('Audio context not available:', error);
    }
  }
  
  start(bpm = 120) {
    this.currentBPM = bpm;
    this.beatInterval = 60 / this.currentBPM;
    this.isActive = true;
    this.lastBeatTime = performance.now() / 1000;
    this.nextBeatTime = this.lastBeatTime + this.beatInterval;
    this.beatCount = 0;
    this.currentCombo = 0;
    
    console.log(`🎵 Rhythm system started at ${bpm} BPM`);
  }
  
  stop() {
    this.isActive = false;
    this.currentCombo = 0;
    this.beatIndicators = [];
    console.log('🎵 Rhythm system stopped');
  }
  
  update(deltaTime) {
    if (!this.isActive) return;
    
    const currentTime = performance.now() / 1000;
    
    // Update beat timing
    this.updateBeatTiming(currentTime);
    
    // Update combo decay
    this.updateComboDecay(currentTime);
    
    // Update visual elements
    this.updateVisuals(deltaTime);
  }
  
  updateBeatTiming(currentTime) {
    // Check if we've passed the next beat
    if (currentTime >= this.nextBeatTime) {
      this.onBeat();
      this.lastBeatTime = this.nextBeatTime;
      this.nextBeatTime += this.beatInterval;
      this.beatCount++;
    }
  }
  
  updateComboDecay(currentTime) {
    // Decay combo if no hits for a while
    if (this.currentCombo > 0 && 
        currentTime - this.lastHitTime > this.comboDecayTime) {
      this.currentCombo = Math.max(0, this.currentCombo - 1);
      this.updateComboMultiplier();
    }
  }
  
  updateVisuals(deltaTime) {
    // Update beat indicators
    this.beatIndicators = this.beatIndicators.filter(indicator => {
      indicator.life -= deltaTime;
      indicator.scale += deltaTime * 2;
      indicator.alpha = Math.max(0, indicator.life / indicator.maxLife);
      return indicator.life > 0;
    });
    
    // Update hit feedback
    if (this.hitFeedback) {
      this.hitFeedback.life -= deltaTime;
      if (this.hitFeedback.life <= 0) {
        this.hitFeedback = null;
      }
    }
  }
  
  onBeat() {
    // Create visual beat indicator
    this.beatIndicators.push({
      x: 400, // Center of screen
      y: 300,
      scale: 1,
      alpha: 1,
      life: 0.5,
      maxLife: 0.5,
      color: '#FFD700'
    });
    
    // Play metronome sound if available
    this.playMetronomeSound();
  }
  
  playMetronomeSound() {
    if (!this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.1);
    } catch (error) {
      // Silently fail if audio doesn't work
    }
  }
  
  // Main rhythm input function
  checkTiming(inputTime = null) {
    if (!this.isActive) {
      return { rating: 'miss', multiplier: 0.5, combo: 0 };
    }
    
    const currentTime = inputTime || (performance.now() / 1000);
    const timeToBeat = Math.abs(currentTime - this.nextBeatTime);
    const timeFromLastBeat = Math.abs(currentTime - this.lastBeatTime);
    
    // Use the closer beat for timing calculation
    const timingError = Math.min(timeToBeat, timeFromLastBeat);
    
    let rating, multiplier;
    
    if (timingError <= this.perfectWindow) {
      rating = 'perfect';
      multiplier = 2.0;
      this.addCombo(3);
    } else if (timingError <= this.goodWindow) {
      rating = 'good';
      multiplier = 1.5;
      this.addCombo(2);
    } else if (timingError <= this.okWindow) {
      rating = 'ok';
      multiplier = 1.0;
      this.addCombo(1);
    } else {
      rating = 'miss';
      multiplier = 0.5;
      this.resetCombo();
    }
    
    // Apply combo multiplier
    const finalMultiplier = multiplier * this.comboMultiplier;
    
    // Create hit feedback
    this.createHitFeedback(rating, finalMultiplier);
    
    this.lastHitTime = currentTime;
    
    return {
      rating,
      multiplier: finalMultiplier,
      combo: this.currentCombo,
      timingError
    };
  }
  
  addCombo(points = 1) {
    this.currentCombo += points;
    this.maxCombo = Math.max(this.maxCombo, this.currentCombo);
    this.updateComboMultiplier();
  }
  
  resetCombo() {
    this.currentCombo = 0;
    this.updateComboMultiplier();
  }
  
  updateComboMultiplier() {
    // Combo multiplier increases every 5 hits, capped at 3x
    this.comboMultiplier = Math.min(3.0, 1.0 + Math.floor(this.currentCombo / 5) * 0.2);
  }
  
  createHitFeedback(rating, multiplier) {
    const colors = {
      perfect: '#00FF00',
      good: '#FFFF00',
      ok: '#FFA500',
      miss: '#FF0000'
    };
    
    this.hitFeedback = {
      rating: rating.toUpperCase(),
      multiplier: `${multiplier.toFixed(1)}x`,
      color: colors[rating],
      life: 1.0,
      maxLife: 1.0,
      scale: 1.0
    };
  }
  
  // Get current beat progress (0-1)
  getBeatProgress() {
    if (!this.isActive) return 0;
    
    const currentTime = performance.now() / 1000;
    const timeSinceLastBeat = currentTime - this.lastBeatTime;
    return (timeSinceLastBeat / this.beatInterval) % 1;
  }
  
  // Get time until next beat
  getTimeToNextBeat() {
    if (!this.isActive) return 0;
    
    const currentTime = performance.now() / 1000;
    return Math.max(0, this.nextBeatTime - currentTime);
  }
  
  // Check if we're currently in a timing window
  isInTimingWindow() {
    const timeToNext = this.getTimeToNextBeat();
    const timeFromLast = this.beatInterval - timeToNext;
    const minTime = Math.min(timeToNext, timeFromLast);
    
    return minTime <= this.okWindow;
  }
  
  // Render rhythm UI elements
  render(ctx) {
    if (!this.isActive) return;
    
    this.renderBeatIndicator(ctx);
    this.renderTimingWindows(ctx);
    this.renderComboDisplay(ctx);
    this.renderHitFeedback(ctx);
  }
  
  renderBeatIndicator(ctx) {
    const centerX = ctx.canvas.width / 2;
    const centerY = 100;
    const radius = 30;
    
    // Beat circle
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    
    // Beat progress
    const progress = this.getBeatProgress();
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.8, 0, Math.PI * 2 * progress);
    ctx.fill();
    
    // Timing windows
    const perfectRadius = radius * 0.9;
    const goodRadius = radius * 1.1;
    const okRadius = radius * 1.3;
    
    ctx.strokeStyle = 'rgba(0, 255, 0, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, perfectRadius, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.strokeStyle = 'rgba(255, 255, 0, 0.3)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, goodRadius, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.strokeStyle = 'rgba(255, 165, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, okRadius, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  renderTimingWindows(ctx) {
    // Visual indicators for timing windows
    this.beatIndicators.forEach(indicator => {
      ctx.save();
      ctx.globalAlpha = indicator.alpha;
      ctx.strokeStyle = indicator.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(indicator.x, indicator.y, 30 * indicator.scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  }
  
  renderComboDisplay(ctx) {
    if (this.currentCombo === 0) return;
    
    const x = ctx.canvas.width - 150;
    const y = 50;
    
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 24px Courier New';
    ctx.textAlign = 'right';
    ctx.fillText(`COMBO: ${this.currentCombo}`, x, y);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '16px Courier New';
    ctx.fillText(`${this.comboMultiplier.toFixed(1)}x MULTIPLIER`, x, y + 25);
  }
  
  renderHitFeedback(ctx) {
    if (!this.hitFeedback) return;
    
    const centerX = ctx.canvas.width / 2;
    const centerY = 200;
    
    ctx.save();
    ctx.globalAlpha = this.hitFeedback.life / this.hitFeedback.maxLife;
    
    ctx.fillStyle = this.hitFeedback.color;
    ctx.font = 'bold 32px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(this.hitFeedback.rating, centerX, centerY);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '20px Courier New';
    ctx.fillText(this.hitFeedback.multiplier, centerX, centerY + 30);
    
    ctx.restore();
  }
  
  // Get rhythm statistics
  getStats() {
    return {
      currentCombo: this.currentCombo,
      maxCombo: this.maxCombo,
      comboMultiplier: this.comboMultiplier,
      bpm: this.currentBPM,
      beatCount: this.beatCount
    };
  }
}
