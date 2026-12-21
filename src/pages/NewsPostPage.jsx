import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { items, PhotoPlaceholder, NewsList } from './NewsPage'

const base = import.meta.env.BASE_URL

// Photos of one post as an album: moves to the next photo every 2 s; the dots jump to one.
function PhotoAlbum({ photos, title }) {
  const [idx, setIdx] = useState(0)
  const [failed, setFailed] = useState(false)
  const many = photos.length > 1

  useEffect(() => {
    if (!many) return
    const t = setTimeout(() => setIdx(i => (i + 1) % photos.length), 2000)
    return () => clearTimeout(t)
  }, [many, idx, photos.length])

  if (failed && !many) {
    return <div className="aspect-video rounded-xl bg-gray-200 dark:bg-gray-900"><PhotoPlaceholder /></div>
  }

  return (
    <div className="relative rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-900 flex items-center justify-center">
      {/* Side margins show a blurred copy of the same photo instead of a flat color. */}
      <img key={`bg-${photos[idx]}`} src={`${base}images/${photos[idx]}`} alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-75" />
      <img key={photos[idx]} src={`${base}images/${photos[idx]}`} alt={title}
        className="relative max-w-full max-h-[55vh] object-contain"
        onError={() => setFailed(true)} />
      {many && (
        <>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50">
            {photos.map((f, k) => (
              <button key={f} type="button" aria-label={`Photo ${k + 1}`} onClick={() => setIdx(k)}
                className={`h-1.5 rounded-full transition-all ${k === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`} />
            ))}
            <span className="ml-1 text-[10px] text-white/80">{idx + 1}/{photos.length}</span>
          </div>
        </>
      )}
    </div>
  )
}

// Splits "… Abstract) …" descriptions into the post text and the paper abstract.
function splitDesc(desc = '') {
  const marker = 'Abstract)'
  const at = desc.indexOf(marker)
  if (at === -1) return { body: desc, abstract: '' }
  return { body: desc.slice(0, at).trim(), abstract: desc.slice(at + marker.length).trim() }
}

// Square arrow beside the post panel, in the same tone as the type labels:
// left goes to the newer post, right to the older one.
function SideArrow({ side, to }) {
  const pos = side === 'left' ? 'right-full mr-6' : 'left-full ml-6'
  const base = `hidden lg:flex absolute top-56 ${pos} w-14 h-14 rounded-xl items-center justify-center border transition-colors`
  const d = side === 'left' ? 'M19 12H5m0 0l6-6m-6 6l6 6' : 'M5 12h14m0 0l-6-6m6 6l-6 6'
  const svg = (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={d} />
    </svg>
  )
  if (!to) {
    return <span aria-hidden="true" className={`${base} border-white/5 text-white/15`}>{svg}</span>
  }
  return (
    <Link to={`/news/${to.slug}`} title={to.title}
      aria-label={side === 'left' ? `Newer post: ${to.title}` : `Older post: ${to.title}`}
      className={`${base} bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800/50 dark:hover:bg-indigo-900/60 dark:hover:border-indigo-600 dark:hover:text-indigo-300`}>
      {svg}
    </Link>
  )
}

export default function NewsPostPage() {
  const { slug } = useParams()
  const at = items.findIndex(it => it.slug === slug)
  const item = items[at]

  if (!item) {
    return (
      <section className="pt-28 pb-16 bg-white dark:bg-gray-950 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-500">This post could not be found.</p>
          <div className="mt-10"><NewsList /></div>
        </div>
      </section>
    )
  }

  const photos = item.img ? [item.img, ...(item.imgs || [])] : []
  const { body, abstract } = splitDesc(item.desc)
  const newer = items[at - 1] // one step up the list
  const older = items[at + 1] // one step down the list

  return (
    <article className="pt-28 pb-16 bg-white dark:bg-gray-950 flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-[54rem] mx-auto">
        <SideArrow side="left" to={newer} />
        <SideArrow side="right" to={older} />
        <div className="rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-white/10 p-6 md:p-10">
        <header className="mb-6">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
            <span className="text-indigo-400">[{item.date}]</span> {item.title}
          </h1>
        </header>

        {photos.length > 0 && <PhotoAlbum key={item.slug} photos={photos} title={item.title} />}

        <div className="mt-8 space-y-6">
          {body && (
            <p className="text-[15px] text-gray-700 dark:text-gray-200 leading-relaxed">
              <span className="font-bold text-indigo-400">[Content]</span> {body}
            </p>
          )}
          {abstract && (
            <p className="text-[15px] text-gray-700 dark:text-gray-200 leading-relaxed">
              <span className="font-bold text-indigo-400">[Abstract]</span> {abstract}
            </p>
          )}
        </div>

        </div>
        </div>

        <div className="mt-12">
          <NewsList currentSlug={item.slug} />
        </div>
      </div>
    </article>
  )
}
