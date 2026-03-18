import { Card } from '@/components/ui/card'
import { UserCircle, Flame } from '@phosphor-icons/react'
import { capybaraExplorer } from '@/lib/assets'

export function ProfileView() {
  return (
    <div className="min-h-screen dungeon-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-accent mb-2 drop-shadow-[0_0_15px_rgba(212,164,74,0.5)]">Profile</h1>
          <p className="text-foreground/80">Your stats and achievements</p>
        </div>
        
        <Card className="p-12 text-center border-2 border-accent/30 bg-card/90 backdrop-blur stone-texture">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 rounded-xl overflow-hidden border-4 border-accent/50 shadow-[0_0_20px_rgba(212,164,74,0.4)]">
              <img 
                src={capybaraExplorer}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <Flame size={32} className="absolute -top-3 -right-3 text-accent animate-pulse drop-shadow-[0_0_20px_rgba(212,164,74,0.8)]" weight="fill" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-accent">Coming Soon</h2>
          <p className="text-foreground/70">
            View your created labyrinths, best runs, and achievements here.
          </p>
        </Card>
      </div>
    </div>
  )
}
