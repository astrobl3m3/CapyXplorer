import { Button } from '@/components/ui/button'
import { User, Compass, Plus, Trophy, UserCircle } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

interface NavigationProps {
  currentView: string
  onViewChange: (view: string) => void
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const [user, setUser] = useState<any>(null)
  
  useEffect(() => {
    async function loadUser() {
      try {
        const userData = await window.spark.user()
        setUser(userData)
      } catch (e) {
        setUser(null)
      }
    }
    loadUser()
  }, [])
  
  return (
    <nav className="border-b-2 border-accent/30 bg-card/95 backdrop-blur-lg sticky top-0 z-50 shadow-[0_0_20px_rgba(212,164,74,0.2)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onViewChange('home')}
            className="flex items-center gap-3 hover:opacity-90 transition-all group"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(212,164,74,0.3)] group-hover:shadow-[0_0_25px_rgba(212,164,74,0.5)] transition-all border-2 border-accent/40 group-hover:border-accent/60">
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23d4a44a' width='100' height='100'/%3E%3Ctext x='50' y='50' font-size='60' text-anchor='middle' dominant-baseline='middle'%3E🦫%3C/text%3E%3C/svg%3E"
                alt="Capybara Cartographer"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-lg text-accent hidden sm:block drop-shadow-[0_0_10px_rgba(212,164,74,0.3)] font-semibold">
              Capybara Cartographer
            </h1>
          </button>
          
          <div className="flex items-center gap-2">
            <Button
              variant={currentView === 'explore' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('explore')}
              className={currentView === 'explore' ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'text-foreground/80 hover:text-foreground hover:bg-muted'}
            >
              <Compass className="mr-1" weight={currentView === 'explore' ? 'fill' : 'regular'} />
              <span className="hidden sm:inline">Explore</span>
            </Button>
            
            {user && (
              <Button
                variant={currentView === 'create' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('create')}
                className={currentView === 'create' ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'text-foreground/80 hover:text-foreground hover:bg-muted'}
              >
                <Plus className="mr-1" weight={currentView === 'create' ? 'fill' : 'regular'} />
                <span className="hidden sm:inline">Create</span>
              </Button>
            )}
            
            <Button
              variant={currentView === 'leaderboards' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('leaderboards')}
              className={currentView === 'leaderboards' ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'text-foreground/80 hover:text-foreground hover:bg-muted'}
            >
              <Trophy className="mr-1" weight={currentView === 'leaderboards' ? 'fill' : 'regular'} />
              <span className="hidden sm:inline">Leaders</span>
            </Button>
            
            {user ? (
              <Button
                variant={currentView === 'profile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('profile')}
                className={currentView === 'profile' ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'text-foreground/80 hover:text-foreground hover:bg-muted'}
              >
                <UserCircle className="mr-1" weight={currentView === 'profile' ? 'fill' : 'regular'} />
                <span className="hidden sm:inline">{user.login}</span>
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  alert('Authentication via GitHub is handled automatically by the Spark runtime. You are currently in guest mode.')
                }}
                className="text-foreground/80 hover:text-foreground hover:bg-muted"
              >
                <User className="mr-1" />
                <span className="hidden sm:inline">Sign In</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
