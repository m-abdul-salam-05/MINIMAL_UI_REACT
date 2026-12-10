import React, { useState } from 'react'
import {
  Search,
  Bell,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

const DASHBOARD_TABS = ['Overview', 'Incidents', 'Metrics', 'History', 'Teams']

const CHART_DATASETS = {
  '12 Months': {
    labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    primary: [14, 24, 18, 29, 20, 32],
    secondary: [10, 16, 22, 17, 25, 21],
    peakIndex: 3,
    peakLabel: '12 Incidents',
    peakSub: 'Avg response 4m',
  },
  '30 days': {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'Now'],
    primary: [18, 22, 15, 26, 19, 24],
    secondary: [12, 14, 19, 15, 21, 17],
    peakIndex: 3,
    peakLabel: '8 Incidents',
    peakSub: 'Avg response 3m',
  },
  '7 days': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    primary: [10, 18, 14, 22, 16, 12],
    secondary: [8, 12, 11, 16, 14, 9],
    peakIndex: 3,
    peakLabel: '5 Incidents',
    peakSub: 'Avg response 2m',
  },
  '24 hours': {
    labels: ['00h', '04h', '08h', '12h', '16h', '20h'],
    primary: [6, 9, 16, 13, 19, 11],
    secondary: [4, 7, 11, 10, 14, 8],
    peakIndex: 4,
    peakLabel: '3 Incidents',
    peakSub: 'Auto-mitigated',
  },
}

const SUMMARY_ROWS = [
  { id: 'triage', label: 'Triage', pct: '10%', count: '4 active', color: 'bg-rose-500' },
  { id: 'fixing', label: 'Fixing', pct: '7%', count: '3 in progress', color: 'bg-amber-400' },
  { id: 'investigating', label: 'Investigating', pct: '4%', count: '2 reviewing', color: 'bg-indigo-400' },
]

function buildSmoothPath(values, width, height, maxVal = 36) {
  const stepX = width / (values.length - 1)
  const points = values.map((v, i) => ({
    x: i * stepX,
    y: height - (v / maxVal) * (height - 16) - 8,
  }))

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return { d, points }
}

export default function DashboardPreview({ compact = false }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const [activeRange, setActiveRange] = useState('12 Months')
  const [selectedSummary, setSelectedSummary] = useState('triage')
  const [hoveredPoint, setHoveredPoint] = useState(null)
  const [activeFilter, setActiveFilter] = useState('Overall stats')
  const [priorityLevel, setPriorityLevel] = useState('High')
  const [showAlerts, setShowAlerts] = useState(false)

  const dataset = CHART_DATASETS[activeRange]
  const svgW = 360
  const svgH = 120
  const primaryCurve = buildSmoothPath(dataset.primary, svgW, svgH)
  const secondaryCurve = buildSmoothPath(dataset.secondary, svgW, svgH)
  const activeIdx = hoveredPoint !== null ? hoveredPoint : dataset.peakIndex
  const activePt = primaryCurve.points[activeIdx] || primaryCurve.points[0]

  const cyclePriority = () => {
    setPriorityLevel((prev) =>
      prev === 'High' ? 'Medium' : prev === 'Medium' ? 'Low' : 'High',
    )
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-white/[0.11] bg-[#0B0C14]/95 text-left shadow-[0_28px_90px_-15px_rgba(0,0,0,0.95),0_0_70px_-24px_rgba(79,70,229,0.35)] backdrop-blur-xl ${
        compact ? 'pointer-events-none select-none p-4' : 'p-4 sm:p-6'
      }`}
    >
      {/* Subtle top-edge inner sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
      />

      {/* Top App Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-tight text-white sm:text-sm">
            Resq.io
          </span>
        </div>

        <div className="no-scrollbar order-3 flex w-full items-center justify-start gap-1 overflow-x-auto rounded-full border border-white/[0.07] bg-white/[0.03] p-1 sm:order-2 sm:w-auto sm:justify-center">
          {DASHBOARD_TABS.map((tab) => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/[0.1] text-white shadow-sm'
                    : 'text-[#84879C] hover:text-white/90'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        <div className="relative order-2 flex items-center gap-2 sm:order-3">
          <button
            type="button"
            aria-label="Search incidents"
            onClick={() => setActiveTab('Incidents')}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[#9A9DB2] transition-colors hover:text-white"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowAlerts((prev) => !prev)}
            className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[#9A9DB2] transition-colors hover:text-white"
          >
            <Bell className="h-3.5 w-3.5" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400" />
          </button>
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-500 text-[11px] font-semibold text-slate-950">
            C
          </div>

          {showAlerts && !compact && (
            <div className="absolute top-9 right-0 z-30 w-56 rounded-xl border border-white/10 bg-[#111322] p-3 text-xs shadow-2xl">
              <p className="font-medium text-white">2 automated mitigations</p>
              <p className="mt-1 text-[11px] text-[#8E92A8]">
                AI SRE resolved latency spike in us-east-1 4m ago.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Greeting + KPI Metrics Row */}
      <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-white sm:text-xl">
            Welcome in, Caroline
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {['Overall stats', 'Time periods', 'Assigned', 'Impacts'].map((pill, idx) => {
              const selected = activeFilter === pill
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActiveFilter(pill)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors sm:text-[11px] ${
                    selected
                      ? 'border-indigo-400/50 bg-indigo-500/15 text-indigo-200'
                      : 'border-white/[0.08] bg-white/[0.02] text-[#8A8DA3] hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{pill}</span>
                  {idx >= 2 && <ChevronDown className="h-3 w-3 opacity-70" />}
                </button>
              )
            })}
          </div>
        </div>

        {/* KPI Counters */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold leading-none text-white sm:text-lg">
                38
              </div>
              <div className="mt-1 text-[10px] text-[#7F8399]">Resolved issues</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-400/35 bg-amber-500/10 text-amber-400">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold leading-none text-white sm:text-lg">
                26
              </div>
              <div className="mt-1 text-[10px] text-[#7F8399]">Open issues</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rose-400/35 bg-rose-500/10 text-rose-400">
              <AlertCircle className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold leading-none text-white sm:text-lg">
                103
              </div>
              <div className="mt-1 text-[10px] text-[#7F8399]">Total issues</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Card Bento Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-12">
        {/* Left: Summary Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#10121E]/85 p-3.5 md:col-span-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white">Summary</span>
              <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-[#8E92A8]">
                {activeTab}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {SUMMARY_ROWS.map((row) => {
                const isSelected = selectedSummary === row.id
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedSummary(row.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-2.5 py-2 text-left transition-all ${
                      isSelected
                        ? 'border-indigo-500/35 bg-white/[0.06]'
                        : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${row.color}`} />
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-medium text-white">
                          {row.label}
                        </div>
                        {isSelected && (
                          <div className="text-[9px] text-[#8B8FA6]">{row.count}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 pl-2 text-[11px] font-medium text-[#B8BBCF]">
                      <span>{row.pct}</span>
                      <ChevronRight className="h-3 w-3 text-[#6E728A]" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#989CB2]">Resolution rate</span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                <TrendingUp className="h-2.5 w-2.5" />
                +3%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
            </div>
          </div>
        </div>

        {/* Center: Incident frequency Chart */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#10121E]/85 p-3.5 md:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-white">Incident frequency</span>
            <div className="flex items-center gap-1">
              {Object.keys(CHART_DATASETS).map((range) => {
                const isActive = activeRange === range
                return (
                  <button
                    key={range}
                    type="button"
                    onClick={() => {
                      setActiveRange(range)
                      setHoveredPoint(null)
                    }}
                    className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.12] text-white'
                        : 'text-[#777B91] hover:text-white/80'
                    }`}
                  >
                    {range}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative mt-4">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="h-32 w-full overflow-visible sm:h-36"
              aria-label="Incident frequency chart"
            >
              <defs>
                <linearGradient id="primaryArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0.2, 0.5, 0.8].map((ratio, i) => (
                <line
                  key={i}
                  x1="0"
                  x2={svgW}
                  y1={svgH * ratio}
                  y2={svgH * ratio}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 4"
                />
              ))}

              {/* Area fill under primary line */}
              <path
                d={`${primaryCurve.d} L ${svgW} ${svgH} L 0 ${svgH} Z`}
                fill="url(#primaryArea)"
              />

              {/* Secondary pink/violet trend line */}
              <path
                d={secondaryCurve.d}
                fill="none"
                stroke="#C084FC"
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Primary indigo trend line */}
              <path
                d={primaryCurve.d}
                fill="none"
                stroke="#6366F1"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Vertical guide & interactive nodes */}
              <line
                x1={activePt.x}
                x2={activePt.x}
                y1={activePt.y}
                y2={svgH}
                stroke="rgba(129,140,248,0.45)"
                strokeDasharray="3 3"
              />

              {primaryCurve.points.map((pt, idx) => {
                const isSelected = idx === activeIdx
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(idx)}
                    onClick={() => setHoveredPoint(idx)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="10" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 4.5 : 2.5}
                      fill={isSelected ? '#FFFFFF' : '#818CF8'}
                      stroke={isSelected ? '#6366F1' : 'none'}
                      strokeWidth="2.5"
                    />
                  </g>
                )
              })}
            </svg>

            {/* Floating tooltip badge */}
            <div
              className="pointer-events-none absolute -top-1 z-10 -translate-x-1/2 rounded-lg border border-white/15 bg-[#171929]/95 px-2.5 py-1.5 shadow-xl transition-all duration-200"
              style={{
                left: `${Math.min(Math.max((activePt.x / svgW) * 100, 18), 82)}%`,
              }}
            >
              <div className="text-[10px] font-semibold text-white">
                {hoveredPoint !== null
                  ? `${dataset.primary[hoveredPoint]} Events`
                  : dataset.peakLabel}
              </div>
              <div className="text-[9px] text-[#8E92AA]">
                {dataset.labels[activeIdx]} · {dataset.peakSub}
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between text-[10px] text-[#6B6F85]">
              {dataset.labels.map((label, idx) => (
                <span
                  key={label}
                  className={idx === activeIdx ? 'font-medium text-indigo-300' : ''}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Highlighted Vulnerability Card */}
        <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#4752FA] via-[#3742E8] to-[#262FC4] p-4 text-white shadow-[0_12px_32px_rgba(55,66,232,0.4)] md:col-span-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-tight">Vulnerability</span>
              <ShieldCheck className="h-4 w-4 text-white/85" />
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-indigo-100/90">
              Integration ensures systems stay compliant, resilient, and safeguarded
              against threats.
            </p>
          </div>

          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={cyclePriority}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-3 py-2 text-left text-[11px] font-medium text-[#111322] shadow-sm transition-transform active:scale-[0.98]"
            >
              <span className="text-[#5C6078]">Priority</span>
              <span className="rounded-md bg-[#EEF0FF] px-2 py-0.5 font-semibold text-[#3742E8]">
                {priorityLevel}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('Incidents')}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-3 py-2 text-left text-[11px] font-medium text-[#111322] shadow-sm transition-transform active:scale-[0.98]"
            >
              <span className="text-[#5C6078]">Threats</span>
              <span className="rounded-md bg-[#EEF0FF] px-2 py-0.5 font-semibold text-[#3742E8]">
                {priorityLevel === 'High' ? '12' : priorityLevel === 'Medium' ? '7' : '2'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
