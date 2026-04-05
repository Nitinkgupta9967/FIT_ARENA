import { create } from 'zustand'

// Types
export type LeaderboardTier = 'city' | 'state' | 'national' | 'global'

export interface User {
  id: string
  displayName: string
  username: string
  avatar?: string
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite'
  primaryGoal: 'Weight Loss' | 'Get Fit' | 'Compete & Win' | 'Social Fun'
  level: number
  xp: number
  city: string
  state: string
  country: string
  currentTitle?: string
  titleTier?: LeaderboardTier
}

export interface Challenge {
  id: string
  name: string
  exerciseType: 'running' | 'walking' | 'steps' | 'cycling' | 'any'
  scoringMetric: 'steps' | 'distance' | 'calories' | 'minutes' | 'elevation'
  fitCoinsReward: number
  participantCount: number
  maxParticipants: number
  duration: number
  startTime: Date
  endTime: Date
  status: 'upcoming' | 'live' | 'ended'
  visibility: 'public' | 'private'
  creatorId: string
  creatorName: string
  creatorAvatar?: string
  userRank?: number
  userScore?: number
  leaderScore?: number
  inviteCode?: string
}

export interface LeaderboardEntry {
  rank: number
  previousRank: number
  userId: string
  displayName: string
  username: string
  avatar?: string
  fitnessLevel: string
  score: number
  weeklySteps: number
  city: string
  state: string
  country: string
  title?: string
  titleTier?: LeaderboardTier
  lastActive: Date
  isCurrentUser?: boolean
  fitCoinsEarnedThisWeek?: number
}

export interface Activity {
  id: string
  type: 'running' | 'walking' | 'cycling'
  distance: number
  steps: number
  duration: number
  pace: number
  timestamp: Date
  challengeId?: string
  verified: 'verified' | 'pending' | 'rejected'
}

export interface FitCoinTransaction {
  id: string
  type: 'earn' | 'spend'
  amount: number
  description: string
  category: 'challenge_complete' | 'challenge_win' | 'top_3' | 'streak' | 'badge' | 'daily_activity' | 'leaderboard' | 'purchase'
  date: Date
  challengeId?: string
  itemId?: string
}

export interface ShopItem {
  id: string
  name: string
  description: string
  price: number
  type: 'streak_freeze' | 'profile_frame' | 'challenge_boost'
  icon: string
}

export interface Notification {
  id: string
  type: 'win' | 'rank_up' | 'rank_down' | 'streak_risk' | 'friend_joined' | 'challenge_ending' | 'fitcoins_earned' | 'leaderboard_milestone' | 'weekly_reset'
  title: string
  message: string
  challengeId?: string
  timestamp: Date
  read: boolean
}

export interface TierRank {
  tier: LeaderboardTier
  rank: number
  previousRank: number
  percentile: number
  totalParticipants: number
}

// Tier colors
export const TIER_COLORS = {
  city: '#4DA6FF',
  state: '#9B59FF',
  national: '#FF6B35',
  global: '#FFD700',
} as const

export const TIER_LABELS = {
  city: 'City',
  state: 'State',
  national: 'National',
  global: 'Global',
} as const

// Auth Store
interface AuthState {
  user: User | null
  isAuthenticated: boolean
  fitCoinsBalance: number
  lifetimeFitCoins: number
  tierRanks: TierRank[]
  setUser: (user: User | null) => void
  setFitCoinsBalance: (balance: number) => void
  setTierRanks: (ranks: TierRank[]) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  fitCoinsBalance: 0,
  lifetimeFitCoins: 0,
  tierRanks: [],
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setFitCoinsBalance: (fitCoinsBalance) => set({ fitCoinsBalance }),
  setTierRanks: (tierRanks) => set({ tierRanks }),
  logout: () => set({ user: null, isAuthenticated: false, fitCoinsBalance: 0, tierRanks: [] }),
}))

// Challenge Store
interface ChallengeState {
  activeChallenges: Challenge[]
  joinedChallenges: Challenge[]
  currentChallenge: Challenge | null
  leaderboard: Record<string, LeaderboardEntry[]>
  setActiveChallenges: (challenges: Challenge[]) => void
  setJoinedChallenges: (challenges: Challenge[]) => void
  setCurrentChallenge: (challenge: Challenge | null) => void
  setLeaderboard: (challengeId: string, entries: LeaderboardEntry[]) => void
}

export const useChallengeStore = create<ChallengeState>((set) => ({
  activeChallenges: [],
  joinedChallenges: [],
  currentChallenge: null,
  leaderboard: {},
  setActiveChallenges: (activeChallenges) => set({ activeChallenges }),
  setJoinedChallenges: (joinedChallenges) => set({ joinedChallenges }),
  setCurrentChallenge: (currentChallenge) => set({ currentChallenge }),
  setLeaderboard: (challengeId, entries) => 
    set((state) => ({ leaderboard: { ...state.leaderboard, [challengeId]: entries } })),
}))

// Activity Store
interface ActivityState {
  todaySteps: number
  weeklySteps: number
  weeklyKm: number
  currentActivity: Activity | null
  isTracking: boolean
  streak: number
  streakAtRisk: boolean
  setTodaySteps: (steps: number) => void
  setWeeklySteps: (steps: number) => void
  setWeeklyKm: (km: number) => void
  setCurrentActivity: (activity: Activity | null) => void
  setIsTracking: (tracking: boolean) => void
  setStreak: (streak: number, atRisk: boolean) => void
}

export const useActivityStore = create<ActivityState>((set) => ({
  todaySteps: 0,
  weeklySteps: 0,
  weeklyKm: 0,
  currentActivity: null,
  isTracking: false,
  streak: 0,
  streakAtRisk: false,
  setTodaySteps: (todaySteps) => set({ todaySteps }),
  setWeeklySteps: (weeklySteps) => set({ weeklySteps }),
  setWeeklyKm: (weeklyKm) => set({ weeklyKm }),
  setCurrentActivity: (currentActivity) => set({ currentActivity }),
  setIsTracking: (isTracking) => set({ isTracking }),
  setStreak: (streak, streakAtRisk) => set({ streak, streakAtRisk }),
}))

// Notification Store
interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Notification) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,
  addNotification: (notification) => 
    set((state) => ({ 
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    })),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),
}))

// UI Store
interface UIState {
  isLoading: boolean
  activeModal: string | null
  setLoading: (loading: boolean) => void
  openModal: (modal: string) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  activeModal: null,
  setLoading: (isLoading) => set({ isLoading }),
  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
}))
