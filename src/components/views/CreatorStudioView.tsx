import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { LabyrinthCanvas } from '@/components/LabyrinthCanvas'
import { TileType, Tile, TILE_LABELS, Labyrinth } from '@/lib/types'
import { createEmptyGrid, getTileAt, validateLabyrinthSolvability, generateLabyrinthId } from '@/lib/labyrinth-utils'
import { Play, CheckCircle, CloudArrowUp, Trash, ArrowLeft } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CreatorStudioViewProps {
  onBack: () => void
}

export function CreatorStudioView({ onBack }: CreatorStudioViewProps) {
  const [tiles, setTiles] = useState<Tile[]>(createEmptyGrid())
  const [selectedTile, setSelectedTile] = useState<TileType>(TileType.WALL)
  const [currentTab, setCurrentTab] = useState('paint')
  const [showPublishDialog, setShowPublishDialog] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | 'expert'>('medium')
  const [tags, setTags] = useState<string[]>([])
  const [labyrinths, setLabyrinths] = useKV<Labyrinth[]>('labyrinths', [])
  const [validationResult, setValidationResult] = useState<any>(null)
  
  const handleTileClick = (x: number, y: number) => {
    if (currentTab !== 'paint') return
    
    setTiles((currentTiles) => {
      const newTiles = [...currentTiles]
      const index = newTiles.findIndex(t => t.x === x && t.y === y)
      if (index !== -1) {
        newTiles[index] = { type: selectedTile, x, y }
      }
      return newTiles
    })
  }
  
  const handleValidate = () => {
    const result = validateLabyrinthSolvability(tiles)
    setValidationResult(result)
    
    if (result.isSolvable) {
      toast.success('Labyrinth is solvable!', {
        description: 'You can now publish this labyrinth.'
      })
    } else {
      toast.error('Labyrinth is not solvable', {
        description: result.message
      })
    }
  }
  
  const handlePublish = async () => {
    if (!title.trim()) {
      toast.error('Please enter a title')
      return
    }
    
    const result = validateLabyrinthSolvability(tiles)
    if (!result.isSolvable) {
      toast.error('Cannot publish', {
        description: 'Labyrinth must be solvable before publishing'
      })
      return
    }
    
    try {
      const user = await window.spark.user()
      
      if (!user) {
        toast.error('Authentication required')
        return
      }
      
      const newLabyrinth: Labyrinth = {
        id: generateLabyrinthId(),
        title,
        description,
        creatorId: String(user.id),
        creatorName: user.login,
        tiles: tiles.filter(t => t.type !== TileType.EMPTY),
        gridSize: 32,
        tags,
        difficulty,
        version: 1,
        published: true,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      
      setLabyrinths((currentLabyrinths) => [...(currentLabyrinths || []), newLabyrinth])
      
      toast.success('Labyrinth published!', {
        description: 'Your creation is now available for explorers.'
      })
      
      setShowPublishDialog(false)
      setTitle('')
      setDescription('')
      setTags([])
      setTiles(createEmptyGrid())
    } catch (e) {
      toast.error('Failed to publish', {
        description: 'You must be signed in to publish labyrinths'
      })
    }
  }
  
  const tileTypes = Object.values(TileType)
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Button variant="ghost" onClick={onBack} className="mb-2">
            <ArrowLeft className="mr-2" /> Back
          </Button>
          <h1 className="text-3xl text-primary">Creator Studio</h1>
          <p className="text-muted-foreground">Design your pixel-art labyrinth</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setTiles(createEmptyGrid())}
            variant="outline"
            className="pixel-button"
          >
            <Trash className="mr-2" /> Clear
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-4 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Tile Palette</h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {tileTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedTile(type)}
                  className={`w-full px-3 py-2 text-left text-sm rounded border-2 transition-all ${
                    selectedTile === type
                      ? 'border-accent bg-accent text-accent-foreground'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {TILE_LABELS[type]}
                </button>
              ))}
            </div>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Tabs value={currentTab} onValueChange={setCurrentTab}>
            <TabsList className="grid w-full grid-cols-3 mb-4">
              <TabsTrigger value="paint">Paint</TabsTrigger>
              <TabsTrigger value="test">Test Play</TabsTrigger>
              <TabsTrigger value="publish">Publish</TabsTrigger>
            </TabsList>
            
            <TabsContent value="paint">
              <Card className="p-4">
                <div className="mb-4">
                  <Badge variant="secondary">
                    Selected: {TILE_LABELS[selectedTile]}
                  </Badge>
                </div>
                <div className="flex justify-center">
                  <LabyrinthCanvas
                    tiles={tiles}
                    onTileClick={handleTileClick}
                    showGrid={true}
                  />
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="test">
              <Card className="p-4">
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Test your labyrinth to ensure it's playable and fun!
                  </p>
                  <Button
                    onClick={handleValidate}
                    className="pixel-button"
                  >
                    <CheckCircle className="mr-2" /> Validate Solvability
                  </Button>
                  
                  {validationResult && (
                    <div className={`mt-4 p-4 rounded border-2 ${
                      validationResult.isSolvable
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                    }`}>
                      <p className="font-bold">
                        {validationResult.isSolvable ? '✓ Solvable!' : '✗ Not Solvable'}
                      </p>
                      <p className="text-sm">{validationResult.message}</p>
                    </div>
                  )}
                </div>
                <div className="flex justify-center">
                  <LabyrinthCanvas tiles={tiles} showGrid={false} />
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="publish">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Publish Your Labyrinth</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Title</label>
                    <Input
                      placeholder="Enter labyrinth title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea
                      placeholder="Describe your labyrinth..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Difficulty</label>
                    <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                        <SelectItem value="expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex justify-center mb-6">
                  <div className="max-w-md">
                    <LabyrinthCanvas tiles={tiles} showGrid={false} />
                  </div>
                </div>
                
                <Button
                  onClick={handlePublish}
                  className="w-full pixel-button"
                  size="lg"
                >
                  <CloudArrowUp className="mr-2" /> Publish Labyrinth
                </Button>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
