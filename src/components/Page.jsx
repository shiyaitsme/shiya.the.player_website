import { lazy, Suspense, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WorkBlock from './WorkBlock'
import PhotoGrid from './PhotoGrid'
import ProjectModal from './ProjectModal'
import ArrowIcon from './ArrowIcon'
import SafeMount from './butterfly/SafeMount'
import Frame from './Frame'
import { works, categories } from '../data/projects'

// 3D scenes — lazy so three.js stays out of the main bundle
const ButterflyEgg = lazy(() => import('./butterfly/ButterflyEgg'))
const WorldArchive = lazy(() => import('./butterfly/WorldArchive'))

/**
 * The content page a nav plate / star opens into. Black "Afterglow" ground
 * with an engraved double-rule frame, script titles over light grotesk copy,
 * scrollable + responsive.
 *
 * view:
 *   { type:'section', section }  → works list | about | contact | manifesto
 *   { type:'work', work }        → a single piece (random Gachapon pull)
 */
export default function Page({ view, onClose }) {
  const section = view.type === 'section' ? view.section : null
  const [caseProject, setCaseProject] = useState(null) // open project deep-dive
  const [entering, setEntering] = useState(false) // brief white "fall" flash
  const [archiveOpen, setArchiveOpen] = useState(false) // 3D world archive
  const [worksFilter, setWorksFilter] = useState('all') // Works list category chip

  // keep each work's ORIGINAL array index (drives its bottle-cap number via
  // workNumber-equivalent positioning) even after filtering, so a piece's
  // number never changes depending on which chip is active.
  // 'photography' works never appear in this narrative list (not even under
  // "all") — they have no title/body to show via WorkBlock and render
  // through PhotoGrid instead, only while that chip is active (see below).
  const filteredWorks = useMemo(
    () =>
      works
        .map((w, i) => ({ w, i }))
        .filter(({ w }) => w.category !== 'photography')
        .filter(({ w }) => worksFilter === 'all' || w.category === worksFilter),
    [worksFilter],
  )

  const photographyWorks = useMemo(() => works.filter((w) => w.category === 'photography'), [])

  // butterfly clicked → flash white, then drop into the 3D archive world
  const enterArchiveWorld = () => {
    setEntering(true)
    window.setTimeout(() => {
      setArchiveOpen(true)
      setEntering(false)
    }, 650)
  }

  return (
    <motion.div
      className="no-scrollbar fixed inset-0 z-[80] overflow-y-auto overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* fixed night ground + frame */}
      <div className="night-page pointer-events-none fixed inset-0" />
      <div className="rings" />
      <div className="grain" />
      <div className="pointer-events-none fixed inset-0 z-[5]">
        <Frame corner="clamp(56px, 8vw, 110px)" />
      </div>

      {/* sticky top bar */}
      <div
        id="page-header"
        className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 md:px-16"
        style={{ paddingTop: 'max(1.25rem, env(safe-area-inset-top))' }}
      >
        <button
          type="button"
          onClick={onClose}
          className="nav-label inline-flex items-center gap-2 lowercase"
        >
          <ArrowIcon deg={180} style={{ width: '0.7em', height: '0.7em' }} />
          map
        </button>
        {/* right margin leaves room for the fixed day/night toggle */}
        <span className="mr-16 font-body text-[11px] uppercase tracking-[0.3em] text-ink/70 md:mr-20">
          {section ? section.title : 'works'}
        </span>
      </div>

      <div
        id="page-content-col"
        className="relative z-[6] mx-auto max-w-5xl px-8 pt-[4vh] md:px-16"
        style={{ paddingBottom: 'max(18vh, calc(4vh + env(safe-area-inset-bottom)))' }}
      >
        {/* big title */}
        <motion.h1
          id="page-title"
          className="mb-12 font-script text-6xl font-normal lowercase leading-[1.05] text-ink sm:text-7xl md:mb-20 md:text-[112px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          {section ? section.title : view.work.title}
        </motion.h1>

        {/* ---- WORKS SECTION: list every piece ---- */}
        {section?.kind === 'works' && (
          <>
            {/* category filter chips — filtering never renumbers a piece;
                each WorkBlock keeps the index from the full `works` array */}
            <div className="mb-14 flex flex-wrap gap-2 md:mb-20">
              {categories.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setWorksFilter(c.key)}
                  className={`border px-4 py-2 font-body text-[11px] uppercase tracking-[0.22em] transition ${
                    worksFilter === c.key
                      ? 'chip-selected border-[#c9ffbf] bg-[#c9ffbf] text-[#161412]'
                      : 'border-white/30 text-ink/70 hover:border-white hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {worksFilter === 'photography' ? (
              <PhotoGrid works={photographyWorks} />
            ) : (
              <div className="flex flex-col gap-24 md:gap-36">
                {filteredWorks.map(({ w, i }) => (
                  <WorkBlock key={w.id} work={w} index={i} onOpenCase={setCaseProject} />
                ))}
              </div>
            )}
          </>
        )}

        {/* ---- SINGLE WORK (Gachapon) ---- */}
        {view.type === 'work' && (
          <WorkBlock
            work={view.work}
            index={works.findIndex((w) => w.id === view.work.id)}
            single
            onOpenCase={setCaseProject}
          />
        )}

        {/* ---- TEXT SECTIONS: about / contact / manifesto ---- */}
        {section?.kind === 'text' && (
          <div className="max-w-2xl font-body font-light text-ink">
            {section.body.map((para, i) => (
              <motion.p
                key={i}
                className="mb-6 text-[17px] leading-relaxed md:text-[21px]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                {para}
              </motion.p>
            ))}

            {/* about → skills */}
            {section.skills && (
              <ul className="mt-10 grid grid-cols-1 gap-2 font-body text-sm uppercase tracking-[0.2em] text-ink/75 sm:grid-cols-2">
                {section.skills.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span aria-hidden className="text-white">✦</span>
                    {s}
                  </li>
                ))}
              </ul>
            )}

            {/* contact → links */}
            {section.links && (
              <div className="mt-10 flex flex-col gap-4">
                {section.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline gap-4"
                  >
                    <span className="font-body text-xs uppercase tracking-[0.3em] text-ink/55">
                      {l.label}
                    </span>
                    <span className="nav-label lowercase">{l.value}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3D butterfly easter egg (Works page only, hidden once we've dropped in) */}
      {section?.kind === 'works' && !archiveOpen && (
        <SafeMount>
          <Suspense fallback={null}>
            <ButterflyEgg onEnter={enterArchiveWorld} />
          </Suspense>
        </SafeMount>
      )}

      {/* the 3D world archive (entered by clicking the butterfly) */}
      <AnimatePresence>
        {archiveOpen && (
          <SafeMount key="archive">
            <Suspense fallback={null}>
              <WorldArchive onClose={() => setArchiveOpen(false)} />
            </Suspense>
          </SafeMount>
        )}
      </AnimatePresence>

      {/* rabbit-hole teaser (placeholder until the archive world is wired) */}
      <AnimatePresence>
        {entering && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[130] grid place-items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.span
              className="relative font-script text-4xl lowercase text-ink md:text-6xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              falling into the archive…
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* project deep-dive / case-study modal */}
      <AnimatePresence>
        {caseProject && (
          <ProjectModal project={caseProject} onClose={() => setCaseProject(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
