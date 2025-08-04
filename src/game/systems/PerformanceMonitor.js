/**
 * Performance Monitor
 * Tracks game performance, FPS, memory usage, and provides optimization suggestions
 */
export class PerformanceMonitor {
  constructor() {
    this.enabled = true;
    this.showDebugInfo = false;
    
    // FPS tracking
    this.frameCount = 0;
    this.lastFpsUpdate = 0;
    this.currentFps = 60;
    this.targetFps = 60;
    this.fpsHistory = [];
    this.maxFpsHistory = 100;
    
    // Performance metrics
    this.frameTime = 0;
    this.updateTime = 0;
    this.renderTime = 0;
    this.lastFrameStart = 0;
    
    // Memory tracking
    this.memoryUsage = {
      used: 0,
      total: 0,
      limit: 0
    };
    
    // Performance warnings
    this.warnings = [];
    this.maxWarnings = 10;
    
    // Optimization settings
    this.optimizationLevel = 'auto'; // 'low', 'medium', 'high', 'auto'
    this.adaptiveQuality = true;
    
    this.initializeMonitoring();
  }
  
  initializeMonitoring() {
    // Check for performance API support
    if (!performance || !performance.now) {
      console.warn('Performance API not available');
      this.enabled = false;
      return;
    }
    
    // Check for memory API support
    if (performance.memory) {
      this.memoryTrackingEnabled = true;
    }
    
    console.log('📊 Performance monitoring initialized');
  }
  
  // Start frame timing
  startFrame() {
    if (!this.enabled) return;
    
    this.lastFrameStart = performance.now();
  }
  
  // Mark update phase
  markUpdateStart() {
    if (!this.enabled) return;
    
    this.updateStartTime = performance.now();
  }
  
  markUpdateEnd() {
    if (!this.enabled) return;
    
    this.updateTime = performance.now() - this.updateStartTime;
  }
  
  // Mark render phase
  markRenderStart() {
    if (!this.enabled) return;
    
    this.renderStartTime = performance.now();
  }
  
  markRenderEnd() {
    if (!this.enabled) return;
    
    this.renderTime = performance.now() - this.renderStartTime;
  }
  
  // End frame timing
  endFrame() {
    if (!this.enabled) return;
    
    const frameEnd = performance.now();
    this.frameTime = frameEnd - this.lastFrameStart;
    
    this.frameCount++;
    
    // Update FPS calculation
    if (frameEnd - this.lastFpsUpdate >= 1000) {
      this.currentFps = Math.round((this.frameCount * 1000) / (frameEnd - this.lastFpsUpdate));
      this.fpsHistory.push(this.currentFps);
      
      if (this.fpsHistory.length > this.maxFpsHistory) {
        this.fpsHistory.shift();
      }
      
      this.frameCount = 0;
      this.lastFpsUpdate = frameEnd;
      
      // Check for performance issues
      this.checkPerformance();
    }
    
    // Update memory usage
    this.updateMemoryUsage();
  }
  
  // Update memory usage tracking
  updateMemoryUsage() {
    if (!this.memoryTrackingEnabled) return;
    
    const memory = performance.memory;
    this.memoryUsage = {
      used: Math.round(memory.usedJSHeapSize / 1024 / 1024), // MB
      total: Math.round(memory.totalJSHeapSize / 1024 / 1024), // MB
      limit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024) // MB
    };
  }
  
  // Performance analysis
  checkPerformance() {
    // Check FPS
    if (this.currentFps < this.targetFps * 0.8) {
      this.addWarning('low_fps', `Low FPS: ${this.currentFps}/${this.targetFps}`);
    }
    
    // Check frame time
    if (this.frameTime > 20) { // 20ms = 50 FPS
      this.addWarning('high_frame_time', `High frame time: ${this.frameTime.toFixed(2)}ms`);
    }
    
    // Check memory usage
    if (this.memoryUsage.used > this.memoryUsage.limit * 0.8) {
      this.addWarning('high_memory', `High memory usage: ${this.memoryUsage.used}MB`);
    }
    
    // Adaptive quality adjustment
    if (this.adaptiveQuality) {
      this.adjustQuality();
    }
  }
  
  // Add performance warning
  addWarning(type, message) {
    const warning = {
      type,
      message,
      timestamp: Date.now(),
      count: 1
    };
    
    // Check if warning already exists
    const existing = this.warnings.find(w => w.type === type);
    if (existing) {
      existing.count++;
      existing.timestamp = Date.now();
    } else {
      this.warnings.push(warning);
      
      if (this.warnings.length > this.maxWarnings) {
        this.warnings.shift();
      }
      
      console.warn(`⚠️ Performance: ${message}`);
    }
  }
  
  // Adaptive quality adjustment
  adjustQuality() {
    const avgFps = this.getAverageFps();
    
    if (avgFps < this.targetFps * 0.7) {
      // Performance is poor, reduce quality
      if (this.optimizationLevel !== 'low') {
        this.optimizationLevel = 'low';
        console.log('📉 Reduced quality for better performance');
      }
    } else if (avgFps > this.targetFps * 0.95) {
      // Performance is good, can increase quality
      if (this.optimizationLevel === 'low') {
        this.optimizationLevel = 'medium';
        console.log('📈 Increased quality due to good performance');
      }
    }
  }
  
  // Get performance statistics
  getAverageFps() {
    if (this.fpsHistory.length === 0) return this.currentFps;
    
    const sum = this.fpsHistory.reduce((a, b) => a + b, 0);
    return sum / this.fpsHistory.length;
  }
  
  getMinFps() {
    if (this.fpsHistory.length === 0) return this.currentFps;
    return Math.min(...this.fpsHistory);
  }
  
  getMaxFps() {
    if (this.fpsHistory.length === 0) return this.currentFps;
    return Math.max(...this.fpsHistory);
  }
  
  // Performance recommendations
  getOptimizationRecommendations() {
    const recommendations = [];
    
    if (this.currentFps < 30) {
      recommendations.push('Consider reducing visual effects');
      recommendations.push('Lower sprite resolution or reduce particle count');
    }
    
    if (this.frameTime > 16.67) {
      recommendations.push('Optimize update loop - consider object pooling');
      recommendations.push('Reduce number of active entities');
    }
    
    if (this.memoryUsage.used > this.memoryUsage.limit * 0.7) {
      recommendations.push('Memory usage is high - consider garbage collection');
      recommendations.push('Reduce cached assets or use asset streaming');
    }
    
    return recommendations;
  }
  
  // Debug rendering
  renderDebugInfo(ctx) {
    if (!this.showDebugInfo || !this.enabled) return;
    
    const x = 10;
    let y = 30;
    const lineHeight = 16;
    
    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(x - 5, y - 20, 250, 150);
    
    // FPS info
    ctx.fillStyle = this.currentFps < 30 ? '#FF4444' : '#44FF44';
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`FPS: ${this.currentFps} (avg: ${this.getAverageFps().toFixed(1)})`, x, y);
    y += lineHeight;
    
    // Frame timing
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`Frame: ${this.frameTime.toFixed(2)}ms`, x, y);
    y += lineHeight;
    ctx.fillText(`Update: ${this.updateTime.toFixed(2)}ms`, x, y);
    y += lineHeight;
    ctx.fillText(`Render: ${this.renderTime.toFixed(2)}ms`, x, y);
    y += lineHeight;
    
    // Memory info
    if (this.memoryTrackingEnabled) {
      ctx.fillText(`Memory: ${this.memoryUsage.used}MB / ${this.memoryUsage.limit}MB`, x, y);
      y += lineHeight;
    }
    
    // Optimization level
    ctx.fillText(`Quality: ${this.optimizationLevel}`, x, y);
    y += lineHeight;
    
    // Warnings
    if (this.warnings.length > 0) {
      ctx.fillStyle = '#FFAA44';
      ctx.fillText(`Warnings: ${this.warnings.length}`, x, y);
      y += lineHeight;
    }
  }
  
  // Toggle debug display
  toggleDebugInfo() {
    this.showDebugInfo = !this.showDebugInfo;
    console.log(`📊 Debug info: ${this.showDebugInfo ? 'ON' : 'OFF'}`);
  }
  
  // Get performance report
  getPerformanceReport() {
    return {
      fps: {
        current: this.currentFps,
        average: this.getAverageFps(),
        min: this.getMinFps(),
        max: this.getMaxFps()
      },
      timing: {
        frame: this.frameTime,
        update: this.updateTime,
        render: this.renderTime
      },
      memory: this.memoryUsage,
      optimization: this.optimizationLevel,
      warnings: this.warnings.length,
      recommendations: this.getOptimizationRecommendations()
    };
  }
  
  // Reset statistics
  reset() {
    this.fpsHistory = [];
    this.warnings = [];
    this.frameCount = 0;
    this.lastFpsUpdate = performance.now();
    console.log('📊 Performance statistics reset');
  }
}
