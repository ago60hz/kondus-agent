export type TaskStatus = 'pending' | 'settled' | 'executing' | 'blocked' | 'scheduled' | 'auto-executing'
export type ActivityColor = 'positive' | 'warning' | 'neutral' | 'ai'

export interface Task {
  id: string
  name: string
  invoice: string
  rail: string
  amount: number
  currency: string
  status: TaskStatus
  from: string
  partnerInitials: string
  partnerCountry: string
  seed: string
}

export interface ActivityEntry {
  color: ActivityColor
  text: string
  time: string
}

export interface CorridorEntry {
  id: string
  flag: string
  name: string
  rail: string
  default: boolean
}

export interface Partner {
  id: string
  seed: string
  name: string
  country: string
  flag: string
  lastPaid: string
}

export interface Delegate {
  seed: string
  name: string
  role: string
  threshold: string
}

// ─── Summary stats ────────────────────────────────────────────────────────────
export const summaryStats = {
  settledMonth: 284400,
  savedVsSwift: 18920,
  autoExecuteRate: 94,
  avgSettlementSecs: 41,
}

// ─── Treasury trend (30 days) ─────────────────────────────────────────────────
// Stable ~$42k business with realistic daily variance, slight growth
export const treasuryTrend: Array<{ date: string; balance: number }> = [
  { date: 'Apr 23', balance: 38200 },
  { date: 'Apr 24', balance: 37900 },
  { date: 'Apr 25', balance: 39100 },
  { date: 'Apr 26', balance: 38600 },
  { date: 'Apr 27', balance: 40200 },
  { date: 'Apr 28', balance: 39800 },
  { date: 'Apr 29', balance: 41100 },
  { date: 'Apr 30', balance: 40500 },
  { date: 'May 01', balance: 41800 },
  { date: 'May 02', balance: 40900 },
  { date: 'May 03', balance: 42300 },
  { date: 'May 04', balance: 41600 },
  { date: 'May 05', balance: 43100 },
  { date: 'May 06', balance: 42400 },
  { date: 'May 07', balance: 41900 },
  { date: 'May 08', balance: 43500 },
  { date: 'May 09', balance: 42800 },
  { date: 'May 10', balance: 44200 },
  { date: 'May 11', balance: 43600 },
  { date: 'May 12', balance: 42900 },
  { date: 'May 13', balance: 44800 },
  { date: 'May 14', balance: 43700 },
  { date: 'May 15', balance: 45100 },
  { date: 'May 16', balance: 44300 },
  { date: 'May 17', balance: 43900 },
  { date: 'May 18', balance: 45600 },
  { date: 'May 19', balance: 44800 },
  { date: 'May 20', balance: 46200 },
  { date: 'May 21', balance: 45400 },
  { date: 'May 22', balance: 42800 },
]

// ─── Savings vs SWIFT trend (30 days) ─────────────────────────────────────────
// Starts near 0, climbs to ~$18,920 by day 30
export const savingsTrend: Array<{ date: string; saved: number }> = [
  { date: 'Apr 23', saved: 120 },
  { date: 'Apr 24', saved: 340 },
  { date: 'Apr 25', saved: 580 },
  { date: 'Apr 26', saved: 790 },
  { date: 'Apr 27', saved: 1040 },
  { date: 'Apr 28', saved: 1280 },
  { date: 'Apr 29', saved: 1550 },
  { date: 'Apr 30', saved: 1820 },
  { date: 'May 01', saved: 2100 },
  { date: 'May 02', saved: 2390 },
  { date: 'May 03', saved: 2720 },
  { date: 'May 04', saved: 3080 },
  { date: 'May 05', saved: 3450 },
  { date: 'May 06', saved: 3840 },
  { date: 'May 07', saved: 4260 },
  { date: 'May 08', saved: 4720 },
  { date: 'May 09', saved: 5240 },
  { date: 'May 10', saved: 5780 },
  { date: 'May 11', saved: 6380 },
  { date: 'May 12', saved: 7020 },
  { date: 'May 13', saved: 7750 },
  { date: 'May 14', saved: 8540 },
  { date: 'May 15', saved: 9380 },
  { date: 'May 16', saved: 10260 },
  { date: 'May 17', saved: 11200 },
  { date: 'May 18', saved: 12280 },
  { date: 'May 19', saved: 13480 },
  { date: 'May 20', saved: 14820 },
  { date: 'May 21', saved: 16600 },
  { date: 'May 22', saved: 18920 },
]

// ─── Settled this month trend (30 days, daily amounts) ───────────────────────
// Daily settlement amounts ~$7k–$13k/day; total = $284,400
export const settledMonthTrend: Array<{ date: string; amount: number }> = [
  { date: 'Apr 23', amount: 10200 },
  { date: 'Apr 24', amount: 7800 },
  { date: 'Apr 25', amount: 11400 },
  { date: 'Apr 26', amount: 8600 },
  { date: 'Apr 27', amount: 12200 },
  { date: 'Apr 28', amount: 8000 },
  { date: 'Apr 29', amount: 9600 },
  { date: 'Apr 30', amount: 8800 },
  { date: 'May 01', amount: 10800 },
  { date: 'May 02', amount: 7800 },
  { date: 'May 03', amount: 9800 },
  { date: 'May 04', amount: 8400 },
  { date: 'May 05', amount: 11600 },
  { date: 'May 06', amount: 7600 },
  { date: 'May 07', amount: 10000 },
  { date: 'May 08', amount: 9200 },
  { date: 'May 09', amount: 10400 },
  { date: 'May 10', amount: 7400 },
  { date: 'May 11', amount: 9200 },
  { date: 'May 12', amount: 9800 },
  { date: 'May 13', amount: 11800 },
  { date: 'May 14', amount: 7800 },
  { date: 'May 15', amount: 9400 },
  { date: 'May 16', amount: 8800 },
  { date: 'May 17', amount: 11200 },
  { date: 'May 18', amount: 8200 },
  { date: 'May 19', amount: 9800 },
  { date: 'May 20', amount: 8400 },
  { date: 'May 21', amount: 10600 },
  { date: 'May 22', amount: 9800 },
]

// ─── Auto-execution rate sparkline (10 points) ────────────────────────────────
// Trends upward from ~60 to 94
export const autoExecTrend: Array<{ value: number }> = [
  { value: 61 },
  { value: 65 },
  { value: 68 },
  { value: 72 },
  { value: 75 },
  { value: 80 },
  { value: 84 },
  { value: 88 },
  { value: 91 },
  { value: 94 },
]

// ─── Tasks (8 total) ──────────────────────────────────────────────────────────
export const tasks: Task[] = [
  {
    id: 'nairobi',
    name: 'Nairobi Freight Partner',
    invoice: '#KE-2240',
    rail: 'KES rail',
    amount: 12500,
    currency: 'USDC',
    status: 'pending',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'NF',
    partnerCountry: 'KE',
    seed: 'nairobi-freight',
  },
  {
    id: 'accra',
    name: 'Accra Port Clearance',
    invoice: '#GH-0891',
    rail: 'GHS Local rail',
    amount: 1800,
    currency: 'USDC',
    status: 'executing',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'AP',
    partnerCountry: 'GH',
    seed: 'accra-port',
  },
  {
    id: 'dakar',
    name: 'Dakar Logistics Hub',
    invoice: '#SN-0441',
    rail: 'XOF corridor',
    amount: 3200,
    currency: 'USDC',
    status: 'auto-executing',
    from: 'Kondus Treasury · USDC Ops',
    partnerInitials: 'DL',
    partnerCountry: 'SN',
    seed: 'dakar-logistics',
  },
  {
    id: 'kampala',
    name: 'Kampala Cold Storage',
    invoice: '#UG-1180',
    rail: 'UGX · MTN MoMo',
    amount: 2750,
    currency: 'USDC',
    status: 'auto-executing',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'KC',
    partnerCountry: 'UG',
    seed: 'kampala-cold',
  },
  {
    id: 'mombasa',
    name: 'Mombasa Port Authority',
    invoice: '#KE-2251',
    rail: 'KES · M-Pesa B2B',
    amount: 5600,
    currency: 'USDC',
    status: 'auto-executing',
    from: 'Kondus Treasury · USDC Ops',
    partnerInitials: 'MP',
    partnerCountry: 'KE',
    seed: 'mombasa-port',
  },
  {
    id: 'cairo',
    name: 'Cairo Customs Broker',
    invoice: '#EG-0334',
    rail: 'EGP · Local rail',
    amount: 4100,
    currency: 'USDC',
    status: 'auto-executing',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'CC',
    partnerCountry: 'EG',
    seed: 'cairo-customs',
  },
  {
    id: 'lagos',
    name: 'Lagos Fuel Depot',
    invoice: '#NG-0772',
    rail: 'NGN · Local rail',
    amount: 8900,
    currency: 'USDC',
    status: 'scheduled',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'LF',
    partnerCountry: 'NG',
    seed: 'lagos-fuel',
  },
  {
    id: 'jhb',
    name: 'JHB Contractor Payroll',
    invoice: '4 contractors',
    rail: 'ZAR corridor',
    amount: 4200,
    currency: 'USDC',
    status: 'scheduled',
    from: 'Kondus Treasury · USDC Payroll',
    partnerInitials: 'JP',
    partnerCountry: 'ZA',
    seed: 'jhb-payroll',
  },
]

// ─── Activity feed (15 entries) ───────────────────────────────────────────────
export const activityFeed: ActivityEntry[] = [
  { color: 'positive', text: 'Converted $1,200 USDC → NGN at ₦1,612/USDC · rate matched threshold',       time: '2 min ago' },
  { color: 'positive', text: 'Payout to Lagos supplier · $890 USDC via local rail · settled',              time: '8 min ago' },
  { color: 'warning',  text: 'KES corridor below threshold · holding $3,400 · retry in 30 min',            time: '14 min ago' },
  { color: 'neutral',  text: 'Nairobi invoice received · initiating corridor scan',                         time: '1 hr ago' },
  { color: 'neutral',  text: 'Policy updated · daily auto-execute limit raised to $10,000',                 time: '2 hr ago' },
  { color: 'positive', text: 'Dakar Logistics Hub · $3,200 USDC → XOF · settled in 38s',                  time: '3 hr ago' },
  { color: 'neutral',  text: 'Kampala Cold Storage payment scheduled for tomorrow 09:00 EAT',               time: '4 hr ago' },
  { color: 'positive', text: 'Mombasa Port Authority · $5,600 USDC · M-Pesa B2B settled',                  time: '5 hr ago' },
  { color: 'warning',  text: 'EGP corridor fee spike detected · 0.82% → 1.24% · flagging for review',      time: '6 hr ago' },
  { color: 'positive', text: 'Cairo Customs Broker · $4,100 USDC → EGP · settled in 44s',                  time: '7 hr ago' },
  { color: 'neutral',  text: 'Auto-execute rate climbed to 94% · 3pp above last week',                      time: '8 hr ago' },
  { color: 'positive', text: 'JHB Contractor Payroll · $4,200 ZAR corridor · settled · 4 contractors paid', time: '9 hr ago' },
  { color: 'warning',  text: 'Rate below threshold on NGN corridor · 0.3% spread swing · monitoring',       time: '11 hr ago' },
  { color: 'neutral',  text: 'Accra Port Clearance invoice received · #GH-0891 · queued for approval',      time: '12 hr ago' },
  { color: 'positive', text: 'Month-to-date settled $284,400 · saved $18,920 vs SWIFT equivalent',          time: 'Yesterday' },
]

// ─── Balances ─────────────────────────────────────────────────────────────────
export const balances = {
  usdc: { value: 42800,    change: +2.40, spread: 'KES spread +0.74% above avg' },
  kes:  { value: 3240000,  change: -0.80 },
  ngn:  { value: 68500000, change: +1.20 },
}

// ─── Corridors ────────────────────────────────────────────────────────────────
export const corridors: CorridorEntry[] = [
  { id: 'ng', flag: '🇳🇬', name: 'Nigeria',      rail: 'NGN · Local rail',   default: true  },
  { id: 'ke', flag: '🇰🇪', name: 'Kenya',        rail: 'KES · M-Pesa B2B',  default: true  },
  { id: 'gh', flag: '🇬🇭', name: 'Ghana',        rail: 'GHS · Local rail',   default: false },
  { id: 'za', flag: '🇿🇦', name: 'South Africa', rail: 'ZAR · SWIFT alt',   default: true  },
]

// ─── Partners (5) ─────────────────────────────────────────────────────────────
export const partners: Partner[] = [
  {
    id: 'nairobi-freight',
    seed: 'nairobi-freight',
    name: 'Nairobi Freight Partner',
    country: 'Kenya',
    flag: '🇰🇪',
    lastPaid: '2 days ago',
  },
  {
    id: 'lagos-fuel',
    seed: 'lagos-fuel',
    name: 'Lagos Fuel Depot',
    country: 'Nigeria',
    flag: '🇳🇬',
    lastPaid: '9 hr ago',
  },
  {
    id: 'mombasa-port',
    seed: 'mombasa-port',
    name: 'Mombasa Port Authority',
    country: 'Kenya',
    flag: '🇰🇪',
    lastPaid: '5 hr ago',
  },
  {
    id: 'dakar-logistics',
    seed: 'dakar-logistics',
    name: 'Dakar Logistics Hub',
    country: 'Senegal',
    flag: '🇸🇳',
    lastPaid: '3 hr ago',
  },
  {
    id: 'jhb-payroll',
    seed: 'jhb-payroll',
    name: 'JHB Contractor Payroll',
    country: 'South Africa',
    flag: '🇿🇦',
    lastPaid: '9 hr ago',
  },
]

// ─── Blocked tasks (arrive via simulation — not in main tasks array) ─────────
export const blockedTasks: Task[] = [
  {
    id: 'abuja',
    name: 'Abuja Customs Authority',
    invoice: '#NG-1044',
    rail: 'NGN · Local rail',
    amount: 3800,
    currency: 'USDC',
    status: 'blocked',
    from: 'Kondus Treasury · USDC Ops',
    partnerInitials: 'AC',
    partnerCountry: 'NG',
    seed: 'abuja-customs',
  },
  {
    id: 'douala',
    name: 'Douala Port Services',
    invoice: '#CM-0229',
    rail: 'XAF · Local rail',
    amount: 6200,
    currency: 'USDC',
    status: 'blocked',
    from: 'Kondus Treasury · USDC Main',
    partnerInitials: 'DP',
    partnerCountry: 'CM',
    seed: 'douala-port',
  },
  {
    id: 'kigali',
    name: 'Kigali Logistics Co.',
    invoice: '#RW-0571',
    rail: 'RWF · MTN MoMo',
    amount: 2100,
    currency: 'USDC',
    status: 'blocked',
    from: 'Kondus Treasury · USDC Ops',
    partnerInitials: 'KL',
    partnerCountry: 'RW',
    seed: 'kigali-logistics',
  },
]

// ─── Approval delegates (2) ───────────────────────────────────────────────────
export const delegates: Delegate[] = [
  {
    seed: 'zara-adewale',
    name: 'Zara Adewale',
    role: 'Head of Finance',
    threshold: 'Above $10,000',
  },
  {
    seed: 'emeka-nwosu',
    name: 'Emeka Nwosu',
    role: 'Treasury Lead',
    threshold: 'Above $5,000',
  },
]
