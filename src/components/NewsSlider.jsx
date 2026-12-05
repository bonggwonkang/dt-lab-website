import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { items, typeStyle, NewsModal } from '../pages/NewsPage'

const base = import.meta.env.BASE_URL
const COUNT = 6 // latest news items shown on the home page
const INTERVAL = 4500 // ms per slide

const latest = items.slice(0, COUNT)

// Small news card for the home page: shows one recent item at a time and moves on by itself.
// Clicking it opens the same enlarged view as on the News page.
export default function NewsSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [opened, setOpened] = useState(null) // item shown enlarged, as on the News page

  useEffect(() => {
    if (paused || opened) return
    const id = setTimeout(() => setIndex(i => (i + 1) % latest.length), INTERVAL)
    return () => clearTimeout(id)
  }, [index, paused, opened])

  const item = latest[index]
  const badge = (typeStyle[item.type] || typeStyle.journal).badge

  return (
    <>
    {/* Rendered on <body> so the slide-in animation around this card cannot shift the overlay. */}
    {opened && createPortal(<NewsModal item={opened} onClose={() => setOpened(null)} />, document.body)}
    <div className="w-full rounded-2xl border border-gray-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-sm shadow-xl overflow-hidden"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <button type="button" onClick={() => setOpened(item)} className="block w-full text-left group">
        <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.img key={item.img}
              src={`${base}images/${item.img}`} alt=""
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }} />
          </AnimatePresence>
        </div>
        <div className="px-4 pt-3 h-[5.5rem]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${badge} opacity-50`}>{item.type}</span>
            <span className="text-xs text-gray-500">{item.date}</span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-200 group-hover:text-indigo-400 transition-colors leading-snug line-clamp-2">
            {item.title}
          </p>
        </div>
      </button>

      <div className="flex justify-center gap-1.5 pb-3">
        {latest.map((n, i) => (
          <button key={i} type="button" aria-label={`News ${i + 1}`} onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-indigo-400' : 'w-1.5 bg-gray-300 dark:bg-white/25 hover:bg-gray-400 dark:hover:bg-white/50'}`} />
        ))}
      </div>
    </div>
    </>
  )
}
