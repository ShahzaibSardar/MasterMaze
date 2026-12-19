import { useState } from 'react'
import { N, DEFAULT_START, DEFAULT_END, randomMaze, divisionMaze } from '../utils/mazeUtils'

export function useMaze() {
  const [walls, setWalls] = useState(() => new Uint8Array(N))
  const [start, setStart] = useState(DEFAULT_START)
  const [end, setEnd] = useState(DEFAULT_END)

  const setCell = (i, value) => setWalls((w) => {
    if (i === start || i === end || w[i] === value) return w
    const n = w.slice(); n[i] = value; return n
  })
  const moveStart = (i) => { if (i === end) return; setWalls((w) => { if (!w[i]) return w; const n = w.slice(); n[i] = 0; return n }); setStart(i) }
  const moveEnd = (i) => { if (i === start) return; setWalls((w) => { if (!w[i]) return w; const n = w.slice(); n[i] = 0; return n }); setEnd(i) }
  const apply = (m) => { setWalls(m.walls); setStart(m.start); setEnd(m.end) }

  return {
    walls, start, end, setCell, moveStart, moveEnd,
    clearWalls: () => setWalls(new Uint8Array(N)),
    generateRandom: () => apply(randomMaze(start, end)),
    generateDivision: () => apply(divisionMaze(start, end)),
    resetAll: () => { setWalls(new Uint8Array(N)); setStart(DEFAULT_START); setEnd(DEFAULT_END) },
  }
}
