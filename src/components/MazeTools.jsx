import { useEffect, useRef, useState } from 'react'
import { Pencil, Eraser, Play, Target, Shuffle, LayoutGrid, Trash2, RotateCcw } from 'lucide-react'
const TOOLS = [
  ['draw', 'Draw walls', Pencil, 'Click or drag to place walls'],
  ['erase', 'Erase walls', Eraser, 'Click or drag to remove walls'],
  ['start', 'Set start', Play, 'Click a cell to move the start'],
  ['end', 'Set destination', Target, 'Click a cell to move the destination'],
]
export default function MazeTools({ tool, setTool, onRandom, onDivision, onClear, onReset }) {
  const [armed, setArmed] = useState(false)
  const t = useRef()
  useEffect(() => () => clearTimeout(t.current), [])
  const reset = () => {
    if (!armed) { setArmed(true); t.current = setTimeout(() => setArmed(false), 3000); return }
    clearTimeout(t.current); setArmed(false); onReset()
  }
  return (
    <>
      <div className="card"><h3>Editing tools</h3>
        <div className="grid grid-cols-2 gap-2">
          {TOOLS.map(([id, label, Icon, tip]) => (
            <button key={id} data-tip={tip} aria-pressed={tool === id} className={`btn ${tool === id ? 'on' : ''}`} onClick={() => setTool(tool === id ? null : id)}><Icon size={15} />{label}</button>
          ))}
        </div>
        <p className="note">Tip: drag the green or red marker to move it at any time.</p>
      </div>
      <div className="card"><h3>Maze generation</h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="btn" data-tip="Scatter random walls (G)" onClick={onRandom}><Shuffle size={15} />Random maze</button>
          <button className="btn" data-tip="Build a corridor maze" onClick={onDivision}><LayoutGrid size={15} />Recursive division</button>
          <button className="btn" data-tip="Remove all walls (C)" onClick={onClear}><Trash2 size={15} />Clear walls</button>
          <button className={`btn ${armed ? 'arm' : ''}`} data-tip="Clears walls and moves markers back" onClick={reset}><RotateCcw size={15} />{armed ? 'Click to confirm' : 'Reset maze'}</button>
        </div>
      </div>
    </>
  )
}
