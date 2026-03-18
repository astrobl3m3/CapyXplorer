import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Labyrinth } from '@/lib/types'
import { Play, Clock, TrendUp, Flame } from '@phosphor-icons/react'

interface ExploreViewProps {
  onPlayLabyrinth: (labyrinth: Labyrinth) => void
}

export function ExploreView({ onPlayLabyrinth }: ExploreViewProps) {
  const [labyrinths] = useKV<Labyrinth[]>('labyrinths', [])
  
  const publishedLabyrinths = (labyrinths || []).filter(lab => lab.published)
  
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-accent mb-2 drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">Explore Labyrinths</h1>
          <p className="text-foreground/80">Discover and play community-created mazes</p>
        </div>
        
        {publishedLabyrinths.length === 0 ? (
          <Card className="p-12 text-center border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
            <div className="w-40 h-40 mx-auto mb-6 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='bg' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23b47a3a;stop-opacity:0.3' /%3E%3Cstop offset='100%25' style='stop-color:%231a1410;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill='url(%23bg)' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='50' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                alt="No labyrinths"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-accent">No Labyrinths Yet</h2>
            <p className="text-foreground/70 mb-4">
              Be the first to create a labyrinth! Head to the Creator Studio to get started.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedLabyrinths.map((labyrinth) => (
              <Card 
                key={labyrinth.id}
                className="border-2 border-accent/30 hover:border-accent hover:shadow-[0_0_30px_rgba(212,164,74,0.3)] transition-all hover:scale-105 bg-card/90 backdrop-blur stone-texture"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg line-clamp-2 text-accent/90">{labyrinth.title}</CardTitle>
                    <Badge
                      style={{
                        backgroundColor: labyrinth.difficulty === 'easy' ? 'oklch(0.65 0.15 140)' :
                                       labyrinth.difficulty === 'medium' ? 'oklch(0.68 0.18 55)' :
                                       labyrinth.difficulty === 'hard' ? 'oklch(0.58 0.20 40)' :
                                       'oklch(0.48 0.22 30)'
                      }}
                      className="text-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                    >
                      {labyrinth.difficulty}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2 text-foreground/70">
                    {labyrinth.description || 'No description provided'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Flame size={16} weight="fill" className="text-accent" />
                        {labyrinth.creatorName}
                      </span>
                    </div>
                    
                    {labyrinth.stats && (
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Play size={14} weight="fill" />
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
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-[0_0_15px_rgba(212,164,74,0.3)] hover:shadow-[0_0_25px_rgba(212,164,74,0.5)] transition-all"
                    >
                      <Play className="mr-2" weight="fill" /> Play Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
