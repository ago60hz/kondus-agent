import { createContext, useContext, useReducer } from 'react'

// ─── State shape ────────────────────────────────────────────────────────────

export interface AppState {
  currentView: 'dashboard' | 'runner' | 'guardrails'
  ceilValue: number      // auto-execute ceiling, default 10000
  dailyLimit: number     // daily spend limit, default 50000
  ghanaEnabled: boolean  // GHS corridor toggle, default false
  nairobiSettled: boolean
  usdcBalance: number    // default 42800
}

const initialState: AppState = {
  currentView: 'dashboard',
  ceilValue: 10000,
  dailyLimit: 50000,
  ghanaEnabled: false,
  nairobiSettled: false,
  usdcBalance: 42800,
}

// ─── Actions ────────────────────────────────────────────────────────────────

export type Action =
  | { type: 'SET_VIEW';      payload: AppState['currentView'] }
  | { type: 'SET_CEIL';      payload: number }
  | { type: 'SET_DAILY';     payload: number }
  | { type: 'TOGGLE_GHANA' }
  | { type: 'SETTLE_NAIROBI' }

// ─── Reducer ────────────────────────────────────────────────────────────────

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload }
    case 'SET_CEIL':
      return { ...state, ceilValue: action.payload }
    case 'SET_DAILY':
      return { ...state, dailyLimit: action.payload }
    case 'TOGGLE_GHANA':
      return { ...state, ghanaEnabled: !state.ghanaEnabled }
    case 'SETTLE_NAIROBI':
      return { ...state, nairobiSettled: true, usdcBalance: state.usdcBalance - 12500 }
  }
}

// ─── Context ────────────────────────────────────────────────────────────────

type Dispatch = React.Dispatch<Action>

const StateContext = createContext<AppState>(initialState)
const DispatchContext = createContext<Dispatch>(() => {})

export { StateContext, DispatchContext, initialState, reducer }

// ─── Hook ───────────────────────────────────────────────────────────────────

export function useAppState(): [AppState, Dispatch] {
  return [useContext(StateContext), useContext(DispatchContext)]
}
