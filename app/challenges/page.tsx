'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Grid, List, Clock, TrendingUp, Sparkles, Users, Plus, Coins } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TopNav, BottomNav } from '@/components/shared/navigation'
import { ChallengeCard, LiveBadge } from '@/components/shared/challenge-card'
import { mockChallenges, formatFitCoins } from '@/lib/mock-data'

export default function ChallengesPage() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState({
    exerciseType: 'all',
    duration: 'all',
    sort: 'trending',
  })

  const filterOptions = {
    exerciseType: [
      { value: 'all', label: 'All Types' },
      { value: 'running', label: '🏃 Running' },
      { value: 'walking', label: '🚶 Walking' },
      { value: 'steps', label: '👟 Steps' },
      { value: 'cycling', label: '🚴 Cycling' },
    ],
    duration: [
      { value: 'all', label: 'All' },
      { value: '1', label: '1 Day' },
      { value: '3', label: '3 Days' },
      { value: '7', label: '1 Week' },
      { value: '30', label: '1 Month' },
    ],
    sort: [
      { value: 'trending', label: 'Trending', icon: TrendingUp },
      { value: 'ending', label: 'Ending Soon', icon: Clock },
      { value: 'prize', label: 'Biggest Prize', icon: Sparkles },
      { value: 'new', label: 'Newest', icon: Clock },
    ],
  }

  const myChallenges = mockChallenges.filter(c => c.userRank !== undefined)
  const allChallenges = mockChallenges
  const flashChallenges = mockChallenges.filter(c => 
    c.status === 'live' && 
    c.endTime.getTime() - Date.now() < 24 * 60 * 60 * 1000
  )

  const featuredChallenge = mockChallenges.find(c => c.id === '2')

  return (
    <div className="min-h-screen bg-[#0D0D0D] pb-20">
      <TopNav walletBalance={2840} unreadNotifications={3} />
      
      <main className="pt-16 px-4 max-w-4xl mx-auto">
        {/* Search & Create */}
        <div className="flex gap-2 mt-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B6B]" />
            <Input
              placeholder="Search challenges..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#1A1A1A] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
            />
          </div>
          <Link href="/create">
            <Button className="bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] gap-1">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Create</span>
            </Button>
          </Link>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="discover" className="w-full">
          <TabsList className="bg-[#1A1A1A] border border-[#2E2E2E] p-1 h-auto mb-4 w-full justify-start">
            <TabsTrigger 
              value="discover" 
              className="data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0] flex-1 sm:flex-none"
            >
              Discover
            </TabsTrigger>
            <TabsTrigger 
              value="my" 
              className="data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0] flex-1 sm:flex-none"
            >
              My Challenges
            </TabsTrigger>
            <TabsTrigger 
              value="friends" 
              className="data-[state=active]:bg-[#00E87A] data-[state=active]:text-[#0D0D0D] text-[#A0A0A0] flex-1 sm:flex-none"
            >
              Friends
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="mt-0">
            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4">
              {filterOptions.exerciseType.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  size="sm"
                  className={`flex-shrink-0 ${
                    selectedFilters.exerciseType === option.value
                      ? 'bg-[#00E87A]/20 border-[#00E87A] text-[#00E87A]'
                      : 'border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50'
                  }`}
                  onClick={() => setSelectedFilters(f => ({ ...f, exerciseType: option.value }))}
                >
                  {option.label}
                </Button>
              ))}
            </div>

            {/* Sort & View Toggle */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                {filterOptions.sort.map((option) => (
                  <Button
                    key={option.value}
                    variant="ghost"
                    size="sm"
                    className={`gap-1 ${
                      selectedFilters.sort === option.value
                        ? 'text-[#00E87A]'
                        : 'text-[#6B6B6B] hover:text-white'
                    }`}
                    onClick={() => setSelectedFilters(f => ({ ...f, sort: option.value }))}
                  >
                    <option.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{option.label}</span>
                  </Button>
                ))}
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className={viewMode === 'list' ? 'text-[#00E87A]' : 'text-[#6B6B6B]'}
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={viewMode === 'grid' ? 'text-[#00E87A]' : 'text-[#6B6B6B]'}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Featured Banner */}
            {featuredChallenge && (
              <FeaturedBanner challenge={featuredChallenge} />
            )}

            {/* Flash Challenges */}
            {flashChallenges.length > 0 && (
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-[#FF6B35]" />
                  <h2 className="font-semibold text-white">Ending in 24h</h2>
                </div>
                <div className="flex gap-3 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2">
                  {flashChallenges.map((challenge) => (
                    <div key={challenge.id} className="min-w-[280px]">
                      <ChallengeCard challenge={challenge} variant="compact" />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* All Challenges */}
            <section>
              <h2 className="font-semibold text-white mb-3">All Challenges</h2>
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-4'}>
                {allChallenges.map((challenge) => (
                  <ChallengeCard 
                    key={challenge.id} 
                    challenge={challenge} 
                    variant="full"
                  />
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="my" className="mt-0">
            {myChallenges.length === 0 ? (
              <EmptyState 
                title="No Active Challenges"
                description="Join a challenge to start competing!"
                action={
                  <Link href="/challenges">
                    <Button className="bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D]">
                      Browse Challenges
                    </Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-4">
                {myChallenges.map((challenge) => (
                  <ChallengeCard 
                    key={challenge.id} 
                    challenge={challenge} 
                    variant="full"
                    showJoinButton={false}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="friends" className="mt-0">
            <EmptyState 
              title="No Friends Joined Yet"
              description="Invite friends to compete together!"
              action={
                <Button variant="outline" className="border-[#00E87A] text-[#00E87A]">
                  Invite Friends
                </Button>
              }
            />
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  )
}

function FeaturedBanner({ challenge }: { challenge: typeof mockChallenges[0] }) {
  return (
    <Link href={`/challenge/${challenge.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card className="bg-gradient-to-r from-[#00E87A]/20 to-[#4DA6FF]/20 border-[#00E87A]/30 overflow-hidden">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E87A]/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-[#FFD700]/20 text-[#FFD700] border-0">FEATURED</Badge>
                <LiveBadge />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{challenge.name}</h3>
              <p className="text-[#A0A0A0] mb-4">by {challenge.creatorName}</p>
              <div className="flex items-center gap-6">
                <div>
                  <div className="flex items-center gap-1">
                    <Coins className="w-5 h-5 text-[#FFD700]" />
                    <span className="text-2xl font-bold text-[#FFD700]">{formatFitCoins(challenge.fitCoinsReward || 200)}</span>
                  </div>
                  <p className="text-xs text-[#6B6B6B]">Win Reward</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-white flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {challenge.participantCount}
                  </p>
                  <p className="text-xs text-[#6B6B6B]">Participants</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  )
}

function EmptyState({ 
  title, 
  description, 
  action 
}: { 
  title: string
  description: string
  action: React.ReactNode 
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-4">
        <Users className="w-8 h-8 text-[#6B6B6B]" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-[#6B6B6B] mb-6">{description}</p>
      {action}
    </div>
  )
}
