import { LayoutDashboard, ArrowLeftRight, ListTodo, Shield, Users, Settings } from 'lucide-react'
import { useAppState } from '@/lib/state'
import { tasks } from '@/lib/mockData'
import type { AppState } from '@/lib/state'

type View = AppState['currentView']

// ─── Nav item shape ───────────────────────────────────────────────────────────
interface NavItem {
  id: View | null        // null = placeholder (no-op)
  label: string
  icon: React.ElementType
  badge?: number
}

interface Section {
  heading: string
  items: NavItem[]
}

// Badge: count of tasks awaiting human approval (status = 'pending')
const pendingCount = tasks.filter(t => t.status === 'pending').length

const SECTIONS: Section[] = [
  {
    heading: 'OVERVIEW',
    items: [
      { id: 'dashboard',  label: 'Dashboard', icon: LayoutDashboard },
      { id: null,         label: 'Transfers', icon: ArrowLeftRight  },
    ],
  },
  {
    heading: 'AGENT',
    items: [
      { id: 'runner',     label: 'Task Runner', icon: ListTodo, badge: pendingCount },
      { id: 'guardrails', label: 'Guardrails',  icon: Shield },
    ],
  },
  {
    heading: 'NETWORK',
    items: [
      { id: null, label: 'Partners', icon: Users },
    ],
  },
  {
    heading: 'ACCOUNT',
    items: [
      { id: null, label: 'Settings', icon: Settings },
    ],
  },
]

// ─── Single nav button ────────────────────────────────────────────────────────
function NavButton({ item, selected, onSelect }: {
  item: NavItem
  selected: boolean
  onSelect: () => void
}) {
  const isPlaceholder = item.id === null

  return (
    <button
      type="button"
      onClick={isPlaceholder ? undefined : onSelect}
      className={[
        'group flex items-center gap-2.5 w-full px-2 h-8 rounded-[8px] text-left transition-colors',
        selected
          ? 'bg-[rgba(0,0,0,0.05)]'
          : isPlaceholder
          ? 'cursor-default'
          : 'hover:bg-[rgba(0,0,0,0.04)]',
      ].join(' ')}
    >
      {/* Icon */}
      <span
        className={[
          'flex items-center justify-center w-[22px] h-[22px] rounded-[6px] shrink-0 transition-colors',
          selected
            ? 'bg-[rgba(0,0,0,0.06)]'
            : 'bg-[rgba(0,0,0,0.04)] group-hover:bg-[rgba(0,0,0,0.06)]',
        ].join(' ')}
      >
        <item.icon
          size={13}
          strokeWidth={1.8}
          className={
            selected
              ? 'text-black'
              : 'text-[rgba(0,0,0,0.45)] group-hover:text-[rgba(0,0,0,0.70)]'
          }
        />
      </span>

      {/* Label */}
      <span
        className={[
          'text-[12.5px] font-medium leading-none transition-colors',
          selected
            ? 'text-[rgba(0,0,0,0.90)]'
            : 'text-[rgba(0,0,0,0.50)] group-hover:text-[rgba(0,0,0,0.75)]',
        ].join(' ')}
      >
        {item.label}
      </span>

      {/* Badge */}
      {item.badge !== undefined && item.badge > 0 && (
        <span
          className={[
            'ml-auto flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-semibold leading-none',
            selected
              ? 'bg-black text-white'
              : 'bg-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.60)]',
          ].join(' ')}
        >
          {item.badge}
        </span>
      )}
    </button>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
export default function Sidebar() {
  const [state, dispatch] = useAppState()
  const view = state.currentView

  return (
    <aside
      className="flex flex-col w-[200px] shrink-0 h-screen bg-white"
      style={{ boxShadow: 'inset -0.5px 0 0 rgba(0,0,0,0.08)' }}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 h-[56px] shrink-0">
        <div className="flex items-center justify-center w-6 h-6 rounded-[7px] bg-black shrink-0">
          <span className="text-white text-[10px] font-semibold leading-none">K</span>
        </div>
        <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.90)] tracking-[-0.01em]">
          Kondus
        </span>
      </div>

      {/* Nav sections */}
      <nav className="flex flex-col gap-4 px-2 flex-1 overflow-auto py-1">
        {SECTIONS.map(section => (
          <div key={section.heading}>
            {/* Section heading */}
            <p className="px-2 mb-1 text-[10px] font-semibold tracking-[0.06em] text-[rgba(0,0,0,0.28)] uppercase leading-none">
              {section.heading}
            </p>

            {/* Items */}
            <div className="flex flex-col gap-0.5">
              {section.items.map(item => (
                <NavButton
                  key={item.label}
                  item={item}
                  selected={item.id !== null && view === item.id}
                  onSelect={() => item.id && dispatch({ type: 'SET_VIEW', payload: item.id })}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Agent status box */}
      <div className="mx-2 rounded-[10px] bg-[rgba(99,102,241,0.06)] px-3 py-2.5">
        <div className="flex items-center gap-1.5 mb-1.5">
          {/* Pulsing indigo dot */}
          <span className="relative flex w-[6px] h-[6px] shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6366F1] opacity-60" />
            <span className="relative inline-flex rounded-full w-[6px] h-[6px] bg-[#6366F1]" />
          </span>
          <span className="text-[11px] font-medium text-[#6366F1] leading-none">
            Agent Active
          </span>
        </div>
        <p className="text-[10px] text-[rgba(0,0,0,0.40)] leading-[1.5] font-mono">
          ERC-8004 · 0xA4F2c8e1
        </p>
      </div>

      {/* Powered by Maplerad */}
      <div className="flex items-center gap-2 px-4 py-4">
        {/* Maplerad logo mark */}
        <div className="flex items-center justify-center w-[18px] h-[18px] rounded-[5px] shrink-0 bg-[#1A1A2E]"
          style={{ background: 'linear-gradient(135deg, #0F3460 0%, #16213E 100%)' }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 8V2.5L5 6.5L8.5 2.5V8" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-[10.5px] text-[rgba(0,0,0,0.35)] leading-none">
          Powered by <span className="font-semibold text-[rgba(0,0,0,0.55)]">Maplerad</span>
        </span>
      </div>
    </aside>
  )
}
