import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Compass, Plus, Trophy, Flame } from '@phosphor-icons/react'

interface HomeViewProps {
  onNavigate: (view: string) => void
  isAuthenticated: boolean
}

export function HomeView({ onNavigate, isAuthenticated }: HomeViewProps) {
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-block mb-8 relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden torch-glow border-4 border-accent/50 shadow-2xl bg-gradient-to-br from-background/80 to-card/80 backdrop-blur-sm">
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='bg' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23b47a3a;stop-opacity:0.3' /%3E%3Cstop offset='100%25' style='stop-color:%231a1410;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill='url(%23bg)' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='50' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                alt="Capybara Explorers"
                className="w-full h-full object-cover tile-grid"
              />
            </div>
            <div className="absolute -top-6 -left-6 animate-bounce">
              <Flame size={40} className="text-accent drop-shadow-[0_0_20px_rgba(212,164,74,0.8)]" weight="fill" />
            </div>
            <div className="absolute -top-6 -right-6 animate-bounce" style={{ animationDelay: '0.5s' }}>
              <Flame size={40} className="text-accent drop-shadow-[0_0_20px_rgba(212,164,74,0.8)]" weight="fill" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl text-accent mb-6 leading-tight drop-shadow-[0_0_20px_rgba(212,164,74,0.6)]">
            Capybara<br />Cartographer
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto font-medium leading-relaxed">
            Build pixel-art labyrinths in the depths. Share them with explorers. Compete for the fastest escape times.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-2 border-accent/30 hover:border-accent hover:shadow-[0_0_30px_rgba(212,164,74,0.3)] transition-all duration-300 pixel-button bg-card/90 backdrop-blur stone-texture overflow-hidden group">
            <CardHeader className="relative">
              <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-30 transition-opacity">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='55' font-size='40' text-anchor='middle' dominant-baseline='middle' opacity='0.3'%3E🦫%3C/text%3E%3C/svg%3E"
                  alt=""
                  className="w-16 h-16"
                />
              </div>
              <div className="w-12 h-12 bg-accent rounded-lg mb-3 flex items-center justify-center shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                <Plus size={28} className="text-accent-foreground" weight="bold" />
              </div>
              <CardTitle className="text-xl text-accent">Create</CardTitle>
              <CardDescription className="text-foreground/70">Design intricate pixel-art mazes with traps, monsters, and puzzles</CardDescription>
            </CardHeader>
            <CardContent>
              {isAuthenticated ? (
                <Button onClick={() => onNavigate('create')} className="w-full pixel-button bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  Start Creating
                </Button>
              ) : (
                <p className="text-sm text-muted-foreground">Sign in to forge labyrinths</p>
              )}
            </CardContent>
          </Card>
          
          <Card className="border-2 border-accent/30 hover:border-accent hover:shadow-[0_0_30px_rgba(212,164,74,0.3)] transition-all duration-300 pixel-button bg-card/90 backdrop-blur stone-texture overflow-hidden group">
            <CardHeader className="relative">
              <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-30 transition-opacity">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='55' font-size='40' text-anchor='middle' dominant-baseline='middle' opacity='0.3'%3E🦫%3C/text%3E%3C/svg%3E"
                  alt=""
                  className="w-16 h-16"
                />
              </div>
              <div className="w-12 h-12 bg-primary rounded-lg mb-3 flex items-center justify-center shadow-[0_0_20px_rgba(180,122,58,0.3)]">
                <Compass size={28} className="text-primary-foreground" weight="bold" />
              </div>
              <CardTitle className="text-xl text-accent">Explore</CardTitle>
              <CardDescription className="text-foreground/70">Play community-created labyrinths and master the challenges</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => onNavigate('explore')} className="w-full pixel-button bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Browse Labyrinths
              </Button>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-accent/30 hover:border-accent hover:shadow-[0_0_30px_rgba(212,164,74,0.3)] transition-all duration-300 pixel-button bg-card/90 backdrop-blur stone-texture overflow-hidden group">
            <CardHeader className="relative">
              <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-30 transition-opacity">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='55' font-size='40' text-anchor='middle' dominant-baseline='middle' opacity='0.3'%3E🦫%3C/text%3E%3C/svg%3E"
                  alt=""
                  className="w-16 h-16"
                />
              </div>
              <div className="w-12 h-12 bg-accent rounded-lg mb-3 flex items-center justify-center shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                <Trophy size={28} className="text-accent-foreground" weight="fill" />
              </div>
              <CardTitle className="text-xl text-accent">Compete</CardTitle>
              <CardDescription className="text-foreground/70">Climb the leaderboards with speedruns and flawless navigation</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => onNavigate('leaderboards')} className="w-full pixel-button bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                View Leaderboards
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <Card className="max-w-3xl mx-auto border-2 border-accent/40 bg-card/80 backdrop-blur stone-texture shadow-[0_0_40px_rgba(212,164,74,0.2)]">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Flame size={32} className="text-accent animate-pulse" weight="fill" />
              <CardTitle className="text-2xl text-accent">Your Quest Awaits</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold shadow-[0_0_15px_rgba(212,164,74,0.4)]">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-accent/90 font-sans">Build Your Labyrinth</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">Use the Creator Studio to place tiles, add traps, monsters, keys, and doors. Test your creation to ensure it's solvable.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold shadow-[0_0_15px_rgba(212,164,74,0.4)]">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-accent/90 font-sans">Publish & Share</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">Give your labyrinth a title, description, and tags. Once published, it's available for all explorers to challenge.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold shadow-[0_0_15px_rgba(212,164,74,0.4)]">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-accent/90 font-sans">Race to Victory</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">Navigate from Start to Exit with the fastest time and fewest step-backs. Top performers earn spots on the leaderboards!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
