import { Badge } from '@/components/ui/badge'
import { AlertCircle, Phone, CreditCard, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KYCBadgeProps {
  level?: 0 | 1 | 2 | 3
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const configs = {
  0: {
    icon: AlertCircle,
    text: 'Unverified',
    className: 'bg-[#FF4444]/20 text-[#FF4444] border-[#FF4444]/30',
  },
  1: {
    icon: Phone,
    text: 'Phone Verified',
    className: 'bg-[#FFB800]/20 text-[#FFB800] border-[#FFB800]/30',
  },
  2: {
    icon: CreditCard,
    text: 'PAN Verified',
    className: 'bg-[#00E87A]/20 text-[#00E87A] border-[#00E87A]/30',
  },
  3: {
    icon: CheckCircle,
    text: 'Fully Verified',
    className: 'bg-[#00E87A]/20 text-[#00E87A] border-[#00E87A]/30',
  },
} as const

const sizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
} as const

export function KYCBadge({ level = 3, showText = true, size = 'md' }: KYCBadgeProps) {
  const config = configs[level] || configs[3]
  const Icon = config.icon

  return (
    <Badge variant="outline" className={cn('gap-1', config.className, sizeClasses[size])}>
      <Icon className="w-3 h-3" />
      {showText && <span>{config.text}</span>}
    </Badge>
  )
}

interface KYCBannerProps {
  level: 0 | 1 | 2 | 3
  onUpgrade?: () => void
}

export function KYCBanner({ level, onUpgrade }: KYCBannerProps) {
  if (level >= 2) {
    return (
      <div className="flex items-center gap-2 p-3 rounded-lg bg-[#00E87A]/10 border border-[#00E87A]/30">
        <CheckCircle className="w-5 h-5 text-[#00E87A]" />
        <span className="text-sm text-[#00E87A]">
          {level === 3 ? 'Fully Verified' : 'Verified — Withdraw up to Rs.50,000/month'}
        </span>
      </div>
    )
  }

  if (level === 1) {
    return (
      <button 
        onClick={onUpgrade}
        className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30 w-full text-left"
      >
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-[#FFB800]" />
          <span className="text-sm text-[#FFB800]">Add PAN to withdraw winnings</span>
        </div>
        <span className="text-xs text-[#FFB800]">Verify &rarr;</span>
      </button>
    )
  }

  return (
    <button 
      onClick={onUpgrade}
      className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#FF4444]/10 border border-[#FF4444]/30 w-full text-left"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="w-5 h-5 text-[#FF4444]" />
        <span className="text-sm text-[#FF4444]">Verify your phone to join paid challenges</span>
      </div>
      <span className="text-xs text-[#FF4444]">Verify &rarr;</span>
    </button>
  )
}
