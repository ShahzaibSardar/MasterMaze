import { useState } from 'react'
import { Route, Keyboard, Github, Sun, Moon } from 'lucide-react'
const KEYS = [['Start / pause', 'Space'], ['Reset visualization', 'R'], ['Clear walls', 'C'], ['Random maze', 'G'], ['BFS', 'B'], ['DFS', 'D'], ['Step forward', 'S']]
export default function Navbar({ phase, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const label = { idle: 'Ready', done: 'Ready', running: 'Searching', paused: 'Paused' }[phase]
  const color = phase === 'running' ? 'var(--cy)' : phase === 'paused' ? '#F59E0B' : 'var(--ok)'
  return (
    <nav className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-2.5" style={{ background: 'var(--nav)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--bd)' }}>
      <div className="flex items-center gap-2.5">
        <div className="grid h-[30px] w-[30px] place-items-center rounded-lg" style={{ background: 'linear-gradient(135deg,var(--vio),var(--cy))', boxShadow: '0 0 18px rgba(139,92,246,.45)' }}><Route size={16} /></div>
        <div className="leading-tight"><b className="text-[15px]">MazeMaster</b><div className="muted text-[11px]">Pathfinding Studio</div></div>
      </div>
      <div className="hidden gap-1 md:flex">
        {[['Visualizer', '#visualizer'], ['Algorithms', '#compare'], ['Learn', '#learn']].map(([n, h]) => (
          <a key={n} href={h} className="muted rounded-lg px-3 py-1.5 text-sm font-medium no-underline hover:text-white">{n}</a>
        ))}
      </div>
      <div className="relative flex items-center gap-2">
        <div className="muted flex items-center gap-2 rounded-full px-3 py-1 text-xs" style={{ border: '1px solid var(--bd)', background: 'var(--card)' }}>
          <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />{label}
        </div>
        <button className="btn" data-tip={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} style={{ width: 34, minHeight: 34, padding: 0 }} onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button className="btn" data-tip="Keyboard shortcuts" style={{ width: 34, minHeight: 34, padding: 0 }} onClick={() => setOpen(!open)} aria-label="Keyboard shortcuts"><Keyboard size={16} /></button>
        <a className="btn" data-tip="GitHub" style={{ width: 34, minHeight: 34, padding: 0 }} href="https://github.com/ShahzaibSardar/MasterMaze" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
        {open && (
          <div className="card absolute top-11 right-0 z-30 w-56 text-sm shadow-2xl">
            {KEYS.map(([a, k]) => <div key={k} className="muted flex justify-between py-0.5">{a}<kbd className="rounded border px-1.5 text-[11px] text-white" style={{ borderColor: 'var(--bd)', background: 'var(--bg2)' }}>{k}</kbd></div>)}
          </div>
        )}
      </div>
    </nav>
  )
}
