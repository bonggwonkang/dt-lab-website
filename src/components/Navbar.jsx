import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Home',         path: '/'             },
  { name: 'Research',     path: '/research'     },
  { name: 'Publications', path: '/publications' },
  { name: 'Projects',     path: '/projects'     },
  { name: 'News',         path: '/news'         },
  { name: 'Book',         path: '/book'         },
  { name: 'Members',      path: '/members'      },
  { name: 'Professor',    path: '/professor'    },
  { name: 'Playground',   path: '/playground'   },
]

// Dark is the default theme; the choice is remembered in this browser.
function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('dtlab-theme', next ? 'dark' : 'light') } catch { /* storage blocked */ }
    setDark(next)
    window.dispatchEvent(new Event('themechange'))
  }
  return [dark, toggle]
}

export default function Navbar() {
  const [dark, toggleTheme] = useTheme()
  const themeLabel = dark ? 'Light' : 'Dark'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-white/10 shadow-xl shadow-black/5 dark:shadow-black/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm bg-indigo-600 text-white flex-shrink-0">
                DT
              </div>
              <span className="font-bold text-sm sm:text-lg tracking-tight text-gray-900 dark:text-white truncate">
                Digital Transformation Laboratory
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const active = location.pathname === link.path
              return (
                <Link key={link.path} to={link.path}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                  }`}>
                  {link.name}
                  {active && (
                    <motion.div layoutId="nav-indicator"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-400" />
                  )}
                </Link>
              )
            })}
            <button type="button" onClick={toggleTheme}
              className="ml-1 px-3.5 py-2 text-sm font-medium rounded-lg border border-gray-200 dark:border-white/15 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label={`Switch to ${themeLabel.toLowerCase()} theme`}>
              {themeLabel}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <button
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-white/10 overflow-hidden"
          >
            {navLinks.map(link => (
              <Link key={link.path} to={link.path}
                className={`block px-6 py-3.5 text-sm font-medium border-l-2 transition-colors ${
                  location.pathname === link.path
                    ? 'text-indigo-600 dark:text-indigo-400 border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40'
                    : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}>
                {link.name}
              </Link>
            ))}
            <button type="button" onClick={toggleTheme}
              className="block w-full text-left px-6 py-3.5 text-sm font-medium border-l-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              {themeLabel} theme
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
