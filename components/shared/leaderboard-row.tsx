'use client'

import { motion } from 'framer-motion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus, Crown } from 'lucide-react'
import { RankBadge } from './challenge-card'
import type { LeaderboardEntry } from '@/lib/stores'
import { formatNumber } from '@/lib/mock-data'

interface LeaderboardRowProps {
  entry: LeaderboardEntry
  scoreUnit?: string
  showGap?: boolean
  gapToNext?: number
  isSticky?: boolean
}

export function LeaderboardRow({ entry, scoreUnit = 'steps', showGap = false, gapToNext = 0, isSticky = false }: LeaderboardRowProps) {
  const rankChange = entry.previousRank - entry.rank
  const isActive = Date.now() - entry.lastActive.getTime() < 24 * 60 * 60 * 1000
  const isRecentlyActive = Date.now() - entry.lastActive.getTime() < 48 * 60 * 60 * 1000
  
  const getStatusDot = () => {
    if (isActive) return 'bg-[#00E87A]'
    if (isRecentlyActive) return 'bg-[#FFB800]'
    return 'bg-[#6B6B6B]'
  }

  return (
    <motion.div
      layout
      layoutId={entry.userId}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`
        flex items-center gap-3 p-3 rounded-lg transition-all
        ${entry.rank === 1 ? 'bg-gradient-to-r from-[#FFD700]/20 to-transparent border border-[#FFD700]/30' : 'bg-[#1A1A1A] hover:bg-[#242424]'}
        ${entry.isCurrentUser ? 'border-2 border-[#00E87A]' : 'border border-[#2E2E2E]'}
        ${isSticky ? 'sticky bottom-0 z-10 shadow-lg' : ''}
      `}
    >
      {/* Rank */}
      <div className="flex-shrink-0 w-10">
        {entry.rank === 1 ? (
          <div className="relative">
            <RankBadge rank={1} size="md" />
            <Crown className="absolute -top-2 -right-1 w-4 h-4 text-[#FFD700]" />
          </div>
        ) : (
          <RankBadge rank={entry.rank} size="md" />
        )}
      </div>

      {/* Avatar with status dot */}
      <div className="relative flex-shrink-0">
        <Avatar className="w-10 h-10 border-2 border-[#2E2E2E]">
          <AvatarImage src={entry.avatar} alt={entry.displayName} />
          <AvatarFallback className="bg-[#242424] text-white">
            {entry.displayName.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ${getStatusDot()} border-2 border-[#1A1A1A]`} />
      </div>

      {/* Name and fitness level */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`font-medium truncate ${entry.isCurrentUser ? 'text-[#00E87A]' : 'text-white'}`}>
            {entry.isCurrentUser ? 'You' : entry.displayName}
          </span>
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-[#2E2E2E] text-[#6B6B6B]">
            {entry.fitnessLevel}
          </Badge>
        </div>
        {showGap && gapToNext > 0 && entry.rank > 1 && (
          <p className="text-xs text-[#FF6B35]">
            {formatNumber(gapToNext)} {scoreUnit} to #{entry.rank - 1}
          </p>
        )}
      </div>

      {/* Score */}
      <div className="flex-shrink-0 text-right">
        <p className="font-bold text-white">{formatNumber(entry.score)}</p>
        <p className="text-xs text-[#6B6B6B]">{scoreUnit}</p>
      </div>

      {/* Rank change indicator */}
      <div className="flex-shrink-0 w-8">
        {rankChange > 0 && (
          <motion.div 
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-0.5 text-[#00E87A]"
          >
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-bold">+{rankChange}</span>
          </motion.div>
        )}
        {rankChange < 0 && (
          <motion.div 
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-0.5 text-[#FF6B35]"
          >
            <TrendingDown className="w-4 h-4" />
            <span className="text-xs font-bold">{rankChange}</span>
          </motion.div>
        )}
        {rankChange === 0 && (
          <div className="flex items-center justify-center text-[#6B6B6B]">
            <Minus className="w-4 h-4" />
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function LeaderboardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-[#1A1A1A] border border-[#2E2E2E] animate-pulse">
      <div className="w-10 h-10 rounded-full bg-[#2E2E2E]" />
      <div className="w-10 h-10 rounded-full bg-[#2E2E2E]" />
      <div className="flex-1">
        <div className="h-4 w-24 bg-[#2E2E2E] rounded mb-2" />
        <div className="h-3 w-16 bg-[#2E2E2E] rounded" />
      </div>
      <div className="text-right">
        <div className="h-4 w-16 bg-[#2E2E2E] rounded mb-1" />
        <div className="h-3 w-10 bg-[#2E2E2E] rounded" />
      </div>
    </div>
  )
}
