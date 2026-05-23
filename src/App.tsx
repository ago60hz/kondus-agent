import { useReducer } from 'react'
import { StateContext, DispatchContext, initialState, reducer } from '@/lib/state'
import { useAppState } from '@/lib/state'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'
import Dashboard from '@/components/views/Dashboard'
import TaskRunner from '@/components/views/TaskRunner'
import Guardrails from '@/components/views/Guardrails'

function AppShell() {
  const [state] = useAppState()

  const view =
    state.currentView === 'dashboard'  ? <Dashboard /> :
    state.currentView === 'runner'     ? <TaskRunner /> :
                                         <Guardrails />

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <main className="flex-1 overflow-auto">
          {view}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        <AppShell />
      </DispatchContext.Provider>
    </StateContext.Provider>
  )
}
