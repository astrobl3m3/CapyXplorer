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
          <div className="relative inline-block mb-6">
            <div className="flex items-center justify-center gap-6 mb-4">
              <div className="w-24 h-24 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='bg' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23b47a3a;stop-opacity:0.3' /%3E%3Cstop offset='100%25' style='stop-color:%231a1410;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill='url(%23bg)' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='50' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                  alt="Champion"
                  className="w-full h-full object-cover"
                />
              </div>
              <Trophy size={64} className="text-accent" weight="fill" />
              <div className="w-24 h-24 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='bg' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23b47a3a;stop-opacity:0.3' /%3E%3Cstop offset='100%25' style='stop-color:%231a1410;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill='url(%23bg)' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='50' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                  alt="Champion"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <Flame size={32} className="text-accent animate-pulse drop-shadow-[0_0_20px_rgba(212,164,74,0.8)]" weight="fill" />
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
