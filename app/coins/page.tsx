'use client'

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Coins,
  TrendingUp,
  Trophy,
  Flame,
  Target,
  Award,
  Footprints,
  Crown,
  ShoppingBag,
  History,
  Sparkles,
  Check,
  Gift,
} from "lucide-react"
import { 
  mockUser,
  mockFitCoinTransactions,
  mockShopItems,
  formatFitCoins,
  FITCOINS_EARN_RATES,
} from "@/lib/mock-data"

export default function CoinsPage() {
  const [activeTab, setActiveTab] = useState('earn')
  const [purchaseItem, setPurchaseItem] = useState<string | null>(null)
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState(false)

  const handlePurchase = (itemId: string) => {
    setPurchaseItem(itemId)
    setTimeout(() => {
      setPurchaseItem(null)
      setShowPurchaseSuccess(true)
      setTimeout(() => setShowPurchaseSuccess(false), 2000)
    }, 1500)
  }

  const earnTransactions = mockFitCoinTransactions.filter(t => t.type === 'earn')
  const spendTransactions = mockFitCoinTransactions.filter(t => t.type === 'spend')

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'challenge_win': return <Trophy className="w-4 h-4 text-warning" />
      case 'challenge_complete': return <Target className="w-4 h-4 text-accent" />
      case 'top_3': return <Award className="w-4 h-4 text-amber-500" />
      case 'streak': return <Flame className="w-4 h-4 text-orange-500" />
      case 'badge': return <Award className="w-4 h-4 text-purple-500" />
      case 'daily_activity': return <Footprints className="w-4 h-4 text-blue-500" />
      case 'leaderboard': return <Crown className="w-4 h-4 text-warning" />
      case 'purchase': return <ShoppingBag className="w-4 h-4 text-pink-500" />
      default: return <Coins className="w-4 h-4 text-warning" />
    }
  }

  const getShopItemIcon = (type: string) => {
    switch (type) {
      case 'streak_freeze': return '❄️'
      case 'profile_frame': return '🖼️'
      case 'challenge_boost': return '⚡'
      default: return '🎁'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Header with Balance */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card className="bg-gradient-to-br from-warning/20 via-warning/10 to-background border-warning/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Your Balance</p>
                  <div className="flex items-center gap-2">
                    <Coins className="w-8 h-8 text-warning" />
                    <span className="text-4xl font-bold text-foreground">
                      {formatFitCoins(mockUser.fitCoinsBalance)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Lifetime Earned</p>
                  <p className="text-lg font-semibold text-warning">{formatFitCoins(mockUser.lifetimeFitCoins)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span>+180 FitCoins this week</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="earn" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Earn
            </TabsTrigger>
            <TabsTrigger value="shop" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Shop
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Earn Tab */}
          <TabsContent value="earn" className="mt-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="font-semibold text-foreground">Ways to Earn FitCoins</h3>
              
              {/* Challenge Rewards */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-warning" />
                    Challenge Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">Complete any challenge</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.challenge_complete}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">Win a challenge (Rank #1)</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.challenge_win}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Top 3 finish</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.top_3}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Leaderboard Rewards */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Crown className="w-5 h-5 text-warning" />
                    Leaderboard Rewards (Weekly)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🏙️</span>
                      <span className="text-muted-foreground">#1 City Champion</span>
                    </div>
                    <Badge variant="secondary" className="bg-[#4DA6FF]/20 text-[#4DA6FF]">+{FITCOINS_EARN_RATES.city_rank_1}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🗺️</span>
                      <span className="text-muted-foreground">#1 State Champion</span>
                    </div>
                    <Badge variant="secondary" className="bg-[#9B59FF]/20 text-[#9B59FF]">+{FITCOINS_EARN_RATES.state_rank_1}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇮🇳</span>
                      <span className="text-muted-foreground">#1 National Champion</span>
                    </div>
                    <Badge variant="secondary" className="bg-[#FF6B35]/20 text-[#FF6B35]">+{FITCOINS_EARN_RATES.national_rank_1}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🌍</span>
                      <span className="text-muted-foreground">#1 Global Champion</span>
                    </div>
                    <Badge variant="secondary" className="bg-[#FFD700]/20 text-[#FFD700]">+{FITCOINS_EARN_RATES.global_rank_1}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Top 10 any tier</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.top_10_any_tier}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Rewards */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Footprints className="w-5 h-5 text-accent" />
                    Activity Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">Daily activity logged</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.daily_activity}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">7/14/30 day streak milestone</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.streak_7}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Earn a badge</span>
                    <Badge variant="secondary" className="bg-warning/20 text-warning">+{FITCOINS_EARN_RATES.badge_earned}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Shop Tab */}
          <TabsContent value="shop" className="mt-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="font-semibold text-foreground">Spend Your FitCoins</h3>
              
              <div className="grid gap-4">
                {mockShopItems.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center text-3xl">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-2 justify-end">
                              <Coins className="w-4 h-4 text-warning" />
                              <span className="font-bold text-foreground">{item.price}</span>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handlePurchase(item.id)}
                              disabled={mockUser.fitCoinsBalance < item.price || purchaseItem === item.id}
                              className="bg-accent hover:bg-accent/90"
                            >
                              {purchaseItem === item.id ? (
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                  className="w-4 h-4 border-2 border-background border-t-transparent rounded-full"
                                />
                              ) : (
                                'Buy'
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Coming Soon */}
              <Card className="border-dashed border-2 border-muted">
                <CardContent className="p-6 text-center">
                  <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">More Coming Soon</h4>
                  <p className="text-sm text-muted-foreground">
                    Custom avatars, exclusive badges, and premium rewards
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="flex gap-2 mb-4">
                <Button variant="secondary" size="sm" className="bg-accent/20 text-accent">
                  All
                </Button>
                <Button variant="ghost" size="sm">
                  Earned
                </Button>
                <Button variant="ghost" size="sm">
                  Spent
                </Button>
              </div>

              <div className="space-y-2">
                {mockFitCoinTransactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                            {getCategoryIcon(transaction.category)}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{transaction.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {transaction.date.toLocaleDateString('en-IN', { 
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </p>
                          </div>
                          <div className={`font-bold ${transaction.type === 'earn' ? 'text-accent' : 'text-destructive'}`}>
                            {transaction.type === 'earn' ? '+' : ''}{transaction.amount}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Purchase Success Toast */}
      <AnimatePresence>
        {showPurchaseSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50"
          >
            <Card className="bg-accent text-background">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-background/20 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">Purchase Successful!</p>
                  <p className="text-sm opacity-80">Item added to your inventory</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
