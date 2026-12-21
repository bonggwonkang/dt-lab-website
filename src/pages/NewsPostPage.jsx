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

const ArrowLeft = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
)
const ArrowRight = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
)
const ListIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
)

// Top of the post: a back button and a breadcrumb.
function BackLink({ title }) {
  return (
    <div className="flex items-center gap-4">
      <Link to="/news"
        className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-sm font-medium text-gray-700 dark:text-gray-100 transition-colors">
        <ArrowLeft />
        Back to News
      </Link>
      {title && (
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 min-w-0 text-sm text-gray-500">
          <Link to="/news" className="hover:text-indigo-400 transition-colors">News</Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-gray-400">{title}</span>
        </nav>
      )}
    </div>
  )
}

// Bottom of the post: previous / next posts and a button back to the list.
function PostNav({ older, newer }) {
  const card = 'group flex items-center gap-4 h-full min-h-[5.5rem] px-5 py-4 rounded-xl border border-gray-300 dark:border-white/15 bg-white dark:bg-gray-900/60 hover:border-indigo-400 dark:hover:border-indigo-400/70 transition-colors'
  const empty = 'flex items-center justify-center h-full min-h-[5.5rem] px-5 py-4 rounded-xl border border-dashed border-gray-300 dark:border-white/10 text-sm text-gray-500'
  return (
    <nav aria-label="Post navigation" className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
      <div className="grid md:grid-cols-2 gap-4">
        {older ? (
          <Link to={`/news/${older.slug}`} className={card}>
            <span className="flex-shrink-0 w-9 h-9 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-gray-500 dark:text-gray-300 group-hover:text-indigo-400 group-hover:border-indigo-400 transition-colors"><ArrowLeft /></span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Previous post · {older.date}</span>
              <span className="block mt-1 text-sm font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-400 transition-colors line-clamp-2">{older.title}</span>
            </span>
          </Link>
        ) : <div className={empty}>This is the first post.</div>}
        {newer ? (
          <Link to={`/news/${newer.slug}`} className={`${card} md:flex-row-reverse md:text-right`}>
            <span className="flex-shrink-0 w-9 h-9 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-gray-500 dark:text-gray-300 group-hover:text-indigo-400 group-hover:border-indigo-400 transition-colors"><ArrowRight /></span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Next post · {newer.date}</span>
              <span className="block mt-1 text-sm font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-400 transition-colors line-clamp-2">{newer.title}</span>
            </span>
          </Link>
        ) : <div className={empty}>This is the latest post.</div>}
      </div>
      <div className="mt-6 flex justify-center">
        <Link to="/news"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-colors">
          <ListIcon />
          View all news
        </Link>
      </div>
    </nav>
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
        <BackLink title={item.title} />

        <div className="mt-5 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-white/10 p-6 md:p-10">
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
              className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-sm font-medium text-gray-700 dark:text-gray-100 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View original
            </a>
          )}
        </div>

        <PostNav older={older} newer={newer} />
        </div>
      </div>
    </article>
  )
}
