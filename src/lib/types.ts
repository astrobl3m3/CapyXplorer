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
  [TileType.EMPTY]: '#F5F5DC',
  [TileType.WALL]: '#654321',
  [TileType.PATH]: '#DEB887',
  [TileType.START]: '#90EE90',
  [TileType.EXIT]: '#FFD700',
  [TileType.SPIKE]: '#DC143C',
  [TileType.PIT]: '#2F4F4F',
  [TileType.DART]: '#FF4500',
  [TileType.ICE]: '#87CEEB',
  [TileType.CRUMBLE]: '#CD853F',
  [TileType.MONSTER_STATIONARY]: '#8B008B',
  [TileType.MONSTER_PATROL]: '#9932CC',
  [TileType.KEY]: '#FFD700',
  [TileType.LOCKED_DOOR]: '#B8860B',
  [TileType.PUSH_BLOCK]: '#696969',
  [TileType.ONE_WAY_DOOR]: '#4682B4',
  [TileType.TELEPORTER]: '#9370DB',
  [TileType.MOVING_PLATFORM]: '#708090',
  [TileType.SPEED_BOOST]: '#00CED1',
  [TileType.SHIELD]: '#48D1CC',
  [TileType.TIME_FREEZE]: '#ADD8E6',
  [TileType.CHECKPOINT]: '#32CD32',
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
  easy: 'oklch(0.7 0.15 140)',
  medium: 'oklch(0.7 0.18 65)',
  hard: 'oklch(0.65 0.2 35)',
  expert: 'oklch(0.5 0.2 15)',
}
