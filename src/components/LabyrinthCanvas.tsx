import { useRef, useEffect, useState } from 'react'
import { Tile, TileType, GRID_SIZE, TILE_SIZE, TILE_COLORS } from '@/lib/types'
import { getTileAt } from '@/lib/labyrinth-utils'

interface LabyrinthCanvasProps {
  tiles: Tile[]
  playerX?: number
  playerY?: number
  highlightedTiles?: Set<string>
  onTileClick?: (x: number, y: number) => void
  showGrid?: boolean
}

interface MonsterPosition {
  x: number
  y: number
  pathIndex: number
}

export function LabyrinthCanvas({
  tiles,
  playerX,
  playerY,
  highlightedTiles,
  onTileClick,
  showGrid = true
}: LabyrinthCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [monsterPositions, setMonsterPositions] = useState<Map<string, MonsterPosition>>(() => new Map())
  const animationFrameRef = useRef<number>()
  const lastUpdateTimeRef = useRef<number>(Date.now())
  
  useEffect(() => {
    const initialPositions = new Map<string, MonsterPosition>()
    tiles.forEach((tile, index) => {
      if (tile.type === TileType.MONSTER_PATROL && tile.metadata?.patrolPath && tile.metadata.patrolPath.length > 0) {
        initialPositions.set(`monster_${index}`, {
          x: tile.x,
          y: tile.y,
          pathIndex: 0
        })
      }
    })
    setMonsterPositions(initialPositions)
  }, [tiles])
  
  useEffect(() => {
    const updateMonsters = () => {
      const currentTime = Date.now()
      const deltaTime = currentTime - lastUpdateTimeRef.current
      
      if (deltaTime >= 800) {
        setMonsterPositions(prev => {
          const newPositions = new Map(prev)
          
          tiles.forEach((tile, index) => {
            if (tile.type === TileType.MONSTER_PATROL && tile.metadata?.patrolPath && tile.metadata.patrolPath.length > 1) {
              const key = `monster_${index}`
              const currentPos = newPositions.get(key)
              
              if (currentPos) {
                const nextIndex = (currentPos.pathIndex + 1) % tile.metadata.patrolPath.length
                const nextPos = tile.metadata.patrolPath[nextIndex]
                
                newPositions.set(key, {
                  x: nextPos.x,
                  y: nextPos.y,
                  pathIndex: nextIndex
                })
              }
            }
          })
          
          return newPositions
        })
        
        lastUpdateTimeRef.current = currentTime
      }
      
      animationFrameRef.current = requestAnimationFrame(updateMonsters)
    }
    
    animationFrameRef.current = requestAnimationFrame(updateMonsters)
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [tiles])
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const tile = getTileAt(tiles, x, y)
        const tileKey = `${x},${y}`
        
        if (tile) {
          ctx.fillStyle = TILE_COLORS[tile.type]
          ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
          
          if (highlightedTiles?.has(tileKey)) {
            ctx.fillStyle = 'rgba(255, 215, 0, 0.3)'
            ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
          }
          
          if (tile.type === TileType.KEY) {
            const color = tile.metadata?.color
            const colorMap: Record<string, string> = {
              red: '#ff4444',
              blue: '#4488ff',
              green: '#44ff44',
              yellow: '#ffdd44',
              purple: '#cc44ff'
            }
            
            if (color && colorMap[color]) {
              ctx.fillStyle = colorMap[color]
              ctx.beginPath()
              ctx.arc(x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2, 8, 0, Math.PI * 2)
              ctx.fill()
              
              ctx.fillStyle = '#fff'
              ctx.font = 'bold 10px Arial'
              ctx.textAlign = 'center'
              ctx.textBaseline = 'middle'
              ctx.fillText('K', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
            } else {
              ctx.fillStyle = '#000'
              ctx.font = '16px Arial'
              ctx.textAlign = 'center'
              ctx.textBaseline = 'middle'
              ctx.fillText('🔑', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
            }
          }
          
          if (tile.type === TileType.LOCKED_DOOR) {
            const color = tile.metadata?.color
            const colorMap: Record<string, string> = {
              red: '#ff4444',
              blue: '#4488ff',
              green: '#44ff44',
              yellow: '#ffdd44',
              purple: '#cc44ff'
            }
            
            if (color && colorMap[color]) {
              ctx.fillStyle = colorMap[color]
              ctx.fillRect(x * TILE_SIZE + 4, y * TILE_SIZE + 4, TILE_SIZE - 8, TILE_SIZE - 8)
              
              ctx.strokeStyle = '#000'
              ctx.lineWidth = 2
              ctx.strokeRect(x * TILE_SIZE + 4, y * TILE_SIZE + 4, TILE_SIZE - 8, TILE_SIZE - 8)
              
              ctx.fillStyle = '#000'
              ctx.beginPath()
              ctx.arc(x * TILE_SIZE + TILE_SIZE/2 + 4, y * TILE_SIZE + TILE_SIZE/2, 3, 0, Math.PI * 2)
              ctx.fill()
            } else {
              ctx.fillStyle = '#000'
              ctx.font = '16px Arial'
              ctx.textAlign = 'center'
              ctx.textBaseline = 'middle'
              ctx.fillText('🚪', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
            }
          }
          
          if (tile.type === TileType.ONE_WAY_DOOR) {
            const direction = tile.metadata?.direction || 'right'
            ctx.fillStyle = '#FFF'
            ctx.font = '20px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            const arrows: Record<string, string> = {
              up: '↑',
              down: '↓',
              left: '←',
              right: '→'
            }
            ctx.fillText(arrows[direction] || '→', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.PUSH_BLOCK) {
            ctx.fillStyle = '#6a5a4a'
            ctx.fillRect(x * TILE_SIZE + 6, y * TILE_SIZE + 6, TILE_SIZE - 12, TILE_SIZE - 12)
            ctx.strokeStyle = '#3a2a1a'
            ctx.lineWidth = 2
            ctx.strokeRect(x * TILE_SIZE + 6, y * TILE_SIZE + 6, TILE_SIZE - 12, TILE_SIZE - 12)
            
            ctx.strokeStyle = '#4a3a2a'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(x * TILE_SIZE + 6, y * TILE_SIZE + TILE_SIZE/2)
            ctx.lineTo(x * TILE_SIZE + TILE_SIZE - 6, y * TILE_SIZE + TILE_SIZE/2)
            ctx.moveTo(x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + 6)
            ctx.lineTo(x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE - 6)
            ctx.stroke()
          }
          
          if (tile.type === TileType.SPIKE) {
            ctx.fillStyle = '#000'
            ctx.font = '12px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('▲', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.MONSTER_STATIONARY || tile.type === TileType.MONSTER_PATROL) {
            const pulsePhase = (Date.now() / 500) % 1
            const pulseScale = 0.9 + pulsePhase * 0.2
            
            let monsterX = x
            let monsterY = y
            
            if (tile.type === TileType.MONSTER_PATROL) {
              const monsterPos = monsterPositions.get(`monster_${tiles.indexOf(tile)}`)
              if (monsterPos) {
                monsterX = monsterPos.x
                monsterY = monsterPos.y
              }
            }
            
            ctx.save()
            ctx.translate(monsterX * TILE_SIZE + TILE_SIZE/2, monsterY * TILE_SIZE + TILE_SIZE/2)
            ctx.scale(pulseScale, pulseScale)
            
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('👾', 0, 0)
            
            ctx.restore()
          }
          
          if (tile.type === TileType.TELEPORTER) {
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🌀', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.MOVING_PLATFORM) {
            ctx.fillStyle = '#000'
            ctx.font = '14px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('⬌', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.SPEED_BOOST) {
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('⚡', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.SHIELD) {
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🛡️', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.TIME_FREEZE) {
            ctx.fillStyle = '#000'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('⏸️', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.CHECKPOINT) {
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🚩', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
        }
        
        if (showGrid) {
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
          ctx.lineWidth = 1
          ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
        }
      }
    }
    
    if (playerX !== undefined && playerY !== undefined) {
      const px = playerX * TILE_SIZE
      const py = playerY * TILE_SIZE
      
      ctx.fillStyle = '#b47a3a'
      ctx.fillRect(px + 8, py + 8, 16, 16)
      
      ctx.fillStyle = '#8b5a2a'
      ctx.fillRect(px + 6, py + 10, 4, 6)
      ctx.fillRect(px + 22, py + 10, 4, 6)
      ctx.fillRect(px + 6, py + 20, 4, 6)
      ctx.fillRect(px + 22, py + 20, 4, 6)
      
      ctx.fillStyle = '#2a1a0a'
      ctx.fillRect(px + 11, py + 13, 2, 2)
      ctx.fillRect(px + 19, py + 13, 2, 2)
      
      ctx.fillStyle = '#d4a44a'
      ctx.fillRect(px + 10, py + 6, 12, 4)
      ctx.fillRect(px + 9, py + 7, 2, 2)
      ctx.fillRect(px + 21, py + 7, 2, 2)
      
      ctx.fillStyle = '#8b6f3f'
      ctx.fillRect(px + 12, py + 4, 8, 3)
    }
  }, [tiles, playerX, playerY, highlightedTiles, showGrid, monsterPositions])
  
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onTileClick) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    const x = Math.floor((e.clientX - rect.left) * scaleX / TILE_SIZE)
    const y = Math.floor((e.clientY - rect.top) * scaleY / TILE_SIZE)
    
    if (x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE) {
      onTileClick(x, y)
    }
  }
  
  return (
    <canvas
      ref={canvasRef}
      width={GRID_SIZE * TILE_SIZE}
      height={GRID_SIZE * TILE_SIZE}
      onClick={handleCanvasClick}
      className="tile-grid border-2 border-accent/50 rounded shadow-[0_0_30px_rgba(0,0,0,0.8)] max-w-full h-auto cursor-crosshair"
      style={{ imageRendering: 'pixelated', backgroundColor: '#1a1410' }}
    />
  )
}
