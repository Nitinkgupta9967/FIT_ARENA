'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Share2, Users, Clock, Coins, RefreshCw, Crown, Info, MessageCircle, Send, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BottomNav } from '@/components/shared/navigation'
import { RankBadge, EntryFeeBadge, LiveBadge } from '@/components/shared/challenge-card'
import { LeaderboardRow } from '@/components/shared/leaderboard-row'
import { CountdownTimer } from '@/components/shared/countdown-timer'
import { mockChallenges, mockCityLeaderboard, formatFitCoins, getExerciseIcon, getScoreUnit } from '@/lib/mock-data'
import Confetti from 'react-confetti'

export default function ChallengeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [hasJoined, setHasJoined] = useState(false)
  const [showTrashTalk, setShowTrashTalk] = useState(false)
  const [trashTalkMessage, setTrashTalkMessage] = useState('')
  
  const challenge = mockChallenges.find(c => c.id === params.id) || mockChallenges[0]
  const isJoined = challenge.userRank !== undefined || hasJoined
  
  const leaderboard = mockCityLeaderboard
  const currentUserEntry = leaderboard.find(e => e.isCurrentUser)

  useEffect(() => {
    if (challenge.userRank !== undefined) {
      setHasJoined(true)
    }
  }, [challenge])

  const handleJoin = () => {
    setShowJoinModal(false)
    setShowConfetti(true)
    setHasJoined(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] pb-32">
      {showConfetti && (
        <Confetti
          width={typeof window !== 'undefined' ? window.innerWidth : 400}
          height={typeof window !== 'undefined' ? window.innerHeight : 800}
          recycle={false}
          numberOfPieces={200}
          colors={['#00E87A', '#FFD700', '#FF6B35', '#4DA6FF']}
        />
      )}

      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#2E2E2E]">
        <div className="flex items-center justify-between px-4 py-3 max-w-4xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="text-white hover:bg-[#1A1A1A]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            {challenge.status === 'live' && <LiveBadge />}
            {challenge.status === 'upcoming' && (
              <Badge variant="outline" className="text-[#FFB800] border-[#FFB800]">UPCOMING</Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-[#1A1A1A]"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <main className="px-4 max-w-4xl mx-auto">
        {/* Challenge Info Card */}
        <Card className="bg-[#1A1A1A] border-[#2E2E2E] mt-4 mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{getExerciseIcon(challenge.exerciseType)}</span>
                <div>
                  <h1 className="text-xl font-bold text-white">{challenge.name}</h1>
                  <p className="text-sm text-[#6B6B6B]">by {challenge.creatorName}</p>
                </div>
              </div>
              <EntryFeeBadge fee={challenge.entryFee} />
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-[#242424] rounded-lg">
                <Coins className="w-5 h-5 text-[#FFD700] mx-auto mb-1" />
                <p className="text-lg font-bold text-[#FFD700]">{formatFitCoins(challenge.fitCoinsReward || 100)}</p>
                <p className="text-xs text-[#6B6B6B]">Win Reward</p>
              </div>
              <div className="text-center p-3 bg-[#242424] rounded-lg">
                <Users className="w-5 h-5 text-[#4DA6FF] mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{challenge.participantCount}</p>
                <p className="text-xs text-[#6B6B6B]">Participants</p>
              </div>
              <div className="text-center p-3 bg-[#242424] rounded-lg">
                <Clock className="w-5 h-5 text-[#FFB800] mx-auto mb-1" />
                <CountdownTimer endTime={challenge.endTime} size="md" />
                <p className="text-xs text-[#6B6B6B]">Time Left</p>
              </div>
            </div>

            {challenge.inviteCode && (
              <div className="flex items-center justify-between p-3 bg-[#242424] rounded-lg">
                <div>
                  <p className="text-xs text-[#6B6B6B]">Invite Code</p>
                  <p className="font-mono font-bold text-white">{challenge.inviteCode}</p>
                </div>
                <Button variant="outline" size="sm" className="border-[#2E2E2E] text-white">
                  Copy
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="leaderboard" className="w-full">
          <TabsList className="bg-[#1A1A1A] border border-[#2E2E2E] p-1 h-auto w-full">
            <TabsTrigger 
              value="leaderboard" 
              className="flex-1 data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0]"
            >
              Leaderboard
            </TabsTrigger>
            <TabsTrigger 
              value="rules" 
              className="flex-1 data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0]"
            >
              Rules
            </TabsTrigger>
            <TabsTrigger 
              value="participants" 
              className="flex-1 data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0]"
            >
              Players
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="flex-1 data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0]"
            >
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leaderboard" className="mt-4">
            <LeaderboardTab 
              leaderboard={leaderboard} 
              scoreUnit={getScoreUnit(challenge.scoringMetric)}
              currentUserEntry={currentUserEntry}
            />
          </TabsContent>

          <TabsContent value="rules" className="mt-4">
            <RulesTab challenge={challenge} />
          </TabsContent>

          <TabsContent value="participants" className="mt-4">
            <ParticipantsTab leaderboard={leaderboard} />
          </TabsContent>

          <TabsContent value="activity" className="mt-4">
            <ActivityTab leaderboard={leaderboard} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Trash Talk Button */}
      <AnimatePresence>
        {isJoined && !showTrashTalk && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-4 bottom-36 w-12 h-12 rounded-full bg-[#FF6B35] flex items-center justify-center shadow-lg"
            onClick={() => setShowTrashTalk(true)}
          >
            <MessageCircle className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Trash Talk Panel */}
      <AnimatePresence>
        {showTrashTalk && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-[#1A1A1A] border-l border-[#2E2E2E] z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-[#2E2E2E]">
              <h3 className="font-semibold text-white">Trash Talk</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowTrashTalk(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              <TrashTalkMessage 
                user="Rohan" 
                avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=rohan"
                message="Catch me if you can! 🏃‍♂️💨" 
              />
              <TrashTalkMessage 
                user="Priya" 
                avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=priya2"
                message="Just warmed up, the real race starts now!" 
              />
              <TrashTalkMessage 
                user="You" 
                avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=you"
                message="See you at the top! 🔥" 
                isCurrentUser
              />
            </div>
            <div className="p-4 border-t border-[#2E2E2E]">
              <div className="flex gap-2">
                <Input 
                  placeholder="Say something..."
                  value={trashTalkMessage}
                  onChange={(e) => setTrashTalkMessage(e.target.value)}
                  className="bg-[#242424] border-[#2E2E2E] text-white"
                />
                <Button size="icon" className="bg-[#00E87A] text-[#0D0D0D]">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-[#0D0D0D]/95 backdrop-blur-lg border-t border-[#2E2E2E] p-4 z-30">
        <div className="max-w-4xl mx-auto">
          {isJoined ? (
            <div className="flex items-center justify-between">
              {currentUserEntry && (
                <div className="flex items-center gap-3">
                  <RankBadge rank={currentUserEntry.rank} size="lg" />
                  <div>
                    <p className="text-sm text-[#6B6B6B]">Your Position</p>
                    <p className="text-white font-medium">
                      {currentUserEntry.rank > 1 
                        ? `${(leaderboard[currentUserEntry.rank - 2]?.score - currentUserEntry.score).toLocaleString()} steps to #${currentUserEntry.rank - 1}`
                        : 'You are leading!'}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex gap-2">
                <Button variant="outline" className="border-[#2E2E2E] text-white gap-1">
                  <RefreshCw className="w-4 h-4" />
                  Sync
                </Button>
                <Button variant="outline" className="border-[#2E2E2E] text-white gap-1">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>
          ) : (
            <Button 
              className="w-full h-12 bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold text-lg"
              onClick={() => setShowJoinModal(true)}
            >
              Join Challenge
            </Button>
          )}
        </div>
      </div>

      {/* Join Modal */}
      <JoinModal 
        challenge={challenge}
        open={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        onJoin={handleJoin}
      />

      <BottomNav />
    </div>
  )
}

function LeaderboardTab({ 
  leaderboard, 
  scoreUnit,
  currentUserEntry 
}: { 
  leaderboard: typeof mockCityLeaderboard
  scoreUnit: string
  currentUserEntry?: typeof mockCityLeaderboard[0]
}) {
  return (
    <div className="space-y-3">
      {/* Prediction Card */}
      {currentUserEntry && (
        <Card className="bg-[#242424] border-[#2E2E2E]">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm">
              <Info className="w-4 h-4 text-[#4DA6FF]" />
              <span className="text-[#A0A0A0]">At current pace: finish</span>
              <span className="text-white font-medium">#{currentUserEntry.rank}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard */}
      {leaderboard.map((entry, index) => {
        const gapToNext = index > 0 ? leaderboard[index - 1].score - entry.score : 0
        return (
          <LeaderboardRow 
            key={entry.userId}
            entry={entry}
            scoreUnit={scoreUnit}
            showGap={entry.isCurrentUser}
            gapToNext={gapToNext}
          />
        )
      })}
    </div>
  )
}

function RulesTab({ challenge }: { challenge: typeof mockChallenges[0] }) {
  const fitCoinsReward = challenge.fitCoinsReward || 100
  const rewardDistribution = [
    { rank: '1st', coins: fitCoinsReward, color: '#FFD700' },
    { rank: '2nd', coins: Math.floor(fitCoinsReward * 0.5), color: '#C0C0C0' },
    { rank: '3rd', coins: Math.floor(fitCoinsReward * 0.25), color: '#CD7F32' },
  ]

  return (
    <div className="space-y-4">
      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardHeader>
          <CardTitle className="text-white text-lg">Challenge Parameters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#6B6B6B]">Exercise Type</p>
              <p className="text-white font-medium capitalize">{challenge.exerciseType}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B6B6B]">Scoring Metric</p>
              <p className="text-white font-medium capitalize">{challenge.scoringMetric}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B6B6B]">Duration</p>
              <p className="text-white font-medium">{challenge.duration} days</p>
            </div>
            <div>
              <p className="text-xs text-[#6B6B6B]">Entry</p>
              <p className="text-[#00E87A] font-medium">Free</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardHeader>
          <CardTitle className="text-white text-lg flex items-center gap-2">
            <Coins className="w-5 h-5 text-[#FFD700]" />
            FitCoins Rewards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            {rewardDistribution.map((reward) => (
              <div 
                key={reward.rank}
                className="flex-1 p-2 rounded-lg flex flex-col items-center"
                style={{ backgroundColor: reward.color + '30' }}
              >
                <span className="text-xs font-medium" style={{ color: reward.color }}>{reward.rank}</span>
                <span className="font-bold" style={{ color: reward.color }}>{reward.coins}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6B6B6B]">
            All participants who complete the challenge earn 25 FitCoins!
          </p>
        </CardContent>
      </Card>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardHeader>
          <CardTitle className="text-white text-lg">Anti-Cheat Policy</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-[#A0A0A0]">
            <li className="flex items-start gap-2">
              <span className="text-[#00E87A]">✓</span>
              All activities verified via connected fitness apps
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00E87A]">✓</span>
              GPS data cross-checked for running/cycling
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00E87A]">✓</span>
              Unrealistic speeds automatically flagged
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00E87A]">✓</span>
              Appeals available within 24 hours
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

function ParticipantsTab({ leaderboard }: { leaderboard: typeof mockCityLeaderboard }) {
  return (
    <div className="space-y-3">
      {leaderboard.map((entry) => (
        <Card key={entry.userId} className="bg-[#1A1A1A] border-[#2E2E2E]">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 border border-[#2E2E2E]">
                  <AvatarImage src={entry.avatar} alt={entry.displayName} />
                  <AvatarFallback className="bg-[#242424] text-white">
                    {entry.displayName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-white font-medium">{entry.displayName}</p>
                  <p className="text-xs text-[#6B6B6B]">@{entry.username}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[#6B6B6B] border-[#2E2E2E]">
                  {entry.fitnessLevel}
                </Badge>
                <Button variant="outline" size="sm" className="border-[#00E87A] text-[#00E87A] h-8">
                  Follow
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function ActivityTab({ leaderboard }: { leaderboard: typeof mockCityLeaderboard }) {
  const activities = [
    { user: leaderboard[0], action: 'ran 8.3 km', time: '2h ago', points: '+340' },
    { user: leaderboard[1], action: 'walked 4,500 steps', time: '3h ago', points: '+180' },
    { user: leaderboard[2], action: 'ran 5.1 km', time: '5h ago', points: '+210' },
  ]

  return (
    <div className="space-y-3">
      {activities.map((activity, index) => (
        <Card key={index} className="bg-[#1A1A1A] border-[#2E2E2E]">
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border border-[#2E2E2E]">
                <AvatarImage src={activity.user.avatar} alt={activity.user.displayName} />
                <AvatarFallback className="bg-[#242424] text-white">
                  {activity.user.displayName[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-white">
                  <span className="font-medium">{activity.user.displayName}</span>
                  {' '}{activity.action}
                </p>
                <p className="text-xs text-[#6B6B6B]">{activity.time}</p>
              </div>
              <Badge className="bg-[#00E87A]/20 text-[#00E87A] border-0">
                {activity.points} steps
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function TrashTalkMessage({ 
  user, 
  avatar, 
  message, 
  isCurrentUser = false 
}: { 
  user: string
  avatar: string
  message: string
  isCurrentUser?: boolean 
}) {
  return (
    <div className={`flex gap-2 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarImage src={avatar} alt={user} />
        <AvatarFallback className="bg-[#242424] text-white text-xs">
          {user[0]}
        </AvatarFallback>
      </Avatar>
      <div className={`max-w-[70%] ${isCurrentUser ? 'text-right' : ''}`}>
        <p className="text-xs text-[#6B6B6B] mb-1">{user}</p>
        <div className={`p-2 rounded-lg text-sm ${
          isCurrentUser 
            ? 'bg-[#00E87A] text-[#0D0D0D]' 
            : 'bg-[#242424] text-white'
        }`}>
          {message}
        </div>
      </div>
    </div>
  )
}

function JoinModal({ 
  challenge, 
  open, 
  onClose, 
  onJoin 
}: { 
  challenge: typeof mockChallenges[0]
  open: boolean
  onClose: () => void
  onJoin: () => void 
}) {
  const fitCoinsReward = challenge.fitCoinsReward || 100

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1A1A1A] border-[#2E2E2E] text-white">
        <DialogHeader>
          <DialogTitle>Join Challenge</DialogTitle>
          <DialogDescription className="text-[#A0A0A0]">
            Confirm your entry to {challenge.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex justify-between p-3 bg-[#242424] rounded-lg">
            <span className="text-[#A0A0A0]">Entry</span>
            <span className="text-[#00E87A] font-medium">Free</span>
          </div>
          <div className="flex justify-between p-3 bg-[#242424] rounded-lg">
            <span className="text-[#A0A0A0]">Win Reward</span>
            <div className="flex items-center gap-1">
              <Coins className="w-4 h-4 text-[#FFD700]" />
              <span className="text-[#FFD700] font-medium">{formatFitCoins(fitCoinsReward)}</span>
            </div>
          </div>
          <div className="flex justify-between p-3 bg-[#242424] rounded-lg">
            <span className="text-[#A0A0A0]">Completion Bonus</span>
            <div className="flex items-center gap-1">
              <Coins className="w-4 h-4 text-[#FFD700]" />
              <span className="text-[#FFD700] font-medium">+25</span>
            </div>
          </div>

          <p className="text-xs text-[#6B6B6B]">
            By joining, you agree to FitRival&apos;s Fair Play policy. Good luck!
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-[#2E2E2E] text-white">
            Cancel
          </Button>
          <Button 
            onClick={onJoin}
            className="bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D]"
          >
            Join Now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
