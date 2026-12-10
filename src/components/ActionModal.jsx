import React, { useEffect, useState } from 'react'
import { X, CheckCircle2, Sparkles, Shield, ArrowRight } from 'lucide-react'

export default function ActionModal({ modalType, onClose, onSwitchModal }) {
  const [email, setEmail] = useState('')
  const [teamSize, setTeamSize] = useState('10–50 engineers')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setSubmitted(false)
    setEmail('')
  }, [modalType])

  useEffect(() => {
    if (!modalType) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalType, onClose])

  if (!modalType) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0B0C15] p-6 text-left shadow-[0_28px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(67,76,247,0.22)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9A9EB3] transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {(modalType === 'demo' || modalType === 'trial' || modalType === 'login') && (
          <>
            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {modalType === 'login'
                    ? 'Magic link sent'
                    : modalType === 'trial'
                      ? 'Workspace ready'
                      : 'Demo request confirmed'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9296AC]">
                  We sent next steps to <span className="text-white">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 cursor-pointer rounded-full bg-[#434CF7] px-6 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#535CFA]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <span className="text-xs font-medium text-indigo-300">
                  Resq.io
                </span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                  {modalType === 'demo'
                    ? 'Book a live demo'
                    : modalType === 'trial'
                      ? 'Start your free workspace'
                      : 'Sign in to Resq.io'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9195AB]">
                  {modalType === 'demo'
                    ? 'See how Resq.io cuts incident response time with AI SRE.'
                    : modalType === 'trial'
                      ? '14-day full-access trial. No credit card required.'
                      : 'Enter your work email to receive a one-click sign-in link.'}
                </p>

                <div className="mt-5 space-y-3.5">
                  <div>
                    <label
                      htmlFor="resq-email"
                      className="block text-[11px] font-medium text-[#B8BBCF]"
                    >
                      Work email
                    </label>
                    <input
                      id="resq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="caroline@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-[#666A82] outline-none transition-colors focus:border-indigo-400"
                    />
                  </div>

                  {modalType === 'demo' && (
                    <div>
                      <label
                        htmlFor="resq-size"
                        className="block text-[11px] font-medium text-[#B8BBCF]"
                      >
                        Engineering team size
                      </label>
                      <select
                        id="resq-size"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121424] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-indigo-400"
                      >
                        <option>1–10 engineers</option>
                        <option>10–50 engineers</option>
                        <option>50–250 engineers</option>
                        <option>250+ engineers</option>
                      </select>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#555FFA] to-[#3B44E8] px-5 py-2.5 text-xs font-medium text-white shadow-[0_0_24px_rgba(67,76,247,0.45)] transition-all hover:brightness-110"
                >
                  <span>
                    {modalType === 'demo'
                      ? 'Schedule demo'
                      : modalType === 'trial'
                        ? 'Create workspace'
                        : 'Send sign-in link'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </>
        )}

        {modalType === 'pricing' && (
          <div>
            <span className="text-xs font-medium text-indigo-300">Pricing</span>
            <h3 className="mt-1.5 text-xl font-semibold text-white">
              Simple, transparent plans
            </h3>
            <div className="mt-5 space-y-3">
              {[
                {
                  name: 'Starter',
                  price: 'Free',
                  detail: 'Up to 5 responders, Slack alerts & status pages.',
                },
                {
                  name: 'Growth',
                  price: '$24 / seat',
                  detail: 'AI SRE triage, automated workflows & on-call rotations.',
                  highlight: true,
                },
                {
                  name: 'Enterprise',
                  price: 'Custom',
                  detail: 'Dedicated SLA, SOC2 audit logs & custom integrations.',
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl border p-4 ${
                    plan.highlight
                      ? 'border-indigo-400/50 bg-indigo-500/10'
                      : 'border-white/[0.08] bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {plan.name}
                    </span>
                    <span className="text-xs font-semibold text-indigo-300">
                      {plan.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#9296AC]">{plan.detail}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onSwitchModal('trial')}
              className="mt-5 w-full cursor-pointer rounded-full bg-[#434CF7] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#535CFA]"
            >
              Start 14-day free trial
            </button>
          </div>
        )}

        {modalType === 'aisre' && (
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">
              Autonomous AI SRE
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9296AC]">
              Resq.io correlates logs, recent deployments, and service topology
              the moment an alert fires—surfacing root cause in seconds and
              proposing verified rollbacks or config fixes.
            </p>
            <button
              type="button"
              onClick={() => onSwitchModal('demo')}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#434CF7] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#535CFA]"
            >
              Book an AI SRE walkthrough
            </button>
          </div>
        )}

        {(modalType === 'careers' || modalType === 'privacy') && (
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] text-indigo-300">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">
              {modalType === 'careers'
                ? 'Careers at Resq.io'
                : 'Privacy & Security Policy'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9296AC]">
              {modalType === 'careers'
                ? 'We are a distributed team building resilient AI infrastructure for modern reliability teams. Open roles across Distributed Systems, Frontend, and Applied AI.'
                : 'Resq.io encrypts telemetry in transit and at rest (AES-256), complies with SOC 2 Type II standards, and never trains foundation models on your private incident data.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full cursor-pointer rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
