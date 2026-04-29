'use client'

import { useEffect, useState } from 'react'

const PHASES = [
  'Analyzing your context...',
  'Identifying the right approach...',
  'Crafting your headline...',
  'Applying Okta brand guidelines...',
  'Assembling your one-pager...',
]

export function LoadingState() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setPhaseIndex(i => (i + 1) % PHASES.length)
        setVisible(true)
      }, 400)
    }, 2800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 px-6">
      {/* Animated dots */}
      <div className="flex items-center gap-2">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-sky animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      {/* Phase text */}
      <div
        className="text-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      >
        <p className="text-[18px] font-semibold text-carbon tracking-tight">
          {PHASES[phaseIndex]}
        </p>
        <p className="text-[14px] text-slate mt-2">
          This usually takes 10–15 seconds
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-sand rounded-full overflow-hidden">
        <div
          className="h-full bg-sky rounded-full"
          style={{
            width: `${((phaseIndex + 1) / PHASES.length) * 100}%`,
            transition: 'width 2.8s ease',
          }}
        />
      </div>
    </div>
  )
}
