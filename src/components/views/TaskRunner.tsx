import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Clock, Zap } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/Avatar'
import { useAppState } from '@/lib/state'
import { tasks } from '@/lib/mockData'
import { streamAgentReasoning } from '@/lib/claudeStream'

const DS_CARD =
  'bg-white ring-0 rounded-[14px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] gap-0 py-0'

// Nairobi task — TaskRunner always shows task[0]
const task = tasks[0]

const INVOICE_FIELDS = [
  { label: 'From account',      value: task.from },
  { label: 'Target currency',   value: 'KES' },
  { label: 'Settlement rail',   value: 'Yellow Card' },
  { label: 'Live USDC/KES',     value: '161.28' },
  { label: 'Fee',               value: '0.40% · $50' },
  { label: 'Net to recipient',  value: 'KSh 2,010,900' },
]

// ─── Terminal line colouring ─────────────────────────────────────────────────
function lineClass(line: string): string {
  const t = line.trim()
  if (/^\[\d\/4\]/.test(t))                                                           return 'text-[#FCD34D] font-semibold'
  if (t.startsWith('Best route:') || t.includes('above threshold') || t.includes('passed')) return 'text-[#4ADE80]'
  if (t.startsWith('Flag:') || t.includes('exceeded') || t.includes('skipped'))           return 'text-[#FB923C]'
  if (t.includes('paused') || t.includes('awaiting') || t.startsWith('→') || t.includes('MPP') || t.includes('x402')) return 'text-[#818CF8]'
  if (t.startsWith('-'))  return 'text-[rgba(255,255,255,0.42)]'
  if (t === '')           return 'text-transparent select-none'
  return 'text-[rgba(255,255,255,0.75)]'
}

// ─── TaskRunner ───────────────────────────────────────────────────────────────
export default function TaskRunner() {
  const [state, dispatch] = useAppState()

  const [termText,      setTermText]      = useState('')
  const [streamDone,    setStreamDone]    = useState(false)
  const [broadcasting,  setBroadcasting]  = useState(false)
  const [seconds,       setSeconds]       = useState(4 * 60 + 32)
  const termRef     = useRef<HTMLDivElement>(null)
  const streamFired = useRef(false)

  // ── FX countdown ────────────────────────────────────────────────────────
  useEffect(() => {
    if (seconds <= 0) return
    const id = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(id)
  }, [seconds])

  const mins        = Math.floor(seconds / 60)
  const secs        = seconds % 60
  const timerDisplay = `${mins}:${String(secs).padStart(2, '0')}`
  const timerUrgent  = seconds < 60

  // ── Stream on mount ──────────────────────────────────────────────────────
  useEffect(() => {
    if (streamFired.current) return
    streamFired.current = true
    streamAgentReasoning(
      (chunk) => setTermText(prev => prev + chunk),
      ()      => setStreamDone(true),
      (msg)   => setTermText(prev => prev + '\n' + msg + '\n'),
    )
  }, [])

  // ── Auto-scroll terminal ─────────────────────────────────────────────────
  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight
  }, [termText])

  // ── Approve ──────────────────────────────────────────────────────────────
  function handleApprove() {
    setBroadcasting(true)
    setTimeout(() => {
      dispatch({ type: 'SETTLE_NAIROBI' })
      dispatch({ type: 'SET_VIEW', payload: 'dashboard' })
    }, 1500)
  }

  const ceilOk    = state.ceilValue >= 12500
  const termLines = termText.split('\n')

  return (
    <div className="flex flex-col h-full bg-white">

      {/* ── Main split panels ─────────────────────────────────────────── */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-6 min-h-0 overflow-hidden">

        {/* Left: Invoice detail */}
        <Card className={`${DS_CARD} flex flex-col overflow-hidden`}>

          {/* Card header */}
          <div className="flex items-start gap-3 px-5 pt-4 pb-3 shrink-0"
            style={{ boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.06)' }}>
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}
              className="flex items-center justify-center w-6 h-6 rounded-[6px] bg-[rgba(0,0,0,0.04)] hover:bg-[rgba(0,0,0,0.08)] transition-colors mt-0.5 shrink-0"
            >
              <ArrowLeft size={13} strokeWidth={2} className="text-[rgba(0,0,0,0.50)]" />
            </button>
            <div>
              <p className="text-[13px] font-semibold text-[rgba(0,0,0,0.85)] leading-none">
                {task.name}
              </p>
              <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-0.5">Invoice {task.invoice}</p>

              {/* Partner tag */}
              <div className="flex items-center gap-1.5 mt-2">
                <Avatar seed={task.seed} variant="person" size={20} />
                <span
                  className="text-[11px] font-medium text-[rgba(0,0,0,0.50)] px-2 h-[20px] flex items-center rounded-full bg-[rgba(0,0,0,0.04)]"
                  style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.07)' }}
                >
                  {task.name} · {task.partnerCountry}
                </span>
              </div>
            </div>
          </div>

          {/* Amount block */}
          <div className="flex items-end justify-between px-5 py-4 shrink-0"
            style={{ boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.06)' }}>
            <div>
              <p className="text-[11px] font-medium text-[rgba(0,0,0,0.35)] uppercase tracking-[0.05em] mb-1.5">
                Payment amount
              </p>
              <p className="text-[28px] font-semibold text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.04em] tabular-nums">
                $12,500.00
                <span className="text-[14px] font-medium text-[rgba(0,0,0,0.35)] ml-1.5">USDC</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1 h-[22px] px-2.5 rounded-full text-[11px] font-medium bg-[rgba(22,163,74,0.10)] text-[#16A34A] mb-0.5">
              <Zap size={10} strokeWidth={2.5} />
              ~$840 saved vs SWIFT
            </span>
          </div>

          {/* Fields */}
          <div className="flex flex-col shrink-0">
            {INVOICE_FIELDS.map((f, i) => (
              <div
                key={f.label}
                className="flex items-center justify-between px-5 h-[38px]"
                style={i < INVOICE_FIELDS.length - 1 ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.04)' } : undefined}
              >
                <span className="text-[12px] text-[rgba(0,0,0,0.40)]">{f.label}</span>
                <span className="text-[12px] font-medium text-[rgba(0,0,0,0.80)] tabular-nums">{f.value}</span>
              </div>
            ))}
          </div>

          {/* Intercept box */}
          <div className="px-5 py-4 shrink-0" style={{ boxShadow: 'inset 0 0.5px 0 rgba(0,0,0,0.06)' }}>
            <div className={`rounded-[10px] px-3.5 py-3 transition-colors ${ceilOk ? 'bg-[rgba(22,163,74,0.07)]' : 'bg-[rgba(220,38,38,0.06)]'}`}>
              <div className="flex items-start gap-2">
                <span className={`mt-[3px] block w-[6px] h-[6px] rounded-full shrink-0 ${ceilOk ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}`} />
                <p className={`text-[12px] leading-[1.5] font-medium ${ceilOk ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                  {ceilOk
                    ? 'Within ceiling — agent can auto-execute'
                    : `Amount exceeds $${state.ceilValue.toLocaleString('en-US')} ceiling. Agent paused.`
                  }
                </p>
              </div>
            </div>
          </div>

          {/* FX timer */}
          <div
            className="flex items-center justify-between px-5 h-[44px] mt-auto shrink-0"
            style={{ boxShadow: 'inset 0 0.5px 0 rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center gap-1.5">
              <Clock size={12} strokeWidth={2}
                className={timerUrgent ? 'text-[#DC2626]' : 'text-[rgba(0,0,0,0.35)]'} />
              <span className="text-[12px] text-[rgba(0,0,0,0.40)]">FX rate expires in</span>
            </div>
            <span className={`text-[13px] font-semibold tabular-nums tracking-[-0.02em] ${timerUrgent ? 'text-[#DC2626]' : 'text-[rgba(0,0,0,0.75)]'}`}>
              {timerDisplay}
            </span>
          </div>

        </Card>

        {/* Right: Agent terminal */}
        <Card className={`${DS_CARD} flex flex-col overflow-hidden`}>

          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 h-[44px] shrink-0 bg-[#17181C] rounded-t-[14px]">

            {/* Left: bot avatar with opacity pulse on hover */}
            <div className="opacity-100 hover:opacity-60 transition-opacity cursor-pointer">
              <Avatar seed="kondus-agent" variant="bot" size={28} />
            </div>

            {/* Center: identity */}
            <span className="text-[11px] font-mono text-[rgba(255,255,255,0.30)]">
              treasury-agent · kondus.io
            </span>

            {/* Right: address */}
            <span className="text-[11px] font-mono text-[rgba(255,255,255,0.30)]">
              0xA4F2
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={termRef}
            className="flex-1 overflow-auto bg-[#0D0E12] px-5 py-4 font-mono text-[12px] leading-[1.75]"
          >
            {termLines.map((line, i) => (
              <div key={i} className={lineClass(line)}>{line || ' '}</div>
            ))}
            {!streamDone && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: 'steps(1)' as any }}
                className="inline-block w-[7px] h-[13px] bg-[rgba(255,255,255,0.50)] align-text-bottom"
              />
            )}
          </div>

        </Card>
      </div>

      {/* ── Action bar ────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-6 h-[60px] shrink-0 bg-white"
        style={{ boxShadow: 'inset 0 0.5px 0 rgba(0,0,0,0.08)' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[12.5px] font-medium text-[rgba(0,0,0,0.70)]">{task.name}</span>
          <span className="text-[rgba(0,0,0,0.25)]">·</span>
          <span className="text-[12.5px] tabular-nums text-[rgba(0,0,0,0.50)]">$12,500 USDC</span>
          <span className="text-[rgba(0,0,0,0.25)]">·</span>
          <span className="text-[12px] text-[rgba(0,0,0,0.40)]">KES rail via Yellow Card</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}
            className="h-7 px-3 text-xs rounded-[8px] text-[rgba(0,0,0,0.50)] hover:text-[rgba(0,0,0,0.80)]"
          >
            Cancel
          </Button>

          <motion.button
            type="button"
            onClick={!broadcasting ? handleApprove : undefined}
            disabled={broadcasting}
            className={`relative flex items-center justify-center h-7 px-4 rounded-[8px] text-xs font-medium text-white transition-colors overflow-hidden ${
              broadcasting ? 'bg-black/60 cursor-not-allowed' : 'bg-black hover:bg-black/80'
            }`}
            whileTap={!broadcasting ? { scale: 0.97 } : {}}
          >
            <AnimatePresence mode="wait">
              {broadcasting ? (
                <motion.span key="broadcasting"
                  initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                  className="flex items-center gap-1.5">
                  <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }}
                    className="block w-[6px] h-[6px] rounded-full bg-[#4ADE80]" />
                  Broadcasting…
                </motion.span>
              ) : (
                <motion.span key="approve"
                  initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
                  Approve &amp; Execute
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

    </div>
  )
}
