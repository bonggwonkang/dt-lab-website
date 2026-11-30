import { useEffect, useState } from 'react'

// Visitor counts are kept by the free Abacus counter service.
const API = 'https://abacus.jasoncameron.dev'
const NS = 'dt-lab-kumoh'
const SEEN_KEY = 'dtlab-last-visit'

// Today's date in Korea time, e.g. "20261130".
function todayKST() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, '')
}

async function readCount(action, key) {
  try {
    const res = await fetch(`${API}/${action}/${NS}/${key}`)
    if (!res.ok) return 0 // a day nobody has visited yet has no key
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
  // Count a browser once per day: the first visit of the day adds 1 to both counters.
  const action = lastVisit === today ? 'get' : 'hit'
  started = Promise.all([readCount(action, `d${today}`), readCount(action, 'total')]).then(([day, total]) => {
    if (action === 'hit' && day !== null) {
      try { localStorage.setItem(SEEN_KEY, today) } catch { /* storage blocked */ }
    }
    return { day, total }
  })
  return started
}

export default function Footer() {
  const [counts, setCounts] = useState(null)

  useEffect(() => {
    let alive = true
    loadCounts().then(c => { if (alive) setCounts(c) })
    return () => { alive = false }
  }, [])

  const show = n => (n === null || n === undefined ? '-' : n.toLocaleString())

  return (
    <footer className="border-t border-gray-200 dark:border-white/10 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-xs text-gray-500 dark:text-gray-400">
        Today <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.day)}</span>
        <span className="mx-3 text-gray-300 dark:text-gray-600">|</span>
        Total <span className="font-semibold text-gray-700 dark:text-gray-200">{show(counts?.total)}</span>
      </div>
    </footer>
  )
}
