import { Search } from 'lucide-react'
import { useAppState } from '@/lib/state'

const VIEW_TITLES: Record<string, string> = {
  dashboard:  'Dashboard',
  runner:     'Task Runner',
  guardrails: 'Guardrails',
}

export default function Topbar() {
  const [state] = useAppState()

  return (
    <header
      className="flex items-center gap-4 px-6 h-[56px] shrink-0 bg-white"
      style={{ boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.08)' }}
    >
      {/* View title */}
      <h1 className="text-[14px] font-semibold text-[rgba(0,0,0,0.90)] leading-none tracking-[-0.01em] shrink-0">
        {VIEW_TITLES[state.currentView]}
      </h1>

      {/* Search */}
      <div className="flex items-center gap-2 flex-1 max-w-[280px] h-[30px] px-3 rounded-full bg-[rgba(0,0,0,0.04)]"
        style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.08)' }}
      >
        <Search size={12} strokeWidth={2} className="text-[rgba(0,0,0,0.30)] shrink-0" />
        <input
          type="text"
          placeholder="Search transactions…"
          className="flex-1 bg-transparent text-[12px] text-[rgba(0,0,0,0.75)] placeholder:text-[rgba(0,0,0,0.30)] outline-none"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Avatar */}
      <div
        className="flex items-center justify-center w-[28px] h-[28px] rounded-full bg-black shrink-0 cursor-pointer"
        style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.10)' }}
      >
        <span className="text-white text-[10px] font-semibold leading-none select-none">MA</span>
      </div>
    </header>
  )
}
