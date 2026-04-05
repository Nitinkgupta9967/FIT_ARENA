"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bell, 
  Trophy, 
  Users, 
  Zap,
  Gift,
  AlertCircle,
  Check,
  CheckCheck,
  Trash2,
  Settings,
  Clock,
  TrendingUp,
  Target,
  Flame
} from "lucide-react"
import Link from "next/link"
import { mockNotifications } from "@/lib/mock-data"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState("all")

  const unreadCount = notifications.filter(n => !n.isRead).length

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "challenge_update":
        return <Target className="w-5 h-5 text-accent" />
      case "challenge_win":
        return <Trophy className="w-5 h-5 text-warning" />
      case "leaderboard":
        return <TrendingUp className="w-5 h-5 text-blue-400" />
      case "social":
        return <Users className="w-5 h-5 text-purple-400" />
      case "streak":
        return <Flame className="w-5 h-5 text-orange-500" />
      case "reward":
        return <Gift className="w-5 h-5 text-pink-400" />
      case "system":
        return <AlertCircle className="w-5 h-5 text-muted-foreground" />
      default:
        return <Bell className="w-5 h-5 text-accent" />
    }
  }

  const filteredNotifications = notifications.filter(n => {
    if (filter === "all") return true
    if (filter === "unread") return !n.isRead
    return n.type === filter
  })

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCheck className="w-4 h-4 mr-1" />
                Mark all read
              </Button>
            )}
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={setFilter} className="mb-6">
          <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              All
            </TabsTrigger>
            <TabsTrigger 
              value="unread"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Unread
              {unreadCount > 0 && (
                <Badge className="ml-1 bg-accent text-accent-foreground">{unreadCount}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="challenge_update"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Challenges
            </TabsTrigger>
            <TabsTrigger 
              value="social"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Social
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Notifications List */}
        <div className="space-y-3">
          <AnimatePresence>
            {filteredNotifications.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium">No notifications</p>
                  <p className="text-sm text-muted-foreground">
                    {filter === "unread" 
                      ? "You're all caught up!" 
                      : "Nothing to show here yet."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card 
                    className={`transition-colors ${
                      !notification.isRead 
                        ? "border-accent/50 bg-accent/5" 
                        : "bg-card"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          !notification.isRead ? "bg-accent/20" : "bg-muted"
                        }`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className={`font-medium ${!notification.isRead ? "text-foreground" : "text-muted-foreground"}`}>
                                {notification.title}
                              </p>
                              <p className="text-sm text-muted-foreground mt-1">
                                {notification.message}
                              </p>
                            </div>
                            {!notification.isRead && (
                              <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2" />
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{notification.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {!notification.isRead && (
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-7 text-xs"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  <Check className="w-3 h-3 mr-1" />
                                  Mark read
                                </Button>
                              )}
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                onClick={() => deleteNotification(notification.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          {notification.actionUrl && (
                            <Link href={notification.actionUrl}>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-3 text-accent border-accent/50 hover:bg-accent/10"
                              >
                                {notification.actionLabel || "View Details"}
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Notification Preferences Card */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive alerts on your device</p>
                </div>
                <div className="w-12 h-6 rounded-full bg-accent relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-accent-foreground" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Get updates via email</p>
                </div>
                <div className="w-12 h-6 rounded-full bg-muted relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-muted-foreground" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Challenge Reminders</p>
                  <p className="text-sm text-muted-foreground">Daily progress reminders</p>
                </div>
                <div className="w-12 h-6 rounded-full bg-accent relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-accent-foreground" />
                </div>
              </div>
            </div>
            <Link href="/settings">
              <Button variant="outline" className="w-full mt-4">
                Manage All Settings
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
