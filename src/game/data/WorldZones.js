/**
 * World Zones and Musical Realms
 * Defines the different areas players can explore in the musical universe
 */

export const WORLD_ZONES = {
  HARMONY_HILLS: {
    id: 'harmonyHills',
    name: 'Harmony Hills',
    description: 'A peaceful tutorial zone where melodies flow like gentle streams',
    genre: 'Tutorial Pop',
    difficulty: 1,
    requiredLevel: 1,
    
    // Visual theme
    theme: {
      primaryColor: '#87CEEB',    // Sky blue
      secondaryColor: '#98FB98',  // Pale green
      accentColor: '#FFB6C1',     // Light pink
      musicStyle: 'pop'
    },
    
    // Zone progression
    encounters: [
      {
        id: 'tutorial_critic',
        name: 'The First Critic',
        description: 'A gentle introduction to combat',
        enemies: ['TONE_DEAF_CRITIC'],
        rewards: { notes: 50, experience: 100 }
      },
      {
        id: 'harmony_puzzle',
        name: 'Melody Matching',
        description: 'Learn to match musical patterns',
        type: 'puzzle',
        rewards: { notes: 30, lyrics: 1 }
      },
      {
        id: 'choir_teacher',
        name: 'Local Choir Teacher',
        description: 'Boss: A stern but fair musical instructor',
        type: 'boss',
        enemies: ['CHOIR_TEACHER'],
        rewards: { notes: 150, experience: 300, item: 'basic_microphone' }
      }
    ],
    
    // Unlocks next zone
    unlocks: ['GLAM_ROCK_GORGE']
  },
  
  GLAM_ROCK_GORGE: {
    id: 'glamRockGorge',
    name: 'Glam Rock Gorge',
    description: 'A dazzling canyon where sequins sparkle and power chords echo',
    genre: 'Glam Rock',
    difficulty: 2,
    requiredLevel: 3,
    
    theme: {
      primaryColor: '#FF1493',    // Deep pink
      secondaryColor: '#FFD700',  // Gold
      accentColor: '#9370DB',     // Medium purple
      musicStyle: 'rock'
    },
    
    encounters: [
      {
        id: 'glitter_gang',
        name: 'The Glitter Gang',
        description: 'Backup dancers with attitude',
        enemies: ['BACKUP_DANCER', 'BACKUP_DANCER', 'HECKLER'],
        rewards: { notes: 120, experience: 200 }
      },
      {
        id: 'stage_setup',
        name: 'Stage Performance',
        description: 'Set up the perfect glam rock show',
        type: 'performance',
        rewards: { notes: 80, lyrics: 2 }
      },
      {
        id: 'evil_bowie_puppet',
        name: 'Evil Bowie Puppet',
        description: 'Boss: A possessed marionette of the Starman himself',
        type: 'boss',
        enemies: ['EVIL_BOWIE_PUPPET'],
        rewards: { notes: 300, experience: 500, item: 'glitter_guitar' }
      }
    ],
    
    unlocks: ['DARK_JAZZ_ALLEY', 'EDM_CITADEL']
  },
  
  DARK_JAZZ_ALLEY: {
    id: 'darkJazzAlley',
    name: 'Dark Jazz Alley',
    description: 'A smoky, mysterious alley where saxophone solos tell forbidden stories',
    genre: 'Dark Jazz',
    difficulty: 3,
    requiredLevel: 5,
    factionBonus: 'nightman', // Nightman gets bonus here
    
    theme: {
      primaryColor: '#2F4F4F',    // Dark slate gray
      secondaryColor: '#8B4513',  // Saddle brown
      accentColor: '#DAA520',     // Goldenrod
      musicStyle: 'jazz'
    },
    
    encounters: [
      {
        id: 'noir_critics',
        name: 'Film Noir Critics',
        description: 'Critics who speak only in metaphors',
        enemies: ['TONE_DEAF_CRITIC', 'SOUND_ENGINEER'],
        rewards: { notes: 200, experience: 350 }
      },
      {
        id: 'improvisation_challenge',
        name: 'Jazz Improvisation',
        description: 'Create music on the spot',
        type: 'improvisation',
        rewards: { notes: 150, lyrics: 3 }
      },
      {
        id: 'saxophone_devil',
        name: 'Saxophone Devil',
        description: 'Boss: A demonic musician who trades souls for perfect pitch',
        type: 'boss',
        enemies: ['SAXOPHONE_DEVIL'],
        rewards: { notes: 500, experience: 800, item: 'cursed_saxophone' }
      }
    ],
    
    unlocks: ['GRIME_PIT']
  },
  
  EDM_CITADEL: {
    id: 'edmCitadel',
    name: 'EDM Citadel',
    description: 'A neon-lit fortress where electronic beats pulse through the air',
    genre: 'Electronic Dance Music',
    difficulty: 3,
    requiredLevel: 5,
    factionBonus: 'dayman', // Dayman gets bonus here
    
    theme: {
      primaryColor: '#00FFFF',    // Cyan
      secondaryColor: '#FF00FF',  // Magenta
      accentColor: '#FFFF00',     // Yellow
      musicStyle: 'electronic'
    },
    
    encounters: [
      {
        id: 'robot_dancers',
        name: 'Malfunctioning Robot Dancers',
        description: 'Androids stuck in infinite dance loops',
        enemies: ['ROBOT_DANCER', 'ROBOT_DANCER', 'SOUND_ENGINEER'],
        rewards: { notes: 250, experience: 400 }
      },
      {
        id: 'beat_matching',
        name: 'Beat Synchronization',
        description: 'Match the electronic rhythm perfectly',
        type: 'rhythm',
        rewards: { notes: 180, lyrics: 3 }
      },
      {
        id: 'dj_lazerbeak',
        name: 'DJ LazerBeak',
        description: 'Boss: A cybernetic DJ with laser vision',
        type: 'boss',
        enemies: ['DJ_LAZERBEAK'],
        rewards: { notes: 600, experience: 900, item: 'laser_turntables' }
      }
    ],
    
    unlocks: ['GRIME_PIT']
  },
  
  GRIME_PIT: {
    id: 'grimePit',
    name: 'Grime Pit',
    description: 'A chaotic underground where all musical genres clash violently',
    genre: 'Chaos Zone',
    difficulty: 4,
    requiredLevel: 8,
    
    theme: {
      primaryColor: '#8B0000',    // Dark red
      secondaryColor: '#2F2F2F',  // Dark gray
      accentColor: '#FF4500',     // Orange red
      musicStyle: 'chaos'
    },
    
    encounters: [
      {
        id: 'genre_war',
        name: 'The Genre War',
        description: 'Musicians from different genres battle for supremacy',
        enemies: ['RIVAL_BAND_MEMBER', 'RIVAL_BAND_MEMBER', 'HECKLER', 'SOUND_ENGINEER'],
        rewards: { notes: 400, experience: 600 }
      },
      {
        id: 'cacophony_survival',
        name: 'Survive the Cacophony',
        description: 'Endure the musical chaos without losing your mind',
        type: 'survival',
        rewards: { notes: 300, lyrics: 5 }
      },
      {
        id: 'grundle_lord',
        name: 'The Grundle Lord',
        description: 'Boss: A massive creature born from musical discord',
        type: 'boss',
        enemies: ['GRUNDLE_LORD'],
        rewards: { notes: 1000, experience: 1500, item: 'chaos_conductor_baton' }
      }
    ],
    
    unlocks: ['OPERA_OF_THE_SOUL']
  },
  
  OPERA_OF_THE_SOUL: {
    id: 'operaOfTheSoul',
    name: 'Opera of the Soul',
    description: 'The final battleground where Nightman and Dayman face their destiny',
    genre: 'Epic Opera',
    difficulty: 5,
    requiredLevel: 12,
    
    theme: {
      primaryColor: '#4B0082',    // Indigo
      secondaryColor: '#FFD700',  // Gold
      accentColor: '#DC143C',     // Crimson
      musicStyle: 'opera'
    },
    
    encounters: [
      {
        id: 'final_audition',
        name: 'The Final Audition',
        description: 'Prove your worth before the ultimate performance',
        enemies: ['OPERA_CRITIC', 'OPERA_CRITIC', 'PHANTOM_MUSICIAN'],
        rewards: { notes: 800, experience: 1200 }
      },
      {
        id: 'aria_of_power',
        name: 'Aria of Power',
        description: 'Sing the song that will determine the fate of music itself',
        type: 'epic_performance',
        rewards: { notes: 500, lyrics: 10 }
      },
      {
        id: 'nightman_vs_dayman',
        name: 'Nightman vs. Dayman',
        description: 'Final Boss: The ultimate battle between light and darkness',
        type: 'final_boss',
        enemies: ['ULTIMATE_NIGHTMAN', 'ULTIMATE_DAYMAN'],
        rewards: { notes: 2000, experience: 3000, item: 'crown_of_musical_supremacy' }
      }
    ],
    
    unlocks: [] // Final zone
  }
};

// Zone progression system
export class WorldProgression {
  constructor() {
    this.unlockedZones = ['harmonyHills']; // Start with tutorial zone
    this.completedZones = [];
    this.currentZone = null;
  }
  
  isZoneUnlocked(zoneId) {
    return this.unlockedZones.includes(zoneId);
  }
  
  isZoneCompleted(zoneId) {
    return this.completedZones.includes(zoneId);
  }
  
  unlockZone(zoneId) {
    if (!this.unlockedZones.includes(zoneId)) {
      this.unlockedZones.push(zoneId);
      console.log(`🗺️ New zone unlocked: ${WORLD_ZONES[zoneId.toUpperCase()]?.name || zoneId}`);
    }
  }
  
  completeZone(zoneId) {
    if (!this.completedZones.includes(zoneId)) {
      this.completedZones.push(zoneId);
      
      // Unlock next zones
      const zone = WORLD_ZONES[zoneId.toUpperCase()];
      if (zone && zone.unlocks) {
        zone.unlocks.forEach(nextZoneId => {
          this.unlockZone(nextZoneId.toLowerCase());
        });
      }
      
      console.log(`✅ Zone completed: ${zone?.name || zoneId}`);
    }
  }
  
  canEnterZone(zoneId, playerLevel) {
    const zone = WORLD_ZONES[zoneId.toUpperCase()];
    if (!zone) return false;
    
    return this.isZoneUnlocked(zoneId) && playerLevel >= zone.requiredLevel;
  }
  
  getAvailableZones(playerLevel) {
    return this.unlockedZones.filter(zoneId => 
      this.canEnterZone(zoneId, playerLevel)
    );
  }
  
  toJSON() {
    return {
      unlockedZones: this.unlockedZones,
      completedZones: this.completedZones,
      currentZone: this.currentZone
    };
  }
  
  fromJSON(data) {
    this.unlockedZones = data.unlockedZones || ['harmonyHills'];
    this.completedZones = data.completedZones || [];
    this.currentZone = data.currentZone || null;
  }
}
