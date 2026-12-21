import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { items, badgeOf, PhotoPlaceholder, NewsList } from './NewsPage'

const base = import.meta.env.BASE_URL

// Photos of one post as an album: arrows, dots and the arrow keys move between them.
function PhotoAlbum({ photos, title }) {
  const [idx, setIdx] = useState(0)
  const [failed, setFailed] = useState(false)
  const many = photos.length > 1

  useEffect(() => {
    if (!many) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setIdx(i => (i - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [many, photos.length])

  if (failed && !many) {
    return <div className="aspect-video rounded-xl bg-gray-200 dark:bg-gray-900"><PhotoPlaceholder /></div>
  }

  return (
    <div className="relative rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-900 flex items-center justify-center">
      <img key={photos[idx]} src={`${base}images/${photos[idx]}`} alt={title}
        className="max-w-full max-h-[55vh] object-contain"
        onError={() => setFailed(true)} />
      {many && (
        <>
          <button type="button" aria-label="Previous photo"
            onClick={() => setIdx((idx - 1 + photos.length) % photos.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button type="button" aria-label="Next photo"
            onClick={() => setIdx((idx + 1) % photos.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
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

// Large arrow beside the post panel: left goes to the newer post, right to the older one.
function SideArrow({ side, to }) {
  const pos = side === 'left' ? 'right-full mr-6' : 'left-full ml-6'
  const base = `hidden lg:flex absolute top-56 ${pos} w-14 h-14 rounded-full items-center justify-center border transition-colors`
  const icon = side === 'left'
    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  const svg = <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icon}</svg>
  if (!to) {
    return <span aria-hidden="true" className={`${base} border-white/5 text-white/15`}>{svg}</span>
  }
  return (
    <Link to={`/news/${to.slug}`} title={to.title}
      aria-label={side === 'left' ? `Newer post: ${to.title}` : `Older post: ${to.title}`}
      className={`${base} border-white/20 bg-white/5 text-gray-200 hover:bg-indigo-500/20 hover:border-indigo-400 hover:text-indigo-300`}>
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
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${badgeOf(item.type)}`}>{item.type}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">{item.title}</h1>
        </header>

        {photos.length > 0 && <PhotoAlbum key={item.slug} photos={photos} title={item.title} />}

        <div className="mt-8 space-y-6">
          {body && <p className="text-[15px] text-gray-700 dark:text-gray-200 leading-relaxed">{body}</p>}
          {abstract && (
            <div>
              <h2 className="text-sm font-semibold text-indigo-400 mb-2">Abstract</h2>
              <p className="text-[13px] text-gray-600 dark:text-gray-300 leading-relaxed">{abstract}</p>
            </div>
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
