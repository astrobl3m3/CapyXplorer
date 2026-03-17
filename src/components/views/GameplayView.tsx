import { useState, useEffect, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { LabyrinthCanvas } from '@/components/LabyrinthCanvas'
import { Labyrinth, TileType, RunRecord } from '@/lib/types'
import { getTileAt, getTileKey, formatTime, generateRunId } from '@/lib/labyrinth-utils'
import { ArrowLeft, Timer, ArrowBendUpLeft } from '@phosphor-icons/react'
import { toast } from 'sonner'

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
    
    const tileKey = getTileKey(newX, newY)
    const wasVisited = visitedTiles.has(tileKey)
    
    if (wasVisited) {
      setStepBacks(prev => prev + 1)
    }
    
    setPlayerX(newX)
    setPlayerY(newY)
    setVisitedTiles(prev => new Set([...prev, tileKey]))
    
    if (tile.type === TileType.EXIT) {
      setIsRunning(false)
      setGameOver(true)
      setWon(true)
      handleSaveRun(true)
    }
  }, [playerX, playerY, gameOver, isRunning, startTime, labyrinth, visitedTiles])
  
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
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-2">
          <ArrowLeft className="mr-2" /> Back to Explore
        </Button>
        <h1 className="text-3xl text-primary mb-1">{labyrinth.title}</h1>
        <p className="text-muted-foreground">{labyrinth.description}</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-4 space-y-4 sticky top-24">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Time</div>
              <div className="text-2xl font-bold retro-number flex items-center gap-2">
                <Timer size={24} className="text-accent" />
                {formatTime(elapsedTime)}
              </div>
            </div>
            
            <div>
              <div className="text-sm text-muted-foreground mb-1">Step-backs</div>
              <div className="text-2xl font-bold retro-number flex items-center gap-2">
                <ArrowBendUpLeft size={24} className="text-destructive" />
                {stepBacks}
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="text-sm text-muted-foreground mb-2">Controls</div>
              <div className="text-xs space-y-1">
                <div>↑ W - Move Up</div>
                <div>↓ S - Move Down</div>
                <div>← A - Move Left</div>
                <div>→ D - Move Right</div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Card className="p-4">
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {won ? '🎉 Congratulations!' : 'Game Over'}
            </DialogTitle>
            <DialogDescription>
              {won ? 'You completed the labyrinth!' : 'Better luck next time!'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted rounded">
                <div className="text-sm text-muted-foreground">Time</div>
                <div className="text-xl font-bold">{formatTime(elapsedTime)}</div>
              </div>
              <div className="text-center p-4 bg-muted rounded">
                <div className="text-sm text-muted-foreground">Step-backs</div>
                <div className="text-xl font-bold">{stepBacks}</div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={onBack} className="flex-1 pixel-button">
                Back to Explore
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
