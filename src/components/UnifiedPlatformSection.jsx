import React, { useState } from 'react'

const PLATFORM_CARDS = [
  {
    id: 'response',
    title: 'Response',
    description: 'Manage incidents from start to finish',
    pathD: 'M 0 58 H 65 Q 85 58 85 78 V 118 Q 85 138 105 138 H 160',
  },
  {
    id: 'oncall',
    title: 'On-call',
    description: 'Bring the right experts together',
    pathD: 'M 0 58 H 45 Q 65 58 65 78 V 118 Q 65 138 85 138 H 160',
  },
  {
    id: 'aisre',
    title: 'AI SRE',
    description: 'Fix incidents faster with AI-powered support',
    pathD: 'M 0 218 H 65 Q 85 218 85 198 V 158 Q 85 138 105 138 H 160',
  },
  {
    id: 'status',
    title: 'Status Pages',
    description: 'Keep users informed in real time',
    pathD: 'M 0 218 H 45 Q 65 218 65 198 V 158 Q 65 138 85 138 H 160',
  },
]

export default function UnifiedPlatformSection() {
  const [activeCard, setActiveCard] = useState('aisre')

  return (
    <section
      id="unified-platform"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl md:text-[42px]">
          Unified incident platform
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#9195AB]">
          From first alert to full resolution, equip your team with the tools to
          act fast, minimize disruptions, and keep customers informed.
        </p>
      </div>

      {/* 2x2 Cards + Circuit Connector + AI Core Hub */}
      <div className="mt-12 flex flex-col items-center gap-8 lg:mt-16 lg:flex-row lg:justify-between lg:gap-0">
        {/* Left 2x2 Grid */}
        <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2 lg:w-[54%]">
          {PLATFORM_CARDS.map((card) => {
            const isActive = activeCard === card.id
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCard(card.id)}
                onMouseEnter={() => setActiveCard(card.id)}
                className={`group cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-indigo-400/55 bg-[#111325] shadow-[0_0_32px_rgba(79,70,229,0.28)]'
                    : 'border-white/[0.08] bg-[#090A12] hover:border-white/20 hover:bg-[#0D0F1C]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {card.title}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.9)]'
                        : 'bg-white/15 group-hover:bg-white/35'
                    }`}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#8E92A8]">
                  {card.description}
                </p>
              </button>
            )
          })}
        </div>

        {/* Center Animated Circuit Traces (Desktop) */}
        <div className="hidden h-64 w-36 shrink-0 items-center justify-center lg:flex">
          <svg
            viewBox="0 0 160 276"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Base PCB trace lines */}
            <path
              d="M 0 58 H 64 Q 82 58 82 76 V 120 Q 82 138 100 138 H 160"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.5"
            />
            <path
              d="M 0 218 H 64 Q 82 218 82 200 V 156 Q 82 138 100 138 H 160"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="138"
              x2="160"
              y2="138"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />

            {/* Animated energy pulse along top or bottom trace */}
            <path
              d={
                activeCard === 'response' || activeCard === 'oncall'
                  ? 'M 0 58 H 64 Q 82 58 82 76 V 120 Q 82 138 100 138 H 160'
                  : 'M 0 218 H 64 Q 82 218 82 200 V 156 Q 82 138 100 138 H 160'
              }
              fill="none"
              stroke="#6366F1"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="animate-flow-pulse"
            />
          </svg>
        </div>

        {/* Right: Glowing AI Processor Chip */}
        <div className="relative flex items-center justify-center lg:w-[28%]">
          {/* Radiating circuit traces behind the AI chip */}
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute h-56 w-56 opacity-70"
            aria-hidden="true"
          >
            <g stroke="rgba(99,102,241,0.32)" strokeWidth="1.2" fill="none">
              <path d="M110 20 V52" />
              <path d="M110 168 V200" />
              <path d="M20 110 H52" />
              <path d="M168 110 H200" />
              <path d="M74 28 V42 L84 52" />
              <path d="M146 28 V42 L136 52" />
              <path d="M74 192 V178 L84 168" />
              <path d="M146 192 V178 L136 168" />
              <path d="M28 74 H42 L52 84" />
              <path d="M28 146 H42 L52 136" />
              <path d="M192 74 H178 L168 84" />
              <path d="M192 146 H178 L168 136" />
            </g>
            {[
              [110, 18],
              [110, 202],
              [18, 110],
              [202, 110],
              [74, 26],
              [146, 26],
              [74, 194],
              [146, 194],
              [26, 74],
              [26, 146],
              [194, 74],
              [194, 146],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="2.5"
                fill="#818CF8"
                opacity="0.85"
              />
            ))}
          </svg>

          <div className="relative flex h-28 w-28 items-center justify-center rounded-[24px] border border-indigo-300/45 bg-gradient-to-br from-[#5B65FC] via-[#414AF0] to-[#272FC4] shadow-[0_0_55px_rgba(79,70,229,0.58),inset_0_1px_2px_rgba(255,255,255,0.45)] transition-transform duration-300 hover:scale-[1.03] sm:h-32 sm:w-32">
            <span className="text-4xl font-bold tracking-tight text-white sm:text-[42px]">
              AI
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
