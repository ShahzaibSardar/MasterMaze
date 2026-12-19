const ITEMS = [['Start', 'rgba(34,197,94,.5)'], ['End', 'rgba(239,68,68,.5)'], ['Wall', 'var(--wall1)'], ['Visited', 'rgba(34,211,238,.4)'], ['Shortest Path', 'linear-gradient(135deg,#8B5CF6,#22D3EE)']]
export default function Legend() {
  return <div className="muted mt-3 flex flex-wrap gap-4 text-xs">{ITEMS.map(([n, c]) => <span key={n} className="flex items-center gap-1.5"><i className="block h-3 w-3 rounded-sm" style={{ background: c }} />{n}</span>)}</div>
}
