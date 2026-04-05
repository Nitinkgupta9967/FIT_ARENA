"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Trophy, 
  Target,
  Flame,
  Star,
  Calendar,
  Edit,
  Share2,
  Settings,
  Award,
  TrendingUp,
  Medal,
  Coins,
  Heart,
  Activity,
  Clock,
  ChevronRight,
  Crown,
  CheckCircle2,
  Zap
} from "lucide-react"
import Link from "next/link"
import { mockUser, mockChallenges, mockBadges, mockUserTierRanks, mockAllTitles, formatFitCoins, getTierEmoji, getTierColor } from "@/lib/mock-data"
import type { LeaderboardTier } from "@/lib/stores"
import { TIER_LABELS } from "@/lib/stores"


export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")

  const completedChallenges = mockChallenges.filter(c => c.status === "completed")
  const activeChallenges = mockChallenges.filter(c => c.status === "active")

  const stats = [
    { label: "Challenges Won", value: mockUser.totalWins, icon: Trophy, color: "text-warning" },
    { label: "Win Rate", value: `${mockUser.winRate}%`, icon: TrendingUp, color: "text-accent" },
    { label: "Day Streak", value: mockUser.streak, icon: Flame, color: "text-orange-500" },
    { label: "FitCoins", value: formatFitCoins(mockUser.fitCoinsBalance), icon: Coins, color: "text-warning" },
  ]

  const levelProgress = (mockUser.xp % 1000) / 10 // XP to next level

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Profile Header */}
        <Card className="mb-6 overflow-hidden">
          <div className="relative bg-gradient-to-br from-accent/20 via-accent/10 to-background">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-20 h-20 border-4 border-accent">
                      <AvatarImage src={mockUser.avatar} />
                      <AvatarFallback>{mockUser.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                      <span className="text-accent-foreground text-sm font-bold">{mockUser.level}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-bold text-foreground">{mockUser.name}</h1>
                      {mockUser.selectedTitle && (
                        <Badge className="bg-[#FFD700]/20 text-[#FFD700] border-0 text-xs">
                          <Crown className="w-3 h-3 mr-1" />
                          {mockUser.selectedTitle}
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground">@{mockUser.username}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        Level {mockUser.level}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        Joined {mockUser.joinedDate}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Link href="/settings">
                    <Button variant="ghost" size="icon">
                      <Settings className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* XP Progress */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Level {mockUser.level}</span>
                  <span className="text-muted-foreground">Level {mockUser.level + 1}</span>
                </div>
                <Progress value={levelProgress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1 text-center">
                  {mockUser.xp % 1000} / 1000 XP to next level
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-3 text-center">
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="stats">Stats</TabsTrigger>
          </TabsList>
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-4 space-y-4">
            {/* Bio */}
            <Card>
              <CardContent className="p-4">
                <p className="text-foreground">{mockUser.bio}</p>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Activity className="w-4 h-4" />
                    <span>Prefers Running, Cycling</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Active mornings</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockBadges.slice(0, 3).map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-2xl">
                          {badge.icon}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{badge.name}</p>
                          <p className="text-sm text-muted-foreground">{badge.description}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {badge.earnedDate}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-accent" />
                    Active Challenges
                  </span>
                  <Link href="/challenges">
                    <Button variant="ghost" size="sm" className="text-accent">
                      View All
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeChallenges.slice(0, 2).map((challenge) => (
                    <Link key={challenge.id} href={`/challenge/${challenge.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div>
                          <p className="font-medium text-foreground">{challenge.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-muted-foreground">
                              #{challenge.currentRank} of {challenge.totalParticipants}
                            </span>
                            <span className="text-sm text-accent">
                              {challenge.progress}% complete
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Challenges Tab */}
          <TabsContent value="challenges" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Trophy className="w-6 h-6 text-warning mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{mockUser.totalWins}</p>
                  <p className="text-sm text-muted-foreground">Challenges Won</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{mockUser.totalChallenges}</p>
                  <p className="text-sm text-muted-foreground">Total Joined</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Challenge History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockChallenges.map((challenge) => (
                    <Link key={challenge.id} href={`/challenge/${challenge.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            challenge.status === "completed" 
                              ? challenge.currentRank && challenge.currentRank <= 3 
                                ? "bg-warning/20 text-warning" 
                                : "bg-muted text-muted-foreground"
                              : "bg-accent/20 text-accent"
                          }`}>
                            {challenge.status === "completed" ? (
                              challenge.currentRank && challenge.currentRank <= 3 ? (
                                <Trophy className="w-5 h-5" />
                              ) : (
                                <CheckCircle2 className="w-5 h-5" />
                              )
                            ) : (
                              <Target className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{challenge.title}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>#{challenge.currentRank} of {challenge.totalParticipants}</span>
                              {challenge.status === "completed" && challenge.currentRank && challenge.currentRank <= 3 && (
                                <Badge className="bg-warning/20 text-warning border-0 text-xs">
                                  Winner
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={challenge.status === "active" ? "default" : "secondary"}>
                            {challenge.status}
                          </Badge>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Badges Tab */}
          <TabsContent value="badges" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Medal className="w-5 h-5 text-accent" />
                  Earned Badges ({mockBadges.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {mockBadges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-3xl mb-2">
                        {badge.icon}
                      </div>
                      <p className="font-medium text-foreground text-sm text-center">{badge.name}</p>
                      <p className="text-xs text-muted-foreground text-center">{badge.earnedDate}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Locked Badges Preview */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">Badges to Unlock</p>
                  <div className="grid grid-cols-3 gap-4 opacity-50">
                    {[
                      { icon: "🏔️", name: "Mountain Climber" },
                      { icon: "🌊", name: "Swimmer Pro" },
                      { icon: "🎯", name: "Perfect Week" },
                    ].map((badge, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center p-4 rounded-xl bg-muted/30"
                      >
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-3xl mb-2 grayscale">
                          {badge.icon}
                        </div>
                        <p className="font-medium text-muted-foreground text-sm text-center">{badge.name}</p>
                        <p className="text-xs text-muted-foreground">Locked</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Stats Tab */}
          <TabsContent value="stats" className="mt-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  Performance Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Distance</span>
                    <span className="font-semibold text-foreground">342.5 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Calories</span>
                    <span className="font-semibold text-foreground">28,450 kcal</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Active Minutes</span>
                    <span className="font-semibold text-foreground">4,520 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Avg. Daily Steps</span>
                    <span className="font-semibold text-foreground">8,234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Longest Streak</span>
                    <span className="font-semibold text-foreground">21 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Health Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-muted-foreground">Avg. Heart Rate</span>
                      <span className="font-semibold text-foreground">72 bpm</span>
                    </div>
                    <Progress value={72} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-muted-foreground">Recovery Score</span>
                      <span className="font-semibold text-foreground">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-muted-foreground">Sleep Quality</span>
                      <span className="font-semibold text-foreground">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  Earnings Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground">Challenge Winnings</span>
                    <span className="font-semibold text-accent">{mockUser.lifetimeFitCoins.toLocaleString()} FIT</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground">Referral Earnings</span>
                    <span className="font-semibold text-accent">2,500 FIT</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground">Bonus Rewards</span>
                    <span className="font-semibold text-accent">1,200 FIT</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit Profile Button */}
        <div className="mt-6">
          <Link href="/settings">
            <Button variant="outline" className="w-full">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
