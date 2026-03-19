import { RunRecord } from './types'

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  condition: (userStats: UserStats) => boolean
  unlockedAt?: number
}

export interface UserStats {
  totalRuns: number
  totalCompletions: number
  totalStepBacks: number
  totalTimeMs: number
  fastestTimeMs: number
  fewestStepBacks: number
  perfectRuns: number
  labyrinthsCreated: number
  labyrinthsPublished: number
  uniqueLabyrinthsCompleted: Set<string>
  streakDays: number
  lastPlayDate: number
  badges: Badge[]
}

export interface Challenge {
  id: string
  name: string
  description: string
  type: 'daily' | 'weekly' | 'special'
  condition: (runs: RunRecord[]) => boolean
  reward: string
  expiresAt?: number
  icon: string
}

export const ALL_BADGES: Badge[] = [
  {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Complete your first labyrinth',
    icon: '🎯',
    rarity: 'common',
    condition: (stats) => stats.totalCompletions >= 1
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete a labyrinth in under 30 seconds',
    icon: '⚡',
    rarity: 'rare',
    condition: (stats) => stats.fastestTimeMs > 0 && stats.fastestTimeMs < 30000
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Complete a labyrinth with zero step-backs',
    icon: '✨',
    rarity: 'rare',
    condition: (stats) => stats.perfectRuns >= 1
  },
  {
    id: 'persistent',
    name: 'Persistent Explorer',
    description: 'Complete 10 labyrinths',
    icon: '🗺️',
    rarity: 'common',
    condition: (stats) => stats.totalCompletions >= 10
  },
  {
    id: 'veteran',
    name: 'Veteran Cartographer',
    description: 'Complete 50 labyrinths',
    icon: '🏆',
    rarity: 'epic',
    condition: (stats) => stats.totalCompletions >= 50
  },
  {
    id: 'master',
    name: 'Master Navigator',
    description: 'Complete 100 labyrinths',
    icon: '👑',
    rarity: 'legendary',
    condition: (stats) => stats.totalCompletions >= 100
  },
  {
    id: 'efficiency_expert',
    name: 'Efficiency Expert',
    description: 'Complete 5 labyrinths with zero step-backs',
    icon: '🎯',
    rarity: 'epic',
    condition: (stats) => stats.perfectRuns >= 5
  },
  {
    id: 'architect',
    name: 'Architect',
    description: 'Create your first labyrinth',
    icon: '🏗️',
    rarity: 'common',
    condition: (stats) => stats.labyrinthsCreated >= 1
  },
  {
    id: 'publisher',
    name: 'Publisher',
    description: 'Publish 5 labyrinths',
    icon: '📚',
    rarity: 'rare',
    condition: (stats) => stats.labyrinthsPublished >= 5
  },
  {
    id: 'prolific_creator',
    name: 'Prolific Creator',
    description: 'Publish 20 labyrinths',
    icon: '🎨',
    rarity: 'epic',
    condition: (stats) => stats.labyrinthsPublished >= 20
  },
  {
    id: 'explorer',
    name: 'Explorer',
    description: 'Complete 10 different labyrinths',
    icon: '🧭',
    rarity: 'rare',
    condition: (stats) => stats.uniqueLabyrinthsCompleted.size >= 10
  },
  {
    id: 'marathon_runner',
    name: 'Marathon Runner',
    description: 'Complete 10 labyrinths in a single day',
    icon: '🏃',
    rarity: 'epic',
    condition: (stats) => false
  },
  {
    id: 'no_mistakes',
    name: 'Flawless Victory',
    description: 'Complete 3 labyrinths in a row with zero step-backs',
    icon: '💎',
    rarity: 'legendary',
    condition: (stats) => false
  },
  {
    id: 'speed_master',
    name: 'Speed Master',
    description: 'Complete 10 labyrinths in under 60 seconds each',
    icon: '🚀',
    rarity: 'epic',
    condition: (stats) => false
  },
  {
    id: 'dedicated',
    name: 'Dedicated Explorer',
    description: 'Play for 7 days in a row',
    icon: '📅',
    rarity: 'rare',
    condition: (stats) => stats.streakDays >= 7
  },
  {
    id: 'survivor',
    name: 'Survivor',
    description: 'Complete a labyrinth after hitting 10 hazards',
    icon: '🛡️',
    rarity: 'rare',
    condition: (stats) => false
  },
  {
    id: 'key_master',
    name: 'Key Master',
    description: 'Collect 50 keys across all runs',
    icon: '🔑',
    rarity: 'common',
    condition: (stats) => false
  },
  {
    id: 'portal_jumper',
    name: 'Portal Jumper',
    description: 'Use teleporters 25 times',
    icon: '🌀',
    rarity: 'common',
    condition: (stats) => false
  },
  {
    id: 'power_hungry',
    name: 'Power Hungry',
    description: 'Collect 100 power-ups',
    icon: '⚡',
    rarity: 'rare',
    condition: (stats) => false
  },
  {
    id: 'checkpointer',
    name: 'Checkpoint Champion',
    description: 'Reach 50 checkpoints',
    icon: '🚩',
    rarity: 'common',
    condition: (stats) => false
  }
]

export function calculateUserStats(
  runs: RunRecord[],
  createdLabyrinths: number,
  publishedLabyrinths: number,
  lastPlayDate: number,
  streakDays: number
): UserStats {
  const completedRuns = runs.filter(r => r.completed)
  const uniqueLabyrinths = new Set(completedRuns.map(r => r.labyrinthId))
  
  const perfectRuns = completedRuns.filter(r => r.stepBacks === 0).length
  const fastestTime = completedRuns.length > 0
    ? Math.min(...completedRuns.map(r => r.timeMs))
    : 0
  const fewestStepBacks = completedRuns.length > 0
    ? Math.min(...completedRuns.map(r => r.stepBacks))
    : 0
  
  const totalTimeMs = completedRuns.reduce((sum, r) => sum + r.timeMs, 0)
  const totalStepBacks = completedRuns.reduce((sum, r) => sum + r.stepBacks, 0)
  
  return {
    totalRuns: runs.length,
    totalCompletions: completedRuns.length,
    totalStepBacks,
    totalTimeMs,
    fastestTimeMs: fastestTime,
    fewestStepBacks,
    perfectRuns,
    labyrinthsCreated: createdLabyrinths,
    labyrinthsPublished: publishedLabyrinths,
    uniqueLabyrinthsCompleted: uniqueLabyrinths,
    streakDays,
    lastPlayDate,
    badges: []
  }
}

export function checkUnlockedBadges(stats: UserStats, previousBadges: Badge[]): Badge[] {
  const previousBadgeIds = new Set(previousBadges.map(b => b.id))
  const newlyUnlocked: Badge[] = []
  
  for (const badge of ALL_BADGES) {
    if (!previousBadgeIds.has(badge.id) && badge.condition(stats)) {
      newlyUnlocked.push({
        ...badge,
        unlockedAt: Date.now()
      })
    }
  }
  
  return newlyUnlocked
}

export function getAllUnlockedBadges(stats: UserStats): Badge[] {
  return ALL_BADGES.filter(badge => badge.condition(stats)).map(badge => ({
    ...badge,
    unlockedAt: badge.unlockedAt || Date.now()
  }))
}

export const BADGE_RARITY_COLORS = {
  common: 'oklch(0.65 0.12 140)',
  rare: 'oklch(0.65 0.18 240)',
  epic: 'oklch(0.68 0.20 300)',
  legendary: 'oklch(0.75 0.22 50)'
}

export const DAILY_CHALLENGES: Challenge[] = [
  {
    id: 'daily_speed',
    name: 'Speed Run',
    description: 'Complete any labyrinth in under 45 seconds',
    type: 'daily',
    condition: (runs) => runs.some(r => r.completed && r.timeMs < 45000),
    reward: 'Speed Badge',
    icon: '⏱️'
  },
  {
    id: 'daily_perfect',
    name: 'Perfect Path',
    description: 'Complete any labyrinth with zero step-backs',
    type: 'daily',
    condition: (runs) => runs.some(r => r.completed && r.stepBacks === 0),
    reward: 'Perfection Badge',
    icon: '✨'
  },
  {
    id: 'daily_explorer',
    name: 'Explore 5',
    description: 'Complete 5 different labyrinths today',
    type: 'daily',
    condition: (runs) => {
      const uniqueCompleted = new Set(runs.filter(r => r.completed).map(r => r.labyrinthId))
      return uniqueCompleted.size >= 5
    },
    reward: 'Explorer Badge',
    icon: '🗺️'
  }
]

export function formatBadgeRarity(rarity: Badge['rarity']): string {
  return rarity.charAt(0).toUpperCase() + rarity.slice(1)
}

export function getBadgesByRarity(badges: Badge[]): Record<Badge['rarity'], Badge[]> {
  return {
    common: badges.filter(b => b.rarity === 'common'),
    rare: badges.filter(b => b.rarity === 'rare'),
    epic: badges.filter(b => b.rarity === 'epic'),
    legendary: badges.filter(b => b.rarity === 'legendary')
  }
}
