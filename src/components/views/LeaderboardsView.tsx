import { Card } from '@/components/ui/card'
import { Trophy, Flame } from '@phosphor-icons/react'

export function LeaderboardsView() {
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-accent mb-2 drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">Leaderboards</h1>
          <p className="text-foreground/80">Top performers across all labyrinths</p>
        </div>
        
        <Card className="p-12 text-center border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
          <div className="relative inline-block mb-4">
            <Trophy size={64} className="text-accent" weight="fill" />
            <Flame size={24} className="absolute -top-2 -right-2 text-accent animate-pulse" weight="fill" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-accent">Coming Soon</h2>
          <p className="text-foreground/70">
            Leaderboards will show the fastest times and fewest step-backs for each labyrinth.
          </p>
        </Card>
      </div>
    </div>
  )
}
