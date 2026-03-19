import { useState, useEffect, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { LabyrinthCanvas } from '@/components/LabyrinthCanvas'
import { Labyrinth, TileType, RunRecord, TILE_COLORS, TILE_LABELS } from '@/lib/types'
import { getTileAt, getTileKey, formatTime, generateRunId } from '@/lib/labyrinth-utils'
import { ArrowLeft, Timer, ArrowBendUpLeft, Info } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { SoundEffects } from '@/lib/sound-effects'

interface GameplayViewProps {
  labyrinth: Labyrinth
  onBack: () => void
}

export function GameplayView({ labyrinth, onBack }: GameplayViewProps) {
  const [playerX, setPlayerX] = useState(0)
  const [playerY, setPlayerY] = useState(0)
  const [visitedTiles, setVisitedTiles] = useState<Set<string>>(new Set())
  const [stepBacks, setStepBacks] = useState(0)
  const [startTime, setStartTime] = useState(0)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [, setRuns] = useKV<RunRecord[]>('runs', [])
  const [hasKeys, setHasKeys] = useState<Set<string>>(new Set())
  const [collectedPowerUps, setCollectedPowerUps] = useState<Set<string>>(new Set())
  const [speedBoostActive, setSpeedBoostActive] = useState(false)
  const [shieldActive, setShieldActive] = useState(false)
  const [timeFreezeActive, setTimeFreezeActive] = useState(false)
  const [lastCheckpoint, setLastCheckpoint] = useState<{ x: number; y: number } | null>(null)
  const [showLegend, setShowLegend] = useState(true)
  
  useEffect(() => {
    const startTile = labyrinth.tiles.find(t => t.type === TileType.START)
    if (startTile) {
      setPlayerX(startTile.x)
      setPlayerY(startTile.y)
      setVisitedTiles(new Set([getTileKey(startTile.x, startTile.y)]))
    }
  }, [labyrinth])
  
  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setElapsedTime(Date.now() - startTime)
    }, 100)
    return () => clearInterval(interval)
  }, [isRunning, startTime])
  
  const handleMove = useCallback((dx: number, dy: number) => {
    if (gameOver) return
    
    if (!isRunning) {
      setIsRunning(true)
      setStartTime(Date.now())
    }
    
    const newX = playerX + dx
    const newY = playerY + dy
    
    const tile = getTileAt(labyrinth.tiles, newX, newY)
    if (!tile || tile.type === TileType.WALL) return
    
    if (tile.type === TileType.LOCKED_DOOR && tile.metadata?.doorId) {
      if (!hasKeys.has(tile.metadata.doorId)) {
        const color = tile.metadata.color || 'this'
        SoundEffects.playDoorLocked()
        toast.error(`${color.charAt(0).toUpperCase() + color.slice(1)} door is locked! Find the matching key first.`)
        return
      }
    }
    
    if (tile.type === TileType.ONE_WAY_DOOR && tile.metadata?.direction) {
      const direction = tile.metadata.direction
      const validMove = 
        (direction === 'up' && dy < 0) ||
        (direction === 'down' && dy > 0) ||
        (direction === 'left' && dx < 0) ||
        (direction === 'right' && dx > 0)
      
      if (!validMove) {
        toast.error('One-way door! You can only pass in the arrow direction.')
        return
      }
    }
    
    const tileKey = getTileKey(newX, newY)
    const wasVisited = visitedTiles.has(tileKey)
    
    if (wasVisited) {
      setStepBacks(prev => prev + 1)
      SoundEffects.playStepBack()
    } else {
      SoundEffects.playStep()
    }
    
    setPlayerX(newX)
    setPlayerY(newY)
    setVisitedTiles(prev => new Set([...prev, tileKey]))
    
    if (tile.type === TileType.KEY && tile.metadata?.keyId) {
      setHasKeys(prev => new Set([...prev, tile.metadata!.keyId!]))
      const color = tile.metadata.color || ''
      SoundEffects.playKeyCollect()
      toast.success(`${color.charAt(0).toUpperCase() + color.slice(1)} key collected!`)
    }
    
    if (tile.type === TileType.TELEPORTER && tile.metadata?.teleportTo) {
      const dest = tile.metadata.teleportTo
      setPlayerX(dest.x)
      setPlayerY(dest.y)
      setVisitedTiles(prev => new Set([...prev, getTileKey(dest.x, dest.y)]))
      SoundEffects.playTeleport()
      toast.info('Teleported!')
    }
    
    if (tile.type === TileType.SPEED_BOOST) {
      const powerUpKey = `speedboost_${tileKey}`
      if (!collectedPowerUps.has(powerUpKey)) {
        setCollectedPowerUps(prev => new Set([...prev, powerUpKey]))
        setSpeedBoostActive(true)
        setTimeout(() => setSpeedBoostActive(false), 5000)
        SoundEffects.playPowerUpCollect()
        toast.success('Speed boost activated! (5 seconds)')
      }
    }
    
    if (tile.type === TileType.SHIELD) {
      const powerUpKey = `shield_${tileKey}`
      if (!collectedPowerUps.has(powerUpKey)) {
        setCollectedPowerUps(prev => new Set([...prev, powerUpKey]))
        setShieldActive(true)
        setTimeout(() => setShieldActive(false), 10000)
        SoundEffects.playPowerUpCollect()
        toast.success('Shield activated! (10 seconds)')
      }
    }
    
    if (tile.type === TileType.TIME_FREEZE) {
      const powerUpKey = `timefreeze_${tileKey}`
      if (!collectedPowerUps.has(powerUpKey)) {
        setCollectedPowerUps(prev => new Set([...prev, powerUpKey]))
        setTimeFreezeActive(true)
        setTimeout(() => setTimeFreezeActive(false), 3000)
        SoundEffects.playPowerUpCollect()
        toast.success('Time frozen! (3 seconds)')
      }
    }
    
    if (tile.type === TileType.CHECKPOINT) {
      setLastCheckpoint({ x: newX, y: newY })
      SoundEffects.playCheckpoint()
      toast.info('Checkpoint reached!')
    }
    
    if (tile.type === TileType.EXIT) {
      setIsRunning(false)
      setGameOver(true)
      setWon(true)
      SoundEffects.playVictory()
      handleSaveRun(true)
    }
  }, [playerX, playerY, gameOver, isRunning, startTime, labyrinth, visitedTiles, collectedPowerUps, hasKeys])
  
  const handleSaveRun = async (completed: boolean) => {
    try {
      const user = await window.spark.user()
      const runRecord: RunRecord = {
        id: generateRunId(),
        labyrinthId: labyrinth.id,
        userId: user ? String(user.id) : undefined,
        userName: user?.login,
        timeMs: elapsedTime,
        stepBacks,
        deaths: 0,
        completed,
        createdAt: Date.now(),
      }
      
      setRuns((currentRuns) => [...(currentRuns || []), runRecord])
      
      if (completed) {
        toast.success('Labyrinth completed!', {
          description: `Time: ${formatTime(elapsedTime)} | Step-backs: ${stepBacks}`
        })
      }
    } catch (e) {
      console.error('Failed to save run:', e)
    }
  }
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          handleMove(0, -1)
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          handleMove(0, 1)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          handleMove(-1, 0)
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          handleMove(1, 0)
          break
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleMove, gameOver])
  
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-2 text-foreground/80 hover:text-foreground hover:bg-muted">
            <ArrowLeft className="mr-2" /> Back to Explore
          </Button>
          <h1 className="text-3xl text-accent mb-1 drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">{labyrinth.title}</h1>
          <p className="text-foreground/80">{labyrinth.description}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="p-4 space-y-4 sticky top-24 border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Time</div>
                <div className="text-2xl font-bold retro-number flex items-center gap-2">
                  <Timer size={24} className="text-accent" weight="fill" />
                  <span className="text-accent">{formatTime(elapsedTime)}</span>
                </div>
              </div>
              
              <div>
                <div className="text-sm text-muted-foreground mb-1">Step-backs</div>
                <div className="text-2xl font-bold retro-number flex items-center gap-2">
                  <ArrowBendUpLeft size={24} className="text-destructive" weight="fill" />
                  <span className="text-destructive">{stepBacks}</span>
                </div>
              </div>
              
              {hasKeys.size > 0 && (
                <div className="pt-4 border-t border-accent/30">
                  <div className="text-sm text-muted-foreground mb-2">Keys Collected</div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(hasKeys).map((keyId) => (
                      <div key={keyId} className="text-lg bg-accent/20 px-3 py-1 rounded border border-accent/40">
                        🔑
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {(speedBoostActive || shieldActive || timeFreezeActive) && (
                <div className="pt-4 border-t border-accent/30">
                  <div className="text-sm text-muted-foreground mb-2">Active Power-ups</div>
                  <div className="space-y-1">
                    {speedBoostActive && (
                      <div className="text-xs flex items-center gap-1 text-foreground/80 bg-accent/20 px-2 py-1 rounded">
                        <span>⚡</span> Speed Boost
                      </div>
                    )}
                    {shieldActive && (
                      <div className="text-xs flex items-center gap-1 text-foreground/80 bg-primary/20 px-2 py-1 rounded">
                        <span>🛡️</span> Shield
                      </div>
                    )}
                    {timeFreezeActive && (
                      <div className="text-xs flex items-center gap-1 text-foreground/80 bg-accent/20 px-2 py-1 rounded">
                        <span>⏸️</span> Time Freeze
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <div className="pt-4 border-t border-accent/30">
                <div className="text-sm text-muted-foreground mb-2">Controls</div>
                <div className="text-xs space-y-1 text-foreground/70">
                  <div>↑ W - Move Up</div>
                  <div>↓ S - Move Down</div>
                  <div>← A - Move Left</div>
                  <div>→ D - Move Right</div>
                </div>
              </div>
              
              <Collapsible open={showLegend} onOpenChange={setShowLegend} className="pt-4 border-t border-accent/30">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="w-full flex items-center justify-between p-2 hover:bg-accent/10">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Info size={16} weight="fill" className="text-accent" />
                      Map Legend
                    </span>
                    <span className="text-xs text-muted-foreground">{showLegend ? '▼' : '▶'}</span>
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 space-y-1">
                  {(() => {
                    const tilesInMap = new Set(labyrinth.tiles.map(t => t.type))
                    const relevantTypes = [
                      TileType.START,
                      TileType.EXIT,
                      TileType.WALL,
                      TileType.KEY,
                      TileType.LOCKED_DOOR,
                      TileType.ONE_WAY_DOOR,
                      TileType.PUSH_BLOCK,
                      TileType.TELEPORTER,
                      TileType.SPIKE,
                      TileType.ICE,
                      TileType.CRUMBLE,
                      TileType.MONSTER_STATIONARY,
                      TileType.MONSTER_PATROL,
                      TileType.SPEED_BOOST,
                      TileType.SHIELD,
                      TileType.TIME_FREEZE,
                      TileType.CHECKPOINT,
                    ].filter(type => tilesInMap.has(type))
                    
                    return relevantTypes.map(type => (
                      <div key={type} className="flex items-center gap-2 text-xs text-foreground/70 py-0.5">
                        <div 
                          className="w-4 h-4 rounded border border-foreground/20 flex-shrink-0" 
                          style={{ backgroundColor: TILE_COLORS[type] }}
                        />
                        <span>{TILE_LABELS[type]}</span>
                      </div>
                    ))
                  })()}
                </CollapsibleContent>
              </Collapsible>
            </Card>
          </div>
          
          <div className="lg:col-span-3">
            <Card className="p-4 border-2 border-accent/30 bg-card/90 backdrop-blur">
              <div className="flex justify-center">
                <LabyrinthCanvas
                  tiles={labyrinth.tiles}
                  playerX={playerX}
                  playerY={playerY}
                  highlightedTiles={visitedTiles}
                  showGrid={false}
                />
              </div>
            </Card>
          </div>
        </div>
        
        <Dialog open={gameOver} onOpenChange={setGameOver}>
          <DialogContent className="border-2 border-accent/50 bg-card/95 backdrop-blur-xl stone-texture">
            <DialogHeader>
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                  <img 
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='bg' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23b47a3a;stop-opacity:0.3' /%3E%3Cstop offset='100%25' style='stop-color:%231a1410;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill='url(%23bg)' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='50' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                    alt={won ? 'Victory!' : 'Try Again'}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <DialogTitle className="text-2xl text-accent text-center">
                {won ? '🎉 Congratulations!' : 'Game Over'}
              </DialogTitle>
              <DialogDescription className="text-foreground/80 text-center">
                {won ? 'You completed the labyrinth!' : 'Better luck next time!'}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded border border-accent/20">
                  <div className="text-sm text-muted-foreground">Time</div>
                  <div className="text-xl font-bold text-accent retro-number">{formatTime(elapsedTime)}</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded border border-accent/20">
                  <div className="text-sm text-muted-foreground">Step-backs</div>
                  <div className="text-xl font-bold text-accent retro-number">{stepBacks}</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={onBack} className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-[0_0_15px_rgba(212,164,74,0.3)]">
                  Back to Explore
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
