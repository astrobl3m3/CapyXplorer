import { useState, useEffect } from 'react'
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
import { createEmptyGrid, getTileAt, validateLabyrinthSolvability, generateLabyrinthId, generateRandomLabyrinth } from '@/lib/labyrinth-utils'
import { Play, CheckCircle, CloudArrowUp, Trash, ArrowLeft, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CreatorStudioViewProps {
  onBack: () => void
  editingLabyrinth?: Labyrinth
}

export function CreatorStudioView({ onBack, editingLabyrinth }: CreatorStudioViewProps) {
  const [tiles, setTiles] = useState<Tile[]>(() => {
    if (editingLabyrinth) {
      const grid = createEmptyGrid()
      editingLabyrinth.tiles.forEach(tile => {
        const index = tile.y * editingLabyrinth.gridSize + tile.x
        if (index >= 0 && index < grid.length) {
          grid[index] = tile
        }
      })
      return grid
    }
    return createEmptyGrid()
  })
  const [selectedTile, setSelectedTile] = useState<TileType>(TileType.WALL)
  const [currentTab, setCurrentTab] = useState('paint')
  const [showPublishDialog, setShowPublishDialog] = useState(false)
  const [title, setTitle] = useState(editingLabyrinth?.title || '')
  const [description, setDescription] = useState(editingLabyrinth?.description || '')
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | 'expert'>(editingLabyrinth?.difficulty || 'medium')
  const [tags, setTags] = useState<string[]>(editingLabyrinth?.tags || [])
  const [labyrinths, setLabyrinths] = useKV<Labyrinth[]>('labyrinths', [])
  const [validationResult, setValidationResult] = useState<any>(null)
  
  useEffect(() => {
    if (editingLabyrinth) {
      const grid = createEmptyGrid()
      editingLabyrinth.tiles.forEach(tile => {
        const index = tile.y * editingLabyrinth.gridSize + tile.x
        if (index >= 0 && index < grid.length) {
          grid[index] = tile
        }
      })
      setTiles(grid)
      setTitle(editingLabyrinth.title)
      setDescription(editingLabyrinth.description)
      setDifficulty(editingLabyrinth.difficulty)
      setTags(editingLabyrinth.tags)
    }
  }, [editingLabyrinth])
  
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
      
      if (editingLabyrinth) {
        const updatedLabyrinth: Labyrinth = {
          ...editingLabyrinth,
          title,
          description,
          tiles: tiles.filter(t => t.type !== TileType.EMPTY),
          tags,
          difficulty,
          updatedAt: Date.now(),
          version: editingLabyrinth.version + 1,
        }
        
        setLabyrinths((currentLabyrinths) => 
          (currentLabyrinths || []).map(lab => 
            lab.id === editingLabyrinth.id ? updatedLabyrinth : lab
          )
        )
        
        toast.success('Labyrinth updated!', {
          description: 'Your changes have been saved.'
        })
      } else {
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
      }
      
      setShowPublishDialog(false)
      setTitle('')
      setDescription('')
      setTags([])
      setTiles(createEmptyGrid())
      onBack()
    } catch (e) {
      toast.error('Failed to publish', {
        description: 'You must be signed in to publish labyrinths'
      })
    }
  }
  
  const handleGenerateRandom = () => {
    const randomTiles = generateRandomLabyrinth()
    setTiles(randomTiles)
    toast.success('Random labyrinth generated!', {
      description: 'Customize the map to make it your own.'
    })
  }
  
  const tileTypes = Object.values(TileType)
  
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Button variant="ghost" onClick={onBack} className="mb-2 text-foreground/80 hover:text-foreground hover:bg-muted">
              <ArrowLeft className="mr-2" /> Back
            </Button>
            <h1 className="text-3xl text-accent drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">
              {editingLabyrinth ? 'Edit Labyrinth' : 'Creator Studio'}
            </h1>
            <p className="text-foreground/80">Design your pixel-art labyrinth</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleGenerateRandom}
              variant="outline"
              className="border-2 border-accent/50 text-accent hover:bg-accent/20 hover:border-accent shadow-[0_0_10px_rgba(212,164,74,0.2)] hover:shadow-[0_0_20px_rgba(212,164,74,0.4)]"
            >
              <Sparkle className="mr-2" weight="fill" /> Random Map
            </Button>
            <Button
              onClick={() => setTiles(createEmptyGrid())}
              variant="outline"
              className="border-2 border-destructive/50 text-destructive hover:bg-destructive/20 hover:border-destructive"
            >
              <Trash className="mr-2" /> Clear
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="p-4 sticky top-24 border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
              <h2 className="text-lg font-bold mb-4 text-accent">Tile Palette</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {tileTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedTile(type)}
                    className={`w-full px-3 py-2 text-left text-sm rounded border-2 transition-all ${
                      selectedTile === type
                        ? 'border-accent bg-accent text-accent-foreground shadow-[0_0_10px_rgba(212,164,74,0.4)]'
                        : 'border-border hover:border-accent/50 text-foreground/80 hover:text-foreground'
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
              <TabsList className="grid w-full grid-cols-3 mb-4 bg-card/80 backdrop-blur border-2 border-accent/30">
                <TabsTrigger value="paint" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">Paint</TabsTrigger>
                <TabsTrigger value="test" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">Test Play</TabsTrigger>
                <TabsTrigger value="publish" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">Publish</TabsTrigger>
              </TabsList>
              
              <TabsContent value="paint">
                <Card className="p-4 border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
                  <div className="mb-4">
                    <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/50">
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
                <Card className="p-4 border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
                  <div className="mb-4">
                    <p className="text-sm text-foreground/70 mb-4">
                      Test your labyrinth to ensure it's playable and fun!
                    </p>
                    <Button
                      onClick={handleValidate}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-[0_0_15px_rgba(212,164,74,0.3)]"
                    >
                      <CheckCircle className="mr-2" weight="fill" /> Validate Solvability
                    </Button>
                    
                    {validationResult && (
                      <div className={`mt-4 p-4 rounded border-2 ${
                        validationResult.isSolvable
                          ? 'border-green-500/50 bg-green-500/10 text-green-400'
                          : 'border-red-500/50 bg-red-500/10 text-red-400'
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
                <Card className="p-6 border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
                  <h2 className="text-2xl font-bold mb-4 text-accent">Publish Your Labyrinth</h2>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-foreground/90">Title</label>
                      <Input
                        placeholder="Enter labyrinth title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-input/50 border-2 border-input focus:border-accent text-foreground"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block text-foreground/90">Description</label>
                      <Textarea
                        placeholder="Describe your labyrinth..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        className="bg-input/50 border-2 border-input focus:border-accent text-foreground"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block text-foreground/90">Difficulty</label>
                      <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
                        <SelectTrigger className="bg-input/50 border-2 border-input focus:border-accent text-foreground">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-2 border-accent/30">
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
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-[0_0_20px_rgba(212,164,74,0.4)] hover:shadow-[0_0_30px_rgba(212,164,74,0.6)] transition-all"
                    size="lg"
                  >
                    <CloudArrowUp className="mr-2" weight="fill" /> {editingLabyrinth ? 'Update Labyrinth' : 'Publish Labyrinth'}
                  </Button>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
