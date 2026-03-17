import { Card } from '@/components/ui/card'
import { Trophy } from '@phosphor-icons/react'

export function LeaderboardsView() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl text-primary mb-2">Leaderboards</h1>
        <p className="text-muted-foreground">Top performers across all labyrinths</p>
      </div>
      
      <Card className="p-12 text-center">
        <Trophy size={64} className="mx-auto mb-4 text-accent" />
        <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
        <p className="text-muted-foreground">
          Leaderboards will show the fastest times and fewest step-backs for each labyrinth.
        </p>
      </Card>
    </div>
  )
}
