'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Flame, 
  AlertTriangle, 
  Activity, 
  Trophy, 
  ChevronRight, 
  Coins,
  TrendingUp,
  TrendingDown,
  Crown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TopNav, BottomNav } from '@/components/shared/navigation'
import { ChallengeCard } from '@/components/shared/challenge-card'
import { 
  mockChallenges, 
  mockFriendActivity, 
  formatNumber,
  mockUser,
  mockUserTierRanks,
  getTierEmoji,
  getTierColor,
} from '@/lib/mock-data'
import type { LeaderboardTier } from '@/lib/stores'
import { TIER_LABELS } from '@/lib/stores'

export default function HomePage() {
  const streak = 14
  const streakAtRisk = false
  const todaySteps = 8420
  const weeklyKm = 32.5
  const activeChallenges = 3

  const joinedChallenges = mockChallenges.filter(c => c.userRank !== undefined).slice(0, 3)
  const recommendedChallenges = mockChallenges.filter(c => !c.userRank).slice(0, 4)

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopNav />
      
      <main className="pt-16 px-4 max-w-md mx-auto">
        {/* FitCoins Balance Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 mt-4"
        >
          <Link href="/coins">
            <Card className="bg-gradient-to-r from-warning/20 to-warning/5 border-warning/30 hover:border-warning/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
                      <Coins className="w-5 h-5 text-warning" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">FitCoins Balance</p>
                      <p className="text-xl font-bold text-foreground">{formatNumber(mockUser.fitCoinsBalance)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-accent text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+180 this week</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>

        {/* Streak Banner */}
        <StreakBanner streak={streak} atRisk={streakAtRisk} />

        {/* Your Standing Card - NEW */}
        <YourStandingCard />

        {/* Active Challenges */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Your Active Challenges</h2>
            <Link href="/challenges?tab=my">
              <Button variant="ghost" size="sm" className="text-accent hover:text-accent hover:bg-accent/10 gap-1 h-8 px-2">
                See All <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar -mx-4 px-4">
            {joinedChallenges.map((challenge) => (
              <ChallengeCard 
                key={challenge.id} 
                challenge={challenge} 
                variant="compact" 
                showJoinButton={false}
              />
            ))}
          </div>
        </section>

        {/* Friend Activity Feed */}
        <FriendActivitySection />

        {/* Recommended Challenges */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Recommended For You</h2>
          </div>
          
          <Tabs defaultValue="for-you" className="w-full">
            <TabsList className="bg-card border border-border p-1 h-auto mb-4">
              <TabsTrigger 
                value="for-you" 
                className="data-[state=active]:bg-accent data-[state=active]:text-background text-muted-foreground px-4 py-1.5"
              >
                For You
              </TabsTrigger>
              <TabsTrigger 
                value="friends" 
                className="data-[state=active]:bg-accent data-[state=active]:text-background text-muted-foreground px-4 py-1.5"
              >
                Friends Joined
              </TabsTrigger>
              <TabsTrigger 
                value="trending" 
                className="data-[state=active]:bg-accent data-[state=active]:text-background text-muted-foreground px-4 py-1.5"
              >
                Trending
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="for-you" className="space-y-3 mt-0">
              {recommendedChallenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} variant="full" />
              ))}
            </TabsContent>
            <TabsContent value="friends" className="space-y-3 mt-0">
              {recommendedChallenges.slice(0, 2).map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} variant="full" />
              ))}
            </TabsContent>
            <TabsContent value="trending" className="space-y-3 mt-0">
              {recommendedChallenges.slice(1, 4).map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} variant="full" />
              ))}
            </TabsContent>
          </Tabs>
        </section>

        {/* Quick Stats */}
        <QuickStatsStrip 
          todaySteps={todaySteps}
          weeklyKm={weeklyKm}
          activeChallenges={activeChallenges}
          fitCoinsEarned={mockUser.lifetimeFitCoins}
        />
      </main>

      <BottomNav />
    </div>
  )
}

function YourStandingCard() {
  const tiers: LeaderboardTier[] = ['city', 'state', 'national']
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-warning" />
              <h3 className="font-semibold text-foreground">Your Standing</h3>
            </div>
            <Link href="/leaderboard">
              <Button variant="ghost" size="sm" className="text-accent hover:text-accent hover:bg-accent/10 h-7 px-2 text-xs">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {tiers.map((tier) => {
              const tierRank = mockUserTierRanks.find(r => r.tier === tier)
              const isUp = tierRank && tierRank.rank < tierRank.previousRank
              const isDown = tierRank && tierRank.rank > tierRank.previousRank
              const diff = tierRank ? Math.abs(tierRank.previousRank - tierRank.rank) : 0
              
              return (
                <Link key={tier} href={`/leaderboard?tier=${tier}`}>
                  <div 
                    className="p-3 rounded-lg border border-border hover:border-muted-foreground transition-colors text-center"
                    style={{ backgroundColor: getTierColor(tier) + '10' }}
                  >
                    <div className="text-lg mb-1">{getTierEmoji(tier)}</div>
                    <div className="text-xs text-muted-foreground mb-1">
                      {tier === 'city' ? mockUser.city : tier === 'state' ? mockUser.state : 'India'}
                    </div>
                    <div className="font-bold text-foreground">#{tierRank?.rank || '-'}</div>
                    {tierRank && diff > 0 && (
                      <div className={`flex items-center justify-center gap-0.5 text-xs ${isUp ? 'text-accent' : 'text-destructive'}`}>
                        {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>{diff}</span>
                      </div>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
          
          {mockUser.currentTitle && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-center gap-2">
                <Badge 
                  style={{ 
                    backgroundColor: getTierColor(mockUser.titleTier || 'state') + '20',
                    color: getTierColor(mockUser.titleTier || 'state'),
                  }}
                >
                  {getTierEmoji(mockUser.titleTier || 'state')} {mockUser.currentTitle}
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

function StreakBanner({ streak, atRisk }: { streak: number; atRisk: boolean }) {
  const nextMilestone = Math.ceil(streak / 30) * 30
  const milestoneReward = nextMilestone === 7 || nextMilestone === 14 || nextMilestone === 30 ? 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Card className={`${atRisk ? 'bg-destructive/10 border-destructive/30' : 'bg-card border-border'}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className={`w-12 h-12 rounded-full flex items-center justify-center ${atRisk ? 'bg-destructive/20' : 'bg-secondary/20'}`}
                animate={atRisk ? {} : { scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Flame className={`w-6 h-6 ${atRisk ? 'text-destructive animate-pulse' : 'text-secondary'}`} />
              </motion.div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-foreground">Day {streak} Streak</span>
                  {atRisk && (
                    <Badge className="bg-destructive/20 text-destructive border-0 gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      At Risk
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {nextMilestone - streak} days to {nextMilestone}-day badge
                  {milestoneReward > 0 && (
                    <span className="text-warning ml-1">(+{milestoneReward} FitCoins)</span>
                  )}
                </p>
              </div>
            </div>
          </div>
          
          {/* Progress dots */}
          <div className="flex gap-1 mt-3">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < (streak % 30) || (streak % 30 === 0 && streak > 0 && i < 30)
                    ? 'bg-secondary'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function FriendActivitySection() {
  const activeFriends = mockFriendActivity.filter(f => f.active)
  const inactiveFriends = mockFriendActivity.filter(f => !f.active)

  return (
    <section className="mb-6">
      <h2 className="font-semibold text-foreground mb-3">Friend Activity</h2>
      
      {/* Story-style avatars */}
      <div className="flex gap-3 mb-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
        {[...activeFriends, ...inactiveFriends].map((friend) => (
          <div key={friend.id} className="flex flex-col items-center gap-1 shrink-0">
            <div className={`p-0.5 rounded-full ${friend.active ? 'bg-gradient-to-br from-accent to-accent/50' : 'bg-muted'}`}>
              <Avatar className="w-14 h-14 border-2 border-background">
                <AvatarImage src={friend.avatar} alt={friend.userName} />
                <AvatarFallback className="bg-card text-foreground">
                  {friend.userName[0]}
                </AvatarFallback>
              </Avatar>
            </div>
            <span className="text-xs text-muted-foreground">{friend.userName}</span>
          </div>
        ))}
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-14 h-14 rounded-full bg-card border border-dashed border-border flex items-center justify-center">
            <span className="text-xl text-muted-foreground">+</span>
          </div>
          <span className="text-xs text-muted-foreground">Invite</span>
        </div>
      </div>

      {/* Activity feed */}
      <div className="space-y-3">
        {mockFriendActivity.slice(0, 2).map((activity) => (
          <FriendActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </section>
  )
}

function FriendActivityCard({ activity }: { activity: typeof mockFriendActivity[0] }) {
  const timeAgo = getTimeAgo(activity.timestamp)
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="bg-card border-border">
        <CardContent className="p-3">
          <div className="flex gap-3">
            <Avatar className="w-10 h-10 border border-accent">
              <AvatarImage src={activity.avatar} alt={activity.userName} />
              <AvatarFallback className="bg-card text-foreground">
                {activity.userName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm text-foreground">
                <span className="font-medium">{activity.userName}</span>
                {' '}{activity.action} and moved to{' '}
                <span className="text-accent font-medium">#{activity.newRank}</span>
                {' '}in {activity.challengeName}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">{timeAgo}</span>
                <div className="flex gap-1">
                  {['fire', 'bolt', 'muscle'].map((reaction) => (
                    <Button
                      key={reaction}
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-lg hover:bg-muted"
                    >
                      {reaction === 'fire' && '🔥'}
                      {reaction === 'bolt' && '⚡'}
                      {reaction === 'muscle' && '💪'}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function QuickStatsStrip({
  todaySteps,
  weeklyKm,
  activeChallenges,
  fitCoinsEarned,
}: {
  todaySteps: number
  weeklyKm: number
  activeChallenges: number
  fitCoinsEarned: number
}) {
  const stats = [
    { icon: Activity, label: "Today", value: formatNumber(todaySteps), color: 'var(--accent)' },
    { icon: Activity, label: "This Week", value: `${weeklyKm} km`, color: '#4DA6FF' },
    { icon: Trophy, label: "Active", value: activeChallenges.toString(), color: '#FFD700' },
    { icon: Coins, label: "FitCoins", value: formatNumber(fitCoinsEarned), color: 'var(--warning)' },
  ]

  return (
    <section className="mb-6">
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="grid grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 mx-auto mb-1" style={{ color: stat.color }} />
                <p className="font-bold text-foreground text-sm">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

function getTimeAgo(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / (60 * 1000))
  const hours = Math.floor(diff / (60 * 60 * 1000))
  
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
