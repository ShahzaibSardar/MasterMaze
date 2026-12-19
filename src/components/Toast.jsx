import { useState } from 'react'
export function useToasts() {
  const [toasts, setToasts] = useState([])
  const push = (text, kind = '') => {
    const id = Math.random()
    setToasts((t) => [...t, { id, text, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800)
  }
  return { toasts, push }
}
export default function Toasts({ toasts }) {
  const border = { ok: 'var(--ok)', er: 'var(--err)', '': 'var(--vio)' }
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="card max-w-xs text-sm shadow-xl" style={{ borderLeft: `3px solid ${border[t.kind]}`, padding: '10px 14px' }}>{t.text}</div>
      ))}
    </div>
  )
}
