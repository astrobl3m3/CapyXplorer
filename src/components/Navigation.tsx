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
    <nav className="border-b-4 border-primary bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onViewChange('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground text-xl">🦫</span>
            </div>
            <h1 className="text-xl text-primary hidden sm:block">
              Capybara Cartographer
            </h1>
          </button>
          
          <div className="flex items-center gap-2">
            <Button
              variant={currentView === 'explore' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('explore')}
              className="pixel-button"
            >
              <Compass className="mr-2" />
              <span className="hidden sm:inline">Explore</span>
            </Button>
            
            {user && (
              <Button
                variant={currentView === 'create' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('create')}
                className="pixel-button"
              >
                <Plus className="mr-2" />
                <span className="hidden sm:inline">Create</span>
              </Button>
            )}
            
            <Button
              variant={currentView === 'leaderboards' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('leaderboards')}
              className="pixel-button"
            >
              <Trophy className="mr-2" />
              <span className="hidden sm:inline">Leaders</span>
            </Button>
            
            {user ? (
              <Button
                variant={currentView === 'profile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('profile')}
                className="pixel-button"
              >
                <UserCircle className="mr-2" />
                <span className="hidden sm:inline">{user.login}</span>
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  alert('Authentication via GitHub is handled automatically by the Spark runtime. You are currently in guest mode.')
                }}
                className="pixel-button"
              >
                <User className="mr-2" />
                <span className="hidden sm:inline">Sign In</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
