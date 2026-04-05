'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, Users, Trophy, Coins } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { getTimeRemaining, getExerciseIcon, getScoreUnit, formatFitCoins } from '@/lib/mock-data'
import type { Challenge } from '@/lib/stores'
import { useEffect, useState } from 'react'

interface ChallengeCardProps {
  challenge: Challenge
  variant?: 'full' | 'compact' | 'mini'
  showJoinButton?: boolean
}

export function ChallengeCard({ challenge, variant = 'full', showJoinButton = true }: ChallengeCardProps) {
  const [timeRemaining, setTimeRemaining] = useState<string>('')
  const [isLast24Hours, setIsLast24Hours] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      setTimeRemaining(getTimeRemaining(challenge.endTime))
      setIsLast24Hours(challenge.endTime.getTime() - Date.now() < 24 * 60 * 60 * 1000)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [challenge.endTime])

  const displayTime = mounted ? timeRemaining : '--:--'

  if (variant === 'mini') {
    return (
      <Link href={`/challenge/${challenge.id}`}>
        <Card className="bg-[#1A1A1A] border-[#2E2E2E] hover:border-[#00E87A]/50 transition-colors">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getExerciseIcon(challenge.exerciseType)}</span>
                <span className="text-sm font-medium text-white">{challenge.name}</span>
              </div>
              {challenge.userRank && (
                <RankBadge rank={challenge.userRank} size="sm" />
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/challenge/${challenge.id}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card className="bg-[#1A1A1A] border-[#2E2E2E] hover:border-[#00E87A]/50 transition-all min-w-[280px]">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getExerciseIcon(challenge.exerciseType)}</span>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{challenge.name}</h3>
                    {challenge.status === 'live' && (
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#FF4444] animate-live-pulse" />
                        <span className="text-xs text-[#FF4444]">LIVE</span>
                      </div>
                    )}
                  </div>
                </div>
                {challenge.userRank && (
                  <RankBadge rank={challenge.userRank} />
                )}
              </div>
              
              {challenge.userRank && challenge.userScore !== undefined && challenge.leaderScore !== undefined && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#A0A0A0]">Your progress</span>
                    <span className="text-white">{challenge.userScore.toLocaleString()} {getScoreUnit(challenge.scoringMetric)}</span>
                  </div>
                  <Progress 
                    value={(challenge.userScore / challenge.leaderScore) * 100} 
                    className="h-2 bg-[#2E2E2E]"
                  />
                  {challenge.userRank > 1 && (
                    <p className="text-xs mt-1 text-[#FF6B35]">
                      {(challenge.leaderScore - challenge.userScore).toLocaleString()} {getScoreUnit(challenge.scoringMetric)} behind leader
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Coins className="w-4 h-4 text-[#FFD700]" />
                  <span className="font-bold text-[#FFD700]">{formatFitCoins(challenge.fitCoinsReward || 100)}</span>
                </div>
                <div className={`text-xs flex items-center gap-1 ${isLast24Hours ? 'text-[#FF4444]' : 'text-[#A0A0A0]'}`}>
                  <Clock className="w-3 h-3" />
                  <span className={isLast24Hours ? 'font-mono' : ''}>{displayTime}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </Link>
    )
  }

  // Full variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
    >
      <Card className="bg-[#1A1A1A] border-[#2E2E2E] hover:border-[#00E87A]/30 transition-all">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getExerciseIcon(challenge.exerciseType)}</span>
              <div>
                <h3 className="font-semibold text-white">{challenge.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {challenge.status === 'live' && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FF4444] animate-live-pulse" />
                      <span className="text-xs text-[#FF4444]">LIVE</span>
                    </div>
                  )}
                  {challenge.status === 'upcoming' && (
                    <Badge variant="outline" className="text-[#FFB800] border-[#FFB800]">UPCOMING</Badge>
                  )}
                  <span className="text-xs text-[#6B6B6B]">by {challenge.creatorName}</span>
                </div>
              </div>
            </div>
            <EntryFeeBadge fee={challenge.entryFee} />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-[#6B6B6B] mb-1">Win Reward</p>
              <div className="flex items-center gap-1">
                <Coins className="w-4 h-4 text-[#FFD700]" />
                <span className="font-bold text-[#FFD700]">{formatFitCoins(challenge.fitCoinsReward || 100)}</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#6B6B6B] mb-1">Participants</p>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-[#A0A0A0]" />
                <span className="text-white">{challenge.participantCount}/{challenge.maxParticipants}</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#6B6B6B] mb-1">Time Left</p>
              <div className={`flex items-center gap-1 ${isLast24Hours ? 'text-[#FF4444]' : 'text-white'}`}>
                <Clock className="w-4 h-4" />
                <span className={isLast24Hours ? 'font-mono' : ''}>{displayTime}</span>
              </div>
            </div>
          </div>

          <Progress 
            value={(challenge.participantCount / challenge.maxParticipants) * 100} 
            className="h-1.5 bg-[#2E2E2E] mb-4"
          />

          {showJoinButton && (
            <Link href={`/challenge/${challenge.id}`}>
              <Button className="w-full bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold">
                Join Challenge
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function RankBadge({ rank, size = 'md' }: { rank: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  }

  if (rank === 1) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center font-bold text-[#0D0D0D]`}>
        <span>1</span>
      </div>
    )
  }
  if (rank === 2) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[#C0C0C0] to-[#808080] flex items-center justify-center font-bold text-[#0D0D0D]`}>
        <span>2</span>
      </div>
    )
  }
  if (rank === 3) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[#CD7F32] to-[#8B4513] flex items-center justify-center font-bold text-[#0D0D0D]`}>
        <span>3</span>
      </div>
    )
  }
  return (
    <div className={`${sizeClasses[size]} rounded-full bg-[#2E2E2E] flex items-center justify-center font-bold text-white`}>
      <span>#{rank}</span>
    </div>
  )
}

export function EntryFeeBadge({ fee }: { fee: number }) {
  // All challenges are now free - no real money required
  return (
    <Badge className="bg-[#00E87A]/20 text-[#00E87A] border-0">
      FREE
    </Badge>
  )
}

export function LiveBadge() {
  return (
    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF4444]/20">
      <span className="w-2 h-2 rounded-full bg-[#FF4444] animate-live-pulse" />
      <span className="text-xs font-medium text-[#FF4444]">LIVE</span>
    </div>
  )
}
