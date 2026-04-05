'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Smartphone, Activity, Trophy, ChevronRight, Star, MapPin, Users, Shield, HelpCircle, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ChallengeCard, EntryFeeBadge, LiveBadge } from '@/components/shared/challenge-card'
import { CountUp, LiveCounter } from '@/components/shared/countdown-timer'
import { AuthTopNav } from '@/components/shared/navigation'
import { mockChallenges, mockTestimonials, formatFitCoins } from '@/lib/mock-data'
import { useState, useEffect } from 'react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <AuthTopNav />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* How It Works */}
      <HowItWorksSection />
      
      {/* Live Challenge Feed */}
      <LiveChallengesSection />
      
      {/* Target Audience */}
      <AudienceSegmentsSection />
      
      {/* Social Proof */}
      <SocialProofSection />
      
      {/* Testimonials */}
      <TestimonialsSection />
      
      {/* FAQ */}
      <FAQSection />
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

function HeroSection() {
  const [prizePool, setPrizePool] = useState(234500)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPrizePool(prev => prev + Math.floor(Math.random() * 500))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      {/* Glowing orb effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00E87A]/10 rounded-full blur-[128px]" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge className="mb-6 bg-[#00E87A]/20 text-[#00E87A] border-0 px-4 py-1.5 text-sm">
            Compete. Sweat. Win.
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 text-balance"
        >
          Turn Every Step Into{' '}
          <span className="text-[#00E87A]">Real Money</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-[#A0A0A0] mb-8 max-w-2xl mx-auto text-pretty"
        >
          Join fitness challenges with real prize pools. Track verified physical activity via wearables. The fittest wins.
        </motion.p>

        {/* Live Prize Pool Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-3 bg-[#1A1A1A] border border-[#2E2E2E] rounded-full px-6 py-3">
            <span className="w-2 h-2 rounded-full bg-[#00E87A] animate-live-pulse" />
            <span className="text-[#A0A0A0]">
              <span className="text-[#00E87A] font-bold text-xl">
                <LiveCounter value={prizePool} className="text-[#00E87A]" />
              </span>
              {' '}in prize pools active right now
            </span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/auth">
            <Button size="lg" className="bg-[#00E87A] hover:bg-[#00E87A]/90 text-[#0D0D0D] font-semibold px-8 h-12 text-lg gap-2 w-full sm:w-auto">
              Start Competing
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/explore">
            <Button size="lg" variant="outline" className="border-[#2E2E2E] text-white hover:bg-[#1A1A1A] px-8 h-12 text-lg w-full sm:w-auto">
              See Live Challenges
            </Button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown className="w-6 h-6 text-[#6B6B6B]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  const steps = [
    {
      icon: Smartphone,
      title: 'Join a Challenge',
      description: 'Pay entry fee (Rs.49-Rs.5,000) and join public or private challenges',
      color: '#00E87A',
    },
    {
      icon: Activity,
      title: 'Track Activity',
      description: 'Sync Google Fit, Apple Health, or Strava for verified tracking',
      color: '#4DA6FF',
    },
    {
      icon: Trophy,
      title: 'Win Real Money',
      description: 'Top performer wins the prize pool. Withdraw to your bank instantly.',
      color: '#FFD700',
    },
  ]

  return (
    <section className="py-24 px-4 bg-[#0D0D0D]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Get started in 60 seconds. No complicated setup required.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-[#1A1A1A] border-[#2E2E2E] h-full relative overflow-hidden group hover:border-[#2E2E2E]/50 transition-colors">
                <div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: step.color }}
                />
                <CardContent className="p-6">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <div className="text-sm font-medium text-[#6B6B6B] mb-2">Step {index + 1}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-[#A0A0A0]">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LiveChallengesSection() {
  const liveChallenges = mockChallenges.filter(c => c.status === 'live').slice(0, 4)

  return (
    <section className="py-24 px-4 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LiveBadge />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Live Challenges</h2>
            </div>
            <p className="text-[#A0A0A0]">Jump into a challenge happening right now</p>
          </div>
          <Link href="/explore">
            <Button variant="ghost" className="text-[#00E87A] hover:text-[#00E87A] hover:bg-[#00E87A]/10 gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {liveChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[320px] flex-shrink-0"
            >
              <ChallengeCard challenge={challenge} variant="full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AudienceSegmentsSection() {
const segments = [
  {
  title: 'Casual Walkers',
  description: 'Daily walkers looking to make fitness fun',
  reward: '50-100 FitCoins',
  icon: '🚶',
  },
  {
  title: 'Competitive Runners',
  description: 'Serious runners training for marathons',
  reward: '200-500 FitCoins',
  icon: '🏃',
  },
  {
  title: 'Office Teams',
  description: 'Corporate wellness challenges',
  reward: '100-250 FitCoins',
  icon: '🏢',
  },
  {
  title: 'College Groups',
  description: 'Campus-wide fitness competitions',
  reward: '50-150 FitCoins',
  icon: '🎓',
  },
  {
  title: 'Fitness Communities',
  description: 'Accountability-driven challenges',
  reward: '100-300 FitCoins',
  icon: '💪',
  },
  ]

  return (
    <section className="py-24 px-4 bg-[#1A1A1A]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">For Every Fitness Journey</h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Whether you walk 5,000 steps or run marathons, there is a challenge for you.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {segments.map((segment, index) => (
            <motion.div
              key={segment.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-[#242424] border-[#2E2E2E] h-full hover:border-[#00E87A]/30 transition-colors cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-3">{segment.icon}</div>
                  <h3 className="font-semibold text-white mb-1 group-hover:text-[#00E87A] transition-colors">
                    {segment.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] mb-3">{segment.description}</p>
<Badge className="bg-[#FFD700]/20 text-[#FFD700] border-0">
  {segment.reward}
  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialProofSection() {
const stats = [
  { value: 500000, suffix: '+', label: 'Active Users' },
  { value: 50, suffix: 'M+', label: 'FitCoins Earned' },
  { value: 4.8, suffix: '★', label: 'App Rating', isDecimal: true },
  { value: 50, suffix: '+', label: 'Cities' },
  ]

  return (
    <section className="py-16 px-4 bg-[#0D0D0D] border-y border-[#2E2E2E]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {stat.isDecimal ? (
                  <span>{stat.value}{stat.suffix}</span>
                ) : (
                  <>
                    <CountUp end={stat.value} />
                    {stat.suffix}
                  </>
                )}
              </div>
              <div className="text-[#6B6B6B]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-[#0D0D0D]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Winners Speak</h2>
          <p className="text-[#A0A0A0]">Real stories from our community</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {mockTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-[#1A1A1A] border-[#2E2E2E] h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="w-12 h-12 border-2 border-[#00E87A]">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="bg-[#242424] text-white">
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <div className="flex items-center gap-1 text-sm text-[#6B6B6B]">
                        <MapPin className="w-3 h-3" />
                        {testimonial.city}
                      </div>
                    </div>
                  </div>
                  <p className="text-[#A0A0A0] mb-4 text-pretty">{`"${testimonial.quote}"`}</p>
<div className="flex items-center gap-1 text-[#FFD700]">
  <Trophy className="w-4 h-4" />
  <span className="font-bold">{formatFitCoins(testimonial.fitCoinsEarned || 500)} FitCoins</span>
  <span className="text-[#6B6B6B] text-sm ml-1">earned</span>
  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const faqs = [
    {
      question: 'Is FitRival legal in India?',
      answer: 'FitRival operates as a skill-based gaming platform, which is legal in most Indian states. However, we do not operate in Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, and Tamil Nadu due to state-specific regulations.',
    },
    {
      question: 'How does anti-cheat work?',
      answer: 'We use advanced algorithms to verify activity data from connected fitness apps. Our system detects anomalies like unrealistic speeds, GPS spoofing, and device manipulation. Suspicious activities are flagged for review and may result in disqualification.',
    },
    {
      question: 'How do I withdraw my winnings?',
      answer: 'Complete KYC verification (PAN card required) to enable withdrawals. Once verified, you can withdraw to your bank account instantly via UPI or within 24-48 hours via bank transfer. Minimum withdrawal is Rs.100.',
    },
    {
      question: 'What fitness apps are supported?',
      answer: 'We currently support Google Fit (Android), Apple Health (iOS), and Strava. Garmin integration is coming soon. You need at least one connected fitness tracker to participate in paid challenges.',
    },
    {
      question: 'What happens if I stop mid-challenge?',
      answer: 'Entry fees are non-refundable once a challenge starts. You can continue tracking at any time before the challenge ends. Your final rank will be based on total activity logged.',
    },
    {
      question: 'How is the prize pool distributed?',
      answer: 'Prize distribution depends on the challenge rules. Common structures include Winner Takes All, Top 3 Split (60-25-15), and Top 10%. A 10% platform fee is deducted from the prize pool.',
    },
    {
      question: 'Is there TDS on winnings?',
      answer: 'Yes, 30% TDS is deducted on net winnings exceeding Rs.10,000 in a financial year, as per Indian tax laws. You will receive a TDS certificate for filing your returns.',
    },
    {
      question: 'Can I create private challenges?',
      answer: 'Yes! Create private challenges with a unique invite code for friends, family, or office teams. You control the entry fee, duration, and prize structure.',
    },
  ]

  return (
    <section className="py-24 px-4 bg-[#1A1A1A]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-[#A0A0A0]">Everything you need to know before getting started</p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <AccordionItem 
                value={`faq-${index}`} 
                className="bg-[#242424] border border-[#2E2E2E] rounded-lg px-4 data-[state=open]:border-[#00E87A]/30"
              >
                <AccordionTrigger className="text-white hover:text-[#00E87A] hover:no-underline py-4">
                  <div className="flex items-center gap-3 text-left">
                    <HelpCircle className="w-5 h-5 text-[#6B6B6B] flex-shrink-0" />
                    {faq.question}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-[#A0A0A0] pb-4 pl-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function Footer() {
  const footerLinks = {
    Product: ['Challenges', 'Leaderboard', 'Create Challenge', 'FitCoins Shop'],
    Company: ['About Us', 'Careers', 'Press', 'Blog'],
    Legal: ['Terms of Service', 'Privacy Policy', 'Fair Play Policy', 'Community Guidelines'],
    Support: ['Help Center', 'Contact Us', 'Report Issue', 'FAQ'],
  }

  return (
    <footer className="py-16 px-4 bg-[#0D0D0D] border-t border-[#2E2E2E]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00E87A] flex items-center justify-center">
                <span className="text-[#0D0D0D] font-bold text-lg">F</span>
              </div>
              <span className="font-bold text-white text-lg">FitRival</span>
            </div>
            <p className="text-[#6B6B6B] text-sm mb-4">Compete. Sweat. Win.</p>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#00E87A]" />
              <span className="text-xs text-[#6B6B6B]">SSL Secured</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-[#6B6B6B] hover:text-[#00E87A] transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#2E2E2E]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#6B6B6B]">
              &copy; 2024 FitRival Technologies Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-xs text-[#6B6B6B]">
              Compete. Sweat. Earn FitCoins.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
