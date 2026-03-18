import { Tile, TileType, GRID_SIZE } from './types'

export function getTileKey(x: number, y: number): string {
  return `${x},${y}`
}

export function parseTileKey(key: string): { x: number; y: number } {
  const [x, y] = key.split(',').map(Number)
  return { x, y }
}

export function getTileAt(tiles: Tile[], x: number, y: number): Tile | undefined {
  return tiles.find(tile => tile.x === x && tile.y === y)
}

export function isWalkable(tile: Tile | undefined, hasKeys: Set<string> = new Set()): boolean {
  if (!tile) return false
  
  const walkableTypes = [
    TileType.PATH,
    TileType.START,
    TileType.EXIT,
    TileType.KEY,
    TileType.ICE,
    TileType.CRUMBLE,
    TileType.ONE_WAY_DOOR,
    TileType.TELEPORTER,
    TileType.MOVING_PLATFORM,
    TileType.SPEED_BOOST,
    TileType.SHIELD,
    TileType.TIME_FREEZE,
    TileType.CHECKPOINT,
  ]
  
  if (walkableTypes.includes(tile.type)) return true
  
  if (tile.type === TileType.LOCKED_DOOR && tile.metadata?.doorId) {
    return hasKeys.has(tile.metadata.doorId)
  }
  
  return false
}

export function isDangerous(tile: Tile | undefined): boolean {
  if (!tile) return false
  
  const dangerousTypes = [
    TileType.SPIKE,
    TileType.PIT,
    TileType.DART,
    TileType.MONSTER_STATIONARY,
    TileType.MONSTER_PATROL,
  ]
  
  return dangerousTypes.includes(tile.type)
}

interface PathNode {
  x: number
  y: number
  keys: Set<string>
  path: string[]
}

export function validateLabyrinthSolvability(tiles: Tile[]): {
  isSolvable: boolean
  message: string
  path?: { x: number; y: number }[]
} {
  const startTile = tiles.find(t => t.type === TileType.START)
  const exitTile = tiles.find(t => t.type === TileType.EXIT)
  
  if (!startTile) {
    return { isSolvable: false, message: 'No start tile found' }
  }
  
  if (!exitTile) {
    return { isSolvable: false, message: 'No exit tile found' }
  }
  
  const queue: PathNode[] = [
    { x: startTile.x, y: startTile.y, keys: new Set(), path: [getTileKey(startTile.x, startTile.y)] }
  ]
  
  const visited = new Set<string>()
  const getStateKey = (x: number, y: number, keys: Set<string>) => {
    return `${x},${y}:${Array.from(keys).sort().join(',')}`
  }
  
  visited.add(getStateKey(startTile.x, startTile.y, new Set()))
  
  const directions = [
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
  ]
  
  while (queue.length > 0) {
    const current = queue.shift()!
    
    if (current.x === exitTile.x && current.y === exitTile.y) {
      return {
        isSolvable: true,
        message: 'Labyrinth is solvable!',
        path: current.path.map(parseTileKey)
      }
    }
    
    for (const dir of directions) {
      const nx = current.x + dir.dx
      const ny = current.y + dir.dy
      
      if (nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE) continue
      
      const nextTile = getTileAt(tiles, nx, ny)
      const newKeys = new Set(current.keys)
      
      if (nextTile?.type === TileType.KEY && nextTile.metadata?.keyId) {
        newKeys.add(nextTile.metadata.keyId)
      }
      
      if (isWalkable(nextTile, current.keys) || (nextTile && isWalkable(nextTile, newKeys))) {
        const stateKey = getStateKey(nx, ny, newKeys)
        
        if (!visited.has(stateKey)) {
          visited.add(stateKey)
          queue.push({
            x: nx,
            y: ny,
            keys: newKeys,
            path: [...current.path, getTileKey(nx, ny)]
          })
        }
      }
    }
  }
  
  return { isSolvable: false, message: 'No path from Start to Exit found' }
}

export function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const milliseconds = Math.floor((ms % 1000) / 10)
  
  return `${minutes}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`
}

export function generateLabyrinthId(): string {
  return `lab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function generateRunId(): string {
  return `run_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function createEmptyGrid(): Tile[] {
  const tiles: Tile[] = []
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      tiles.push({
        type: TileType.EMPTY,
        x,
        y
      })
    }
  }
  return tiles
}

export function generateRandomLabyrinth(): Tile[] {
  const tiles = createEmptyGrid()
  
  const maze: ('wall' | 'path')[][] = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill('wall'))
  
  function carvePath(x: number, y: number) {
    maze[y][x] = 'path'
    
    const directions = [
      { dx: 0, dy: -2 },
      { dx: 2, dy: 0 },
      { dx: 0, dy: 2 },
      { dx: -2, dy: 0 },
    ].sort(() => Math.random() - 0.5)
    
    for (const dir of directions) {
      const nx = x + dir.dx
      const ny = y + dir.dy
      
      if (nx > 0 && nx < GRID_SIZE - 1 && ny > 0 && ny < GRID_SIZE - 1 && maze[ny][nx] === 'wall') {
        maze[y + dir.dy / 2][x + dir.dx / 2] = 'path'
        carvePath(nx, ny)
      }
    }
  }
  
  const startX = Math.floor(Math.random() * (GRID_SIZE / 2 - 2)) * 2 + 1
  const startY = Math.floor(Math.random() * (GRID_SIZE / 2 - 2)) * 2 + 1
  carvePath(startX, startY)
  
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const index = y * GRID_SIZE + x
      tiles[index] = {
        type: maze[y][x] === 'wall' ? TileType.WALL : TileType.PATH,
        x,
        y
      }
    }
  }
  
  const pathTiles = tiles.filter(t => t.type === TileType.PATH)
  
  if (pathTiles.length > 0) {
    const startIndex = Math.floor(Math.random() * Math.min(20, pathTiles.length))
    const startTile = pathTiles[startIndex]
    const tileIndex = tiles.findIndex(t => t.x === startTile.x && t.y === startTile.y)
    tiles[tileIndex] = { type: TileType.START, x: startTile.x, y: startTile.y }
    
    let exitTile = pathTiles[pathTiles.length - 1 - Math.floor(Math.random() * Math.min(20, pathTiles.length))]
    if (exitTile.x === startTile.x && exitTile.y === startTile.y) {
      exitTile = pathTiles[Math.floor(pathTiles.length / 2)]
    }
    const exitIndex = tiles.findIndex(t => t.x === exitTile.x && t.y === exitTile.y)
    tiles[exitIndex] = { type: TileType.EXIT, x: exitTile.x, y: exitTile.y }
    
    const availablePathTiles = pathTiles.filter(t => 
      (t.x !== startTile.x || t.y !== startTile.y) && 
      (t.x !== exitTile.x || t.y !== exitTile.y)
    )
    
    const numTraps = Math.floor(availablePathTiles.length * 0.05)
    const trapTypes = [TileType.SPIKE, TileType.ICE, TileType.CRUMBLE]
    for (let i = 0; i < numTraps && i < availablePathTiles.length; i++) {
      const randomPath = availablePathTiles[Math.floor(Math.random() * availablePathTiles.length)]
      const trapType = trapTypes[Math.floor(Math.random() * trapTypes.length)]
      const idx = tiles.findIndex(t => t.x === randomPath.x && t.y === randomPath.y)
      if (idx !== -1) {
        tiles[idx] = { type: trapType, x: randomPath.x, y: randomPath.y }
      }
    }
    
    const numPowerUps = Math.floor(availablePathTiles.length * 0.03)
    const powerUpTypes = [TileType.SPEED_BOOST, TileType.SHIELD, TileType.CHECKPOINT]
    for (let i = 0; i < numPowerUps; i++) {
      const randomPath = availablePathTiles[Math.floor(Math.random() * availablePathTiles.length)]
      const powerUpType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)]
      const idx = tiles.findIndex(t => t.x === randomPath.x && t.y === randomPath.y)
      if (idx !== -1 && tiles[idx].type === TileType.PATH) {
        tiles[idx] = { type: powerUpType, x: randomPath.x, y: randomPath.y }
      }
    }
  }
  
  return tiles
}

export function calculateLabyrinthStats(runs: any[]): {
  plays: number
  completions: number
  completionRate: number
  averageTime: number
  averageStepBacks: number
  fastestTime: number
  fewestStepBacks: number
} {
  const completedRuns = runs.filter(r => r.completed)
  
  if (runs.length === 0) {
    return {
      plays: 0,
      completions: 0,
      completionRate: 0,
      averageTime: 0,
      averageStepBacks: 0,
      fastestTime: 0,
      fewestStepBacks: 0,
    }
  }
  
  const totalTime = completedRuns.reduce((sum, r) => sum + r.timeMs, 0)
  const totalStepBacks = completedRuns.reduce((sum, r) => sum + r.stepBacks, 0)
  
  return {
    plays: runs.length,
    completions: completedRuns.length,
    completionRate: completedRuns.length / runs.length,
    averageTime: completedRuns.length > 0 ? totalTime / completedRuns.length : 0,
    averageStepBacks: completedRuns.length > 0 ? totalStepBacks / completedRuns.length : 0,
    fastestTime: completedRuns.length > 0 ? Math.min(...completedRuns.map(r => r.timeMs)) : 0,
    fewestStepBacks: completedRuns.length > 0 ? Math.min(...completedRuns.map(r => r.stepBacks)) : 0,
  }
}
