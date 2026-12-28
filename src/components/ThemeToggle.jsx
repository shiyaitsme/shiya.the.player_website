import { useEffect, useState } from 'react'

/**
 * Day / night switch, fixed top-right above the frame.
 *
 * Theme lives on <html data-theme="day"> (no attribute = night). The first
 * value is set by the inline script in index.html before paint: a saved
 * choice in localStorage wins, otherwise the system light/dark setting. Once
 * the visitor picks one here it is remembered; until then the site keeps
 * following the system setting live. ?theme=day|night overrides for testing.
 */
const KEY = 'theme'

const current = () => (document.documentElement.dataset.theme === 'day' ? 'day' : 'night')

function apply(theme) {
  if (theme === 'day') document.documentElement.dataset.theme = 'day'
  else delete document.documentElement.dataset.theme
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    let saved = null
    try {
      saved = localStorage.getItem(KEY)
    } catch {}
    if (saved) return
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => {
      const t = e.matches ? 'day' : 'night'
      apply(t)
      setTheme(t)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = theme === 'day' ? 'night' : 'day'
    apply(next)
    setTheme(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {}
  }

  const target = theme === 'day' ? 'night' : 'day'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${target} theme`}
      className="fixed right-[28px] top-[24px] z-[110] flex items-center gap-1.5 bg-night/70 px-2 py-1 font-body text-[11px] uppercase tracking-[0.25em] text-ink/75 backdrop-blur-sm transition hover:text-ink md:right-[36px] md:top-[28px]"
      style={{ marginTop: 'env(safe-area-inset-top)' }}
    >
      <span aria-hidden className="text-[13px] leading-none">{target === 'day' ? '☼' : '☾'}</span>
      {target}
    </button>
  )
}
