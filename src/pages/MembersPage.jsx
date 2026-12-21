import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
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
      { type: 'Poster', date: '2026.12',
        text: 'S. Lee, B. Kang, "Simulation Analysis of a Semiconductor Automated Material Handling System under Dynamic Vehicle Fleet Sizing," 2026 IEIE Next-Generation AI, Semiconductor and ICT Conference, Kyungpook National University, Daegu, Korea.' },
    ],
  },
  {
    name: '유현주', nameEn: 'Hyun-ju You',
    degree: 'Assistant Researcher',
    color: 'teal',
    research: 'Digital twin applications',
    email: 'yoohyunjoo@kumoh.ac.kr',
    photo: 'member_you.jpg',
  },
  {
    name: '김태훈', nameEn: 'Tae-hoon Kim',
    degree: 'Assistant Researcher',
    color: 'teal',
    research: 'Statistical applications\nfor digital twin',
    email: 'hope060725@naver.com',
    photo: 'member_kim.jpg',
  },
]

const studentColorStyle = {
  teal:   { border: 'hover:border-indigo-500/30',   badge: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60' },
  violet: { border: 'hover:border-indigo-500/30', badge: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60' },
}

function OutcomesModal({ student, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-white/10 shadow-2xl p-6"
        onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white text-lg">{student.nameEn} ({student.name})</h2>
            <p className="text-sm text-indigo-400 mt-0.5">Research Outcomes</p>
          </div>
          <button onClick={onClose}
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/15 rounded-full p-1.5 transition-colors flex-shrink-0 ml-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ol className="space-y-3">
          {student.outcomes.map((o, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-200 leading-relaxed">
              <span className="font-mono font-bold text-white flex-shrink-0">[{i + 1}]</span>
              <div>
                <span className="inline-block mr-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50">
                  {o.type}
                </span>
                <span className="text-xs text-gray-500 mr-2">{o.date}</span>
                <p className="mt-1">{o.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>,
    document.body
  )
}

function MemberPhoto({ file, name, size = 'lg', objectPos = 'object-center' }) {
  const base = import.meta.env.BASE_URL
  const dim  = size === 'lg' ? 'w-24 h-24 text-2xl' : 'w-16 h-16 text-sm'
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  return (
    <div className={`${dim} rounded-full overflow-hidden bg-gray-300 dark:bg-gray-700 flex items-center justify-center font-bold text-indigo-400 ring-4 ring-gray-200 dark:ring-gray-800 shadow-lg flex-shrink-0`}>
      <img
        src={`${base}images/${file}`}
        alt={name}
        className={`w-full h-full object-cover ${objectPos}`}
        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
      />
      <span className="w-full h-full items-center justify-center hidden text-inherit">{initials}</span>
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
  const [openStudent, setOpenStudent] = useState(null)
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {students.map(s => (
                <motion.div key={s.name} variants={fadeUp}
                  onClick={s.outcomes ? () => setOpenStudent(s) : undefined}
                  className={`bg-transparent rounded-2xl p-6 border border-gray-300 dark:border-white/30 transition-all duration-300 flex flex-col items-center text-center ${studentColorStyle[s.color].border} ${s.outcomes ? 'cursor-pointer hover:border-indigo-400' : ''}`}>
                  <MemberPhoto file={s.photo} name={s.nameEn} size="md" />
                  <div className="mt-4">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">{s.nameEn} ({s.name})</h3>
                    <span className={`inline-block mt-2 px-2.5 py-0.5 text-xs font-medium rounded-full border ${studentColorStyle[s.color].badge}`}>
                      {s.degree}
                    </span>
                    <p className="text-sm text-gray-500 dark:text-gray-300 mt-2 leading-relaxed whitespace-pre-line">{s.research}</p>
                    <a href={`mailto:${s.email}`} onClick={e => e.stopPropagation()}
                      className="mt-2 inline-block text-xs text-gray-400 hover:text-indigo-400 transition-colors">
                      {s.email}
                    </a>
                    {s.outcomes && (
                      <p className="mt-2 text-xs font-medium text-indigo-400">Research Outcomes →</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Recruiting */}
              <motion.div variants={fadeUp}
                className="bg-transparent rounded-2xl p-6 border-2 border-dashed border-gray-200 dark:border-white/10 hover:border-indigo-500/30 transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[220px]">
                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-gray-500 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Recruiting</p>
                <p className="text-xs text-gray-400 mt-1 max-w-[140px]">Motivated students welcome.</p>
                <a href="mailto:kbk@kumoh.ac.kr"
                  className="mt-3 text-xs text-indigo-400 font-medium hover:underline">
                  kbk@kumoh.ac.kr
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      {openStudent && <OutcomesModal student={openStudent} onClose={() => setOpenStudent(null)} />}
    </>
  )
}
