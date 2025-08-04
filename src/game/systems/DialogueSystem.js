/**
 * Dialogue System
 * Handles conversations, story progression, and character interactions
 */
export class DialogueSystem {
  constructor() {
    this.isActive = false;
    this.currentDialogue = null;
    this.currentLineIndex = 0;
    this.currentCharIndex = 0;
    this.textSpeed = 50; // Characters per second
    this.autoAdvance = false;
    this.skipEnabled = true;
    
    // Dialogue state
    this.dialogueHistory = [];
    this.choices = [];
    this.selectedChoice = 0;
    
    // Visual settings
    this.boxHeight = 150;
    this.padding = 20;
    this.lineHeight = 20;
  }
  
  // Start a dialogue sequence
  startDialogue(dialogueData) {
    this.isActive = true;
    this.currentDialogue = dialogueData;
    this.currentLineIndex = 0;
    this.currentCharIndex = 0;
    this.choices = [];
    this.selectedChoice = 0;
    
    console.log(`💬 Starting dialogue: ${dialogueData.title || 'Untitled'}`);
  }
  
  // End dialogue
  endDialogue() {
    this.isActive = false;
    this.currentDialogue = null;
    this.currentLineIndex = 0;
    this.currentCharIndex = 0;
    this.choices = [];
    
    console.log('💬 Dialogue ended');
  }
  
  // Update dialogue (for text animation)
  update(deltaTime) {
    if (!this.isActive || !this.currentDialogue) return;
    
    const currentLine = this.getCurrentLine();
    if (!currentLine) return;
    
    // Animate text if not fully displayed
    if (this.currentCharIndex < currentLine.text.length) {
      this.currentCharIndex += this.textSpeed * deltaTime;
      this.currentCharIndex = Math.min(this.currentCharIndex, currentLine.text.length);
    }
    
    // Auto-advance if enabled
    if (this.autoAdvance && this.isLineComplete()) {
      setTimeout(() => {
        this.nextLine();
      }, 1000);
    }
  }
  
  // Handle input
  handleInput(input) {
    if (!this.isActive) return false;
    
    // Handle choices
    if (this.choices.length > 0) {
      return this.handleChoiceInput(input);
    }
    
    // Handle regular dialogue
    if (input.advance) {
      if (this.isLineComplete()) {
        this.nextLine();
      } else {
        // Skip text animation
        this.currentCharIndex = this.getCurrentLine().text.length;
      }
      return true;
    }
    
    if (input.skip && this.skipEnabled) {
      this.endDialogue();
      return true;
    }
    
    return false;
  }
  
  handleChoiceInput(input) {
    if (input.up) {
      this.selectedChoice = Math.max(0, this.selectedChoice - 1);
      return true;
    }
    
    if (input.down) {
      this.selectedChoice = Math.min(this.choices.length - 1, this.selectedChoice + 1);
      return true;
    }
    
    if (input.select) {
      this.selectChoice(this.selectedChoice);
      return true;
    }
    
    return false;
  }
  
  // Navigation
  nextLine() {
    if (!this.currentDialogue) return;
    
    const currentLine = this.getCurrentLine();
    if (currentLine) {
      this.dialogueHistory.push(currentLine);
    }
    
    this.currentLineIndex++;
    this.currentCharIndex = 0;
    
    // Check if dialogue is complete
    if (this.currentLineIndex >= this.currentDialogue.lines.length) {
      this.endDialogue();
      return;
    }
    
    // Check for choices
    const newLine = this.getCurrentLine();
    if (newLine && newLine.choices) {
      this.choices = newLine.choices;
      this.selectedChoice = 0;
    } else {
      this.choices = [];
    }
  }
  
  selectChoice(choiceIndex) {
    if (choiceIndex < 0 || choiceIndex >= this.choices.length) return;
    
    const choice = this.choices[choiceIndex];
    console.log(`💬 Selected choice: ${choice.text}`);
    
    // Execute choice action
    if (choice.action) {
      this.executeChoiceAction(choice.action);
    }
    
    // Jump to next dialogue or end
    if (choice.nextDialogue) {
      this.startDialogue(choice.nextDialogue);
    } else if (choice.nextLineIndex !== undefined) {
      this.currentLineIndex = choice.nextLineIndex;
      this.currentCharIndex = 0;
      this.choices = [];
    } else {
      this.endDialogue();
    }
  }
  
  executeChoiceAction(action) {
    // Execute dialogue choice consequences
    switch (action.type) {
      case 'add_item':
        console.log(`📦 Received item: ${action.item}`);
        break;
      case 'change_faction_standing':
        console.log(`🎭 Faction standing changed: ${action.faction} ${action.change}`);
        break;
      case 'unlock_zone':
        console.log(`🗺️ Zone unlocked: ${action.zone}`);
        break;
      case 'start_combat':
        console.log(`⚔️ Combat triggered: ${action.enemies}`);
        break;
      default:
        console.log(`❓ Unknown action: ${action.type}`);
    }
  }
  
  // Utility methods
  getCurrentLine() {
    if (!this.currentDialogue || this.currentLineIndex >= this.currentDialogue.lines.length) {
      return null;
    }
    return this.currentDialogue.lines[this.currentLineIndex];
  }
  
  isLineComplete() {
    const currentLine = this.getCurrentLine();
    return currentLine && this.currentCharIndex >= currentLine.text.length;
  }
  
  getDisplayText() {
    const currentLine = this.getCurrentLine();
    if (!currentLine) return '';
    
    return currentLine.text.substring(0, Math.floor(this.currentCharIndex));
  }
  
  // Rendering
  render(ctx) {
    if (!this.isActive || !this.currentDialogue) return;
    
    this.renderDialogueBox(ctx);
    this.renderSpeaker(ctx);
    this.renderText(ctx);
    
    if (this.choices.length > 0) {
      this.renderChoices(ctx);
    } else {
      this.renderContinuePrompt(ctx);
    }
  }
  
  renderDialogueBox(ctx) {
    const boxY = ctx.canvas.height - this.boxHeight - 20;
    
    // Box background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(20, boxY, ctx.canvas.width - 40, this.boxHeight);
    
    // Box border
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, boxY, ctx.canvas.width - 40, this.boxHeight);
  }
  
  renderSpeaker(ctx) {
    const currentLine = this.getCurrentLine();
    if (!currentLine || !currentLine.speaker) return;
    
    const boxY = ctx.canvas.height - this.boxHeight - 20;
    
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 16px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText(currentLine.speaker, 40, boxY + 25);
  }
  
  renderText(ctx) {
    const currentLine = this.getCurrentLine();
    if (!currentLine) return;
    
    const boxY = ctx.canvas.height - this.boxHeight - 20;
    const textY = boxY + 50;
    const maxWidth = ctx.canvas.width - 80;
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px Courier New';
    ctx.textAlign = 'left';
    
    // Word wrap the text
    const displayText = this.getDisplayText();
    this.wrapText(ctx, displayText, 40, textY, maxWidth, this.lineHeight);
  }
  
  renderChoices(ctx) {
    const boxY = ctx.canvas.height - this.boxHeight - 20;
    const choicesY = boxY + 90;
    
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'left';
    
    this.choices.forEach((choice, index) => {
      const y = choicesY + index * 20;
      const isSelected = index === this.selectedChoice;
      
      ctx.fillStyle = isSelected ? '#FFD700' : '#CCCCCC';
      const prefix = isSelected ? '► ' : '  ';
      ctx.fillText(`${prefix}${choice.text}`, 40, y);
    });
  }
  
  renderContinuePrompt(ctx) {
    if (!this.isLineComplete()) return;
    
    const boxY = ctx.canvas.height - this.boxHeight - 20;
    const promptY = boxY + this.boxHeight - 15;
    
    ctx.fillStyle = '#FFD700';
    ctx.font = '12px Courier New';
    ctx.textAlign = 'right';
    ctx.fillText('Press SPACE to continue...', ctx.canvas.width - 40, promptY);
  }
  
  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  }
}

// Dialogue data structures and examples
export const DIALOGUE_DATA = {
  INTRO_NIGHTMAN: {
    title: 'The Nightman Rises',
    lines: [
      {
        speaker: 'Charlie (Nightman)',
        text: 'Welcome to the darkness, my friend. You have chosen the path of shadows and karate.'
      },
      {
        speaker: 'Charlie (Nightman)',
        text: 'The Dayman thinks he can bring light to this musical universe, but we know better.'
      },
      {
        speaker: 'Charlie (Nightman)',
        text: 'Are you ready to master the art of darkness and become a true champion of the night?',
        choices: [
          {
            text: 'Yes, I embrace the darkness!',
            action: { type: 'change_faction_standing', faction: 'nightman', change: 10 }
          },
          {
            text: 'I have doubts...',
            action: { type: 'change_faction_standing', faction: 'nightman', change: -5 }
          }
        ]
      }
    ]
  },
  
  INTRO_DAYMAN: {
    title: 'Champion of the Sun',
    lines: [
      {
        speaker: 'Dennis (Dayman)',
        text: 'Ah, a new champion approaches! You have chosen the path of light and glory.'
      },
      {
        speaker: 'Dennis (Dayman)',
        text: 'I am the Golden God, the master of karate and friendship for everyone!'
      },
      {
        speaker: 'Dennis (Dayman)',
        text: 'Together, we shall bring the light of the sun to every corner of this musical realm!',
        choices: [
          {
            text: 'I am ready to fight for the light!',
            action: { type: 'change_faction_standing', faction: 'dayman', change: 10 }
          },
          {
            text: 'This seems... intense.',
            action: { type: 'change_faction_standing', faction: 'dayman', change: -5 }
          }
        ]
      }
    ]
  },
  
  FIRST_COMBAT_TUTORIAL: {
    title: 'Your First Battle',
    lines: [
      {
        speaker: 'Narrator',
        text: 'A wild critic appears! This tone-deaf menace seeks to destroy your musical dreams.'
      },
      {
        speaker: 'Narrator',
        text: 'Remember: timing is everything in combat. Hit the beat for maximum damage!'
      },
      {
        speaker: 'Narrator',
        text: 'Use WASD or arrow keys to navigate menus, and SPACE to hit the rhythm.',
        choices: [
          {
            text: 'I understand. Let\'s fight!',
            action: { type: 'start_combat', enemies: ['TONE_DEAF_CRITIC'] }
          },
          {
            text: 'Can you explain that again?',
            nextLineIndex: 1
          }
        ]
      }
    ]
  }
};
