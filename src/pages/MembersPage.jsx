import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const activities = [
  'Exploration of technology trends and job market opportunities',
  'Conference attendance and presentations',
  'Competition participation',
  'Academic paper publications (SCIE, KCI)',
]


const students = [
  {
    name: '오가영', nameEn: 'Ga-young Oh',
    degree: 'Combined BS/MS Researcher',
    color: 'violet',
    research: 'Statistical modeling of digital twin-based decision-making',
    email: 'oh050316@kumoh.ac.kr',
    photo: 'member-oh.jpg',
  },
  {
    name: '이승빈', nameEn: 'Seungbin Lee',
    degree: 'Combined BS/MS Researcher',
    color: 'violet',
    research: 'Mathematical modeling of digital twin-based operational planning',
    email: 'hctoto2005@kumoh.ac.kr',
    photo: 'member-lee.jpg',
    outcomes: [
      { type: 'Poster', date: '2026.12', news: 'ieie-2026-poster',
        text: 'S. Lee, B. Kang, "Simulation Analysis of a Semiconductor Automated Material Handling System under Dynamic Vehicle Fleet Sizing," 2026 Next-Generation AI, Semiconductor and ICT Conference, The Institute of Electronics and Information Engineers (IEIE), Kyungpook National University, Daegu, Korea.' },
    ],
  },
  {
    name: '유현주', nameEn: 'Hyun-ju You',
    degree: 'Undergraduate Researcher',
    color: 'teal',
    research: 'Digital twin applications',
    email: 'yoohyunjoo@kumoh.ac.kr',
    photo: 'member_you.jpg',
  },
  {
    name: '김태훈', nameEn: 'Tae-hoon Kim',
    degree: 'Undergraduate Researcher',
    color: 'teal',
    research: 'Statistical applications\nfor digital twin',
    email: 'hope060725@naver.com',
    photo: 'member_kim.jpg',
  },
]

function fallbackCopy(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy') } finally { document.body.removeChild(ta) }
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text))
  }
  fallbackCopy(text)
  return Promise.resolve()
}

// Email icon: clicking copies the address and shows a brief tooltip.
function EmailCopyButton({ email, name }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const onClick = () => {
    copyText(email).then(() => {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1500)
    })
  }
  return (
    <span className="relative inline-flex">
      <button type="button" onClick={onClick} title={email} aria-label={`Copy email of ${name}`}
        className="text-gray-400 hover:text-indigo-400 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </button>
      <span role="status"
        className={`pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap rounded-md bg-gray-800 border border-white/10 px-2 py-1 text-xs text-gray-100 shadow-md transition-all duration-200 ${copied ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'}`}>
        {copied ? `Copied: ${email}` : ''}
      </span>
    </span>
  )
}

function StudentPhoto({ file, name }) {
  const base = import.meta.env.BASE_URL
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  return (
    <div className="w-28 h-36 rounded-lg overflow-hidden bg-gray-300 dark:bg-gray-800 flex items-center justify-center font-bold text-indigo-400 flex-shrink-0">
      <img
        src={`${base}images/${file}`}
        alt={name}
        className="w-full h-full object-cover object-top"
        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
      />
      <span className="w-full h-full items-center justify-center hidden">{initials}</span>
    </div>
  )
}

function PageHeader() {
  return (
    <section className="pt-24 pb-2.5 bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.h1 variants={fadeUp}
            className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.05]">
            Members
          </motion.h1>
        </motion.div>
      </div>
    </section>
  )
}

export default function MembersPage() {
  return (
    <>
      <PageHeader />

      {/* Lab intro */}
      <section className="pt-2 pb-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-bold text-indigo-400 mb-4">
              Join the Digital Transformation Lab!
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-600 dark:text-gray-200 leading-relaxed mb-3 text-base">
              The Digital Transformation Lab welcomes highly motivated students who are interested in our research areas.
            </motion.p>
            <motion.div variants={fadeUp}>
              <ul className="space-y-2 pl-6">
                {activities.map((a, i) => (
                  <li key={a} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-200">
                    <span className="font-mono font-bold text-white flex-shrink-0">[{i + 1}]</span>
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-3 pl-6 text-sm text-gray-600 dark:text-gray-200">
                *연구분야에 관심이 있고, 방학 기간을 활용하여 연구할 수 있는 학생은 연락주세요.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Students */}
      <section className="py-6 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
            <div className="divide-y divide-gray-200 dark:divide-white/10">
              {students.map(s => (
                <motion.div key={s.name} variants={fadeUp} className="flex items-start gap-6 py-6">
                  <StudentPhoto file={s.photo} name={s.nameEn} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">{s.nameEn} ({s.name})</h3>
                      <EmailCopyButton email={s.email} name={s.nameEn} />
                    </div>
                    <dl className="mt-2 space-y-1 text-sm">
                      <div className="flex gap-2">
                        <dt className="w-40 flex-shrink-0 text-gray-500 dark:text-gray-400">Position</dt>
                        <dd className={s.degree === 'Combined BS/MS Researcher' ? 'font-bold text-indigo-400' : 'text-gray-700 dark:text-gray-200'}>{s.degree}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-40 flex-shrink-0 text-gray-500 dark:text-gray-400">Research Interest</dt>
                        <dd className="text-gray-700 dark:text-gray-200">{s.research.replace(/\n/g, ' ')}</dd>
                      </div>
                      {s.outcomes && (
                      <div className="flex gap-2">
                        <dt className="w-40 flex-shrink-0 text-gray-500 dark:text-gray-400">Research Outcomes</dt>
                        <dd className="text-gray-700 dark:text-gray-200 min-w-0">
                            <ol className="space-y-1.5">
                              {s.outcomes.map((o, i) => (
                                <li key={i}>
                                  <Link to={`/news?item=${o.news}`} className="group flex items-start gap-2 hover:text-indigo-400 transition-colors">
                                    <span className="font-mono text-gray-400 flex-shrink-0">[{i + 1}]</span>
                                    <span>{o.text}</span>
                                  </Link>
                                </li>
                              ))}
                            </ol>
                        </dd>
                      </div>
                      )}
                    </dl>
                  </div>
                </motion.div>
              ))}

              {/* Recruiting */}
              <motion.div variants={fadeUp} className="flex items-center gap-6 py-6">
                <div className="w-28 h-36 rounded-lg border-2 border-dashed border-gray-300 dark:border-white/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-lg">Recruiting</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Motivated students welcome.</p>
                  <a href="mailto:kbk@kumoh.ac.kr" className="mt-1 inline-block text-sm text-indigo-400 font-medium hover:underline">
                    kbk@kumoh.ac.kr
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
