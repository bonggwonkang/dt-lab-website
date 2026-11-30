import { useEffect, useRef, useState } from 'react'

// Visitor counts are kept by the free Abacus counter service.
const API = 'https://abacus.jasoncameron.dev'
const NS = 'dt-lab-kumoh'
const SEEN_KEY = 'dtlab-last-visit'
// Counting started on this day; charts start here.
const FIRST_DAY = '20261130'
const DAILY_SPAN = 30 // the daily chart shows at most this many recent days
// November 2026 had visits only on its last day, before monthly keys existed,
// so that day's count is the month's count.
const MONTH_FROM_DAY = { '202611': 'd20261130' }

// Date in Korea time, `offset` days from today, e.g. "20261130".
function dayKST(offset = 0) {
  return new Date(Date.now() + 9 * 3600 * 1000 + offset * 86400 * 1000).toISOString().slice(0, 10).replace(/-/g, '')
}

async function readCount(action, key) {
  try {
    const res = await fetch(`${API}/${action}/${NS}/${key}`)
    if (!res.ok) return 0 // a day or month nobody has visited yet has no key
    const data = await res.json()
    return typeof data.value === 'number' ? data.value : 0
  } catch {
    return null
  }
}

let started = null // guards against counting twice in one page load

function loadCounts() {
  if (started) return started
  const today = dayKST()
  let lastVisit = null
  try { lastVisit = localStorage.getItem(SEEN_KEY) } catch { /* storage blocked */ }
  // Count a browser once per day: the first visit of the day adds 1 to every counter.
  const action = lastVisit === today ? 'get' : 'hit'
  started = Promise.all([
    readCount(action, `d${today}`),
    readCount(action, `m${today.slice(0, 6)}`),
    readCount(action, 'total'),
  ]).then(([day, month, total]) => {
    if (action === 'hit' && day !== null) {
      try { localStorage.setItem(SEEN_KEY, today) } catch { /* storage blocked */ }
    }
    return { day, month, total }
  })
  return started
}

const cache = {}

function loadDaily(counts) {
  if (cache.daily) return cache.daily
  const days = []
  for (let i = DAILY_SPAN - 1; i >= 0; i--) {
    const d = dayKST(-i)
    if (d >= FIRST_DAY) days.push(d)
  }
  const today = dayKST()
  cache.daily = Promise.all(days.map(d =>
    d === today && counts.day !== null ? counts.day : readCount('get', `d${d}`)
  )).then(values => days.map((d, i) => ({ key: d, label: `${+d.slice(4, 6)}/${+d.slice(6)}`, value: values[i] })))
  return cache.daily
}

function loadMonthly(counts) {
  if (cache.monthly) return cache.monthly
  const current = dayKST().slice(0, 6)
  const months = []
  let y = +FIRST_DAY.slice(0, 4), m = +FIRST_DAY.slice(4, 6)
  while (y * 100 + m <= +current) {
    months.push(`${y}${String(m).padStart(2, '0')}`)
    if (++m > 12) { m = 1; y++ }
  }
  cache.monthly = Promise.all(months.map(mo => {
    if (MONTH_FROM_DAY[mo]) return readCount('get', MONTH_FROM_DAY[mo])
    if (mo === current && counts.month !== null) return counts.month
    return readCount('get', `m${mo}`)
  })).then(values => months.map((mo, i) => ({ key: mo, label: `${mo.slice(2, 4)}.${mo.slice(4)}`, value: values[i] })))
  return cache.monthly
}

// Round tick values (steps of 1, 2 or 5 times a power of ten) covering 0..max.
function axisTicks(max) {
  if (max <= 4) return [0, 1, 2, 3, 4].slice(0, Math.max(max, 1) + 1)
  const raw = max / 4
  const p = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map(f => f * p).find(s => s >= raw)
  const ticks = []
  for (let v = 0; v < max + step; v += step) ticks.push(v)
  return ticks
}

function BarChart({ data }) {
  const ticks = axisTicks(Math.max(0, ...data.map(d => d.value || 0)))
  const top = ticks[ticks.length - 1]
  const pct = v => `${((v || 0) / top) * 100}%`
  // Thin out x labels when there are many bars.
  const every = Math.ceil(data.length / 8)
  return (
    <div className="flex gap-2 mt-4">
      <div className="flex items-center">
        <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 [writing-mode:vertical-rl] rotate-180">Visitors</span>
      </div>
      <div className="relative w-7 h-44 text-[10px] text-gray-500 dark:text-gray-400">
        {ticks.map(t => (
          <span key={t} className="absolute right-0 translate-y-1/2" style={{ bottom: pct(t) }}>{t}</span>
        ))}
      </div>
      <div className="flex-1 min-w-0">
        <div className="relative h-44 border-l border-b border-gray-300 dark:border-gray-600">
          {ticks.slice(1).map(t => (
            <div key={t} className="absolute left-0 right-0 border-t border-dashed border-gray-200 dark:border-gray-700/70"
              style={{ bottom: pct(t) }} />
          ))}
          <div className="absolute inset-0 flex items-end justify-center gap-1 px-1">
            {data.map(d => (
              <div key={d.key} className="group relative flex-1 max-w-[36px] h-full flex flex-col justify-end items-center">
                <span className="absolute z-10 px-1.5 py-0.5 rounded bg-gray-900 text-white dark:bg-white dark:text-gray-900 text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ bottom: `calc(${pct(d.value)} + 4px)` }}>
                  {d.label}: {d.value ?? '-'}
                </span>
                <div className="w-full rounded-t bg-indigo-500 dark:bg-indigo-400 group-hover:bg-teal-500 dark:group-hover:bg-teal-400 transition-colors"
                  style={{ height: pct(d.value), minHeight: d.value ? 2 : 0 }} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-1 px-1 mt-1">
          {data.map((d, i) => (
            <div key={d.key} className="flex-1 max-w-[36px] text-center text-[10px] text-gray-500 dark:text-gray-400 whitespace-nowrap">
              {i % every === 0 || i === data.length - 1 ? d.label : ''}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Footer() {
  const [counts, setCounts] = useState(null)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('daily')
  const [series, setSeries] = useState({})
  const boxRef = useRef(null)

  useEffect(() => {
    let alive = true
    loadCounts().then(c => { if (alive) setCounts(c) })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!open || !counts || series[view]) return
    let alive = true
    const load = view === 'daily' ? loadDaily : loadMonthly
    load(counts).then(d => { if (alive) setSeries(s => ({ ...s, [view]: d })) })
    return () => { alive = false }
  }, [open, counts, view, series])

  // Close the chart on a click outside it.
  useEffect(() => {
    if (!open) return
    const onDown = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const show = n => (n === null || n === undefined ? '-' : n.toLocaleString())
  const tab = v => `px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
    view === v
      ? 'bg-indigo-600 text-white'
      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
  }`

  return (
    <footer className="bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 text-right text-xs text-gray-500 dark:text-gray-400">
        <span ref={boxRef} className="relative inline-block">
          <button type="button" onClick={() => setOpen(v => !v)}
            className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
            title="Visitor history">
            Today <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.day)}</span>
          </button>
          {open && (
            <div className="absolute bottom-full right-0 mb-2 w-[28rem] max-w-[calc(100vw-2rem)] p-5 text-left rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-2xl z-50">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">Visitors</div>
                <div className="flex gap-1">
                  <button type="button" className={tab('daily')} onClick={() => setView('daily')}>Daily</button>
                  <button type="button" className={tab('monthly')} onClick={() => setView('monthly')}>Monthly</button>
                </div>
              </div>
              {series[view]
                ? <BarChart data={series[view]} />
                : <div className="h-52 flex items-center justify-center text-gray-400">Loading…</div>}
            </div>
          )}
        </span>
        <span className="mx-3 text-gray-300 dark:text-gray-600">|</span>
        Total <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.total)}</span>
      </div>
    </footer>
  )
}
