import { useState, useEffect } from 'react'
import { Toaster } from 'sonner'
import { Navigation } from './components/Navigation'
import { HomeView } from './components/views/HomeView'
import { CreatorStudioView } from './components/views/CreatorStudioView'
import { ExploreView } from './components/views/ExploreView'
import { GameplayView } from './components/views/GameplayView'
import { LeaderboardsView } from './components/views/LeaderboardsView'
import { ProfileView } from './components/views/ProfileView'
import { Labyrinth } from './lib/types'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [selectedLabyrinth, setSelectedLabyrinth] = useState<Labyrinth | null>(null)
  const [editingLabyrinth, setEditingLabyrinth] = useState<Labyrinth | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  useEffect(() => {
    async function checkAuth() {
      try {
        const user = await window.spark.user()
        setIsAuthenticated(!!user)
      } catch (e) {
        setIsAuthenticated(false)
      }
    }
    checkAuth()
  }, [])
  
  const handleViewChange = (view: string) => {
    setCurrentView(view)
    setSelectedLabyrinth(null)
    if (view !== 'create') {
      setEditingLabyrinth(null)
    }
  }
  
  const handlePlayLabyrinth = (labyrinth: Labyrinth) => {
    setSelectedLabyrinth(labyrinth)
    setCurrentView('gameplay')
  }
  
  const handleEditLabyrinth = (labyrinth: Labyrinth) => {
    setEditingLabyrinth(labyrinth)
    setCurrentView('create')
  }
  
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation currentView={currentView} onViewChange={handleViewChange} />
      
      {currentView === 'home' && (
        <HomeView 
          onNavigate={handleViewChange}
          isAuthenticated={isAuthenticated}
        />
      )}
      
      {currentView === 'create' && (
        <CreatorStudioView 
          onBack={() => handleViewChange('home')} 
          editingLabyrinth={editingLabyrinth || undefined}
        />
      )}
      
      {currentView === 'explore' && (
        <ExploreView onPlayLabyrinth={handlePlayLabyrinth} />
      )}
      
      {currentView === 'gameplay' && selectedLabyrinth && (
        <GameplayView 
          labyrinth={selectedLabyrinth} 
          onBack={() => handleViewChange('explore')} 
        />
      )}
      
      {currentView === 'leaderboards' && <LeaderboardsView />}
      
      {currentView === 'profile' && (
        <ProfileView onEditLabyrinth={handleEditLabyrinth} />
      )}
      
      <Toaster richColors theme="dark" />
    </div>
  )
}

export default App