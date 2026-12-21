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
      <img key={photos[idx]} src={`${base}images/${photos[idx]}`} alt={title}
        className="max-w-full max-h-[55vh] object-contain"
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

// Large round arrow beside the post panel (flat style with a long shadow):
// left goes to the newer post, right to the older one.
const ARROW = {
  left: '48,27 28,27 28,17 13,32 28,47 28,37 48,37',
  right: '16,27 36,27 36,17 51,32 36,47 36,37 16,37',
}
const SHADOW_STEPS = Array.from({ length: 40 }, (_, k) => k + 1)

function SideArrow({ side, to }) {
  const pos = side === 'left' ? 'right-full mr-6' : 'left-full ml-6'
  const base = `hidden lg:block absolute top-56 ${pos} w-16 h-16 rounded-full transition-transform`
  const clipId = `arrow-clip-${side}`
  const svg = (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <defs><clipPath id={clipId}><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <circle cx="32" cy="32" r="32" className={to ? 'fill-indigo-600' : 'fill-gray-700'} />
      <g clipPath={`url(#${clipId})`} className={to ? 'fill-indigo-800' : 'fill-gray-800'}>
        {SHADOW_STEPS.map(k => <polygon key={k} points={ARROW[side]} transform={`translate(${k} ${k})`} />)}
      </g>
      <polygon points={ARROW[side]} className={to ? 'fill-white' : 'fill-gray-500'} />
    </svg>
  )
  if (!to) {
    return <span aria-hidden="true" className={`${base} opacity-40`}>{svg}</span>
  }
  return (
    <Link to={`/news/${to.slug}`} title={to.title}
      aria-label={side === 'left' ? `Newer post: ${to.title}` : `Older post: ${to.title}`}
      className={`${base} shadow-lg hover:scale-105 hover:brightness-110`}>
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
