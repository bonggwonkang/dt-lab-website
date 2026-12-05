import { motion } from 'framer-motion'
import NewsSlider from '../components/NewsSlider'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }

function Hero() {
  return (
    <section className="relative flex-1 flex items-center overflow-hidden bg-white dark:bg-gray-950">
      <div className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full flex flex-col xl:flex-row xl:items-center gap-10">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="flex-1 min-w-0">
          <motion.h1 variants={fadeUp}
            className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-[1.05] mb-6 tracking-tight">
            Welcome to the<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-teal-400">
              Digital Transformation
            </span> Lab!
          </motion.h1>

          <motion.p variants={fadeUp}
            className="text-xl md:text-2xl text-gray-700 dark:text-white leading-relaxed font-light">
            We develop advanced digital transformation methodologies<br />
            <span className="text-2xl md:text-3xl">
              for{' '}
              <span className="text-indigo-400 font-semibold">modeling</span>,{' '}
              <span className="text-teal-400 font-semibold">optimizing</span>, and{' '}
              <span className="text-violet-400 font-semibold">calibrating</span>
            </span><br />
            production and material handling system simulations.
          </motion.p>
        </motion.div>

        {/* Latest news, sliding by itself */}
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-sm xl:w-80 flex-shrink-0">
          <NewsSlider />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
    </section>
  )
}

function Contact() {
  return (
    <section className="py-10 bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-3">
            Join the Digital Transformation Lab!
          </motion.h2>
          <motion.p variants={fadeUp} className="text-indigo-100 text-lg max-w-lg mx-auto">
            The Digital Transformation Lab welcomes highly motivated students who are interested in our research areas.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Contact />
      {/* Space under the join panel: the original 60px plus about two text lines (80px). */}
      <div className="h-[140px] bg-white dark:bg-gray-950" />
    </>
  )
}
