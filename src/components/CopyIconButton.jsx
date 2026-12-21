import { useState, useRef } from 'react'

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

export const ICONS = {
  email: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
  phone: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />,
  location: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </>
  ),
}

// Icon button: clicking copies `value` and shows a brief "Copied" tooltip.
export default function CopyIconButton({ value, icon = 'email', label, placement = 'right', className = 'w-4 h-4', buttonClass = '' }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const onClick = () => {
    copyText(value).then(() => {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1500)
    })
  }
  const pos = placement === 'bottom'
    ? 'left-0 top-full mt-2'
    : 'left-full top-1/2 -translate-y-1/2 ml-2'
  return (
    <span className="relative inline-flex">
      <button type="button" onClick={onClick} title={value} aria-label={label || `Copy ${value}`}
        className={`text-gray-400 hover:text-indigo-400 transition-colors ${buttonClass}`}>
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">{ICONS[icon]}</svg>
      </button>
      <span role="status"
        className={`pointer-events-none absolute z-20 ${pos} whitespace-nowrap rounded-md bg-gray-800 border border-white/10 px-2 py-1 text-xs text-gray-100 shadow-md transition-opacity duration-200 ${copied ? 'opacity-100' : 'opacity-0'}`}>
        {copied ? `Copied: ${value}` : ''}
      </span>
    </span>
  )
}
