import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Labyrinth } from '@/lib/types'
import { Play, Clock, TrendUp } from '@phosphor-icons/react'

interface ExploreViewProps {
  onPlayLabyrinth: (labyrinth: Labyrinth) => void
}

export function ExploreView({ onPlayLabyrinth }: ExploreViewProps) {
  const [labyrinths] = useKV<Labyrinth[]>('labyrinths', [])
  
  const publishedLabyrinths = (labyrinths || []).filter(lab => lab.published)
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl text-primary mb-2">Explore Labyrinths</h1>
        <p className="text-muted-foreground">Discover and play community-created mazes</p>
      </div>
      
      {publishedLabyrinths.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-6xl mb-4">🦫</div>
          <h2 className="text-2xl font-bold mb-2">No Labyrinths Yet</h2>
          <p className="text-muted-foreground mb-4">
            Be the first to create a labyrinth! Head to the Creator Studio to get started.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedLabyrinths.map((labyrinth) => (
            <Card 
              key={labyrinth.id}
              className="border-2 border-primary hover:shadow-xl transition-all hover:scale-105 pixel-button"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg line-clamp-2">{labyrinth.title}</CardTitle>
                  <Badge
                    style={{
                      backgroundColor: labyrinth.difficulty === 'easy' ? 'oklch(0.7 0.15 140)' :
                                     labyrinth.difficulty === 'medium' ? 'oklch(0.7 0.18 65)' :
                                     labyrinth.difficulty === 'hard' ? 'oklch(0.65 0.2 35)' :
                                     'oklch(0.5 0.2 15)'
                    }}
                    className="text-white"
                  >
                    {labyrinth.difficulty}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-2">
                  {labyrinth.description || 'No description provided'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      Created by {labyrinth.creatorName}
                    </span>
                  </div>
                  
                  {labyrinth.stats && (
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Play size={14} />
                        {labyrinth.stats.plays || 0} plays
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendUp size={14} />
                        {Math.round((labyrinth.stats.completionRate || 0) * 100)}% completion
                      </span>
                    </div>
                  )}
                  
                  <Button
                    onClick={() => onPlayLabyrinth(labyrinth)}
                    className="w-full pixel-button"
                  >
                    <Play className="mr-2" /> Play Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
