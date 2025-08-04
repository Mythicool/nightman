/**
 * Base Scene Class
 * All game scenes inherit from this class
 */
export class Scene {
  constructor(name) {
    this.name = name;
    this.game = null;
    this.entities = [];
    this.isActive = false;
  }
  
  enter() {
    this.isActive = true;
    console.log(`🎬 Entering scene: ${this.name}`);
  }
  
  exit() {
    this.isActive = false;
    console.log(`🎬 Exiting scene: ${this.name}`);
  }
  
  addEntity(entity) {
    this.entities.push(entity);
    entity.scene = this;
  }
  
  removeEntity(entity) {
    const index = this.entities.indexOf(entity);
    if (index > -1) {
      this.entities.splice(index, 1);
    }
  }
  
  update(deltaTime) {
    // Update all entities
    for (const entity of this.entities) {
      if (entity.update) {
        entity.update(deltaTime);
      }
    }
  }
  
  render(ctx) {
    // Render all entities
    for (const entity of this.entities) {
      if (entity.render) {
        entity.render(ctx);
      }
    }
  }
  
  handleInput(input) {
    // Override in subclasses
  }
}
