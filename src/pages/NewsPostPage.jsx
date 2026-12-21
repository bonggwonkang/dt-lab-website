import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { items, badgeOf, PhotoPlaceholder } from './NewsPage'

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
        className="max-w-full max-h-[80vh] object-contain"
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

function BackLink() {
  return (
    <Link to="/news" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-400 transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      News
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
          <BackLink />
          <p className="mt-6 text-gray-500">This post could not be found.</p>
        </div>
      </section>
    )
  }

  const photos = item.img ? [item.img, ...(item.imgs || [])] : []
  const { body, abstract } = splitDesc(item.desc)
  const newer = items[at - 1]
  const older = items[at + 1]

  return (
    <article className="pt-28 pb-16 bg-white dark:bg-gray-950 flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackLink />

        <div className="mt-4 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-white/10 p-6 md:p-10">
        <header className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${badgeOf(item.type)}`}>{item.type}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-snug">{item.title}</h1>
        </header>

        {photos.length > 0 && <PhotoAlbum key={item.slug} photos={photos} title={item.title} />}

        <div className="mt-8 space-y-6">
          {body && <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed">{body}</p>}
          {abstract && (
            <div>
              <h2 className="text-sm font-semibold text-indigo-400 mb-2">Abstract</h2>
              <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">{abstract}</p>
            </div>
          )}
          {item.url && (
            <a href={item.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Link
            </a>
          )}
        </div>

        <nav className="mt-12 pt-6 border-t border-gray-200 dark:border-white/10 grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            {older && (
              <Link to={`/news/${older.slug}`} className="group block">
                <span className="text-xs text-gray-500">← Previous</span>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-indigo-400 transition-colors line-clamp-2">{older.title}</p>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {newer && (
              <Link to={`/news/${newer.slug}`} className="group block">
                <span className="text-xs text-gray-500">Next →</span>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-indigo-400 transition-colors line-clamp-2">{newer.title}</p>
              </Link>
            )}
          </div>
        </nav>
        </div>
      </div>
    </article>
  )
}
