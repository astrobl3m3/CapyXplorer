export enum TileType {
  EMPTY = 'empty',
  WALL = 'wall',
  PATH = 'path',
  START = 'start',
  EXIT = 'exit',
  SPIKE = 'spike',
  PIT = 'pit',
  DART = 'dart',
  ICE = 'ice',
  CRUMBLE = 'crumble',
  MONSTER_STATIONARY = 'monster_stationary',
  MONSTER_PATROL = 'monster_patrol',
  KEY = 'key',
  LOCKED_DOOR = 'locked_door',
  PUSH_BLOCK = 'push_block',
  ONE_WAY_DOOR = 'one_way_door',
  TELEPORTER = 'teleporter',
  MOVING_PLATFORM = 'moving_platform',
  SPEED_BOOST = 'speed_boost',
  SHIELD = 'shield',
  TIME_FREEZE = 'time_freeze',
  CHECKPOINT = 'checkpoint',
}

export interface Tile {
  type: TileType
  x: number
  y: number
  metadata?: {
    direction?: 'up' | 'down' | 'left' | 'right'
    patrolPath?: { x: number; y: number }[]
    keyId?: string
    doorId?: string
    color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple'
    teleporterId?: string
    teleportTo?: { x: number; y: number }
    platformPath?: { x: number; y: number }[]
    platformSpeed?: number
  }
}

export interface Labyrinth {
  id: string
  title: string
  description: string
  creatorId: string
  creatorName: string
  tiles: Tile[]
  gridSize: number
  tags: string[]
  difficulty: 'easy' | 'medium' | 'hard' | 'expert'
  version: number
  published: boolean
  createdAt: number
  updatedAt: number
  thumbnail?: string
  stats?: LabyrinthStats
}

export interface LabyrinthStats {
  plays: number
  completions: number
  completionRate: number
  averageTime: number
  averageStepBacks: number
  fastestTime: number
  fewestStepBacks: number
}

export interface RunRecord {
  id: string
  labyrinthId: string
  userId?: string
  userName?: string
  timeMs: number
  stepBacks: number
  deaths: number
  completed: boolean
  createdAt: number
  path?: string
}

export interface User {
  id: string
  login: string
  avatarUrl: string
  email?: string
  isOwner: boolean
}

export interface GameState {
  labyrinth: Labyrinth
  playerX: number
  playerY: number
  visitedTiles: Set<string>
  stepBacks: number
  deaths: number
  startTime: number
  elapsedTime: number
  isRunning: boolean
  hasKeys: Set<string>
  gameOver: boolean
  won: boolean
  powerUps: {
    speedBoostActive: boolean
    speedBoostEnd: number
    shieldActive: boolean
    shieldEnd: number
    timeFreezeActive: boolean
    timeFreezeEnd: number
  }
  lastCheckpoint: { x: number; y: number } | null
  collectedPowerUps: Set<string>
}

export const GRID_SIZE = 32
export const TILE_SIZE = 32
export const CANVAS_SIZE = GRID_SIZE * TILE_SIZE

export const TILE_COLORS: Record<TileType, string> = {
  [TileType.EMPTY]: '#1a1410',
  [TileType.WALL]: '#4a3425',
  [TileType.PATH]: '#6b5437',
  [TileType.START]: '#5a9a4f',
  [TileType.EXIT]: '#d4a44a',
  [TileType.SPIKE]: '#8b3a3a',
  [TileType.PIT]: '#0d0a08',
  [TileType.DART]: '#b35a3e',
  [TileType.ICE]: '#5b7c8a',
  [TileType.CRUMBLE]: '#7a5d42',
  [TileType.MONSTER_STATIONARY]: '#6a3e5a',
  [TileType.MONSTER_PATROL]: '#7a4e6a',
  [TileType.KEY]: '#d4a44a',
  [TileType.LOCKED_DOOR]: '#8b6f3f',
  [TileType.PUSH_BLOCK]: '#5a5045',
  [TileType.ONE_WAY_DOOR]: '#4a6070',
  [TileType.TELEPORTER]: '#6a5580',
  [TileType.MOVING_PLATFORM]: '#5f5850',
  [TileType.SPEED_BOOST]: '#d47a3a',
  [TileType.SHIELD]: '#6a8055',
  [TileType.TIME_FREEZE]: '#6a7a85',
  [TileType.CHECKPOINT]: '#c48a3a',
}

export const TILE_LABELS: Record<TileType, string> = {
  [TileType.EMPTY]: 'Empty',
  [TileType.WALL]: 'Wall',
  [TileType.PATH]: 'Path',
  [TileType.START]: 'Start',
  [TileType.EXIT]: 'Exit',
  [TileType.SPIKE]: 'Spike',
  [TileType.PIT]: 'Pit',
  [TileType.DART]: 'Dart',
  [TileType.ICE]: 'Ice',
  [TileType.CRUMBLE]: 'Crumble Floor',
  [TileType.MONSTER_STATIONARY]: 'Monster (Still)',
  [TileType.MONSTER_PATROL]: 'Monster (Patrol)',
  [TileType.KEY]: 'Key',
  [TileType.LOCKED_DOOR]: 'Locked Door',
  [TileType.PUSH_BLOCK]: 'Push Block',
  [TileType.ONE_WAY_DOOR]: 'One-Way Door',
  [TileType.TELEPORTER]: 'Teleporter',
  [TileType.MOVING_PLATFORM]: 'Moving Platform',
  [TileType.SPEED_BOOST]: 'Speed Boost',
  [TileType.SHIELD]: 'Shield',
  [TileType.TIME_FREEZE]: 'Time Freeze',
  [TileType.CHECKPOINT]: 'Checkpoint',
}

export const DIFFICULTY_COLORS = {
  easy: 'oklch(0.65 0.15 140)',
  medium: 'oklch(0.68 0.18 55)',
  hard: 'oklch(0.58 0.20 40)',
  expert: 'oklch(0.48 0.22 30)',
}
