import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Compass, Plus, Trophy, Sparkle } from '@phosphor-icons/react'

interface HomeViewProps {
  onNavigate: (view: string) => void
  isAuthenticated: boolean
}

export function HomeView({ onNavigate, isAuthenticated }: HomeViewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="w-32 h-32 bg-primary rounded-lg flex items-center justify-center pixel-button shadow-2xl">
              <span className="text-7xl">🦫</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl text-primary mb-4 leading-tight">
            Capybara<br />Cartographer
          </h1>
          <p className="text-lg text-foreground max-w-2xl mx-auto font-medium">
            Build pixel-art labyrinths. Share them with explorers. Compete for the fastest solve times.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-4 border-primary hover:shadow-2xl transition-shadow pixel-button">
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded mb-2 flex items-center justify-center">
                <Plus size={24} className="text-accent-foreground" />
              </div>
              <CardTitle className="text-xl">Create</CardTitle>
              <CardDescription>Design intricate pixel-art mazes with traps, monsters, and puzzles</CardDescription>
            </CardHeader>
            <CardContent>
              {isAuthenticated ? (
                <Button onClick={() => onNavigate('create')} className="w-full pixel-button">
                  Start Creating
                </Button>
              ) : (
                <p className="text-sm text-muted-foreground">Sign in to create labyrinths</p>
              )}
            </CardContent>
          </Card>
          
          <Card className="border-4 border-primary hover:shadow-2xl transition-shadow pixel-button">
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded mb-2 flex items-center justify-center">
                <Compass size={24} className="text-accent-foreground" />
              </div>
              <CardTitle className="text-xl">Explore</CardTitle>
              <CardDescription>Play community-created labyrinths and master the challenges</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => onNavigate('explore')} className="w-full pixel-button">
                Browse Labyrinths
              </Button>
            </CardContent>
          </Card>
          
          <Card className="border-4 border-primary hover:shadow-2xl transition-shadow pixel-button">
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded mb-2 flex items-center justify-center">
                <Trophy size={24} className="text-accent-foreground" />
              </div>
              <CardTitle className="text-xl">Compete</CardTitle>
              <CardDescription>Climb the leaderboards with speedruns and flawless navigation</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => onNavigate('leaderboards')} className="w-full pixel-button">
                View Leaderboards
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <Card className="max-w-3xl mx-auto border-4 border-accent bg-accent/10">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkle size={24} className="text-accent" weight="fill" />
              <CardTitle className="text-2xl">How It Works</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Build Your Labyrinth</h3>
                <p className="text-sm text-muted-foreground">Use the Creator Studio to place tiles, add traps, monsters, keys, and doors. Test your creation to ensure it's solvable.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Publish & Share</h3>
                <p className="text-sm text-muted-foreground">Give your labyrinth a title, description, and tags. Once published, it's available for all explorers to challenge.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Race to Victory</h3>
                <p className="text-sm text-muted-foreground">Navigate from Start to Exit with the fastest time and fewest step-backs. Top performers earn spots on the leaderboards!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
