import React from 'react'

const STARS = [
  { top: '8%', left: '12%', size: 2, delay: '0s' },
  { top: '14%', left: '28%', size: 1.5, delay: '1.1s' },
  { top: '10%', left: '46%', size: 2, delay: '2.2s' },
  { top: '18%', left: '64%', size: 1.5, delay: '0.6s' },
  { top: '9%', left: '82%', size: 2, delay: '1.8s' },
  { top: '26%', left: '18%', size: 1.5, delay: '2.9s' },
  { top: '31%', left: '37%', size: 2, delay: '0.4s' },
  { top: '24%', left: '75%', size: 1.5, delay: '1.5s' },
  { top: '36%', left: '89%', size: 2, delay: '2.6s' },
  { top: '42%', left: '8%', size: 1.5, delay: '0.9s' },
  { top: '48%', left: '92%', size: 1.5, delay: '2.1s' },
  { top: '20%', left: '54%', size: 1.5, delay: '3.2s' },
  { top: '33%', left: '62%', size: 2, delay: '1.3s' },
  { top: '15%', left: '94%', size: 1.5, delay: '0.3s' },
  { top: '6%', left: '34%', size: 1.5, delay: '2.5s' },
  { top: '28%', left: '5%', size: 2, delay: '1.7s' },
]

export default function Starfield({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-twinkle absolute rounded-full bg-white/80 shadow-[0_0_6px_rgba(147,197,253,0.65)]"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  )
}
