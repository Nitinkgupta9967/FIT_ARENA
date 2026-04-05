'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Phone, Mail, ArrowRight, ArrowLeft, Check, Upload, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'

type AuthStep = 'login' | 'otp' | 'profile' | 'fitness-connect'

export default function AuthPage() {
  const router = useRouter()
  const [step, setStep] = useState<AuthStep>('login')
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [isNewUser, setIsNewUser] = useState(true)
  const [profile, setProfile] = useState({
    displayName: '',
    username: '',
    fitnessLevel: '',
    primaryGoal: '',
    avatar: '',
  })
  const [connectedApp, setConnectedApp] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const stepProgress = {
    login: 25,
    otp: 50,
    profile: 75,
    fitness_connect: 100,
  }

  const handleSendOtp = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setStep('otp')
  }

  const handleVerifyOtp = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    if (isNewUser) {
      setStep('profile')
    } else {
      router.push('/home')
    }
  }

  const handleProfileSubmit = () => {
    setStep('fitness-connect')
  }

  const handleConnectApp = (app: string) => {
    setConnectedApp(app)
  }

  const handleFinish = () => {
    router.push('/home')
  }

  const handleSkipConnect = () => {
    router.push('/home')
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#2E2E2E]">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00E87A] flex items-center justify-center">
              <span className="text-[#0D0D0D] font-bold text-lg">F</span>
            </div>
            <span className="font-bold text-white text-lg">FitRival</span>
          </Link>
          {step !== 'login' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (step === 'otp') setStep('login')
                if (step === 'profile') setStep('otp')
                if (step === 'fitness-connect') setStep('profile')
              }}
              className="text-[#A0A0A0] hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-3 bg-[#1A1A1A]">
        <div className="max-w-md mx-auto">
          <Progress 
            value={stepProgress[step === 'fitness-connect' ? 'fitness_connect' : step]} 
            className="h-1 bg-[#2E2E2E]"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {step === 'login' && (
              <LoginStep
                key="login"
                loginMethod={loginMethod}
                setLoginMethod={setLoginMethod}
                phoneNumber={phoneNumber}
                setPhoneNumber={setPhoneNumber}
                email={email}
                setEmail={setEmail}
                onSubmit={handleSendOtp}
                isLoading={isLoading}
              />
            )}
            {step === 'otp' && (
              <OtpStep
                key="otp"
                loginMethod={loginMethod}
                phoneNumber={phoneNumber}
                email={email}
                otp={otp}
                setOtp={setOtp}
                onVerify={handleVerifyOtp}
                onResend={handleSendOtp}
                isLoading={isLoading}
              />
            )}
            {step === 'profile' && (
              <ProfileStep
                key="profile"
                profile={profile}
                setProfile={setProfile}
                onSubmit={handleProfileSubmit}
              />
            )}
            {step === 'fitness-connect' && (
              <FitnessConnectStep
                key="fitness-connect"
                connectedApp={connectedApp}
                onConnect={handleConnectApp}
                onFinish={handleFinish}
                onSkip={handleSkipConnect}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#2E2E2E]">
        <p className="text-center text-xs text-[#6B6B6B]">
          By continuing, you confirm you are 18+ and agree to our{' '}
          <Link href="#" className="text-[#00E87A] hover:underline">Terms</Link>
          {' '}and{' '}
          <Link href="#" className="text-[#00E87A] hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </div>
  )
}

interface LoginStepProps {
  loginMethod: 'phone' | 'email'
  setLoginMethod: (method: 'phone' | 'email') => void
  phoneNumber: string
  setPhoneNumber: (value: string) => void
  email: string
  setEmail: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
}

function LoginStep({
  loginMethod,
  setLoginMethod,
  phoneNumber,
  setPhoneNumber,
  email,
  setEmail,
  onSubmit,
  isLoading,
}: LoginStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Welcome to FitRival</h1>
        <p className="text-[#A0A0A0]">Sign in or create an account to start competing</p>
      </div>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardContent className="p-6">
          {/* Method toggle */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={loginMethod === 'phone' ? 'default' : 'outline'}
              className={`flex-1 ${loginMethod === 'phone' ? 'bg-[#00E87A] text-[#0D0D0D]' : 'border-[#2E2E2E] text-[#A0A0A0]'}`}
              onClick={() => setLoginMethod('phone')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Phone
            </Button>
            <Button
              variant={loginMethod === 'email' ? 'default' : 'outline'}
              className={`flex-1 ${loginMethod === 'email' ? 'bg-[#00E87A] text-[#0D0D0D]' : 'border-[#2E2E2E] text-[#A0A0A0]'}`}
              onClick={() => setLoginMethod('email')}
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>

          {/* Input */}
          {loginMethod === 'phone' ? (
            <div className="space-y-2 mb-6">
              <Label htmlFor="phone" className="text-white">Phone Number</Label>
              <div className="flex gap-2">
                <div className="flex items-center px-3 bg-[#242424] border border-[#2E2E2E] rounded-lg text-white">
                  +91
                </div>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="98XXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 bg-[#242424] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2 mb-6">
              <Label htmlFor="email" className="text-white">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#242424] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
              />
            </div>
          )}

          <Button
            className="w-full bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold h-12"
            onClick={onSubmit}
            disabled={isLoading || (loginMethod === 'phone' ? phoneNumber.length !== 10 : !email.includes('@'))}
          >
            {isLoading ? 'Sending...' : 'Send OTP'}
            {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>

          <p className="text-center text-xs text-[#6B6B6B] mt-4">
            No password. Ever.
          </p>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2E2E2E]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#1A1A1A] px-3 text-sm text-[#6B6B6B]">or</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full border-[#2E2E2E] text-white hover:bg-[#242424] h-12 gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

interface OtpStepProps {
  loginMethod: 'phone' | 'email'
  phoneNumber: string
  email: string
  otp: string
  setOtp: (value: string) => void
  onVerify: () => void
  onResend: () => void
  isLoading: boolean
}

function OtpStep({
  loginMethod,
  phoneNumber,
  email,
  otp,
  setOtp,
  onVerify,
  onResend,
  isLoading,
}: OtpStepProps) {
  const [countdown, setCountdown] = useState(30)
  const [canResend, setCanResend] = useState(false)

  useState(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true)
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  })

  const handleResend = () => {
    setCanResend(false)
    setCountdown(30)
    onResend()
  }

  const maskedContact = loginMethod === 'phone' 
    ? `+91 ${phoneNumber.slice(0, 2)}XXXXXX${phoneNumber.slice(-2)}`
    : `${email.slice(0, 3)}***@${email.split('@')[1]}`

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Verify OTP</h1>
        <p className="text-[#A0A0A0]">
          Sent to {maskedContact} via {loginMethod === 'phone' ? 'WhatsApp' : 'Email'}
        </p>
      </div>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardContent className="p-6">
          <div className="flex justify-center mb-6">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={setOtp}
            >
              <InputOTPGroup className="gap-2">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    className="w-12 h-14 text-xl bg-[#242424] border-[#2E2E2E] text-white rounded-lg"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <div className="text-center mb-6">
            {canResend ? (
              <Button
                variant="link"
                onClick={handleResend}
                className="text-[#00E87A] hover:text-[#00E87A]/80"
              >
                Resend OTP
              </Button>
            ) : (
              <p className="text-[#6B6B6B]">
                Resend OTP in <span className="text-white">{countdown}s</span>
              </p>
            )}
          </div>

          <Button
            className="w-full bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold h-12"
            onClick={onVerify}
            disabled={isLoading || otp.length !== 6}
          >
            {isLoading ? 'Verifying...' : 'Verify & Continue'}
            {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

interface ProfileStepProps {
  profile: {
    displayName: string
    username: string
    fitnessLevel: string
    primaryGoal: string
    avatar: string
  }
  setProfile: (profile: ProfileStepProps['profile']) => void
  onSubmit: () => void
}

function ProfileStep({ profile, setProfile, onSubmit }: ProfileStepProps) {
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null)

  const fitnessLevels = ['Beginner', 'Intermediate', 'Advanced', 'Elite']
  const goals = ['Weight Loss', 'Get Fit', 'Compete & Win', 'Social Fun']

  const handleUsernameChange = (value: string) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20)
    setProfile({ ...profile, username: sanitized })
    // Simulate availability check
    if (sanitized.length >= 3) {
      setTimeout(() => setUsernameAvailable(sanitized !== 'taken'), 500)
    } else {
      setUsernameAvailable(null)
    }
  }

  const isValid = profile.displayName.length >= 2 && 
    profile.username.length >= 3 && 
    usernameAvailable && 
    profile.fitnessLevel && 
    profile.primaryGoal

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Set Up Your Profile</h1>
        <p className="text-[#A0A0A0]">Quick setup to personalize your experience</p>
      </div>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardContent className="p-6 space-y-5">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-[#2E2E2E]">
                <AvatarImage src={profile.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username || 'default'}`} />
                <AvatarFallback className="bg-[#242424] text-white text-2xl">
                  {profile.displayName?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                variant="outline"
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#242424] border-[#2E2E2E]"
              >
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Display Name */}
          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-white">Display Name</Label>
            <Input
              id="displayName"
              placeholder="Your name"
              value={profile.displayName}
              onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
              className="bg-[#242424] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
            />
          </div>

          {/* Username */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-white">Username</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B6B]">@</span>
              <Input
                id="username"
                placeholder="username"
                value={profile.username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                className="pl-8 bg-[#242424] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
              />
              {usernameAvailable !== null && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {usernameAvailable ? (
                    <Check className="w-4 h-4 text-[#00E87A]" />
                  ) : (
                    <span className="text-xs text-[#FF4444]">Taken</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Fitness Level */}
          <div className="space-y-2">
            <Label className="text-white">Fitness Level</Label>
            <div className="flex flex-wrap gap-2">
              {fitnessLevels.map((level) => (
                <Button
                  key={level}
                  variant="outline"
                  size="sm"
                  className={`${
                    profile.fitnessLevel === level
                      ? 'bg-[#00E87A]/20 border-[#00E87A] text-[#00E87A]'
                      : 'border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50'
                  }`}
                  onClick={() => setProfile({ ...profile, fitnessLevel: level })}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          {/* Primary Goal */}
          <div className="space-y-2">
            <Label className="text-white">Primary Goal</Label>
            <div className="flex flex-wrap gap-2">
              {goals.map((goal) => (
                <Button
                  key={goal}
                  variant="outline"
                  size="sm"
                  className={`${
                    profile.primaryGoal === goal
                      ? 'bg-[#00E87A]/20 border-[#00E87A] text-[#00E87A]'
                      : 'border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50'
                  }`}
                  onClick={() => setProfile({ ...profile, primaryGoal: goal })}
                >
                  {goal}
                </Button>
              ))}
            </div>
          </div>

          <Button
            className="w-full bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold h-12"
            onClick={onSubmit}
            disabled={!isValid}
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

interface FitnessConnectStepProps {
  connectedApp: string
  onConnect: (app: string) => void
  onFinish: () => void
  onSkip: () => void
}

function FitnessConnectStep({ connectedApp, onConnect, onFinish, onSkip }: FitnessConnectStepProps) {
  const apps = [
    { id: 'google_fit', name: 'Google Fit', icon: '🏃', platform: 'Android' },
    { id: 'apple_health', name: 'Apple Health', icon: '❤️', platform: 'iOS' },
    { id: 'strava', name: 'Strava', icon: '⚡', platform: 'All' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-[#00E87A]/20 flex items-center justify-center mx-auto mb-4">
          <Smartphone className="w-8 h-8 text-[#00E87A]" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Connect Your Fitness App</h1>
        <p className="text-[#A0A0A0]">Link your wearable or fitness app to track activity</p>
      </div>

      <Card className="bg-[#1A1A1A] border-[#2E2E2E] mb-4">
        <CardContent className="p-6 space-y-3">
          {apps.map((app) => (
            <Button
              key={app.id}
              variant="outline"
              className={`w-full h-14 justify-between ${
                connectedApp === app.id
                  ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                  : 'border-[#2E2E2E] text-white hover:bg-[#242424]'
              }`}
              onClick={() => onConnect(app.id)}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{app.icon}</span>
                <div className="text-left">
                  <div className="font-medium">{app.name}</div>
                  <div className="text-xs text-[#6B6B6B]">{app.platform}</div>
                </div>
              </div>
              {connectedApp === app.id ? (
                <Check className="w-5 h-5 text-[#00E87A]" />
              ) : (
                <ArrowRight className="w-5 h-5 text-[#6B6B6B]" />
              )}
            </Button>
          ))}
        </CardContent>
      </Card>

      {connectedApp ? (
        <Button
          className="w-full bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold h-12 mb-3"
          onClick={onFinish}
        >
          Start Competing
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      ) : (
        <Button
          variant="ghost"
          className="w-full text-[#6B6B6B] hover:text-[#A0A0A0] h-12"
          onClick={onSkip}
        >
          Skip for now
        </Button>
      )}

      {!connectedApp && (
        <p className="text-center text-xs text-[#FF6B35] mt-3">
          You will not be able to join paid challenges without a connected tracker
        </p>
      )}
    </motion.div>
  )
}
