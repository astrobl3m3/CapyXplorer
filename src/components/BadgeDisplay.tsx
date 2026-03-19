import { Badge, BADGE_RARITY_COLORS, formatBadgeRarity } from '@/lib/badges'
import { Card } from '@/components/ui/card'
import { Badge as BadgeUI } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Sparkle } from '@phosphor-icons/react'

interface BadgeCardProps {
  badge: Badge
  unlocked: boolean
  showAnimation?: boolean
}

export function BadgeCard({ badge, unlocked, showAnimation = false }: BadgeCardProps) {
  return (
    <motion.div
      initial={showAnimation ? { scale: 0, rotate: -180 } : false}
      animate={showAnimation ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Card 
        className={`p-4 relative overflow-hidden transition-all ${
          unlocked 
            ? 'bg-card hover:scale-105 cursor-pointer' 
            : 'bg-muted/30 opacity-60'
        }`}
        style={{
          borderColor: unlocked ? BADGE_RARITY_COLORS[badge.rarity] : undefined,
          borderWidth: unlocked ? '2px' : '1px'
        }}
      >
        {unlocked && (
          <div 
            className="absolute top-0 right-0 w-24 h-24 opacity-10"
            style={{
              background: `radial-gradient(circle, ${BADGE_RARITY_COLORS[badge.rarity]} 0%, transparent 70%)`
            }}
          />
        )}
        
        <div className="flex flex-col items-center gap-3 relative z-10">
          <div className={`text-5xl ${!unlocked && 'grayscale'}`}>
            {badge.icon}
          </div>
          
          <div className="text-center space-y-2 w-full">
            <div className="flex items-center justify-center gap-2">
              <h3 className={`font-['Press_Start_2P'] text-xs ${unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                {badge.name}
              </h3>
              {unlocked && badge.rarity !== 'common' && (
                <Sparkle 
                  weight="fill" 
                  size={16}
                  style={{ color: BADGE_RARITY_COLORS[badge.rarity] }}
                />
              )}
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              {badge.description}
            </p>
            
            <BadgeUI 
              variant="outline"
              style={{
                borderColor: unlocked ? BADGE_RARITY_COLORS[badge.rarity] : undefined,
                color: unlocked ? BADGE_RARITY_COLORS[badge.rarity] : undefined
              }}
              className="text-xs"
            >
              {formatBadgeRarity(badge.rarity)}
            </BadgeUI>
          </div>
          
          {!unlocked && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-lg">
              <span className="text-2xl">🔒</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

interface BadgeGridProps {
  badges: Badge[]
  unlockedBadgeIds: Set<string>
}

export function BadgeGrid({ badges, unlockedBadgeIds }: BadgeGridProps) {
  const sortedBadges = [...badges].sort((a, b) => {
    const rarityOrder = { common: 0, rare: 1, epic: 2, legendary: 3 }
    const aUnlocked = unlockedBadgeIds.has(a.id)
    const bUnlocked = unlockedBadgeIds.has(b.id)
    
    if (aUnlocked !== bUnlocked) return bUnlocked ? 1 : -1
    
    return rarityOrder[b.rarity] - rarityOrder[a.rarity]
  })
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {sortedBadges.map(badge => (
        <BadgeCard
          key={badge.id}
          badge={badge}
          unlocked={unlockedBadgeIds.has(badge.id)}
        />
      ))}
    </div>
  )
}

interface BadgeUnlockNotificationProps {
  badge: Badge
  onClose: () => void
}

export function BadgeUnlockNotification({ badge, onClose }: BadgeUnlockNotificationProps) {
  return (
    <motion.div
      initial={{ scale: 0, y: 50, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ scale: 0, y: -50, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <Card 
        className="p-6 max-w-sm relative overflow-hidden stone-texture"
        style={{
          borderColor: BADGE_RARITY_COLORS[badge.rarity],
          borderWidth: '3px',
          boxShadow: `0 0 30px ${BADGE_RARITY_COLORS[badge.rarity]}40`
        }}
        onClick={onClose}
      >
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `radial-gradient(circle at center, ${BADGE_RARITY_COLORS[badge.rarity]} 0%, transparent 70%)`
          }}
        />
        
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="flex items-center gap-2">
            <Sparkle 
              weight="fill" 
              size={24}
              style={{ color: BADGE_RARITY_COLORS[badge.rarity] }}
              className="animate-pulse"
            />
            <span className="font-['Press_Start_2P'] text-xs text-accent">
              BADGE UNLOCKED!
            </span>
            <Sparkle 
              weight="fill" 
              size={24}
              style={{ color: BADGE_RARITY_COLORS[badge.rarity] }}
              className="animate-pulse"
            />
          </div>
          
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 0.6,
              repeat: 2,
              ease: 'easeInOut'
            }}
            className="text-6xl"
          >
            {badge.icon}
          </motion.div>
          
          <div className="text-center space-y-2">
            <h3 className="font-['Press_Start_2P'] text-sm text-foreground">
              {badge.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {badge.description}
            </p>
            <BadgeUI 
              style={{
                borderColor: BADGE_RARITY_COLORS[badge.rarity],
                color: BADGE_RARITY_COLORS[badge.rarity]
              }}
            >
              {formatBadgeRarity(badge.rarity)}
            </BadgeUI>
          </div>
          
          <p className="text-xs text-muted-foreground">
            Click to dismiss
          </p>
        </div>
      </Card>
    </motion.div>
  )
}
