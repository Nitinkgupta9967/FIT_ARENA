import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Terms of Service | FitRival",
  description: "Read the FitRival Terms of Service to understand your rights and responsibilities when using our platform.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: April 1, 2024</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing or using FitRival (&quot;Service&quot;), you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our Service. We reserve the right 
              to modify these terms at any time, and your continued use of the Service constitutes 
              acceptance of any modifications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Eligibility</h2>
            <p className="text-muted-foreground mb-4">To use FitRival, you must:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Be at least 18 years of age</li>
              <li>Have the legal capacity to enter into binding agreements</li>
              <li>Not be prohibited from using the Service under applicable laws</li>
              <li>Complete identity verification (KYC) for monetary transactions</li>
              <li>Reside in a jurisdiction where fitness challenges with stakes are permitted</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Account Registration</h2>
            <p className="text-muted-foreground">
              You must provide accurate, current, and complete information during registration. 
              You are responsible for maintaining the confidentiality of your account credentials 
              and for all activities that occur under your account. You agree to notify us 
              immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Challenge Participation</h2>
            <p className="text-muted-foreground mb-4">When participating in challenges, you agree to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Provide accurate fitness data through verified connected devices</li>
              <li>Not use any form of cheating, manipulation, or fraudulent activity</li>
              <li>Accept that challenge results are final once verified</li>
              <li>Understand that stakes are non-refundable once a challenge begins</li>
              <li>Comply with challenge-specific rules and requirements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Payments and Rewards</h2>
            <p className="text-muted-foreground mb-4">Regarding financial transactions:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>All deposits must come from verified payment sources</li>
              <li>Platform fees (typically 10%) are deducted from prize pools</li>
              <li>Withdrawals require completed KYC verification</li>
              <li>Processing times vary by payment method (2-5 business days)</li>
              <li>We reserve the right to withhold funds pending fraud investigation</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Prohibited Conduct</h2>
            <p className="text-muted-foreground mb-4">You agree not to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Manipulate fitness data or use automated tracking tools</li>
              <li>Create multiple accounts or impersonate others</li>
              <li>Engage in collusion or match-fixing</li>
              <li>Use the Service for money laundering or illegal activities</li>
              <li>Harass, abuse, or threaten other users</li>
              <li>Attempt to reverse engineer or compromise our systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground">
              All content, features, and functionality of FitRival are owned by us and are 
              protected by copyright, trademark, and other intellectual property laws. You may 
              not copy, modify, distribute, or create derivative works without our express 
              written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground">
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND. 
              WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE. 
              FITNESS ACTIVITIES CARRY INHERENT RISKS, AND YOU PARTICIPATE AT YOUR OWN RISK.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, FITRIVAL SHALL NOT BE LIABLE FOR ANY 
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM 
              YOUR USE OF THE SERVICE, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, 
              OR PHYSICAL INJURY.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Termination</h2>
            <p className="text-muted-foreground">
              We reserve the right to suspend or terminate your account at any time for 
              violation of these terms or for any other reason at our sole discretion. Upon 
              termination, your right to use the Service will cease immediately, and any 
              pending challenges will be handled according to our dispute resolution process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">11. Governing Law</h2>
            <p className="text-muted-foreground">
              These Terms shall be governed by and construed in accordance with the laws of 
              the State of Delaware, without regard to its conflict of law provisions. Any 
              disputes shall be resolved through binding arbitration in accordance with the 
              rules of the American Arbitration Association.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about these Terms of Service, please contact us at:
            </p>
            <p className="text-accent mt-2">legal@fitrival.com</p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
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
