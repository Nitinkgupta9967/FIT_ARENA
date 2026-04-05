"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  HelpCircle, 
  Search, 
  ChevronDown,
  ChevronRight,
  Trophy,
  Wallet,
  Smartphone,
  Shield,
  Users,
  Zap,
  MessageSquare,
  Mail,
  ArrowLeft
} from "lucide-react"
import Link from "next/link"

const faqCategories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Zap,
    faqs: [
      {
        q: "How do I create an account?",
        a: "Download the FitRival app or visit our website. Click 'Sign Up' and enter your email, create a password, and verify your email address. You can also sign up using Google or Apple ID for faster registration.",
      },
      {
        q: "Is FitRival free to use?",
        a: "Yes! Creating an account, browsing challenges, and tracking your fitness is completely free. You only stake FIT tokens when joining competitive challenges. Free challenges are also available for practice.",
      },
      {
        q: "What devices are supported?",
        a: "We support Apple Watch, Fitbit, Garmin, Samsung Galaxy Watch, Google Fit, Apple Health, and most Android fitness apps. You can connect multiple devices and we'll use the most accurate data available.",
      },
      {
        q: "How do I connect my fitness tracker?",
        a: "Go to Settings > Connected Devices > Add New Device. Select your device type and follow the authorization steps. Most connections require granting FitRival permission to access your fitness data.",
      },
    ],
  },
  {
    id: "challenges",
    title: "Challenges",
    icon: Trophy,
    faqs: [
      {
        q: "How do challenges work?",
        a: "Challenges have specific fitness goals (like 10,000 steps daily for a week). You stake FIT tokens to join, complete activities tracked by your device, and compete against other participants. Top performers share the prize pool.",
      },
      {
        q: "Can I create my own challenge?",
        a: "Yes! Go to Create Challenge, set your parameters (activity type, duration, goals, entry fee), and publish. You can make it public or invite friends with a private code.",
      },
      {
        q: "What happens if I can't complete a challenge?",
        a: "If you don't complete the minimum requirements, your stake goes to the prize pool for winners. Partial completion still counts towards your final rank, so keep trying!",
      },
      {
        q: "How are winners determined?",
        a: "Winners are determined by verified fitness data from connected devices. Our algorithms prevent cheating by analyzing patterns and flagging suspicious activity. Results are final 24 hours after challenge ends.",
      },
      {
        q: "Can I join multiple challenges?",
        a: "Absolutely! You can participate in as many challenges as you want. Just make sure you can realistically complete them all - your performance in each is tracked separately.",
      },
    ],
  },
  {
    id: "wallet",
    title: "Wallet & Payments",
    icon: Wallet,
    faqs: [
      {
        q: "How do I add funds?",
        a: "Go to Wallet > Add Funds. We accept credit/debit cards, UPI, bank transfers, and popular digital wallets. A small processing fee (2%) applies to deposits.",
      },
      {
        q: "How do I withdraw winnings?",
        a: "Go to Wallet > Withdraw. Select your payment method and amount. Withdrawals require completed KYC verification and typically process within 2-3 business days.",
      },
      {
        q: "What is KYC verification?",
        a: "KYC (Know Your Customer) verification confirms your identity for regulatory compliance. You'll need to submit a government ID and selfie. This is required for withdrawals over 500 FIT.",
      },
      {
        q: "Are there any fees?",
        a: "Deposit fee: 2%. Platform fee on winnings: 10% (deducted from prize pool). Withdrawal fee: 1%. All fees are clearly shown before any transaction.",
      },
      {
        q: "What is FIT currency?",
        a: "FIT is our in-app currency. 100 FIT = $1 USD. You can earn FIT through challenges, referrals, and achievements, or purchase it directly.",
      },
    ],
  },
  {
    id: "tracking",
    title: "Activity Tracking",
    icon: Smartphone,
    faqs: [
      {
        q: "Why isn't my activity syncing?",
        a: "Check that your device is connected in Settings > Connected Devices. Ensure the FitRival app has permission to access health data. Try disconnecting and reconnecting your device. Syncs happen every 15 minutes.",
      },
      {
        q: "Can I manually log activities?",
        a: "For fair competition, most challenges require automatic device tracking. Some casual challenges allow manual entry, but these entries are marked and may not count towards prize pools.",
      },
      {
        q: "How accurate is the tracking?",
        a: "We use data directly from your fitness devices, which are designed for accuracy. Our anti-cheat system flags anomalies (like 50,000 steps in an hour) for review.",
      },
      {
        q: "What activities can be tracked?",
        a: "Steps, running, walking, cycling, swimming (water-resistant devices), gym workouts, yoga, and more. Each challenge specifies which activities count towards goals.",
      },
    ],
  },
  {
    id: "security",
    title: "Privacy & Security",
    icon: Shield,
    faqs: [
      {
        q: "Is my data safe?",
        a: "Yes. We use industry-standard encryption, secure data centers, and never sell your personal information. Your fitness data is only used for challenge verification and personal stats.",
      },
      {
        q: "Who can see my activity?",
        a: "You control your privacy settings. By default, only your challenge rankings are public. You can make your profile private or choose what information to share.",
      },
      {
        q: "How do you prevent cheating?",
        a: "Our anti-fraud system analyzes activity patterns, device signatures, and historical data. Suspicious activities trigger reviews, and cheaters are permanently banned with forfeited stakes.",
      },
      {
        q: "Can I delete my account?",
        a: "Yes. Go to Settings > Delete Account. This permanently removes your profile and personal data. Transaction records are retained for legal compliance.",
      },
    ],
  },
  {
    id: "social",
    title: "Social & Community",
    icon: Users,
    faqs: [
      {
        q: "How do I add friends?",
        a: "Search for users by username, scan their QR code, or share your invite link. You can also connect with contacts who are already on FitRival.",
      },
      {
        q: "Can I create private challenges with friends?",
        a: "Yes! When creating a challenge, toggle 'Private Challenge' and share the unique code with your friends. Only people with the code can join.",
      },
      {
        q: "How does the referral program work?",
        a: "Share your referral code with friends. When they sign up and complete their first challenge, you both earn 500 FIT. There's no limit to referral earnings!",
      },
    ],
  },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedCategory, setExpandedCategory] = useState<string | null>("getting-started")
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const filteredCategories = faqCategories.map((category) => ({
    ...category,
    faqs: category.faqs.filter(
      (faq) =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.faqs.length > 0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Help Center</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about FitRival. Can&apos;t find what you&apos;re looking for? 
            Contact our support team.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for answers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 text-lg"
          />
        </div>

        {/* FAQ Categories */}
        <div className="space-y-4 mb-12">
          {filteredCategories.map((category) => (
            <Card key={category.id}>
              <button
                onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-semibold text-foreground">{category.title}</span>
                  <span className="text-sm text-muted-foreground">({category.faqs.length})</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedCategory === category.id ? "rotate-180" : ""
                }`} />
              </button>

              <AnimatePresence>
                {expandedCategory === category.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-2">
                        {category.faqs.map((faq, index) => (
                          <div
                            key={index}
                            className="border border-border rounded-lg overflow-hidden"
                          >
                            <button
                              onClick={() => setExpandedFaq(
                                expandedFaq === `${category.id}-${index}` 
                                  ? null 
                                  : `${category.id}-${index}`
                              )}
                              className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
                            >
                              <span className="font-medium text-foreground pr-4">{faq.q}</span>
                              <ChevronRight className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                                expandedFaq === `${category.id}-${index}` ? "rotate-90" : ""
                              }`} />
                            </button>
                            <AnimatePresence>
                              {expandedFaq === `${category.id}-${index}` && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="px-4 pb-4"
                                >
                                  <p className="text-muted-foreground">{faq.a}</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>

        {/* Contact Support */}
        <Card className="border-accent/30 bg-accent/5">
          <CardContent className="p-8 text-center">
            <MessageSquare className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Still need help?</h2>
            <p className="text-muted-foreground mb-6">
              Our support team is available 24/7 to assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat with Support
                </Button>
              </Link>
              <Button variant="outline">
                <Mail className="w-4 h-4 mr-2" />
                Email: support@fitrival.com
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <Link href="/" className="text-2xl font-bold text-accent">
            FitRival
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            &copy; 2024 FitRival. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
