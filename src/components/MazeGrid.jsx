import { useRef } from 'react'
import MazeCell from './MazeCell'
import { N } from '../utils/mazeUtils'

export default function MazeGrid({ walls, start, end, mark, cur, tool, running, canEdit, setCell, moveStart, moveEnd }) {
  const drag = useRef(null)
  const cellAt = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el?.dataset?.i !== undefined ? +el.dataset.i : -1 }
  const apply = (i) => {
    if (i < 0) return
    if (drag.current === 'start') moveStart(i)
    else if (drag.current === 'end') moveEnd(i)
    else setCell(i, drag.current === 'draw' ? 1 : 0)
  }
  const down = (e) => {
    const i = cellAt(e)
    if (!tool || i < 0 || !canEdit()) return
    drag.current = i === start ? 'start' : i === end ? 'end' : tool === 'start' ? 'start' : tool === 'end' ? 'end' : tool === 'erase' || e.button === 2 ? 'erase' : 'draw'
    e.currentTarget.setPointerCapture(e.pointerId)
    apply(i)
  }
  const typeOf = (i) => i === start ? 's' : i === end ? 'e' : walls[i] ? 'w' : mark[i] === 2 ? 'p' : i === cur ? 'cur' : mark[i] === 1 ? 'v' : ''
  return (
    <div id="board" className={running ? 'running' : ''} aria-label="Maze grid" onPointerDown={down} onPointerMove={(e) => drag.current && apply(cellAt(e))}
      onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)} onContextMenu={(e) => e.preventDefault()}>
      {Array.from({ length: N }, (_, i) => <MazeCell key={i} i={i} type={typeOf(i)} />)}
    </div>
  )
}
