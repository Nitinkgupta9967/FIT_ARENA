'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Compass, Activity, Trophy, User, Bell, Coins } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { formatNumber, mockUser } from '@/lib/mock-data'

const navItems = [
  { href: '/home', icon: Home, label: 'Home' },
  { href: '/challenges', icon: Compass, label: 'Explore' },
  { href: '/track', icon: Activity, label: 'Track' },
  { href: '/leaderboard', icon: Trophy, label: 'Ranks' },
  { href: '/profile', icon: User, label: 'Profile' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-lg border-t border-[#2E2E2E] px-4 pb-safe">
      <div className="flex items-center justify-around py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 p-2 relative"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#00E87A]/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon 
                className={`w-6 h-6 transition-colors relative z-10 ${
                  isActive ? 'text-[#00E87A]' : 'text-[#6B6B6B]'
                }`} 
              />
              <span 
                className={`text-xs transition-colors relative z-10 ${
                  isActive ? 'text-[#00E87A] font-medium' : 'text-[#6B6B6B]'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

interface TopNavProps {
  unreadNotifications?: number
  userAvatar?: string
}

export function TopNav({ unreadNotifications = 3, userAvatar }: TopNavProps) {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#2E2E2E]">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#00E87A] flex items-center justify-center">
            <span className="text-[#0D0D0D] font-bold text-lg">F</span>
          </div>
          <span className="font-bold text-white text-lg hidden sm:block">FitRival</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.slice(0, 4).map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors relative ${
                  isActive ? 'text-[#00E87A]' : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#00E87A]"
                  />
                )}
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* FitCoins */}
          <Link href="/coins">
            <Button variant="outline" size="sm" className="gap-1.5 bg-[#1A1A1A] border-[#2E2E2E] hover:bg-[#242424] text-white">
              <Coins className="w-4 h-4 text-[#FFD700]" />
              <span className="font-medium">{formatNumber(mockUser.fitCoinsBalance)}</span>
            </Button>
          </Link>

          {/* Notifications */}
          <Link href="/notifications" className="relative">
            <Button variant="ghost" size="icon" className="text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A]">
              <Bell className="w-5 h-5" />
            </Button>
            {unreadNotifications > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-[#FF4444] text-white text-xs">
                {unreadNotifications}
              </Badge>
            )}
          </Link>

          {/* Avatar */}
          <Link href="/profile">
            <Avatar className="w-8 h-8 border-2 border-[#2E2E2E] hover:border-[#00E87A] transition-colors">
              <AvatarImage src={userAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'} />
              <AvatarFallback className="bg-[#242424] text-white">U</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export function AuthTopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#2E2E2E]">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#00E87A] flex items-center justify-center">
            <span className="text-[#0D0D0D] font-bold text-lg">F</span>
          </div>
          <span className="font-bold text-white text-lg">FitRival</span>
        </Link>
        <Link href="/auth">
          <Button variant="outline" className="border-[#00E87A] text-[#00E87A] hover:bg-[#00E87A] hover:text-[#0D0D0D]">
            Sign In
          </Button>
        </Link>
      </div>
    </nav>
  )
}
