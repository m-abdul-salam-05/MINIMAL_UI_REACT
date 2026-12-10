import React, { useState } from 'react'
import { BarChart2, FileText, ArrowDown, GitMerge, Sparkles } from 'lucide-react'

const TOP_CARDS = [
  {
    id: 'insights',
    title: 'Insights',
    description:
      'Identify patterns, cut through the noise, and speed up response times.',
    icon: BarChart2,
    tiltClass: 'md:-rotate-2',
  },
  {
    id: 'catalog',
    title: 'Catalog',
    description:
      'Access the right and relevant context for your team instantly.',
    icon: FileText,
    tiltClass: 'md:rotate-2',
  },
]

const BOTTOM_CARDS = [
  {
    id: 'integrations',
    title: 'Integrations',
    description:
      'Bring together the tools you already use and take action from one place.',
    icon: ArrowDown,
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'workflows',
    title: 'Workflows',
    description:
      'Automate incident handling and maintain consistency at scale.',
    icon: GitMerge,
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'ai',
    title: 'AI',
    description:
      'Intelligence, context, and power at the heart of every incident.',
    icon: Sparkles,
    tiltClass: 'md:rotate-2',
  },
]

function FoundationCard({ card, isActive, onActivate }) {
  const Icon = card.icon
  return (
    <button
      type="button"
      onClick={() => onActivate(card.id)}
      onMouseEnter={() => onActivate(card.id)}
      className={`group flex w-full cursor-pointer flex-col items-center rounded-[22px] border p-7 text-center transition-all duration-300 ${
        isActive
          ? 'rotate-0 scale-[1.02] border-indigo-300/45 bg-gradient-to-b from-[#4E57FA] to-[#323BE0] text-white shadow-[0_22px_55px_-12px_rgba(67,76,247,0.55)]'
          : `${card.tiltClass} border-white/[0.08] bg-[#0B0C15] text-white hover:rotate-0 hover:border-white/20 hover:bg-[#101221]`
      }`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
          isActive
            ? 'border-white/25 bg-white/15 text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
            : 'border-indigo-400/30 bg-gradient-to-b from-[#4952F6]/35 to-[#2B33BA]/35 text-indigo-200 shadow-[0_0_20px_rgba(67,76,247,0.25)]'
        }`}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>

      <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
        {card.title}
      </h3>
      <p
        className={`mt-2 max-w-[210px] text-xs leading-relaxed transition-colors ${
          isActive ? 'text-indigo-100/90' : 'text-[#8F93AA]'
        }`}
      >
        {card.description}
      </p>
    </button>
  )
}

export default function FoundationSection() {
  const [activeId, setActiveId] = useState('integrations')

  return (
    <section
      id="foundation"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl md:text-[42px]">
          Built on a solid foundation
        </h2>
      </div>

      <div className="mt-12 space-y-5 sm:mt-14">
        {/* Top Row: 2 Centered Cards */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-5 sm:grid-cols-2">
          {TOP_CARDS.map((card) => (
            <FoundationCard
              key={card.id}
              card={card}
              isActive={activeId === card.id}
              onActivate={setActiveId}
            />
          ))}
        </div>

        {/* Bottom Row: 3 Centered Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
          {BOTTOM_CARDS.map((card) => (
            <FoundationCard
              key={card.id}
              card={card}
              isActive={activeId === card.id}
              onActivate={setActiveId}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
