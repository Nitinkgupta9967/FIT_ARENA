import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Trophy, 
  Target, 
  Users, 
  Wallet,
  Smartphone,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle2,
  Star,
  TrendingUp,
  Award,
  Clock,
  Flame
} from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "How It Works | FitRival",
  description: "Learn how FitRival turns your fitness goals into competitive challenges with real stakes and rewards.",
}

export default function HowItWorksPage() {
  const steps = [
    {
      number: "01",
      title: "Create or Join a Challenge",
      description: "Browse the marketplace for challenges that match your fitness level, or create your own custom challenge with specific goals and stakes.",
      icon: Target,
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
    {
      number: "02",
      title: "Stake Your Entry",
      description: "Put skin in the game by staking FIT tokens. The entry fee goes into the prize pool, motivating everyone to give their best effort.",
      icon: Wallet,
      color: "text-purple-400",
      bgColor: "bg-purple-400/20",
    },
    {
      number: "03",
      title: "Track Your Progress",
      description: "Connect your fitness devices and let FitRival automatically track your workouts. Our system syncs with Apple Watch, Fitbit, Garmin, and more.",
      icon: Smartphone,
      color: "text-blue-400",
      bgColor: "bg-blue-400/20",
    },
    {
      number: "04",
      title: "Compete & Climb",
      description: "Watch your rank on the real-time leaderboard. Every workout counts towards your position. Push harder to climb to the top!",
      icon: TrendingUp,
      color: "text-warning",
      bgColor: "bg-warning/20",
    },
    {
      number: "05",
      title: "Win & Earn",
      description: "Top performers share the prize pool. Complete challenges, maintain streaks, and earn badges to boost your profile and winnings.",
      icon: Trophy,
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
  ]

  const features = [
    {
      title: "Real-Time Tracking",
      description: "Automatic sync with your favorite fitness devices",
      icon: Zap,
    },
    {
      title: "Verified Results",
      description: "Anti-cheat measures ensure fair competition",
      icon: Shield,
    },
    {
      title: "Community Driven",
      description: "Join thousands of fitness enthusiasts",
      icon: Users,
    },
    {
      title: "Instant Payouts",
      description: "Winners receive rewards within 24 hours",
      icon: Clock,
    },
  ]

  const challengeTypes = [
    {
      title: "Step Challenges",
      description: "Daily, weekly, or monthly step goals",
      metric: "10K+ steps/day",
      icon: Flame,
    },
    {
      title: "Running Challenges",
      description: "Distance or time-based running goals",
      metric: "5K to Marathon",
      icon: TrendingUp,
    },
    {
      title: "Cycling Challenges",
      description: "Track your rides and compete",
      metric: "100km/week",
      icon: Target,
    },
    {
      title: "Workout Challenges",
      description: "Gym sessions and home workouts",
      metric: "Calories burned",
      icon: Star,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-background" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm mb-6">
              <Zap className="w-4 h-4" />
              <span>Turn Fitness Into Competition</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How <span className="text-accent">FitRival</span> Works
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join challenges, compete with others, and earn real rewards for achieving your fitness goals. 
              Here&apos;s how it all works.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/challenges">
                <Button size="lg" variant="outline">
                  Browse Challenges
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              5 Simple Steps to Victory
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From signing up to earning rewards, here&apos;s your journey to fitness success
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className="relative flex items-start gap-6 p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors"
              >
                {index < steps.length - 1 && (
                  <div className="absolute left-[2.75rem] top-24 w-0.5 h-16 bg-gradient-to-b from-accent to-transparent" />
                )}
                <div className={`w-14 h-14 rounded-2xl ${step.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <step.icon className={`w-7 h-7 ${step.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl font-bold text-accent/30">{step.number}</span>
                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Challenge Types
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find the perfect challenge for your fitness style
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {challengeTypes.map((type) => (
              <Card key={type.title} className="text-center hover:border-accent/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <type.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{type.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{type.description}</p>
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm">
                    {type.metric}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose FitRival?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center hover:border-accent/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Common Questions
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Is FitRival free to use?",
                  a: "Yes! Creating an account and browsing challenges is completely free. You only stake tokens when joining competitive challenges.",
                },
                {
                  q: "How are winners determined?",
                  a: "Winners are determined by verified fitness data synced from your connected devices. Our anti-cheat system ensures fair competition.",
                },
                {
                  q: "What devices are supported?",
                  a: "We support Apple Watch, Fitbit, Garmin, Samsung Health, Google Fit, and iPhone/Android health apps.",
                },
                {
                  q: "How do I withdraw my winnings?",
                  a: "Withdrawals are processed within 24-48 hours to your linked payment method after KYC verification.",
                },
              ].map((faq, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-foreground mb-2">{faq.q}</h3>
                        <p className="text-muted-foreground">{faq.a}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/help">
                <Button variant="outline">
                  View All FAQs
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Award className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Start Winning?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of fitness enthusiasts competing for glory and rewards.
            </p>
            <Link href="/auth">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Create Free Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <Link href="/" className="text-2xl font-bold text-accent">
            FitRival
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            &copy; 2024 FitRival. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
