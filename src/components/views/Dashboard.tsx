import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import {
  LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { TokenUSDC } from '@web3icons/react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, CurrencyAvatar } from '@/components/ui/Avatar'
import { useAppState } from '@/lib/state'
import {
  tasks, blockedTasks, activityFeed, balances, partners,
  summaryStats, treasuryTrend, savingsTrend, settledMonthTrend, autoExecTrend,
} from '@/lib/mockData'
import type { Task, TaskStatus, ActivityColor } from '@/lib/mockData'

// ─── DS card className ────────────────────────────────────────────────────────
const DS_CARD = 'bg-white ring-0 rounded-[14px] gap-0 py-0'

// ─── Status chip ──────────────────────────────────────────────────────────────
const STATUS_STYLES: Record<TaskStatus, string> = {
  settled:          'bg-[rgba(22,163,74,0.10)]  text-[#16A34A]',
  executing:        'bg-[rgba(0,0,0,0.06)]      text-[rgba(0,0,0,0.60)]',
  'auto-executing': 'bg-[rgba(0,0,0,0.06)]      text-[rgba(0,0,0,0.60)]',
  blocked:          'bg-[rgba(220,38,38,0.08)]  text-[#DC2626]',
  pending:          'bg-[rgba(0,0,0,0.06)]      text-[rgba(0,0,0,0.60)]',
  scheduled:        'bg-[rgba(0,0,0,0.06)]      text-[rgba(0,0,0,0.25)]',
}
const STATUS_LABELS: Record<TaskStatus, string> = {
  settled:          'Settled',
  executing:        'Executing',
  'auto-executing': 'Auto-executing',
  blocked:          'Blocked by Policy',
  pending:          'Pending',
  scheduled:        'Scheduled',
}

function StatusChip({ status }: { status: TaskStatus }) {
  return (
    <span className={`inline-flex items-center h-[20px] px-2 rounded-full text-[10.5px] font-medium leading-none whitespace-nowrap ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}

// ─── Activity dot color ───────────────────────────────────────────────────────
const DOT_COLOR: Record<ActivityColor, string> = {
  positive: 'bg-[#16A34A]',
  warning:  'bg-[#D97706]',
  neutral:  'bg-[rgba(0,0,0,0.15)]',
  ai:       'bg-[rgba(0,0,0,0.15)]',
}

// ─── Change chip ──────────────────────────────────────────────────────────────
function ChangeChip({ pct }: { pct: number }) {
  const positive = pct >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 h-[18px] px-1.5 rounded-full text-[10.5px] font-medium leading-none
      ${positive ? 'bg-[rgba(22,163,74,0.10)] text-[#16A34A]' : 'bg-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.55)]'}`}>
      {positive ? <ArrowUpRight size={10} strokeWidth={2.5} /> : <ArrowDownRight size={10} strokeWidth={2.5} />}
      {Math.abs(pct).toFixed(1)}%
    </span>
  )
}

// ─── Chart tooltip ────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label, formatter }: {
  active?: boolean; payload?: Array<{ value: number }>; label?: string
  formatter: (v: number) => string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white px-2.5 py-2 text-[11px]"
      style={{ borderRadius: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.10), 0 0 0 0.5px rgba(0,0,0,0.08)' }}>
      <p className="text-[rgba(0,0,0,0.40)] mb-0.5">{label}</p>
      <p className="font-semibold tabular-nums text-[rgba(0,0,0,0.85)]">{formatter(payload[0].value)}</p>
    </div>
  )
}

function compactUsd(v: number) {
  return v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`
}

// ─── Treasury Health chart ────────────────────────────────────────────────────
function TreasuryChart() {
  const first = treasuryTrend[0].balance
  const last  = treasuryTrend[treasuryTrend.length - 1].balance
  return (
    <div className="flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-[rgba(0,0,0,0.40)] mb-1">Treasury balance</p>
          <p className="text-[22px] font-medium tabular-nums text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.01em]">
            ${last.toLocaleString('en-US')}
          </p>
        </div>
        <ChangeChip pct={((last - first) / first) * 100} />
      </div>
      <ResponsiveContainer width="100%" height={72}>
        <LineChart data={treasuryTrend} margin={{ top: 2, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.06)" strokeWidth={0.5} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }}
            tickLine={false} axisLine={false} interval={4} dy={4} />
          <YAxis width={36} tickFormatter={compactUsd}
            tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }} tickLine={false} axisLine={false} />
          <Tooltip content={(p) => <ChartTooltip {...(p as any)} formatter={(v) => `$${v.toLocaleString('en-US')}`} />}
            cursor={{ stroke: 'rgba(0,0,0,0.08)', strokeWidth: 1 }} />
          <Line type="monotone" dataKey="balance" stroke="#000" strokeWidth={1.5}
            dot={false} activeDot={{ r: 3, fill: '#000', strokeWidth: 0 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Savings vs SWIFT chart ───────────────────────────────────────────────────
function SavingsChart() {
  return (
    <div className="flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-[rgba(0,0,0,0.40)] mb-1">Saved vs SWIFT</p>
          <p className="text-[22px] font-medium tabular-nums text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.01em]">
            ${summaryStats.savedVsSwift.toLocaleString('en-US')}
          </p>
        </div>
        <span className="inline-flex items-center h-[18px] px-1.5 rounded-full text-[10.5px] font-medium
          bg-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.50)]">This month</span>
      </div>
      <ResponsiveContainer width="100%" height={72}>
        <LineChart data={savingsTrend} margin={{ top: 2, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.06)" strokeWidth={0.5} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }}
            tickLine={false} axisLine={false} interval={4} dy={4} />
          <YAxis width={36} tickFormatter={compactUsd}
            tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }} tickLine={false} axisLine={false} />
          <Tooltip content={(p) => <ChartTooltip {...(p as any)} formatter={(v) => `$${v.toLocaleString('en-US')}`} />}
            cursor={{ stroke: 'rgba(0,0,0,0.08)', strokeWidth: 1 }} />
          <Line type="monotone" dataKey="saved" stroke="#000" strokeWidth={1.5}
            dot={false} activeDot={{ r: 3, fill: '#000', strokeWidth: 0 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Settled this month chart ─────────────────────────────────────────────────
function SettledChart() {
  const first = settledMonthTrend[0].amount
  const last  = settledMonthTrend[settledMonthTrend.length - 1].amount
  return (
    <div className="flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-[rgba(0,0,0,0.40)] mb-1">Settled this month</p>
          <p className="text-[22px] font-medium tabular-nums text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.01em]">
            ${summaryStats.settledMonth.toLocaleString('en-US')}
          </p>
        </div>
        <ChangeChip pct={((last - first) / first) * 100} />
      </div>
      <ResponsiveContainer width="100%" height={72}>
        <LineChart data={settledMonthTrend} margin={{ top: 2, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.06)" strokeWidth={0.5} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }}
            tickLine={false} axisLine={false} interval={4} dy={4} />
          <YAxis width={36} tickFormatter={compactUsd}
            tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.30)', fontFamily: 'inherit' }} tickLine={false} axisLine={false} />
          <Tooltip content={(p) => <ChartTooltip {...(p as any)} formatter={(v) => `$${v.toLocaleString('en-US')}`} />}
            cursor={{ stroke: 'rgba(0,0,0,0.08)', strokeWidth: 1 }} />
          <Line type="monotone" dataKey="amount" stroke="#000" strokeWidth={1.5}
            dot={false} activeDot={{ r: 3, fill: '#000', strokeWidth: 0 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Auto-exec sparkline ──────────────────────────────────────────────────────
function AutoExecSparkline() {
  return (
    <div className="flex flex-col gap-2 w-[160px] shrink-0">
      <div>
        <p className="text-[11px] text-[rgba(0,0,0,0.40)] mb-1">Auto-executed</p>
        <p className="text-[22px] font-medium tabular-nums text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.01em]" style={{ fontFamily: 'inherit' }}>
          {summaryStats.autoExecuteRate}%
        </p>
      </div>
      <ResponsiveContainer width="100%" height={40}>
        <AreaChart data={autoExecTrend} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <Area type="monotone" dataKey="value" stroke="#000" strokeWidth={1.5}
            fill="rgba(0,0,0,0.05)" dot={false} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Charts row ───────────────────────────────────────────────────────────────
function ChartsRow() {
  return (
    <div className="flex items-start">
      <TreasuryChart />
      <div className="w-px self-stretch mx-5 bg-[rgba(0,0,0,0.06)]" />
      <SavingsChart />
      <div className="w-px self-stretch mx-5 bg-[rgba(0,0,0,0.06)]" />
      <SettledChart />
      <div className="w-px self-stretch mx-5 bg-[rgba(0,0,0,0.06)]" />
      <AutoExecSparkline />
    </div>
  )
}

// ─── Partners strip ───────────────────────────────────────────────────────────
function PartnersStrip() {
  return (
    <div>
      <p className="text-[11px] font-semibold text-[rgba(0,0,0,0.35)] uppercase tracking-[0.06em] mb-3">
        Trusted Partners
      </p>
      <div className="flex gap-3">
        {partners.map(p => (
          <div key={p.id}
            className="flex items-center gap-2.5 flex-1 min-w-0 px-3 py-3 rounded-[12px] bg-[rgba(0,0,0,0.025)]">
            <div className="rounded-full bg-[rgba(0,0,0,0.04)] p-0.5 shrink-0">
              <Avatar seed={p.seed} variant="person" size={32} />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <p className="text-[12px] font-medium text-[rgba(0,0,0,0.85)] truncate leading-none">{p.name}</p>
              <p className="text-[11px] text-[rgba(0,0,0,0.40)] leading-none mt-0.5">
                {p.flag} {p.country}
              </p>
              <p className="text-[10.5px] text-[rgba(0,0,0,0.30)] leading-none mt-0.5">{p.lastPaid}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Approval modal ───────────────────────────────────────────────────────────
function ApprovalModal({
  task,
  ceilValue,
  onApprove,
  onClose,
}: {
  task: Task
  ceilValue: number
  onApprove: () => void
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
        className="bg-white w-[400px] rounded-[16px] p-6 flex flex-col gap-4"
        style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.12)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar seed={task.seed} variant="person" size={40} />
          <div>
            <p className="text-[13.5px] font-semibold text-[rgba(0,0,0,0.85)] leading-none">{task.name}</p>
            <p className="text-[11px] text-[rgba(0,0,0,0.40)] mt-1">{task.invoice} · {task.partnerCountry}</p>
            <p className="text-[20px] font-semibold tabular-nums text-[rgba(0,0,0,0.90)] tracking-[-0.02em] mt-2 leading-none">
              ${task.amount.toLocaleString('en-US')}
              <span className="text-[13px] font-medium text-[rgba(0,0,0,0.35)] ml-1.5">USDC</span>
            </p>
          </div>
        </div>

        {/* Blocked notice */}
        <div className="rounded-[10px] px-3.5 py-3 bg-[rgba(220,38,38,0.06)]">
          <div className="flex items-start gap-2">
            <span className="mt-[3px] block w-[6px] h-[6px] rounded-full bg-[#DC2626] shrink-0" />
            <p className="text-[12px] leading-[1.5] font-medium text-[#DC2626]">
              Blocked by Policy · Amount exceeds ${ceilValue.toLocaleString('en-US')} ceiling
            </p>
          </div>
        </div>

        {/* Detail fields */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[rgba(0,0,0,0.40)]">From account</span>
            <span className="text-[12px] font-medium text-[rgba(0,0,0,0.75)]">{task.from}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[rgba(0,0,0,0.40)]">Rail</span>
            <span className="text-[12px] font-medium text-[rgba(0,0,0,0.75)] font-mono">{task.rail}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-1">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 h-9 text-[12.5px] rounded-[10px] text-[rgba(0,0,0,0.50)] hover:text-[rgba(0,0,0,0.80)]"
          >
            Reject
          </Button>
          <button
            type="button"
            onClick={onApprove}
            className="flex-1 h-9 px-4 rounded-[10px] text-[12.5px] font-medium text-white bg-black hover:bg-black/80 transition-colors"
          >
            Approve &amp; Execute
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
interface SimEntry extends Record<string, unknown> {
  key: string
  color: ActivityColor
  text: string
  time: string
}

// Auto-executing tasks eligible for simulation removal (in order)
const AUTO_EXEC_IDS = tasks
  .filter(t => t.status === 'auto-executing')
  .map(t => t.id)

// Blocked task arrival order
const INCOMING_BLOCKED = ['abuja', 'douala', 'kigali']

export default function Dashboard() {
  const [state, dispatch] = useAppState()

  // ── Auto-simulation state ──────────────────────────────────────────────────
  const [hiddenIds,         setHiddenIds]         = useState<string[]>([])
  const [simFeed,           setSimFeed]           = useState<SimEntry[]>([])
  const [arrivedBlockedIds, setArrivedBlockedIds] = useState<string[]>([])
  const [settledBlockedIds, setSettledBlockedIds] = useState<string[]>([])
  const [approvalTask,      setApprovalTask]      = useState<Task | null>(null)

  // Auto-exec removal timer
  useEffect(() => {
    let idx = 0
    const id = setInterval(() => {
      if (idx >= AUTO_EXEC_IDS.length) { clearInterval(id); return }
      const taskId = AUTO_EXEC_IDS[idx]
      const task   = tasks.find(t => t.id === taskId)!
      idx++
      setHiddenIds(prev => [...prev, taskId])
      setSimFeed(prev => [{
        key:   `sim-${taskId}`,
        color: 'positive' as ActivityColor,
        text:  `${task.name} · $${task.amount.toLocaleString('en-US')} USDC settled in 38s`,
        time:  'just now',
      }, ...prev])
    }, 10000)
    return () => clearInterval(id)
  }, [])

  // Blocked task arrival timer (every 20s, chain of 3)
  useEffect(() => {
    const timers = INCOMING_BLOCKED.map((id, idx) =>
      setTimeout(() => {
        setArrivedBlockedIds(prev => [id, ...prev])
      }, (idx + 1) * 20000)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  // ── Derived values ─────────────────────────────────────────────────────────
  const nairobiStatus: TaskStatus = state.nairobiSettled ? 'settled' : 'pending'
  const accraStatus: TaskStatus   = state.ghanaEnabled   ? 'executing' : 'blocked'

  const arrivedBlocked = blockedTasks.filter(t =>
    arrivedBlockedIds.includes(t.id) && !settledBlockedIds.includes(t.id)
  )
  const regularTasks = tasks.filter(t => !hiddenIds.includes(t.id))
  const allVisible   = [...arrivedBlocked, ...regularTasks]

  const activeCount  = allVisible.filter(t => t.id !== 'nairobi' || !state.nairobiSettled).length

  const settlementEntry: SimEntry = {
    key: 'nairobi-settled', color: 'positive',
    text: 'Settled $12,500 USDC → KSh 2,010,900 · Nairobi Freight Partner', time: 'just now',
  }

  const feed: SimEntry[] = [
    ...simFeed,
    ...(state.nairobiSettled ? [settlementEntry] : []),
    ...activityFeed.map((e, i) => ({ ...e, key: `static-${i}` })),
  ]

  const usdcFormatted = `$${state.usdcBalance.toLocaleString('en-US')}`

  // ── Task row status ────────────────────────────────────────────────────────
  function taskStatus(taskId: string, baseStatus: TaskStatus): TaskStatus {
    if (taskId === 'nairobi') return nairobiStatus
    if (taskId === 'accra')   return accraStatus
    return baseStatus
  }

  // ── Blocked task approval ─────────────────────────────────────────────────
  function handleApproveBlocked(task: Task) {
    setSettledBlockedIds(prev => [...prev, task.id])
    setSimFeed(prev => [{
      key:   `blocked-${task.id}`,
      color: 'positive' as ActivityColor,
      text:  `${task.name} · $${task.amount.toLocaleString('en-US')} USDC settled`,
      time:  'just now',
    }, ...prev])
    setApprovalTask(null)
  }

  return (
    <div className="flex flex-col gap-10 p-8 h-full overflow-auto">

      {/* ── Balance row (flat, no Card) ── */}
      <div className="flex gap-8 text-[14px]">

        {/* USDC */}
        <div className="flex items-center gap-3">
          <CurrencyAvatar className="rounded-[10px] w-[2.5em] h-[2.5em]">
            <TokenUSDC variant="branded" width="65%" height="65%" />
          </CurrencyAvatar>
          <div className="flex flex-col gap-1">
            <span className="text-[10.5px] font-medium text-[rgba(0,0,0,0.40)] uppercase tracking-[0.04em] leading-none">
              USDC Balance
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[22px] font-medium text-[rgba(0,0,0,0.90)] tabular-nums tracking-[-0.01em] leading-none">
                {usdcFormatted}
              </span>
              <ChangeChip pct={balances.usdc.change} />
            </div>
          </div>
        </div>

        {/* KES */}
        <div className="flex items-center gap-3">
          <CurrencyAvatar className="rounded-[10px] w-[2.5em] h-[2.5em]">🇰🇪</CurrencyAvatar>
          <div className="flex flex-col gap-1">
            <span className="text-[10.5px] font-medium text-[rgba(0,0,0,0.40)] uppercase tracking-[0.04em] leading-none">
              KES Balance
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[22px] font-medium text-[rgba(0,0,0,0.90)] tabular-nums tracking-[-0.01em] leading-none">
                KSh {balances.kes.value.toLocaleString('en-US')}
              </span>
              <ChangeChip pct={balances.kes.change} />
            </div>
          </div>
        </div>

        {/* NGN */}
        <div className="flex items-center gap-3">
          <CurrencyAvatar className="rounded-[10px] w-[2.5em] h-[2.5em]">🇳🇬</CurrencyAvatar>
          <div className="flex flex-col gap-1">
            <span className="text-[10.5px] font-medium text-[rgba(0,0,0,0.40)] uppercase tracking-[0.04em] leading-none">
              NGN Balance
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[22px] font-medium text-[rgba(0,0,0,0.90)] tabular-nums tracking-[-0.01em] leading-none">
                ₦{balances.ngn.value.toLocaleString('en-US')}
              </span>
              <ChangeChip pct={balances.ngn.change} />
            </div>
          </div>
        </div>

      </div>

      {/* ── Charts row ── */}
      <ChartsRow />

      {/* ── Task queue + Activity feed ── */}
      <div className="flex gap-4 flex-1 min-h-0">

        {/* Task Queue */}
        <Card className={`${DS_CARD} flex-1 overflow-hidden`}>
          {/* Header */}
          <div className="flex items-center justify-between px-4 h-[44px] shrink-0">
            <span className="text-[12.5px] font-semibold text-[rgba(0,0,0,0.80)]">Task Queue</span>
            <span className="text-[11px] text-[rgba(0,0,0,0.35)]">{activeCount} active</span>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-[1fr_90px_80px_auto] items-center px-4 h-[30px] shrink-0">
            {['Task', 'Rail', 'Amount', 'Status'].map(h => (
              <span key={h} className="text-[10.5px] font-medium text-[rgba(0,0,0,0.30)] uppercase tracking-[0.04em]">{h}</span>
            ))}
          </div>

          {/* Rows */}
          <div className="flex flex-col flex-1 min-h-0 overflow-auto">
            <AnimatePresence initial={false}>
              {allVisible.map((task, i) => {
                const isNairobi   = task.id === 'nairobi'
                const isLast      = i === allVisible.length - 1
                const status      = taskStatus(task.id, task.status)
                const isBlocked   = status === 'blocked'
                const isNewArrival = arrivedBlockedIds.includes(task.id)

                const rowContent = (
                  <>
                    {/* Name + avatar */}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar seed={task.seed} variant="person" size={32} />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-[12.5px] font-medium text-[rgba(0,0,0,0.85)] truncate leading-none">
                          {task.name}
                        </span>
                        <span className="text-[11px] text-[rgba(0,0,0,0.35)]">{task.invoice}</span>
                      </div>
                    </div>
                    {/* Rail */}
                    <span className="text-[11px] text-[rgba(0,0,0,0.40)] font-mono">{task.rail}</span>
                    {/* Amount */}
                    <span className="text-[12px] font-medium text-[rgba(0,0,0,0.75)] tabular-nums">
                      ${task.amount.toLocaleString('en-US')}
                    </span>
                    {/* Status */}
                    <StatusChip status={status} />
                  </>
                )

                const rowStyle = !isLast ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.05)' } : undefined
                const rowClass = 'grid grid-cols-[1fr_90px_80px_auto] items-center gap-2 px-4 h-[54px]'

                return (
                  <motion.div
                    key={task.id}
                    initial={isNewArrival ? { opacity: 0, y: -8 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    {isNairobi ? (
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: 'runner' })}
                        className={`group ${rowClass} w-full text-left hover:bg-[rgba(0,0,0,0.02)] transition-colors`}
                        style={rowStyle}
                      >
                        {rowContent}
                      </button>
                    ) : isBlocked ? (
                      <button
                        type="button"
                        onClick={() => setApprovalTask(task)}
                        className={`group ${rowClass} w-full text-left hover:bg-[rgba(220,38,38,0.02)] transition-colors`}
                        style={rowStyle}
                      >
                        {rowContent}
                      </button>
                    ) : (
                      <div className={rowClass} style={rowStyle}>
                        {rowContent}
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </Card>

        {/* Activity Feed */}
        <Card className={`${DS_CARD} w-[260px] shrink-0 overflow-hidden`}>
          <div className="flex items-center px-4 h-[44px] shrink-0">
            <span className="text-[12.5px] font-semibold text-[rgba(0,0,0,0.80)]">Agent Activity</span>
          </div>

          <div className="flex flex-col overflow-auto py-1">
            <AnimatePresence initial={false}>
              {feed.map((entry, i) => (
                <motion.div
                  key={entry.key}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex gap-2.5 px-4 py-2.5"
                  style={i < feed.length - 1 ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.04)' } : undefined}
                >
                  <span className={`mt-[3px] block w-[6px] h-[6px] rounded-full shrink-0 ${DOT_COLOR[entry.color]}`} />
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="text-[11.5px] text-[rgba(0,0,0,0.75)] leading-[1.45]">{entry.text}</p>
                    <span className="text-[10.5px] text-[rgba(0,0,0,0.30)]">{entry.time}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>

      </div>

      {/* ── Partners strip ── */}
      <PartnersStrip />

      {/* ── Approval modal ── */}
      <AnimatePresence>
        {approvalTask && (
          <ApprovalModal
            task={approvalTask}
            ceilValue={state.ceilValue}
            onApprove={() => handleApproveBlocked(approvalTask)}
            onClose={() => setApprovalTask(null)}
          />
        )}
      </AnimatePresence>

    </div>
  )
}
