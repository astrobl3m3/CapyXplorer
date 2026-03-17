import { Card } from '@/components/ui/card'
import { UserCircle } from '@phosphor-icons/react'

export function ProfileView() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl text-primary mb-2">Profile</h1>
        <p className="text-muted-foreground">Your stats and achievements</p>
      </div>
      
      <Card className="p-12 text-center">
        <UserCircle size={64} className="mx-auto mb-4 text-primary" />
        <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
        <p className="text-muted-foreground">
          View your created labyrinths, best runs, and achievements here.
        </p>
      </Card>
    </div>
  )
}
