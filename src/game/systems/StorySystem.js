/**
 * Story System
 * Manages story progression, quest states, and narrative events
 */
export class StorySystem {
  constructor() {
    this.currentChapter = 1;
    this.storyFlags = new Map();
    this.completedQuests = [];
    this.activeQuests = [];
    
    // Story progression tracking
    this.majorEvents = [];
    this.characterRelationships = new Map();
    this.factionStanding = {
      nightman: 0,
      dayman: 0,
      neutral: 0
    };
  }
  
  // Story flag management
  setFlag(flagName, value = true) {
    this.storyFlags.set(flagName, value);
    console.log(`📖 Story flag set: ${flagName} = ${value}`);
    
    // Check for story triggers
    this.checkStoryTriggers();
  }
  
  getFlag(flagName) {
    return this.storyFlags.get(flagName) || false;
  }
  
  hasFlag(flagName) {
    return this.storyFlags.has(flagName);
  }
  
  // Quest management
  startQuest(questId) {
    const quest = STORY_QUESTS[questId];
    if (!quest) {
      console.warn(`Unknown quest: ${questId}`);
      return false;
    }
    
    if (this.activeQuests.includes(questId) || this.completedQuests.includes(questId)) {
      return false;
    }
    
    this.activeQuests.push(questId);
    console.log(`📜 Quest started: ${quest.title}`);
    
    // Set initial quest flags
    if (quest.startFlags) {
      quest.startFlags.forEach(flag => this.setFlag(flag, true));
    }
    
    return true;
  }
  
  completeQuest(questId) {
    const questIndex = this.activeQuests.indexOf(questId);
    if (questIndex === -1) return false;
    
    this.activeQuests.splice(questIndex, 1);
    this.completedQuests.push(questId);
    
    const quest = STORY_QUESTS[questId];
    console.log(`✅ Quest completed: ${quest?.title || questId}`);
    
    // Apply quest rewards and consequences
    if (quest?.rewards) {
      this.applyQuestRewards(quest.rewards);
    }
    
    // Set completion flags
    if (quest?.completeFlags) {
      quest.completeFlags.forEach(flag => this.setFlag(flag, true));
    }
    
    return true;
  }
  
  applyQuestRewards(rewards) {
    if (rewards.experience) {
      console.log(`🎉 Gained ${rewards.experience} experience!`);
    }
    
    if (rewards.items) {
      rewards.items.forEach(item => {
        console.log(`📦 Received ${item}!`);
      });
    }
    
    if (rewards.factionStanding) {
      Object.entries(rewards.factionStanding).forEach(([faction, change]) => {
        this.changeFactionStanding(faction, change);
      });
    }
  }
  
  // Faction standing
  changeFactionStanding(faction, change) {
    if (this.factionStanding[faction] !== undefined) {
      this.factionStanding[faction] += change;
      console.log(`🎭 ${faction} standing: ${this.factionStanding[faction]} (${change > 0 ? '+' : ''}${change})`);
    }
  }
  
  getFactionStanding(faction) {
    return this.factionStanding[faction] || 0;
  }
  
  // Character relationships
  setRelationship(characterName, value) {
    this.characterRelationships.set(characterName, value);
    console.log(`💭 Relationship with ${characterName}: ${value}`);
  }
  
  getRelationship(characterName) {
    return this.characterRelationships.get(characterName) || 0;
  }
  
  // Story progression
  advanceChapter() {
    this.currentChapter++;
    this.majorEvents.push({
      type: 'chapter_advance',
      chapter: this.currentChapter,
      timestamp: Date.now()
    });
    
    console.log(`📚 Advanced to Chapter ${this.currentChapter}`);
    this.checkStoryTriggers();
  }
  
  recordMajorEvent(eventType, data = {}) {
    const event = {
      type: eventType,
      data,
      timestamp: Date.now(),
      chapter: this.currentChapter
    };
    
    this.majorEvents.push(event);
    console.log(`📰 Major event: ${eventType}`);
    
    // Set event flag
    this.setFlag(`event_${eventType}`, true);
  }
  
  // Story triggers and branching
  checkStoryTriggers() {
    // Check for automatic story progression
    this.checkChapterProgression();
    this.checkQuestTriggers();
    this.checkRelationshipTriggers();
  }
  
  checkChapterProgression() {
    // Automatic chapter progression based on flags
    if (this.currentChapter === 1 && this.getFlag('tutorial_complete')) {
      this.advanceChapter();
    }
    
    if (this.currentChapter === 2 && this.getFlag('first_zone_complete')) {
      this.advanceChapter();
    }
    
    // Add more chapter progression logic as needed
  }
  
  checkQuestTriggers() {
    // Auto-start quests based on story state
    if (this.getFlag('entered_glam_rock_gorge') && !this.hasQuest('find_evil_bowie')) {
      this.startQuest('find_evil_bowie');
    }
    
    if (this.getFlag('nightman_faction_chosen') && !this.hasQuest('master_of_darkness')) {
      this.startQuest('master_of_darkness');
    }
    
    if (this.getFlag('dayman_faction_chosen') && !this.hasQuest('champion_of_sun')) {
      this.startQuest('champion_of_sun');
    }
  }
  
  checkRelationshipTriggers() {
    // Trigger events based on character relationships
    const charlieRelationship = this.getRelationship('Charlie');
    if (charlieRelationship >= 50 && !this.getFlag('charlie_friendship_unlocked')) {
      this.setFlag('charlie_friendship_unlocked', true);
      console.log('🤝 Charlie now considers you a true friend!');
    }
  }
  
  // Utility methods
  hasQuest(questId) {
    return this.activeQuests.includes(questId) || this.completedQuests.includes(questId);
  }
  
  isQuestActive(questId) {
    return this.activeQuests.includes(questId);
  }
  
  isQuestComplete(questId) {
    return this.completedQuests.includes(questId);
  }
  
  getStoryProgress() {
    return {
      chapter: this.currentChapter,
      completedQuests: this.completedQuests.length,
      activeQuests: this.activeQuests.length,
      majorEvents: this.majorEvents.length,
      factionStanding: { ...this.factionStanding }
    };
  }
  
  // Serialization
  toJSON() {
    return {
      currentChapter: this.currentChapter,
      storyFlags: Array.from(this.storyFlags.entries()),
      completedQuests: this.completedQuests,
      activeQuests: this.activeQuests,
      majorEvents: this.majorEvents,
      characterRelationships: Array.from(this.characterRelationships.entries()),
      factionStanding: this.factionStanding
    };
  }
  
  fromJSON(data) {
    this.currentChapter = data.currentChapter || 1;
    this.storyFlags = new Map(data.storyFlags || []);
    this.completedQuests = data.completedQuests || [];
    this.activeQuests = data.activeQuests || [];
    this.majorEvents = data.majorEvents || [];
    this.characterRelationships = new Map(data.characterRelationships || []);
    this.factionStanding = data.factionStanding || { nightman: 0, dayman: 0, neutral: 0 };
  }
}

// Quest definitions
export const STORY_QUESTS = {
  tutorial_complete: {
    id: 'tutorial_complete',
    title: 'Musical Awakening',
    description: 'Complete the tutorial and choose your faction',
    objectives: [
      'Choose Nightman or Dayman faction',
      'Create your party',
      'Complete first combat'
    ],
    rewards: {
      experience: 100,
      items: ['basic_microphone']
    },
    completeFlags: ['tutorial_complete']
  },
  
  find_evil_bowie: {
    id: 'find_evil_bowie',
    title: 'The Starman\'s Shadow',
    description: 'Investigate the mysterious Evil Bowie Puppet in Glam Rock Gorge',
    objectives: [
      'Enter Glam Rock Gorge',
      'Defeat the Glitter Gang',
      'Confront the Evil Bowie Puppet'
    ],
    rewards: {
      experience: 500,
      items: ['glitter_guitar'],
      factionStanding: { neutral: 10 }
    },
    completeFlags: ['evil_bowie_defeated']
  },
  
  master_of_darkness: {
    id: 'master_of_darkness',
    title: 'Master of Karate and Darkness',
    description: 'Prove yourself worthy of the Nightman title',
    objectives: [
      'Complete Dark Jazz Alley',
      'Learn 3 Nightman faction skills',
      'Defeat 10 enemies using shadow abilities'
    ],
    rewards: {
      experience: 800,
      items: ['shadow_cloak'],
      factionStanding: { nightman: 25 }
    },
    completeFlags: ['nightman_mastery_achieved']
  },
  
  champion_of_sun: {
    id: 'champion_of_sun',
    title: 'Champion of the Sun',
    description: 'Become a true fighter of the Nightman',
    objectives: [
      'Complete EDM Citadel',
      'Learn 3 Dayman faction skills',
      'Heal allies 20 times in combat'
    ],
    rewards: {
      experience: 800,
      items: ['golden_armor'],
      factionStanding: { dayman: 25 }
    },
    completeFlags: ['dayman_mastery_achieved']
  },
  
  final_confrontation: {
    id: 'final_confrontation',
    title: 'The Ultimate Battle',
    description: 'Face the final challenge in the Opera of the Soul',
    objectives: [
      'Reach the Opera of the Soul',
      'Survive the Final Audition',
      'Defeat the ultimate boss'
    ],
    rewards: {
      experience: 2000,
      items: ['crown_of_musical_supremacy']
    },
    completeFlags: ['game_complete']
  }
};
