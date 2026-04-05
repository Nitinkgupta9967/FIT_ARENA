import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'FitRival - Compete. Sweat. Win.',
  description: 'Join fitness challenges with real prize pools. Track verified physical activity via wearables and win real money.',
  keywords: ['fitness', 'competition', 'challenges', 'prize money', 'wearables', 'health', 'running', 'walking', 'cycling'],
  authors: [{ name: 'FitRival' }],
  openGraph: {
    title: 'FitRival - Turn Every Step Into Real Money',
    description: 'Join fitness challenges with real prize pools. The fittest wins.',
    type: 'website',
    siteName: 'FitRival',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FitRival - Compete. Sweat. Win.',
    description: 'Join fitness challenges with real prize pools. The fittest wins.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#0D0D0D] text-white`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
