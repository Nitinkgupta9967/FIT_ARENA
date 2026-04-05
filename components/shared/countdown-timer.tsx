'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CountdownTimerProps {
  endTime: Date
  size?: 'sm' | 'md' | 'lg'
  showLabels?: boolean
}

export function CountdownTimer({ endTime, size = 'md', showLabels = false }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const diff = endTime.getTime() - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isEnded: true }
    
    return {
      days: Math.floor(diff / (24 * 60 * 60 * 1000)),
      hours: Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)),
      minutes: Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)),
      seconds: Math.floor((diff % (60 * 1000)) / 1000),
      isEnded: false,
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [endTime])

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  const isLast24Hours = timeLeft.days === 0
  const isUrgent = isLast24Hours && timeLeft.hours < 1

  if (timeLeft.isEnded) {
    return (
      <span className={`${sizeClasses[size]} font-bold text-[#FF4444]`}>
        ENDED
      </span>
    )
  }

  if (!isLast24Hours) {
    return (
      <div className={`flex items-center gap-1 ${sizeClasses[size]} text-white`}>
        {timeLeft.days > 0 && (
          <>
            <span className="font-bold">{timeLeft.days}</span>
            <span className="text-[#6B6B6B]">d</span>
          </>
        )}
        <span className="font-bold">{timeLeft.hours}</span>
        <span className="text-[#6B6B6B]">h</span>
        {timeLeft.days === 0 && (
          <>
            <span className="font-bold">{timeLeft.minutes}</span>
            <span className="text-[#6B6B6B]">m</span>
          </>
        )}
      </div>
    )
  }

  // Last 24 hours - show HH:MM:SS
  return (
    <div className={`font-mono ${sizeClasses[size]} ${isUrgent ? 'text-[#FF4444] animate-live-pulse' : 'text-[#FF6B35]'}`}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={`${timeLeft.hours}-${timeLeft.minutes}-${timeLeft.seconds}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="font-bold"
        >
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </motion.span>
      </AnimatePresence>
      {showLabels && (
        <div className="flex justify-between text-xs text-[#6B6B6B] mt-1">
          <span>hrs</span>
          <span>min</span>
          <span>sec</span>
        </div>
      )}
    </div>
  )
}

interface CountUpProps {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function CountUp({ end, duration = 2, prefix = '', suffix = '', className = '' }: CountUpProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span className={className}>
      {prefix}{count.toLocaleString('en-IN')}{suffix}
    </span>
  )
}

export function LiveCounter({ value, className = '' }: { value: number; className?: string }) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    // Simulate live updates
    const interval = setInterval(() => {
      setDisplayValue(prev => prev + Math.floor(Math.random() * 100))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.span 
      key={displayValue}
      initial={{ opacity: 0.5, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      className={className}
    >
      {displayValue.toLocaleString('en-IN')}
    </motion.span>
  )
}
