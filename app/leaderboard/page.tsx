'use client'

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Coins,
  Target,
  Crown,
  Medal,
  Minus,
} from "lucide-react"
import { 
  mockCityLeaderboard, 
  mockStateLeaderboard, 
  mockNationalLeaderboard, 
  mockGlobalLeaderboard,
  mockUser,
  mockUserTierRanks,
  formatNumber,
  getTierEmoji,
  getTierColor,
} from "@/lib/mock-data"
import type { LeaderboardTier, LeaderboardEntry } from "@/lib/stores"
import { TIER_LABELS } from "@/lib/stores"

// Reset countdown component
function ResetCountdown({ tier }: { tier: LeaderboardTier }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  
  useEffect(() => {
    const getNextReset = () => {
      const now = new Date()
      if (tier === 'city' || tier === 'state') {
        const daysUntilSunday = (7 - now.getDay()) % 7 || 7
        const nextSunday = new Date(now)
        nextSunday.setDate(now.getDate() + daysUntilSunday)
        nextSunday.setHours(0, 0, 0, 0)
        return nextSunday
      } else {
        const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
        return nextMonth
      }
    }

    const calculateTimeLeft = () => {
      const diff = getNextReset().getTime() - Date.now()
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
      return {
        days: Math.floor(diff / (24 * 60 * 60 * 1000)),
        hours: Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)),
        minutes: Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)),
        seconds: Math.floor((diff % (60 * 1000)) / 1000),
      }
    }

    setTimeLeft(calculateTimeLeft())
    const interval = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [tier])

  return (
    <div className="flex items-center gap-2 text-sm" style={{ color: getTierColor(tier) }}>
      <Clock className="w-4 h-4" />
      <span className="font-medium">
        Resets in {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
      </span>
    </div>
  )
}

export default function LeaderboardPage() {
  const [activeTier, setActiveTier] = useState<LeaderboardTier>('city')
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'alltime'>('week')

  const getLeaderboardData = (tier: LeaderboardTier): LeaderboardEntry[] => {
    switch (tier) {
      case 'city': return mockCityLeaderboard
      case 'state': return mockStateLeaderboard
      case 'national': return mockNationalLeaderboard
      case 'global': return mockGlobalLeaderboard
      default: return mockCityLeaderboard
    }
  }

  const leaderboard = getLeaderboardData(activeTier)
  const topThree = leaderboard.slice(0, 3)
  const restOfLeaderboard = leaderboard.slice(3)
  
  const currentUserRank = mockUserTierRanks.find(r => r.tier === activeTier)
  const currentUserEntry = leaderboard.find(e => e.isCurrentUser)
  
  const userRankIndex = leaderboard.findIndex(e => e.isCurrentUser)
  const nextPerson = userRankIndex > 0 ? leaderboard[userRankIndex - 1] : null
  const gapToNext = nextPerson && currentUserEntry ? nextPerson.score - currentUserEntry.score : 0

  const getTierLabel = (tier: LeaderboardTier) => {
    switch (tier) {
      case 'city': return mockUser.city
      case 'state': return mockUser.state
      case 'national': return 'India'
      case 'global': return 'Global'
    }
  }

  const getPercentileColor = (percentile: number) => {
    if (percentile <= 10) return 'text-accent bg-accent/20'
    if (percentile <= 25) return 'text-warning bg-warning/20'
    return 'text-muted-foreground bg-muted'
  }

  const getRankChangeIcon = (current: number, previous: number) => {
    const diff = previous - current
    if (diff > 0) return <TrendingUp className="w-4 h-4 text-accent" />
    if (diff < 0) return <TrendingDown className="w-4 h-4 text-destructive" />
    return <Minus className="w-4 h-4 text-muted-foreground" />
  }

  const getRankChange = (current: number, previous: number) => {
    const diff = previous - current
    if (diff > 0) return <span className="text-accent text-sm font-medium">+{diff}</span>
    if (diff < 0) return <span className="text-destructive text-sm font-medium">{diff}</span>
    return <span className="text-muted-foreground text-sm">-</span>
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
            <ResetCountdown tier={activeTier} />
          </div>

          {/* Tier Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {(['city', 'state', 'national', 'global'] as LeaderboardTier[]).map((tier) => (
              <button
                key={tier}
                onClick={() => setActiveTier(tier)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  activeTier === tier
                    ? 'text-background font-semibold'
                    : 'bg-card text-muted-foreground hover:text-foreground'
                }`}
                style={{
                  backgroundColor: activeTier === tier ? getTierColor(tier) : undefined,
                }}
              >
                <span>{getTierEmoji(tier)}</span>
                <span>{TIER_LABELS[tier]}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Your Position Card */}
        {currentUserRank && currentUserEntry && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="mb-6 border-2" style={{ borderColor: getTierColor(activeTier) + '40' }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-background"
                      style={{ backgroundColor: getTierColor(activeTier) }}
                    >
                      #{currentUserRank.rank}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Your Position</p>
                      <p className="text-sm text-muted-foreground">
                        in {getTierLabel(activeTier)} {getTierEmoji(activeTier)}
                      </p>
                    </div>
                  </div>
                  <Badge className={getPercentileColor(currentUserRank.percentile)}>
                    Top {currentUserRank.percentile}%
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm mb-3">
                  <span className="text-muted-foreground">
                    {formatNumber(currentUserEntry.weeklySteps)} steps this week
                  </span>
                  <div className="flex items-center gap-1">
                    {getRankChangeIcon(currentUserRank.rank, currentUserRank.previousRank)}
                    <span className={currentUserRank.rank < currentUserRank.previousRank ? 'text-accent' : currentUserRank.rank > currentUserRank.previousRank ? 'text-destructive' : 'text-muted-foreground'}>
                      {Math.abs(currentUserRank.previousRank - currentUserRank.rank)} from yesterday
                    </span>
                  </div>
                </div>

                {nextPerson && gapToNext > 0 && (
                  <div className="p-3 rounded-lg bg-muted/50 border border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <Target className="w-4 h-4 text-accent" />
                      <span className="text-foreground">
                        You need <span className="font-bold text-accent">{formatNumber(gapToNext)} more steps</span> to overtake{' '}
                        <span className="font-medium">@{nextPerson.username}</span> and reach #{currentUserRank.rank - 1}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Tier Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card className="mb-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3">Your Tier Progress</h3>
              <div className="flex items-center justify-between gap-2">
                {(['city', 'state', 'national', 'global'] as LeaderboardTier[]).map((tier) => {
                  const tierRank = mockUserTierRanks.find(r => r.tier === tier)
                  const isActive = tier === activeTier
                  return (
                    <button
                      key={tier}
                      onClick={() => setActiveTier(tier)}
                      className={`flex-1 p-3 rounded-lg border transition-all ${
                        isActive ? 'border-2' : 'border-border hover:border-muted-foreground'
                      }`}
                      style={{
                        borderColor: isActive ? getTierColor(tier) : undefined,
                        backgroundColor: isActive ? getTierColor(tier) + '10' : undefined,
                      }}
                    >
                      <div className="text-lg mb-1">{getTierEmoji(tier)}</div>
                      <div className="text-xs text-muted-foreground">{TIER_LABELS[tier]}</div>
                      <div className="font-bold text-foreground">#{tierRank?.rank || '-'}</div>
                      <div className="text-xs" style={{ color: getTierColor(tier) }}>
                        Top {tierRank?.percentile || 0}%
                      </div>
                    </button>
                  )
                })}
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Reach Top 3 in {getTierLabel(activeTier)} to qualify for spotlight at the next tier
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Time Filter */}
        <div className="flex gap-2 mb-4">
          {[
            { key: 'week', label: 'This Week' },
            { key: 'month', label: 'This Month' },
            { key: 'alltime', label: 'All Time' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTimeFilter(key as typeof timeFilter)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                timeFilter === key
                  ? 'bg-accent text-background font-medium'
                  : 'bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Podium */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="overflow-hidden">
            <div 
              className="h-2"
              style={{ backgroundColor: getTierColor(activeTier) }}
            />
            <CardContent className="p-6">
              <div className="flex items-end justify-center gap-4">
                {/* 2nd Place */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative mb-2">
                    <Avatar className="w-16 h-16 border-2 border-gray-400">
                      <AvatarImage src={topThree[1]?.avatar} />
                      <AvatarFallback>{topThree[1]?.displayName?.substring(0, 2) ?? '??'}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center text-background font-bold text-sm">
                      2
                    </div>
                  </div>
                  <p className="font-medium text-foreground text-sm text-center max-w-20 truncate">{topThree[1]?.displayName ?? '-'}</p>
                  <p className="text-xs text-muted-foreground">{topThree[1]?.city}</p>
                  <p className="text-accent text-sm font-semibold">{formatNumber(topThree[1]?.weeklySteps ?? 0)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Coins className="w-3 h-3 text-warning" />
                    <span className="text-xs text-warning">+{topThree[1]?.fitCoinsEarnedThisWeek}</span>
                  </div>
                </motion.div>

                {/* 1st Place */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="flex flex-col items-center -mt-4"
                >
                  <Crown className="w-8 h-8 mb-1" style={{ color: getTierColor(activeTier) }} />
                  <div className="relative mb-2">
                    <Avatar className="w-20 h-20 border-2" style={{ borderColor: getTierColor(activeTier) }}>
                      <AvatarImage src={topThree[0]?.avatar} />
                      <AvatarFallback>{topThree[0]?.displayName?.substring(0, 2) ?? '??'}</AvatarFallback>
                    </Avatar>
                    <div 
                      className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-background font-bold text-sm"
                      style={{ backgroundColor: getTierColor(activeTier) }}
                    >
                      1
                    </div>
                  </div>
                  <p className="font-semibold text-foreground text-center max-w-24 truncate">{topThree[0]?.displayName ?? '-'}</p>
                  {topThree[0]?.title && (
                    <Badge 
                      className="text-xs mt-1"
                      style={{ backgroundColor: getTierColor(activeTier) + '20', color: getTierColor(activeTier) }}
                    >
                      {topThree[0].title}
                    </Badge>
                  )}
                  <p className="text-xs text-muted-foreground">{topThree[0]?.city}</p>
                  <p className="text-accent font-bold">{formatNumber(topThree[0]?.weeklySteps ?? 0)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Coins className="w-3 h-3 text-warning" />
                    <span className="text-xs text-warning font-medium">+{topThree[0]?.fitCoinsEarnedThisWeek}</span>
                  </div>
                </motion.div>

                {/* 3rd Place */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative mb-2">
                    <Avatar className="w-14 h-14 border-2 border-amber-600">
                      <AvatarImage src={topThree[2]?.avatar} />
                      <AvatarFallback>{topThree[2]?.displayName?.substring(0, 2) ?? '??'}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center text-background font-bold text-sm">
                      3
                    </div>
                  </div>
                  <p className="font-medium text-foreground text-sm text-center max-w-20 truncate">{topThree[2]?.displayName ?? '-'}</p>
                  <p className="text-xs text-muted-foreground">{topThree[2]?.city}</p>
                  <p className="text-accent text-sm font-semibold">{formatNumber(topThree[2]?.weeklySteps ?? 0)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Coins className="w-3 h-3 text-warning" />
                    <span className="text-xs text-warning">+{topThree[2]?.fitCoinsEarnedThisWeek}</span>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Full Rankings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="font-semibold text-foreground mb-3">Top 100</h3>
          <div className="space-y-2">
            {restOfLeaderboard.map((entry, index) => (
              <motion.div
                key={entry.userId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.03 }}
              >
                <Card className={entry.isCurrentUser ? 'border-accent border-2' : ''}>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 text-center">
                        <span className={`font-bold ${entry.rank <= 10 ? 'text-accent' : 'text-muted-foreground'}`}>
                          {entry.rank}
                        </span>
                      </div>
                      
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={entry.avatar} />
                          <AvatarFallback>{entry.displayName?.substring(0, 2) ?? '??'}</AvatarFallback>
                        </Avatar>
                        {entry.lastActive && new Date().getTime() - entry.lastActive.getTime() < 30 * 60 * 1000 && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-background" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground truncate">{entry.displayName}</p>
                          {entry.title && (
                            <Badge 
                              variant="outline" 
                              className="text-xs shrink-0"
                              style={{ borderColor: getTierColor(entry.titleTier || 'city'), color: getTierColor(entry.titleTier || 'city') }}
                            >
                              {entry.title}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{entry.city}</p>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-foreground">{formatNumber(entry.weeklySteps)}</p>
                        <div className="flex items-center justify-end gap-1">
                          {getRankChange(entry.rank, entry.previousRank)}
                        </div>
                      </div>

                      {entry.rank <= 10 && (
                        <Medal className="w-5 h-5" style={{ color: getTierColor(activeTier) }} />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reward Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <Card className="bg-card/50">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Coins className="w-5 h-5 text-warning" />
                {TIER_LABELS[activeTier]} Rewards
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">#1 {getTierLabel(activeTier)} Champion</span>
                  <span className="text-warning font-medium">
                    +{activeTier === 'city' ? '500' : activeTier === 'state' ? '1,000' : activeTier === 'national' ? '2,500' : '5,000'} FitCoins
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Top 10 Finish</span>
                  <span className="text-warning font-medium">+150 FitCoins</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Champion Badge</span>
                  <span className="text-accent">Unlocked</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
