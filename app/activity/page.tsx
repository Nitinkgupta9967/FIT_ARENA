"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Activity, 
  TrendingUp, 
  Clock, 
  Flame, 
  Target,
  Calendar,
  ChevronRight,
  Play,
  Pause,
  Square,
  Smartphone,
  Watch,
  Check,
  Zap,
  Award
} from "lucide-react"
import Link from "next/link"
import { mockChallenges, mockUser } from "@/lib/mock-data"

export default function ActivityPage() {
  const [isTracking, setIsTracking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  const activeChallenges = mockChallenges.filter(c => c.status === "active")
  
  const activityTypes = [
    { id: "running", name: "Running", icon: Activity, color: "text-accent" },
    { id: "cycling", name: "Cycling", icon: TrendingUp, color: "text-blue-400" },
    { id: "walking", name: "Walking", icon: Target, color: "text-purple-400" },
    { id: "gym", name: "Gym Workout", icon: Flame, color: "text-orange-400" },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "Running",
      date: "Today, 7:30 AM",
      duration: "45 min",
      distance: "5.2 km",
      calories: 420,
      challenge: "10K Steps Daily",
    },
    {
      id: 2,
      type: "Cycling",
      date: "Yesterday, 6:00 PM",
      duration: "1h 15min",
      distance: "22.5 km",
      calories: 680,
      challenge: "Cycle 100km Weekly",
    },
    {
      id: 3,
      type: "Gym Workout",
      date: "Apr 3, 5:30 PM",
      duration: "1h 30min",
      distance: null,
      calories: 550,
      challenge: "Gym Warrior",
    },
  ]

  const weeklyStats = [
    { day: "Mon", steps: 8500, goal: 10000 },
    { day: "Tue", steps: 12300, goal: 10000 },
    { day: "Wed", steps: 9800, goal: 10000 },
    { day: "Thu", steps: 11200, goal: 10000 },
    { day: "Fri", steps: 7600, goal: 10000 },
    { day: "Sat", steps: 15400, goal: 10000 },
    { day: "Sun", steps: 4200, goal: 10000 },
  ]

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startTracking = (activityId: string) => {
    setSelectedActivity(activityId)
    setIsTracking(true)
    setIsPaused(false)
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  const stopTracking = () => {
    setIsTracking(false)
    setIsPaused(false)
    setElapsedTime(0)
    setSelectedActivity(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Activity Tracking</h1>
          <p className="text-muted-foreground">Track your workouts and earn points</p>
        </div>

        {/* Active Tracking Session */}
        <AnimatePresence>
          {isTracking && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="mb-6 border-accent/50 bg-accent/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {activityTypes.find(a => a.id === selectedActivity)?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">In Progress</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isPaused ? "bg-warning" : "bg-accent"} opacity-75`} />
                        <span className={`relative inline-flex rounded-full h-3 w-3 ${isPaused ? "bg-warning" : "bg-accent"}`} />
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {isPaused ? "Paused" : "Recording"}
                      </span>
                    </div>
                  </div>

                  {/* Timer Display */}
                  <div className="text-center mb-6">
                    <p className="text-5xl font-mono font-bold text-foreground tracking-wider">
                      {formatTime(elapsedTime)}
                    </p>
                  </div>

                  {/* Live Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 rounded-lg bg-card/50">
                      <p className="text-2xl font-bold text-foreground">2.4</p>
                      <p className="text-xs text-muted-foreground">km</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-card/50">
                      <p className="text-2xl font-bold text-foreground">186</p>
                      <p className="text-xs text-muted-foreground">kcal</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-card/50">
                      <p className="text-2xl font-bold text-foreground">142</p>
                      <p className="text-xs text-muted-foreground">bpm</p>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-14 h-14 rounded-full"
                      onClick={togglePause}
                    >
                      {isPaused ? (
                        <Play className="w-6 h-6" />
                      ) : (
                        <Pause className="w-6 h-6" />
                      )}
                    </Button>
                    <Button
                      variant="destructive"
                      size="lg"
                      className="w-14 h-14 rounded-full"
                      onClick={stopTracking}
                    >
                      <Square className="w-6 h-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Start Activities */}
        {!isTracking && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                Quick Start
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {activityTypes.map((activity) => (
                  <motion.button
                    key={activity.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => startTracking(activity.id)}
                    className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${activity.color}`}>
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-foreground">{activity.name}</span>
                  </motion.button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Connected Devices */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Watch className="w-5 h-5 text-accent" />
                Connected Devices
              </span>
              <Button variant="ghost" size="sm" className="text-accent">
                Add New
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Watch className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Apple Watch Series 9</p>
                    <p className="text-sm text-muted-foreground">Last synced: 2 min ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-accent">
                  <Check className="w-4 h-4" />
                  <span className="text-sm">Connected</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">iPhone Health</p>
                    <p className="text-sm text-muted-foreground">Auto-sync enabled</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-accent">
                  <Check className="w-4 h-4" />
                  <span className="text-sm">Connected</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for History and Stats */}
        <Tabs defaultValue="history" className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="stats">Weekly Stats</TabsTrigger>
          </TabsList>
          
          <TabsContent value="history" className="mt-4">
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                            <Activity className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{activity.type}</p>
                            <p className="text-sm text-muted-foreground">{activity.date}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <div className="flex items-center gap-1 text-sm">
                                <Clock className="w-4 h-4 text-muted-foreground" />
                                <span className="text-foreground">{activity.duration}</span>
                              </div>
                              {activity.distance && (
                                <div className="flex items-center gap-1 text-sm">
                                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-foreground">{activity.distance}</span>
                                </div>
                              )}
                              <div className="flex items-center gap-1 text-sm">
                                <Flame className="w-4 h-4 text-muted-foreground" />
                                <span className="text-foreground">{activity.calories} kcal</span>
                              </div>
                            </div>
                            {activity.challenge && (
                              <div className="mt-2">
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10 text-accent text-xs">
                                  <Award className="w-3 h-3" />
                                  {activity.challenge}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="stats" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-accent" />
                  This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyStats.map((day, index) => (
                    <div key={day.day} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground font-medium w-12">{day.day}</span>
                        <span className="text-muted-foreground">
                          {day.steps.toLocaleString()} / {day.goal.toLocaleString()} steps
                        </span>
                      </div>
                      <div className="relative">
                        <Progress 
                          value={(day.steps / day.goal) * 100} 
                          className="h-2"
                        />
                        {day.steps >= day.goal && (
                          <Check className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Weekly Total</p>
                      <p className="text-2xl font-bold text-foreground">
                        {weeklyStats.reduce((sum, day) => sum + day.steps, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-accent">steps</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Goals Met</p>
                      <p className="text-2xl font-bold text-foreground">
                        {weeklyStats.filter(day => day.steps >= day.goal).length}/7
                      </p>
                      <p className="text-sm text-accent">days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Active Challenges Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Target className="w-5 h-5 text-accent" />
                Challenge Progress
              </span>
              <Link href="/challenges">
                <Button variant="ghost" size="sm" className="text-accent">
                  View All
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeChallenges.slice(0, 3).map((challenge) => (
                <Link key={challenge.id} href={`/challenge/${challenge.id}`}>
                  <div className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-foreground">{challenge.title}</p>
                      <span className="text-sm text-accent">
                        #{challenge.currentRank} of {challenge.totalParticipants}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground">{challenge.progress}%</span>
                      </div>
                      <Progress value={challenge.progress} className="h-2" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
