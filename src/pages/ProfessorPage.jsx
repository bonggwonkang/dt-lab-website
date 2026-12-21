import { motion } from 'framer-motion'
import CopyIconButton from '../components/CopyIconButton'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const experience = [
  { year: '2026.03.01~', title: 'Assistant Professor', org: 'Department of Industrial Engineering, Kumoh National Institute of Technology' },
  { year: '2025.09.01~2026.02.28', title: 'Postdoctoral Scholar', org: 'Department of Industrial & Systems Engineering, University of Washington', advisor: 'Prof. Chiwoo Park', advisorUrl: 'https://www.chiwoopark.net/home' },
  { year: '2024.09.01~2025.08.31', title: 'Postdoctoral Research Fellow', org: 'Research Institute of Intelligent Logistics Big Data, Pusan National University', advisor: 'Prof. Soondo Hong', advisorUrl: 'https://simpl-lab.github.io/' },
  { year: 'Ph.D. 2019.03.01~2024.08.31', title: 'Department of Industrial Engineering', org: 'Pusan National University', advisor: 'Prof. Soondo Hong', advisorUrl: 'https://simpl-lab.github.io/' },
  { year: 'B.S. 2013.03.01~2019.08.31', title: 'Department of Industrial Engineering', org: 'Pusan National University' },
]

const teaching = [
  { course: 'Facilities Planning and Material Handling Systems', term: '2025 Spring', uni: 'PNU' },
  { course: 'Digital Twin and Simulation Modeling',             term: '2025 Spring', uni: 'PKNU' },
  { course: 'Introduction to Digital Twins',                    term: '2026',        uni: 'UW', note: 'invited lectures over two weeks' },
  { course: 'Probability and Statistics',                       term: '2026 Spring', uni: 'KIT' },
  { course: 'Creative Thinking for Engineering',                term: '2026 Spring', uni: 'KIT' },
  { course: 'Affective Quality Engineering',                    term: '2026 Spring', uni: 'KIT' },
  { course: 'Capstone Design',                                  term: '2026 Fall',   uni: 'KIT' },
  { course: 'Digital Literacy',                                 term: '2026 Fall',   uni: 'KIT' },
  { course: 'Digital Production System',                        term: '2026 Fall',   uni: 'KIT' },
]

const reviewJournals = [
  'Simulation Modelling Practice and Theory',
  'European Journal of Industrial Engineering',
  'Technometrics',
]

const scholarUrl = 'https://scholar.google.com/citations?user=QLqVgY0AAAAJ&hl=ko'

function PageHeader() {
  return (
    <section className="pt-24 pb-2.5 bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.h1 variants={fadeUp}
            className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.05]">
            Professor
          </motion.h1>
        </motion.div>
      </div>
    </section>
  )
}

export default function ProfessorPage() {
  const base = import.meta.env.BASE_URL
  return (
    <>
      <PageHeader />

      <section className="pt-6 pb-12 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-12"
          >
            {/* ── Left: photo + contact ── */}
            <motion.div variants={fadeUp} className="md:col-span-1 flex flex-col items-center md:items-start gap-6">
              <div className="w-48 h-56 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-xl ring-1 ring-gray-200 dark:ring-white/10 flex-shrink-0">
                <img
                  src={`${base}images/professor.jpg`}
                  alt="Bonggwon Kang"
                  className="w-full h-full object-contain"
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                />
                <div className="w-full h-full items-center justify-center hidden">
                  <span className="text-5xl font-black text-indigo-400">BK</span>
                </div>
              </div>

              <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white whitespace-nowrap">Bonggwon Kang (강봉권)</h2>
                <p className="text-indigo-400 font-semibold text-sm mt-2">Assistant Professor</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Department of Industrial Engineering</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Kumoh National Institute of Technology</p>
              </div>

              <div className="flex items-center gap-2">
                <CopyIconButton value="kbk@kumoh.ac.kr" icon="email" label="Copy email" placement="bottom" buttonClass="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-gray-200" />
                <CopyIconButton value="+82-54-478-7665" icon="phone" label="Copy phone number" placement="bottom" buttonClass="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-gray-200" />
                <CopyIconButton value="Global 631, Daehak-ro, Gumi-si, Gyeongsangbuk-do (39177)" icon="location" label="Copy address" placement="bottom" buttonClass="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-gray-200" />
                <a href={scholarUrl} target="_blank" rel="noreferrer" title="Google Scholar" aria-label="Google Scholar"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-gray-200 hover:text-indigo-400 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
                  </svg>
                </a>
                <a href="https://ie.kumoh.ac.kr/ie/index.do?sso=ok" target="_blank" rel="noreferrer"
                  title="Department of Industrial Engineering, Kumoh National Institute of Technology" aria-label="Department of Industrial Engineering, KIT"
                  className="h-9 px-2.5 rounded-lg bg-white hover:bg-gray-200 border border-white/20 flex items-center justify-center transition-colors">
                  <img src={`${import.meta.env.BASE_URL}images/46.png`} alt="KIT" className="h-5 w-auto" />
                </a>
              </div>
            </motion.div>

            {/* ── Right: education + teaching ── */}
            <motion.div variants={fadeUp} className="md:col-span-2 space-y-12">

              {/* Education & Experience */}
              <div>
                <h3 className="text-base font-semibold text-indigo-400 tracking-wide mb-6">
                  Education &amp; Experience
                </h3>
                <div className="relative pl-6 border-l-2 border-gray-200 dark:border-white/10 space-y-6">
                  {experience.map((e, i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-4 top-2 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900 bg-indigo-500" />
                      <p className="text-xs font-semibold text-indigo-400 mb-0.5">{e.year}</p>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm leading-snug">
                        {e.title}
                        {e.advisor && (
                          <span className="font-normal text-gray-500 dark:text-gray-400">
                            {' ('}
                            <a href={e.advisorUrl} target="_blank" rel="noopener noreferrer"
                              className="text-indigo-400 hover:text-indigo-300 transition-colors">
                              {e.advisor}
                            </a>
                            {')'}
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{e.org}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review Services */}
              <div>
                <h3 className="text-base font-semibold text-indigo-400 tracking-wide mb-4">Review Services</h3>
                <ul className="space-y-1.5">
                  {reviewJournals.map((j, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="font-mono font-bold text-white flex-shrink-0">[{i + 1}]</span>
                      {j}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Teaching */}
              <div>
                <h3 className="text-base font-semibold text-indigo-400 tracking-wide mb-4">Teaching</h3>
                <ul className="space-y-2">
                  {teaching.map((t, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-snug">
                      <span className="font-mono font-bold text-white flex-shrink-0">[{i + 1}]</span>
                      <span>
                        {t.course}
                        <span className="text-gray-400 dark:text-gray-500"> ({t.uni}, {t.term}{t.note ? `, ${t.note}` : ''})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
