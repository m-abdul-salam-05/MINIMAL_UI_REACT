import React, { useState } from 'react'
import DashboardPreview from './DashboardPreview'

const INCIDENT_MESSAGES = [
  {
    id: 1,
    author: 'Nick Wilson',
    email: 'nicky@gmail.com',
    avatarBg: 'from-sky-400 to-indigo-500',
    initials: 'NW',
    text: 'Looks like the system is a bit slow right now.',
    time: '09:45',
  },
  {
    id: 2,
    author: 'Elizabeth Belle',
    email: 'elizabethb@gmail.com',
    avatarBg: 'from-amber-300 to-rose-400',
    initials: 'EB',
    tag: 'Fixing',
    code: 'INC-1982',
    duration: '1m 7s',
    text: 'High-end metrics service and cache cluster scaling.',
  },
  {
    id: 3,
    author: 'Elizabeth Belle',
    email: 'elizabethb@gmail.com',
    avatarBg: 'from-amber-300 to-rose-400',
    initials: 'EB',
    tag: 'Resolved',
    code: 'INC-19',
    text: 'This issue has been resolved. Service healthy.',
  },
]

const SPARK_DOTS = [
  { top: '62%', left: '12%' },
  { top: '74%', left: '24%' },
  { top: '58%', left: '38%' },
  { top: '82%', left: '49%' },
  { top: '69%', left: '63%' },
  { top: '86%', left: '78%' },
  { top: '66%', left: '88%' },
  { top: '78%', left: '16%' },
  { top: '90%', left: '34%' },
  { top: '75%', left: '56%' },
]

export default function CapabilitiesSection({ onOpenModal }) {
  const [selectedMsg, setSelectedMsg] = useState(2)

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="text-center">
        <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl md:text-[42px]">
          All-in-one platform
          <br />
          capabilities
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Top-Left: Vibrant Blue Card */}
        <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#4D56FA] via-[#3E47F0] to-[#2B34D4] p-7 text-white shadow-[0_20px_60px_-15px_rgba(67,76,247,0.45)] sm:p-8 lg:col-span-5">
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold leading-snug tracking-tight">
              Your world,
              <br />
              simplified in
              <br />
              one dashboard.
            </h3>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-indigo-100/90 sm:text-[13px]">
              Gain full visibility across your systems with real-time insights
              and effortless control.
            </p>
          </div>

          {/* Subtle Constellation Sparkles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {SPARK_DOTS.map((dot, idx) => (
              <span
                key={idx}
                className="animate-twinkle absolute h-1.5 w-1.5 rounded-full bg-white/70"
                style={{
                  top: dot.top,
                  left: dot.left,
                  animationDelay: `${idx * 0.35}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Top-Right: Angled Dashboard Preview Card */}
        <div className="relative min-h-[260px] overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#090A13] p-5 sm:min-h-[310px] sm:p-6 lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.28),transparent_70%)] blur-2xl"
          />
          <div className="relative h-[220px] w-full sm:h-[260px]">
            <div className="absolute top-1 left-0 w-[860px] origin-top-left -rotate-2 scale-[0.42] sm:left-3 sm:scale-[0.64] lg:scale-[0.62]">
              <DashboardPreview compact />
            </div>
          </div>
        </div>

        {/* Bottom-Left: Quick Issue Resolution Chat Feed */}
        <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#090A13] p-6 sm:p-8 lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-5">
              <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white">
                Quick issue
                <br />
                resolution
              </h3>
            </div>

            <div className="space-y-2.5 sm:col-span-7">
              {INCIDENT_MESSAGES.map((msg) => {
                const isSelected = selectedMsg === msg.id
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => setSelectedMsg(msg.id)}
                    className={`w-full cursor-pointer rounded-2xl border p-3 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-400/50 bg-[#131628] shadow-[0_8px_24px_rgba(67,76,247,0.18)]'
                        : 'border-white/[0.07] bg-[#0E101C]/90 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${msg.avatarBg} text-[9px] font-bold text-slate-950`}
                        >
                          {msg.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-medium text-white">
                            {msg.author}
                          </div>
                          <div className="truncate text-[9px] text-[#7D8198]">
                            {msg.email}
                          </div>
                        </div>
                      </div>
                      {msg.time && (
                        <span className="text-[10px] text-[#75798F]">
                          {msg.time}
                        </span>
                      )}
                    </div>

                    {msg.tag && (
                      <div className="mt-2 flex items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                            msg.tag === 'Fixing'
                              ? 'bg-[#434CF7] text-white'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {msg.tag}
                        </span>
                        <span className="text-[10px] font-medium text-[#B8BBCF]">
                          {msg.code}
                        </span>
                        {msg.duration && (
                          <span className="text-[10px] text-[#75798F]">
                            {msg.duration}
                          </span>
                        )}
                      </div>
                    )}

                    <p className="mt-1.5 text-[11px] leading-snug text-[#B4B8CE]">
                      {msg.text}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom-Right: AI SRE Automation Card */}
        <div className="flex min-h-[290px] flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#090A13] p-7 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
              AI SRE fixes issues like your best engineer — automatically.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#9094AA] sm:text-[13px]">
              Detects problems, suggests fixes, and restores systems fast.
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenModal('aisre')}
              className="cursor-pointer rounded-full border border-indigo-400/35 bg-[#1B204A]/80 px-5 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(67,76,247,0.25)] transition-all duration-200 hover:border-indigo-400/70 hover:bg-[#2E3799]"
            >
              Discover
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
