import { useRef, useEffect } from 'react'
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

export function LabyrinthCanvas({
  tiles,
  playerX,
  playerY,
  highlightedTiles,
  onTileClick,
  showGrid = true
}: LabyrinthCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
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
            ctx.fillStyle = '#000'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🔑', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.LOCKED_DOOR) {
            ctx.fillStyle = '#000'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🚪', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.SPIKE) {
            ctx.fillStyle = '#000'
            ctx.font = '12px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('▲', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
          }
          
          if (tile.type === TileType.MONSTER_STATIONARY || tile.type === TileType.MONSTER_PATROL) {
            ctx.fillStyle = '#FFF'
            ctx.font = '16px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('👾', x * TILE_SIZE + TILE_SIZE/2, y * TILE_SIZE + TILE_SIZE/2)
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
      ctx.fillStyle = '#FFF'
      ctx.font = '20px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('🦫', playerX * TILE_SIZE + TILE_SIZE/2, playerY * TILE_SIZE + TILE_SIZE/2)
    }
  }, [tiles, playerX, playerY, highlightedTiles, showGrid])
  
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
