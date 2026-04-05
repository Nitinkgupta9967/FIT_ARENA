'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Copy, Share2, Users, Clock, Eye, Lock, Sparkles, Calendar, Check, Coins, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { BottomNav } from '@/components/shared/navigation'
import { ChallengeCard } from '@/components/shared/challenge-card'
import { formatFitCoins, getExerciseIcon } from '@/lib/mock-data'
import { format } from 'date-fns'

type Step = 'basics' | 'rules' | 'invite'

interface ChallengeForm {
  name: string
  exerciseType: 'running' | 'walking' | 'steps' | 'cycling' | 'any'
  scoringMetric: 'steps' | 'distance' | 'calories' | 'minutes' | 'elevation'
  visibility: 'public' | 'private'
  duration: number
  startTime: 'immediate' | 'scheduled'
  scheduledDate: Date | undefined
  maxParticipants: number
  minToStart: number
  allowLateJoins: boolean
  rewardTier: 'casual' | 'competitive' | 'elite'
}

const suggestedNames = ['Monday Madness', 'Step Slayers', 'Weekend Warriors', 'Morning Movers', 'Office Sprint']

export default function CreateChallengePage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('basics')
  const [inviteCode, setInviteCode] = useState('FIT' + Math.random().toString(36).substring(2, 6).toUpperCase())
  const [form, setForm] = useState<ChallengeForm>({
    name: '',
    exerciseType: 'steps',
    scoringMetric: 'steps',
    visibility: 'public',
    duration: 7,
    startTime: 'immediate',
    scheduledDate: undefined,
    maxParticipants: 50,
    minToStart: 5,
    allowLateJoins: true,
    rewardTier: 'competitive',
  })

  const stepProgress = { basics: 33, rules: 66, invite: 100 }
  
  // FitCoins rewards based on tier
  const rewardTiers = {
    casual: { first: 50, second: 25, third: 15, completion: 10 },
    competitive: { first: 100, second: 50, third: 25, completion: 15 },
    elite: { first: 200, second: 100, third: 50, completion: 25 },
  }
  
  const currentRewards = rewardTiers[form.rewardTier]

  const exerciseTypes = [
    { value: 'running', icon: '🏃', label: 'Running' },
    { value: 'walking', icon: '🚶', label: 'Walking' },
    { value: 'steps', icon: '👟', label: 'Steps' },
    { value: 'cycling', icon: '🚴', label: 'Cycling' },
    { value: 'any', icon: '💪', label: 'Any Cardio' },
  ]

  const scoringMetrics = [
    { value: 'steps', label: 'Total Steps' },
    { value: 'distance', label: 'Distance (km)' },
    { value: 'calories', label: 'Calories' },
    { value: 'minutes', label: 'Active Minutes' },
    { value: 'elevation', label: 'Elevation (m)' },
  ]

  const durations = [1, 3, 7, 14, 30]

  const handleNext = () => {
    if (step === 'basics') setStep('rules')
    else if (step === 'rules') setStep('invite')
    else router.push('/challenges')
  }

  const handleBack = () => {
    if (step === 'rules') setStep('basics')
    else if (step === 'invite') setStep('rules')
  }

  const isStepValid = () => {
    if (step === 'basics') return form.name.length >= 3 && form.exerciseType && form.scoringMetric
    if (step === 'rules') return form.duration && form.maxParticipants >= 2
    return true
  }

  // Preview challenge object
  const previewChallenge = {
    id: 'preview',
    name: form.name || 'Your Challenge',
    exerciseType: form.exerciseType,
    scoringMetric: form.scoringMetric,
    entryFee: 0,
    prizePool: 0,
    fitCoinsReward: currentRewards.first,
    participantCount: 0,
    maxParticipants: form.maxParticipants,
    duration: form.duration,
    startTime: form.startTime === 'immediate' ? new Date() : form.scheduledDate || new Date(),
    endTime: new Date(Date.now() + form.duration * 24 * 60 * 60 * 1000),
    status: 'upcoming' as const,
    visibility: form.visibility,
    creatorId: 'you',
    creatorName: 'You',
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-lg border-b border-[#2E2E2E]">
        <div className="flex items-center justify-between px-4 py-3 max-w-6xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={step === 'basics' ? () => router.back() : handleBack}
            className="text-white hover:bg-[#1A1A1A]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-semibold text-white">Create Challenge</h1>
          <div className="w-10" />
        </div>
        <div className="px-4 pb-3">
          <Progress value={stepProgress[step]} className="h-1 bg-[#2E2E2E]" />
        </div>
      </div>

      <main className="px-4 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          {/* Form */}
          <div>
            <AnimatePresence mode="wait">
              {step === 'basics' && (
                <BasicsStep
                  key="basics"
                  form={form}
                  setForm={setForm}
                  exerciseTypes={exerciseTypes}
                  scoringMetrics={scoringMetrics}
                  suggestedNames={suggestedNames}
                />
              )}
              {step === 'rules' && (
                <RulesStep
                  key="rules"
                  form={form}
                  setForm={setForm}
                  durations={durations}
                  rewardTiers={rewardTiers}
                />
              )}
              {step === 'invite' && (
                <InviteStep
                  key="invite"
                  inviteCode={inviteCode}
                  rewards={currentRewards}
                  form={form}
                />
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex gap-3 mt-6">
              {step !== 'basics' && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1 border-[#2E2E2E] text-white"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="flex-1 bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold"
              >
                {step === 'invite' ? 'Create Challenge' : 'Next'}
                {step !== 'invite' && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </div>

          {/* Live Preview */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <h3 className="text-sm font-medium text-[#6B6B6B] mb-3">LIVE PREVIEW</h3>
              <ChallengeCard challenge={previewChallenge} variant="full" showJoinButton={false} />
              
              {/* FitCoins Rewards */}
              <Card className="bg-[#1A1A1A] border-[#2E2E2E] mt-4">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <Coins className="w-4 h-4 text-[#FFD700]" />
                    FitCoins Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-[#FFD700]/20 rounded-lg">
                      <Trophy className="w-4 h-4 text-[#FFD700] mx-auto mb-1" />
                      <p className="text-xs text-[#6B6B6B]">1st Place</p>
                      <p className="font-bold text-[#FFD700]">{currentRewards.first}</p>
                    </div>
                    <div className="text-center p-2 bg-[#C0C0C0]/20 rounded-lg">
                      <Trophy className="w-4 h-4 text-[#C0C0C0] mx-auto mb-1" />
                      <p className="text-xs text-[#6B6B6B]">2nd Place</p>
                      <p className="font-bold text-[#C0C0C0]">{currentRewards.second}</p>
                    </div>
                    <div className="text-center p-2 bg-[#CD7F32]/20 rounded-lg">
                      <Trophy className="w-4 h-4 text-[#CD7F32] mx-auto mb-1" />
                      <p className="text-xs text-[#6B6B6B]">3rd Place</p>
                      <p className="font-bold text-[#CD7F32]">{currentRewards.third}</p>
                    </div>
                  </div>
                  <div className="border-t border-[#2E2E2E] pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#6B6B6B]">Completion Bonus</span>
                      <span className="text-[#00E87A] font-medium">+{currentRewards.completion} FitCoins</span>
                    </div>
                    <p className="text-xs text-[#6B6B6B] mt-1">Everyone who finishes earns bonus coins!</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

function BasicsStep({
  form,
  setForm,
  exerciseTypes,
  scoringMetrics,
  suggestedNames,
}: {
  form: ChallengeForm
  setForm: (form: ChallengeForm) => void
  exerciseTypes: { value: string; icon: string; label: string }[]
  scoringMetrics: { value: string; label: string }[]
  suggestedNames: string[]
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Challenge Basics</h2>
        <p className="text-[#6B6B6B]">Give your challenge a name and select activity type</p>
      </div>

      {/* Name */}
      <div className="space-y-3">
        <Label htmlFor="name" className="text-white">Challenge Name</Label>
        <Input
          id="name"
          placeholder="e.g., Weekend Warriors"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="bg-[#1A1A1A] border-[#2E2E2E] text-white placeholder:text-[#6B6B6B]"
        />
        <div className="flex flex-wrap gap-2">
          {suggestedNames.map((name) => (
            <Button
              key={name}
              variant="outline"
              size="sm"
              className="border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50 hover:text-white"
              onClick={() => setForm({ ...form, name })}
            >
              <Sparkles className="w-3 h-3 mr-1" />
              {name}
            </Button>
          ))}
        </div>
      </div>

      {/* Exercise Type */}
      <div className="space-y-3">
        <Label className="text-white">Exercise Type</Label>
        <div className="grid grid-cols-5 gap-2">
          {exerciseTypes.map((type) => (
            <Button
              key={type.value}
              variant="outline"
              className={`flex-col h-20 ${
                form.exerciseType === type.value
                  ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                  : 'border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50'
              }`}
              onClick={() => setForm({ ...form, exerciseType: type.value as ChallengeForm['exerciseType'] })}
            >
              <span className="text-2xl mb-1">{type.icon}</span>
              <span className="text-xs">{type.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Scoring Metric */}
      <div className="space-y-3">
        <Label className="text-white">Scoring Metric</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {scoringMetrics.map((metric) => (
            <Button
              key={metric.value}
              variant="outline"
              className={`${
                form.scoringMetric === metric.value
                  ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                  : 'border-[#2E2E2E] text-[#A0A0A0] hover:border-[#00E87A]/50'
              }`}
              onClick={() => setForm({ ...form, scoringMetric: metric.value as ChallengeForm['scoringMetric'] })}
            >
              {metric.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Visibility */}
      <div className="space-y-3">
        <Label className="text-white">Visibility</Label>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className={`h-14 justify-start gap-3 ${
              form.visibility === 'public'
                ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                : 'border-[#2E2E2E] text-[#A0A0A0]'
            }`}
            onClick={() => setForm({ ...form, visibility: 'public' })}
          >
            <Eye className="w-5 h-5" />
            <div className="text-left">
              <p className="font-medium">Public</p>
              <p className="text-xs text-[#6B6B6B]">Anyone can join</p>
            </div>
          </Button>
          <Button
            variant="outline"
            className={`h-14 justify-start gap-3 ${
              form.visibility === 'private'
                ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                : 'border-[#2E2E2E] text-[#A0A0A0]'
            }`}
            onClick={() => setForm({ ...form, visibility: 'private' })}
          >
            <Lock className="w-5 h-5" />
            <div className="text-left">
              <p className="font-medium">Private</p>
              <p className="text-xs text-[#6B6B6B]">Invite code required</p>
            </div>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

function RulesStep({
  form,
  setForm,
  durations,
  rewardTiers,
}: {
  form: ChallengeForm
  setForm: (form: ChallengeForm) => void
  durations: number[]
  rewardTiers: { casual: { first: number; second: number; third: number; completion: number }; competitive: { first: number; second: number; third: number; completion: number }; elite: { first: number; second: number; third: number; completion: number } }
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Challenge Rules</h2>
        <p className="text-[#6B6B6B]">Set duration, participants, and reward tier</p>
      </div>

      {/* Duration */}
      <div className="space-y-3">
        <Label className="text-white">Duration</Label>
        <div className="flex gap-2">
          {durations.map((d) => (
            <Button
              key={d}
              variant="outline"
              className={`flex-1 ${
                form.duration === d
                  ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                  : 'border-[#2E2E2E] text-[#A0A0A0]'
              }`}
              onClick={() => setForm({ ...form, duration: d })}
            >
              {d === 1 ? '1 Day' : d === 7 ? '1 Week' : d === 30 ? '1 Month' : `${d} Days`}
            </Button>
          ))}
        </div>
      </div>

      {/* Start Time */}
      <div className="space-y-3">
        <Label className="text-white">Start Time</Label>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className={`h-12 ${
              form.startTime === 'immediate'
                ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                : 'border-[#2E2E2E] text-[#A0A0A0]'
            }`}
            onClick={() => setForm({ ...form, startTime: 'immediate' })}
          >
            Immediate
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={`h-12 gap-2 ${
                  form.startTime === 'scheduled'
                    ? 'bg-[#00E87A]/20 border-[#00E87A] text-white'
                    : 'border-[#2E2E2E] text-[#A0A0A0]'
                }`}
                onClick={() => setForm({ ...form, startTime: 'scheduled' })}
              >
                <Calendar className="w-4 h-4" />
                {form.scheduledDate ? format(form.scheduledDate, 'MMM d') : 'Schedule'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-[#1A1A1A] border-[#2E2E2E]">
              <CalendarComponent
                mode="single"
                selected={form.scheduledDate}
                onSelect={(date) => setForm({ ...form, scheduledDate: date, startTime: 'scheduled' })}
                disabled={(date) => date < new Date()}
                className="bg-[#1A1A1A]"
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Reward Tier */}
      <div className="space-y-3">
        <Label className="text-white flex items-center gap-2">
          <Coins className="w-4 h-4 text-[#FFD700]" />
          Reward Tier
        </Label>
        <div className="grid grid-cols-3 gap-2">
          {(['casual', 'competitive', 'elite'] as const).map((tier) => (
            <Button
              key={tier}
              variant="outline"
              className={`flex-col h-24 ${
                form.rewardTier === tier
                  ? 'bg-[#FFD700]/20 border-[#FFD700] text-white'
                  : 'border-[#2E2E2E] text-[#A0A0A0]'
              }`}
              onClick={() => setForm({ ...form, rewardTier: tier })}
            >
              <span className="text-lg mb-1">
                {tier === 'casual' ? '🌱' : tier === 'competitive' ? '🔥' : '⚡'}
              </span>
              <span className="font-medium capitalize">{tier}</span>
              <span className="text-xs text-[#FFD700]">{rewardTiers[tier].first} FitCoins</span>
            </Button>
          ))}
        </div>
        <p className="text-xs text-[#6B6B6B]">
          Higher tiers offer more FitCoins rewards for winners and participants.
        </p>
      </div>

      {/* Max Participants */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label className="text-white">Max Participants</Label>
          <span className="text-[#00E87A] font-medium">{form.maxParticipants}</span>
        </div>
        <Slider
          value={[form.maxParticipants]}
          onValueChange={([value]) => setForm({ ...form, maxParticipants: value })}
          min={2}
          max={form.visibility === 'private' ? 50 : 500}
          step={1}
          className="[&_[role=slider]]:bg-[#00E87A]"
        />
        <div className="flex justify-between text-xs text-[#6B6B6B]">
          <span>2</span>
          <span>{form.visibility === 'private' ? 50 : 500}</span>
        </div>
      </div>

      {/* Min to Start */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label className="text-white">Min Players to Start</Label>
          <span className="text-white font-medium">{form.minToStart}</span>
        </div>
        <Slider
          value={[form.minToStart]}
          onValueChange={([value]) => setForm({ ...form, minToStart: value })}
          min={2}
          max={Math.min(50, form.maxParticipants)}
          step={1}
        />
      </div>

      {/* Allow Late Joins */}
      <div className="flex items-center justify-between p-4 bg-[#1A1A1A] rounded-lg border border-[#2E2E2E]">
        <div>
          <p className="text-white font-medium">Allow Late Joins</p>
          <p className="text-xs text-[#6B6B6B]">Players can join after challenge starts</p>
        </div>
        <Switch
          checked={form.allowLateJoins}
          onCheckedChange={(checked) => setForm({ ...form, allowLateJoins: checked })}
        />
      </div>
    </motion.div>
  )
}

function InviteStep({
  inviteCode,
  rewards,
  form,
}: {
  inviteCode: string
  rewards: { first: number; second: number; third: number; completion: number }
  form: ChallengeForm
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Invite Friends</h2>
        <p className="text-[#6B6B6B]">Share your challenge with friends and start competing!</p>
      </div>

      {/* Challenge Summary */}
      <Card className="bg-gradient-to-br from-[#00E87A]/20 to-[#00E87A]/5 border-[#00E87A]/30">
        <CardContent className="pt-6">
          <div className="text-center mb-4">
            <h3 className="text-2xl font-bold text-white mb-1">{form.name || 'Your Challenge'}</h3>
            <p className="text-[#A0A0A0]">{form.duration} day {form.exerciseType} challenge</p>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-[#FFD700]">
                <Coins className="w-4 h-4" />
                <span className="text-lg font-bold">{rewards.first}</span>
              </div>
              <p className="text-xs text-[#6B6B6B]">1st Prize</p>
            </div>
            <div className="text-center">
              <Users className="w-5 h-5 text-[#00E87A] mx-auto" />
              <p className="text-lg font-bold text-white">{form.maxParticipants}</p>
              <p className="text-xs text-[#6B6B6B]">Max Players</p>
            </div>
            <div className="text-center">
              <Clock className="w-5 h-5 text-[#00E87A] mx-auto" />
              <p className="text-lg font-bold text-white">{form.duration}</p>
              <p className="text-xs text-[#6B6B6B]">Days</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invite Code */}
      {form.visibility === 'private' && (
        <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
          <CardHeader>
            <CardTitle className="text-white text-sm">Invite Code</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="flex-1 bg-[#242424] rounded-lg px-4 py-3 font-mono text-xl tracking-wider text-white text-center">
                {inviteCode}
              </div>
              <Button
                variant="outline"
                className="border-[#2E2E2E] text-white"
                onClick={handleCopy}
              >
                {copied ? <Check className="w-5 h-5 text-[#00E87A]" /> : <Copy className="w-5 h-5" />}
              </Button>
            </div>
            <p className="text-xs text-[#6B6B6B] mt-2 text-center">
              Share this code with friends to let them join
            </p>
          </CardContent>
        </Card>
      )}

      {/* Share Options */}
      <Card className="bg-[#1A1A1A] border-[#2E2E2E]">
        <CardHeader>
          <CardTitle className="text-white text-sm">Share Challenge</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start gap-3 border-[#2E2E2E] text-white h-12">
            <div className="w-8 h-8 bg-[#25D366]/20 rounded-full flex items-center justify-center">
              <span className="text-lg">📱</span>
            </div>
            Share on WhatsApp
          </Button>
          <Button variant="outline" className="w-full justify-start gap-3 border-[#2E2E2E] text-white h-12">
            <div className="w-8 h-8 bg-[#1DA1F2]/20 rounded-full flex items-center justify-center">
              <span className="text-lg">🐦</span>
            </div>
            Share on Twitter
          </Button>
          <Button variant="outline" className="w-full justify-start gap-3 border-[#2E2E2E] text-white h-12">
            <Share2 className="w-5 h-5" />
            Copy Link
          </Button>
        </CardContent>
      </Card>

      {/* FitCoins Info */}
      <div className="p-4 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-lg">
        <div className="flex items-start gap-3">
          <Coins className="w-5 h-5 text-[#FFD700] mt-0.5" />
          <div>
            <p className="text-white font-medium">No Entry Fee Required!</p>
            <p className="text-sm text-[#A0A0A0]">
              All challenges are free to join. Winners earn FitCoins that can be redeemed for real rewards in the shop!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
