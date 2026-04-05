import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Privacy Policy | FitRival",
  description: "Learn how FitRival collects, uses, and protects your personal information and fitness data.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: April 1, 2024</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">We collect the following types of information:</p>
            
            <h3 className="text-xl font-semibold text-foreground mb-2">Personal Information</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Name, email address, and phone number</li>
              <li>Profile photo and biography</li>
              <li>Payment information (processed securely via third-party providers)</li>
              <li>Identity verification documents for KYC compliance</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-2">Fitness Data</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Steps, distance, and calories burned</li>
              <li>Workout duration and type</li>
              <li>Heart rate and health metrics (if shared)</li>
              <li>GPS location data during tracked activities</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-2">Technical Data</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Device information and operating system</li>
              <li>IP address and browser type</li>
              <li>App usage patterns and preferences</li>
              <li>Connected device identifiers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">We use your information to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Provide and improve our fitness challenge platform</li>
              <li>Verify challenge participation and determine winners</li>
              <li>Process payments and distribute rewards</li>
              <li>Prevent fraud and ensure fair competition</li>
              <li>Send notifications about challenges and updates</li>
              <li>Personalize your experience and recommendations</li>
              <li>Analyze usage patterns to improve our services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Information Sharing</h2>
            <p className="text-muted-foreground mb-4">We may share your information with:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Other Users:</strong> Your public profile, challenge participation, and leaderboard rankings</li>
              <li><strong>Service Providers:</strong> Payment processors, cloud storage, analytics services</li>
              <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              We do not sell your personal information to third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
            <p className="text-muted-foreground">
              We implement industry-standard security measures to protect your data, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
              <li>End-to-end encryption for sensitive data</li>
              <li>Secure payment processing (PCI-DSS compliant)</li>
              <li>Regular security audits and penetration testing</li>
              <li>Access controls and authentication measures</li>
              <li>Secure data centers with physical security</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Connected Fitness Devices</h2>
            <p className="text-muted-foreground">
              When you connect fitness devices (Apple Watch, Fitbit, Garmin, etc.), we access 
              only the data necessary for challenge verification. You can disconnect devices 
              at any time through your account settings. We sync data in real-time and store 
              it securely on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate information</li>
              <li>Delete your account and data</li>
              <li>Export your data in a portable format</li>
              <li>Opt out of marketing communications</li>
              <li>Object to certain processing activities</li>
              <li>Withdraw consent where applicable</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Data Retention</h2>
            <p className="text-muted-foreground">
              We retain your data for as long as your account is active or as needed to provide 
              services. Challenge data and transaction records are kept for 7 years for legal 
              compliance. You may request deletion of your account, but certain data may be 
              retained for legal or fraud prevention purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Cookies and Tracking</h2>
            <p className="text-muted-foreground">
              We use cookies and similar technologies to improve your experience, analyze 
              usage, and deliver personalized content. You can manage cookie preferences 
              through your browser settings. Essential cookies required for service 
              functionality cannot be disabled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Children&apos;s Privacy</h2>
            <p className="text-muted-foreground">
              FitRival is not intended for users under 18 years of age. We do not knowingly 
              collect personal information from children. If we discover that we have 
              collected data from a minor, we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">10. International Transfers</h2>
            <p className="text-muted-foreground">
              Your data may be transferred to and processed in countries outside your 
              residence. We ensure appropriate safeguards are in place, including Standard 
              Contractual Clauses approved by relevant authorities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to This Policy</h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy periodically. We will notify you of 
              significant changes via email or in-app notification. Your continued use 
              of the Service after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
            <p className="text-muted-foreground">
              For privacy-related questions or to exercise your rights, contact our Data 
              Protection Officer at:
            </p>
            <p className="text-accent mt-2">privacy@fitrival.com</p>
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
