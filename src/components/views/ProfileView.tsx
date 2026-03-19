import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Flame, Pencil, Trash, Calendar, Target, Play, Trophy } from '@phosphor-icons/react'
import { capybaraExplorer } from '@/lib/assets'
import { Labyrinth, RunRecord } from '@/lib/types'
import { toast } from 'sonner'
import { ALL_BADGES, calculateUserStats, getAllUnlockedBadges, type Badge as BadgeType } from '@/lib/badges'
import { BadgeGrid } from '@/components/BadgeDisplay'

interface ProfileViewProps {
  onEditLabyrinth?: (labyrinth: Labyrinth) => void
}

export function ProfileView({ onEditLabyrinth }: ProfileViewProps) {
  const [user, setUser] = useState<any>(null)
  const [labyrinths, setLabyrinths] = useKV<Labyrinth[]>('labyrinths', [])
  const [userLabyrinths, setUserLabyrinths] = useState<Labyrinth[]>([])
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [labyrinthToDelete, setLabyrinthToDelete] = useState<Labyrinth | null>(null)
  const [runs, setRuns] = useKV<RunRecord[]>('runs', [])
  const [unlockedBadges, setUnlockedBadges] = useState<Set<string>>(new Set())
  const [currentTab, setCurrentTab] = useState('labyrinths')
  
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
  
  useEffect(() => {
    if (user) {
      const userMaps = (labyrinths || []).filter(lab => lab.creatorId === String(user.id))
      setUserLabyrinths(userMaps)
      
      const stats = calculateUserStats(
        runs || [],
        userMaps.length,
        userMaps.filter(l => l.published).length,
        Date.now(),
        0
      )
      
      const unlocked = getAllUnlockedBadges(stats)
      setUnlockedBadges(new Set(unlocked.map(b => b.id)))
    }
  }, [user, labyrinths, runs])
  
  const handleDeleteConfirm = () => {
    if (labyrinthToDelete) {
      setLabyrinths((current) => 
        (current || []).filter(lab => lab.id !== labyrinthToDelete.id)
      )
      toast.success('Labyrinth deleted', {
        description: `"${labyrinthToDelete.title}" has been removed.`
      })
      setDeleteDialogOpen(false)
      setLabyrinthToDelete(null)
    }
  }
  
  const handleDeleteClick = (labyrinth: Labyrinth) => {
    setLabyrinthToDelete(labyrinth)
    setDeleteDialogOpen(true)
  }
  
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }
  
  if (!user) {
    return (
      <div className="min-h-screen dungeon-bg">
        <div className="container mx-auto px-4 py-8">
          <Card className="p-12 text-center border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-accent">Sign In Required</h2>
            <p className="text-foreground/70">
              Sign in to view your profile, created labyrinths, and achievements.
            </p>
          </Card>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
                <img 
                  src={user.avatarUrl || capybaraExplorer}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <Flame size={28} className="absolute -top-2 -right-2 text-accent animate-pulse drop-shadow-[0_0_20px_rgba(212,164,74,0.8)]" weight="fill" />
            </div>
            <div>
              <h1 className="text-4xl text-accent mb-2 drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">{user.login}</h1>
              <p className="text-foreground/80">Cartographer & Explorer</p>
            </div>
          </div>
        </div>
        
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-card/90 border border-accent/30 p-1">
            <TabsTrigger value="labyrinths" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              Your Labyrinths
            </TabsTrigger>
            <TabsTrigger value="badges" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground flex items-center gap-2">
              <Trophy size={16} weight="fill" />
              Badges ({unlockedBadges.size}/{ALL_BADGES.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="labyrinths">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-accent mb-4 drop-shadow-[0_0_10px_rgba(212,164,74,0.4)]">
                Your Labyrinths ({userLabyrinths.length})
              </h2>
            </div>
          
          {userLabyrinths.length === 0 ? (
            <Card className="p-12 text-center border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
              <Target size={64} className="mx-auto mb-4 text-accent/50" weight="duotone" />
              <h3 className="text-xl font-bold mb-2 text-accent/90">No Labyrinths Yet</h3>
              <p className="text-foreground/70 mb-4">
                Create your first labyrinth and share it with the community!
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userLabyrinths.map((labyrinth) => (
                <Card 
                  key={labyrinth.id} 
                  className="border-2 border-accent/30 hover:border-accent/60 transition-all bg-card/90 backdrop-blur stone-texture group hover:shadow-[0_0_25px_rgba(212,164,74,0.3)]"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge 
                        variant="secondary" 
                        className="bg-accent/20 text-accent border-accent/50"
                      >
                        {labyrinth.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-foreground/60">
                        <Calendar size={14} />
                        {formatDate(labyrinth.createdAt)}
                      </div>
                    </div>
                    <CardTitle className="text-lg text-accent group-hover:text-accent/90 transition-colors">
                      {labyrinth.title}
                    </CardTitle>
                    <CardDescription className="text-foreground/70 line-clamp-2">
                      {labyrinth.description || 'No description'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => onEditLabyrinth?.(labyrinth)}
                        variant="outline"
                        size="sm"
                        className="flex-1 border-2 border-accent/50 text-accent hover:bg-accent/20 hover:border-accent"
                      >
                        <Pencil className="mr-1" /> Edit
                      </Button>
                      <Button
                        onClick={() => handleDeleteClick(labyrinth)}
                        variant="outline"
                        size="sm"
                        className="flex-1 border-2 border-destructive/50 text-destructive hover:bg-destructive/20 hover:border-destructive"
                      >
                        <Trash className="mr-1" /> Delete
                      </Button>
                    </div>
                    <div className="mt-3 text-xs text-foreground/60">
                      Version {labyrinth.version} • Updated {formatDate(labyrinth.updatedAt)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          </TabsContent>
          
          <TabsContent value="badges">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-accent mb-4 drop-shadow-[0_0_10px_rgba(212,164,74,0.4)]">
                Your Badges ({unlockedBadges.size}/{ALL_BADGES.length})
              </h2>
              <p className="text-foreground/70 mb-6">
                Unlock badges by completing challenges and reaching milestones in your cartography journey!
              </p>
            </div>
            
            <BadgeGrid badges={ALL_BADGES} unlockedBadgeIds={unlockedBadges} />
          </TabsContent>
        </Tabs>
      </div>
      
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="border-2 border-destructive/50 bg-card/95 backdrop-blur">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-destructive">Delete Labyrinth</AlertDialogTitle>
            <AlertDialogDescription className="text-foreground/80">
              Are you sure you want to delete "{labyrinthToDelete?.title}"? This action cannot be undone and will remove all associated leaderboard data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-2 border-border">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
