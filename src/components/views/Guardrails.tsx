import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Avatar } from '@/components/ui/Avatar'
import { useAppState } from '@/lib/state'
import { corridors, delegates } from '@/lib/mockData'

const DS_CARD =
  'bg-white ring-0 rounded-[14px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] gap-0 py-0'

const SLIDER_DS = [
  '[&_[data-slot=slider-range]]:bg-[#007AFF]',
  '[&_[data-slot=slider-thumb]]:border-[#007AFF]',
  '[&_[data-slot=slider-thumb]]:ring-[#007AFF]/30',
].join(' ')

const SWITCH_DS = 'data-[checked]:bg-[#007AFF]'

// ─── JSON syntax highlighter ──────────────────────────────────────────────────
function highlightJson(json: string): string {
  return json.replace(
    /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      if (match.startsWith('"')) {
        const color = match.endsWith(':') ? 'rgba(0,0,0,0.50)' : 'rgba(0,0,0,0.80)'
        return `<span style="color:${color}">${match}</span>`
      }
      if (match === 'true')  return `<span style="color:#16A34A">${match}</span>`
      if (match === 'false') return `<span style="color:#DC2626">${match}</span>`
      if (match === 'null')  return `<span style="color:rgba(0,0,0,0.30)">${match}</span>`
      return `<span style="color:rgba(0,0,0,0.80)">${match}</span>`
    },
  )
}

// ─── Section header ───────────────────────────────────────────────────────────
function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between px-5 h-[44px] shrink-0"
      style={{ boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.06)' }}>
      <span className="text-[12.5px] font-semibold text-[rgba(0,0,0,0.80)]">{title}</span>
      {sub && <span className="text-[11px] text-[rgba(0,0,0,0.35)]">{sub}</span>}
    </div>
  )
}

// ─── Protocol chips (neutral) ─────────────────────────────────────────────────
function ProtoChips() {
  return (
    <div className="flex items-center gap-2">
      {['MPP', 'x402', 'ERC-8004'].map(proto => (
        <div key={proto}
          className="flex items-center h-[26px] px-2.5 rounded-full bg-[rgba(0,0,0,0.04)]"
          style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.08)' }}>
          <span className="text-[11px] font-medium text-[rgba(0,0,0,0.60)]">{proto}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Guardrails ───────────────────────────────────────────────────────────────
export default function Guardrails() {
  const [state, dispatch] = useAppState()

  const [ngOn, setNgOn] = useState(true)
  const [keOn, setKeOn] = useState(true)
  const [zaOn, setZaOn] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const corridorControls = [
    { ...corridors[0], enabled: ngOn,              onToggle: () => setNgOn(v => !v) },
    { ...corridors[1], enabled: keOn,              onToggle: () => setKeOn(v => !v) },
    { ...corridors[2], enabled: state.ghanaEnabled, onToggle: () => dispatch({ type: 'TOGGLE_GHANA' }) },
    { ...corridors[3], enabled: zaOn,              onToggle: () => setZaOn(v => !v) },
  ]

  const config = {
    agent_id: '0xA4F2c8e1',
    protocol: 'ERC-8004',
    mpp_session: true,
    x402_schema: true,
    policy: {
      auto_execute_ceiling: state.ceilValue,
      daily_limit: state.dailyLimit,
      require_approval_above: state.ceilValue,
    },
    corridors: {
      NGN: ngOn,
      KES: keOn,
      GHS: state.ghanaEnabled,
      ZAR: zaOn,
    },
  }

  return (
    <div className="flex flex-col gap-4 p-6 overflow-auto">

      {/* ── Agent identity card ────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <div className="flex items-center justify-between px-5 py-4">
          {/* Left: avatar + identity */}
          <div className="flex items-center gap-3">
            <Avatar seed="kondus-agent" variant="bot" size={40} />
            <div>
              <p className="text-[13px] font-medium text-[rgba(0,0,0,0.85)] leading-none">
                Kondus Treasury Agent
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="relative flex w-[6px] h-[6px] shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6366F1] opacity-60" />
                  <span className="relative inline-flex rounded-full w-[6px] h-[6px] bg-[#6366F1]" />
                </span>
                <span className="text-[11px] font-medium text-[#6366F1] leading-none">Active</span>
              </div>
              <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-1 leading-none">Synced 2 min ago</p>
            </div>
          </div>

          {/* Right: protocol chips */}
          <ProtoChips />
        </div>
      </Card>

      {/* ── Spending limits — 2-col grid ───────────────────────────────── */}
      <Card className={DS_CARD}>
        <SectionHeader title="Spending Limits" sub="Auto-execute thresholds" />
        <div className="grid grid-cols-2">

          {/* Ceiling */}
          <div className="px-5 py-5" style={{ boxShadow: 'inset -0.5px 0 0 rgba(0,0,0,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[12.5px] font-medium text-[rgba(0,0,0,0.75)]">Auto-execute ceiling</p>
                <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-0.5">Agent pauses above this amount</p>
              </div>
              <span className="text-[13px] font-semibold tabular-nums text-[rgba(0,0,0,0.85)]">
                ${state.ceilValue.toLocaleString('en-US')}
              </span>
            </div>
            <Slider
              value={[state.ceilValue]}
              min={2000} max={20000} step={1000}
              onValueChange={(val) => dispatch({ type: 'SET_CEIL', payload: (val as number[])[0] })}
              className={SLIDER_DS}
            />
            <div className="flex justify-between mt-1.5">
              <span className="text-[10.5px] text-[rgba(0,0,0,0.25)]">$2k</span>
              <span className="text-[10.5px] text-[rgba(0,0,0,0.25)]">$20k</span>
            </div>
          </div>

          {/* Daily limit */}
          <div className="px-5 py-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[12.5px] font-medium text-[rgba(0,0,0,0.75)]">Daily limit</p>
                <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-0.5">Maximum daily auto-execute spend</p>
              </div>
              <span className="text-[13px] font-semibold tabular-nums text-[rgba(0,0,0,0.85)]">
                ${state.dailyLimit.toLocaleString('en-US')}
              </span>
            </div>
            <Slider
              value={[state.dailyLimit]}
              min={10000} max={100000} step={5000}
              onValueChange={(val) => dispatch({ type: 'SET_DAILY', payload: (val as number[])[0] })}
              className={SLIDER_DS}
            />
            <div className="flex justify-between mt-1.5">
              <span className="text-[10.5px] text-[rgba(0,0,0,0.25)]">$10k</span>
              <span className="text-[10.5px] text-[rgba(0,0,0,0.25)]">$100k</span>
            </div>
          </div>

        </div>
      </Card>

      {/* ── Active corridors ────────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <SectionHeader title="Active Corridors" sub={`${corridorControls.filter(c => c.enabled).length} of 4 active`} />
        <div className="grid grid-cols-2 px-5 py-1">
          {corridorControls.map((c, i) => (
            <div key={c.id}
              className="flex items-center justify-between py-3 pr-4"
              style={i < 2 ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.05)' } : undefined}>
              <div className="flex items-center gap-2.5">
                <span className="text-[18px] leading-none">{c.flag}</span>
                <div>
                  <p className="text-[12.5px] font-medium text-[rgba(0,0,0,0.80)] leading-none">{c.name}</p>
                  <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-0.5 font-mono">{c.rail}</p>
                </div>
              </div>
              <Switch checked={c.enabled} onCheckedChange={c.onToggle} className={SWITCH_DS} />
            </div>
          ))}
        </div>
      </Card>

      {/* ── Approval delegates ──────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <SectionHeader title="Approval Delegates" sub="Manual approval" />
        <div className="flex flex-col">
          {delegates.map((d, i) => (
            <div key={d.seed}
              className="flex items-center justify-between px-5 py-3.5"
              style={i < delegates.length - 1 ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.05)' } : undefined}>
              <div className="flex items-center gap-3">
                <Avatar seed={d.seed} variant="person" size={32} />
                <div>
                  <p className="text-[12.5px] font-medium text-[rgba(0,0,0,0.82)] leading-none">{d.name}</p>
                  <p className="text-[11px] text-[rgba(0,0,0,0.40)] mt-0.5">{d.role}</p>
                </div>
              </div>
              <span
                className="text-[11px] font-medium text-[rgba(0,0,0,0.50)] px-2.5 h-[22px] flex items-center rounded-full bg-[rgba(0,0,0,0.04)]"
                style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.07)' }}>
                {d.threshold}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* ── Agent schedule ──────────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="text-[12.5px] font-medium text-[rgba(0,0,0,0.80)] leading-none">Active 24/7</p>
            <p className="text-[11px] text-[rgba(0,0,0,0.35)] mt-0.5">Agent monitors at all hours</p>
          </div>
          <Switch defaultChecked className={SWITCH_DS} />
        </div>
      </Card>

      {/* ── Protocol mapping ────────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <SectionHeader title="Protocol Mapping" />
        <div className="flex items-center gap-2.5 px-5 py-4">
          <ProtoChips />
        </div>
      </Card>

      {/* ── JSON config drawer ───────────────────────────────────────────── */}
      <Card className={DS_CARD}>
        <button
          type="button"
          onClick={() => setDrawerOpen(v => !v)}
          className="flex items-center justify-between w-full px-5 h-[44px] text-left"
          style={drawerOpen ? { boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.06)' } : undefined}
        >
          <span className="text-[12.5px] font-semibold text-[rgba(0,0,0,0.80)]">Agent Config</span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[rgba(0,0,0,0.35)] font-mono">ERC-8004 · 0xA4F2c8e1</span>
            <motion.span animate={{ rotate: drawerOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex">
              <ChevronDown size={13} strokeWidth={2} className="text-[rgba(0,0,0,0.35)]" />
            </motion.span>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {drawerOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <pre
                className="px-5 py-4 text-[11.5px] font-mono leading-[1.7] text-[rgba(0,0,0,0.55)] overflow-auto select-all"
                dangerouslySetInnerHTML={{ __html: highlightJson(JSON.stringify(config, null, 2)) }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

    </div>
  )
}
