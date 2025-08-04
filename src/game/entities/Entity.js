/**
 * Base Entity Class
 * All game objects inherit from this class
 */
export class Entity {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 32;
    this.scene = null;
    this.active = true;
    this.visible = true;
    
    // Components
    this.components = new Map();
  }
  
  addComponent(name, component) {
    this.components.set(name, component);
    component.entity = this;
  }
  
  getComponent(name) {
    return this.components.get(name);
  }
  
  hasComponent(name) {
    return this.components.has(name);
  }
  
  removeComponent(name) {
    const component = this.components.get(name);
    if (component) {
      this.components.delete(name);
      component.entity = null;
    }
  }
  
  update(deltaTime) {
    if (!this.active) return;
    
    // Update all components
    for (const component of this.components.values()) {
      if (component.update) {
        component.update(deltaTime);
      }
    }
  }
  
  render(ctx) {
    if (!this.visible) return;
    
    // Render all components
    for (const component of this.components.values()) {
      if (component.render) {
        component.render(ctx);
      }
    }
  }
  
  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }
  
  intersects(other) {
    const a = this.getBounds();
    const b = other.getBounds();
    
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
  }
  
  destroy() {
    this.active = false;
    if (this.scene) {
      this.scene.removeEntity(this);
    }
  }
}
