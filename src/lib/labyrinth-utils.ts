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
  
  const startX = 1 + Math.floor(Math.random() * 3) * 2
  const startY = 1 + Math.floor(Math.random() * 3) * 2
  carvePath(startX, startY)
  
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const index = y * GRID_SIZE + x
      
      if (x === 0 || x === GRID_SIZE - 1 || y === 0 || y === GRID_SIZE - 1) {
        tiles[index] = { type: TileType.WALL, x, y }
      } else {
        tiles[index] = {
          type: maze[y][x] === 'wall' ? TileType.WALL : TileType.PATH,
          x,
          y
        }
      }
    }
  }
  
  const pathTiles = tiles.filter(t => t.type === TileType.PATH)
  
  if (pathTiles.length === 0) {
    return tiles
  }
  
  const cornerRegions = {
    topLeft: pathTiles.filter(t => t.x < GRID_SIZE / 3 && t.y < GRID_SIZE / 3),
    topRight: pathTiles.filter(t => t.x > (GRID_SIZE * 2) / 3 && t.y < GRID_SIZE / 3),
    bottomLeft: pathTiles.filter(t => t.x < GRID_SIZE / 3 && t.y > (GRID_SIZE * 2) / 3),
    bottomRight: pathTiles.filter(t => t.x > (GRID_SIZE * 2) / 3 && t.y > (GRID_SIZE * 2) / 3),
  }
  
  let startTile: Tile | undefined
  let exitTile: Tile | undefined
  
  const regions = Object.values(cornerRegions).filter(r => r.length > 0)
  if (regions.length >= 2) {
    const startRegion = regions[Math.floor(Math.random() * regions.length)]
    startTile = startRegion[Math.floor(Math.random() * startRegion.length)]
    
    const exitRegion = regions.filter(r => r !== startRegion)[Math.floor(Math.random() * (regions.length - 1))]
    exitTile = exitRegion[Math.floor(Math.random() * exitRegion.length)]
  } else {
    startTile = pathTiles[0]
    exitTile = pathTiles[pathTiles.length - 1]
  }
  
  if (startTile) {
    const tileIndex = tiles.findIndex(t => t.x === startTile.x && t.y === startTile.y)
    tiles[tileIndex] = { type: TileType.START, x: startTile.x, y: startTile.y }
  }
  
  if (exitTile && startTile && !(exitTile.x === startTile.x && exitTile.y === startTile.y)) {
    const exitIndex = tiles.findIndex(t => t.x === exitTile.x && t.y === exitTile.y)
    tiles[exitIndex] = { type: TileType.EXIT, x: exitTile.x, y: exitTile.y }
  }
  
  const validationResult = validateLabyrinthSolvability(tiles)
  
  if (!validationResult.isSolvable || !validationResult.path) {
    return tiles
  }
  
  const solutionPath = new Set(validationResult.path.map(p => getTileKey(p.x, p.y)))
  
  const safePathTiles = pathTiles.filter(t => {
    const key = getTileKey(t.x, t.y)
    return !solutionPath.has(key) &&
           t.type === TileType.PATH &&
           (!startTile || t.x !== startTile.x || t.y !== startTile.y) &&
           (!exitTile || t.x !== exitTile.x || t.y !== exitTile.y)
  })
  
  const numTraps = Math.min(Math.floor(safePathTiles.length * 0.08), safePathTiles.length)
  const trapTypes = [TileType.SPIKE, TileType.ICE, TileType.CRUMBLE]
  
  const usedIndices = new Set<number>()
  for (let i = 0; i < numTraps; i++) {
    let attempts = 0
    while (attempts < 20) {
      const randomIndex = Math.floor(Math.random() * safePathTiles.length)
      if (!usedIndices.has(randomIndex)) {
        usedIndices.add(randomIndex)
        const randomPath = safePathTiles[randomIndex]
        const trapType = trapTypes[Math.floor(Math.random() * trapTypes.length)]
        const idx = tiles.findIndex(t => t.x === randomPath.x && t.y === randomPath.y)
        if (idx !== -1) {
          tiles[idx] = { type: trapType, x: randomPath.x, y: randomPath.y }
        }
        break
      }
      attempts++
    }
  }
  
  const addKeyDoorPairs = () => {
    if (!validationResult.path || validationResult.path.length < 10) return
    
    const pathLength = validationResult.path.length
    const numKeyDoorPairs = Math.min(3, Math.floor(pathLength / 12))
    
    const colors: Array<'red' | 'blue' | 'green' | 'yellow' | 'purple'> = ['red', 'blue', 'green', 'yellow', 'purple']
    
    for (let i = 0; i < numKeyDoorPairs; i++) {
      const color = colors[i % colors.length]
      const keyId = `key_${color}`
      
      const segmentSize = Math.floor(pathLength / (numKeyDoorPairs + 1))
      const doorIndex = segmentSize * (i + 1) + Math.floor(Math.random() * Math.max(1, segmentSize / 3))
      const keyIndex = Math.max(1, doorIndex - segmentSize + Math.floor(Math.random() * Math.max(1, segmentSize / 3)))
      
      if (doorIndex < pathLength && keyIndex < doorIndex && keyIndex > 0) {
        const doorPos = validationResult.path[doorIndex]
        const keyPos = validationResult.path[keyIndex]
        
        if (doorPos && keyPos) {
          const doorTileIndex = tiles.findIndex(t => t.x === doorPos.x && t.y === doorPos.y)
          const keyTileIndex = tiles.findIndex(t => t.x === keyPos.x && t.y === keyPos.y)
          
          if (doorTileIndex !== -1 && keyTileIndex !== -1) {
            const doorTile = tiles[doorTileIndex]
            const keyTile = tiles[keyTileIndex]
            
            if (doorTile.type !== TileType.START && doorTile.type !== TileType.EXIT &&
                keyTile.type !== TileType.START && keyTile.type !== TileType.EXIT) {
              
              tiles[doorTileIndex] = {
                type: TileType.LOCKED_DOOR,
                x: doorPos.x,
                y: doorPos.y,
                metadata: { doorId: keyId, color }
              }
              
              tiles[keyTileIndex] = {
                type: TileType.KEY,
                x: keyPos.x,
                y: keyPos.y,
                metadata: { keyId, color }
              }
            }
          }
        }
      }
    }
  }
  
  addKeyDoorPairs()
  
  const addOneWayDoorsAndPushBlocks = () => {
    if (!validationResult.path || validationResult.path.length < 15) return
    
    const pathLength = validationResult.path.length
    const numOneWayDoors = Math.min(2, Math.floor(pathLength / 20))
    const numPushBlocks = Math.min(1, Math.floor(pathLength / 25))
    
    const directions: Array<'up' | 'down' | 'left' | 'right'> = ['up', 'down', 'left', 'right']
    
    for (let i = 0; i < numOneWayDoors; i++) {
      const position = Math.floor((pathLength / (numOneWayDoors + 1)) * (i + 1))
      
      if (position > 0 && position < pathLength - 1) {
        const tilePos = validationResult.path[position]
        const prevPos = validationResult.path[position - 1]
        
        if (tilePos && prevPos) {
          const dx = tilePos.x - prevPos.x
          const dy = tilePos.y - prevPos.y
          
          let direction: 'up' | 'down' | 'left' | 'right' = 'right'
          if (dx > 0) direction = 'right'
          else if (dx < 0) direction = 'left'
          else if (dy > 0) direction = 'down'
          else if (dy < 0) direction = 'up'
          
          const tileIndex = tiles.findIndex(t => t.x === tilePos.x && t.y === tilePos.y)
          
          if (tileIndex !== -1) {
            const tile = tiles[tileIndex]
            
            if (tile.type === TileType.PATH) {
              tiles[tileIndex] = {
                type: TileType.ONE_WAY_DOOR,
                x: tilePos.x,
                y: tilePos.y,
                metadata: { direction }
              }
            }
          }
        }
      }
    }
    
    for (let i = 0; i < numPushBlocks; i++) {
      const blockPosition = Math.floor((pathLength / (numPushBlocks + 2)) * (i + 1.5))
      
      if (blockPosition > 0 && blockPosition < pathLength - 5) {
        const blockPos = validationResult.path[blockPosition]
        
        if (blockPos) {
          const adjacentTiles = [
            { x: blockPos.x + 1, y: blockPos.y },
            { x: blockPos.x - 1, y: blockPos.y },
            { x: blockPos.x, y: blockPos.y + 1 },
            { x: blockPos.x, y: blockPos.y - 1 },
          ]
          
          for (const adjPos of adjacentTiles) {
            const adjTileIndex = tiles.findIndex(t => t.x === adjPos.x && t.y === adjPos.y)
            
            if (adjTileIndex !== -1) {
              const adjTile = tiles[adjTileIndex]
              
              if (adjTile.type === TileType.PATH && !solutionPath.has(getTileKey(adjPos.x, adjPos.y))) {
                tiles[adjTileIndex] = {
                  type: TileType.PUSH_BLOCK,
                  x: adjPos.x,
                  y: adjPos.y
                }
                break
              }
            }
          }
        }
      }
    }
  }
  
  addOneWayDoorsAndPushBlocks()
  
  const remainingSafeTiles = safePathTiles.filter((_, idx) => !usedIndices.has(idx))
  const numPowerUps = Math.min(Math.floor(remainingSafeTiles.length * 0.05), remainingSafeTiles.length)
  const powerUpTypes = [TileType.SPEED_BOOST, TileType.SHIELD, TileType.CHECKPOINT]
  
  const powerUpUsedIndices = new Set<number>()
  for (let i = 0; i < numPowerUps && i < remainingSafeTiles.length; i++) {
    let attempts = 0
    while (attempts < 20) {
      const randomIndex = Math.floor(Math.random() * remainingSafeTiles.length)
      if (!powerUpUsedIndices.has(randomIndex)) {
        powerUpUsedIndices.add(randomIndex)
        const randomPath = remainingSafeTiles[randomIndex]
        const powerUpType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)]
        const idx = tiles.findIndex(t => t.x === randomPath.x && t.y === randomPath.y)
        if (idx !== -1 && tiles[idx].type === TileType.PATH) {
          tiles[idx] = { type: powerUpType, x: randomPath.x, y: randomPath.y }
        }
        break
      }
      attempts++
    }
  }
  
  const addMonsters = () => {
    const availableTiles = safePathTiles.filter(t => {
      const idx = tiles.findIndex(tile => tile.x === t.x && tile.y === t.y)
      return idx !== -1 && tiles[idx].type === TileType.PATH
    })
    
    const numMonsters = Math.min(Math.floor(availableTiles.length * 0.03), 5)
    
    for (let i = 0; i < numMonsters; i++) {
      if (availableTiles.length === 0) break
      
      const randomIndex = Math.floor(Math.random() * availableTiles.length)
      const monsterTile = availableTiles[randomIndex]
      availableTiles.splice(randomIndex, 1)
      
      const monsterType = Math.random() > 0.5 ? TileType.MONSTER_STATIONARY : TileType.MONSTER_PATROL
      
      const idx = tiles.findIndex(t => t.x === monsterTile.x && t.y === monsterTile.y)
      if (idx !== -1) {
        if (monsterType === TileType.MONSTER_PATROL) {
          const patrolPath: { x: number; y: number }[] = [{ x: monsterTile.x, y: monsterTile.y }]
          
          const directions = [
            { dx: 1, dy: 0 },
            { dx: -1, dy: 0 },
            { dx: 0, dy: 1 },
            { dx: 0, dy: -1 },
          ]
          
          let currentX = monsterTile.x
          let currentY = monsterTile.y
          const patrolLength = 3 + Math.floor(Math.random() * 3)
          
          for (let j = 0; j < patrolLength; j++) {
            const shuffledDirs = directions.sort(() => Math.random() - 0.5)
            
            for (const dir of shuffledDirs) {
              const nextX = currentX + dir.dx
              const nextY = currentY + dir.dy
              const nextTile = getTileAt(tiles, nextX, nextY)
              
              if (nextTile && (nextTile.type === TileType.PATH || nextTile.type === TileType.ICE)) {
                patrolPath.push({ x: nextX, y: nextY })
                currentX = nextX
                currentY = nextY
                break
              }
            }
          }
          
          tiles[idx] = {
            type: TileType.MONSTER_PATROL,
            x: monsterTile.x,
            y: monsterTile.y,
            metadata: { patrolPath }
          }
        } else {
          tiles[idx] = {
            type: TileType.MONSTER_STATIONARY,
            x: monsterTile.x,
            y: monsterTile.y
          }
        }
      }
    }
  }
  
  addMonsters()
  
  const addTeleporters = () => {
    const availableTiles = pathTiles.filter(t => {
      const idx = tiles.findIndex(tile => tile.x === t.x && tile.y === t.y)
      return idx !== -1 && tiles[idx].type === TileType.PATH && !solutionPath.has(getTileKey(t.x, t.y))
    })
    
    if (availableTiles.length < 2) return
    
    const numPairs = Math.min(Math.floor(availableTiles.length / 20), 2)
    
    for (let i = 0; i < numPairs; i++) {
      if (availableTiles.length < 2) break
      
      const randomIndex1 = Math.floor(Math.random() * availableTiles.length)
      const teleporter1 = availableTiles[randomIndex1]
      availableTiles.splice(randomIndex1, 1)
      
      const randomIndex2 = Math.floor(Math.random() * availableTiles.length)
      const teleporter2 = availableTiles[randomIndex2]
      availableTiles.splice(randomIndex2, 1)
      
      const distance = Math.abs(teleporter1.x - teleporter2.x) + Math.abs(teleporter1.y - teleporter2.y)
      if (distance < 10) continue
      
      const teleporterId = `teleporter_${i}`
      
      const idx1 = tiles.findIndex(t => t.x === teleporter1.x && t.y === teleporter1.y)
      const idx2 = tiles.findIndex(t => t.x === teleporter2.x && t.y === teleporter2.y)
      
      if (idx1 !== -1 && idx2 !== -1) {
        tiles[idx1] = {
          type: TileType.TELEPORTER,
          x: teleporter1.x,
          y: teleporter1.y,
          metadata: {
            teleporterId,
            teleportTo: { x: teleporter2.x, y: teleporter2.y }
          }
        }
        
        tiles[idx2] = {
          type: TileType.TELEPORTER,
          x: teleporter2.x,
          y: teleporter2.y,
          metadata: {
            teleporterId,
            teleportTo: { x: teleporter1.x, y: teleporter1.y }
          }
        }
      }
    }
  }
  
  addTeleporters()
  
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
