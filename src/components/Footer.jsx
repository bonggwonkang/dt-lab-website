import { useEffect, useRef, useState } from 'react'

// Visitor counts are kept by the free Abacus counter service.
const API = 'https://abacus.jasoncameron.dev'
const NS = 'dt-lab-kumoh'
const SEEN_KEY = 'dtlab-last-visit'
// First month with monthly counts; the chart starts here.
const FIRST_MONTH = '202611'

// Today's date in Korea time, e.g. "20261130".
function todayKST() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, '')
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
  const today = todayKST()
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

// Months from FIRST_MONTH through the current month, as "YYYYMM".
function monthRange(current) {
  const months = []
  let y = +FIRST_MONTH.slice(0, 4), m = +FIRST_MONTH.slice(4)
  const end = +current
  while (y * 100 + m <= end) {
    months.push(`${y}${String(m).padStart(2, '0')}`)
    if (++m > 12) { m = 1; y++ }
  }
  return months
}

let monthlyCache = null

function loadMonthly(currentMonthCount) {
  if (monthlyCache) return monthlyCache
  const current = todayKST().slice(0, 6)
  const months = monthRange(current)
  monthlyCache = Promise.all(months.map(m =>
    m === current && currentMonthCount !== null ? currentMonthCount : readCount('get', `m${m}`)
  )).then(values => months.map((m, i) => ({ month: m, value: values[i] })))
  return monthlyCache
}

function MonthlyChart({ data }) {
  const max = Math.max(1, ...data.map(d => d.value || 0))
  return (
    <div className="flex items-end gap-1.5 h-32 pt-5">
      {data.map(d => (
        <div key={d.month} className="group relative flex-1 min-w-[14px] max-w-[28px] h-full flex flex-col justify-end items-center">
          <span className="absolute -top-0.5 text-[10px] text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
            {d.value ?? '-'}
          </span>
          <div className="w-full bg-gray-400 dark:bg-gray-500 group-hover:bg-indigo-500 transition-colors rounded-sm"
            style={{ height: `${((d.value || 0) / max) * 100}%`, minHeight: d.value ? 2 : 0 }} />
        </div>
      ))}
    </div>
  )
}

export default function Footer() {
  const [counts, setCounts] = useState(null)
  const [open, setOpen] = useState(false)
  const [monthly, setMonthly] = useState(null)
  const boxRef = useRef(null)

  useEffect(() => {
    let alive = true
    loadCounts().then(c => { if (alive) setCounts(c) })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!open || !counts) return
    let alive = true
    loadMonthly(counts.month).then(d => { if (alive) setMonthly(d) })
    return () => { alive = false }
  }, [open, counts])

  // Close the chart on a click outside it.
  useEffect(() => {
    if (!open) return
    const onDown = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const show = n => (n === null || n === undefined ? '-' : n.toLocaleString())
  const label = m => `${m.slice(2, 4)}.${m.slice(4)}`

  return (
    <footer className="bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 text-right text-xs text-gray-500 dark:text-gray-400">
        <span ref={boxRef} className="relative inline-block">
          <button type="button" onClick={() => setOpen(v => !v)}
            className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
            title="Monthly visitors">
            Today <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.day)}</span>
          </button>
          {open && (
            <div className="absolute bottom-full right-0 mb-2 w-72 max-w-[calc(100vw-2rem)] p-4 text-left rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-xl z-50">
              <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">Monthly visitors</div>
              {monthly ? (
                <>
                  <MonthlyChart data={monthly} />
                  <div className="flex gap-1.5 mt-1">
                    {monthly.map(d => (
                      <div key={d.month} className="flex-1 min-w-[14px] max-w-[28px] text-center text-[9px] text-gray-400 dark:text-gray-500">
                        {label(d.month)}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="h-32 flex items-center justify-center text-gray-400">Loading…</div>
              )}
            </div>
          )}
        </span>
        <span className="mx-3 text-gray-300 dark:text-gray-600">|</span>
        Total <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.total)}</span>
      </div>
    </footer>
  )
}
