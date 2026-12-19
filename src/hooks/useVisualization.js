import { useEffect, useRef, useState } from 'react'
import { bfs } from '../algorithms/bfs'
import { dfs } from '../algorithms/dfs'
import { N } from '../utils/mazeUtils'

const ALGOS = { bfs, dfs }
export const SPEED_LABELS = ['Very slow', 'Slow', 'Relaxed', 'Steady', 'Moderate', 'Brisk', 'Fast', 'Very fast', 'Rapid', 'Instant']
const RATES = [4, 8, 15, 30, 60, 120, 250, 500, 1000, 4000] // steps per second
const EMPTY = { visited: '—', path: '—', time: '—', status: 'Ready' }

/** Animation engine: runs the algorithm once, then replays its steps with requestAnimationFrame. */
export function useVisualization({ walls, start, end, algo, onDone }) {
  const [phase, setPhase] = useState('idle')
  const [stats, setStats] = useState(EMPTY)
  const [speed, setSpeed] = useState(6)
  const [, force] = useState(0)
  const r = useRef({ mark: new Uint8Array(N), cur: -1, steps: [], pos: 0, res: null, raf: 0, last: 0, acc: 0, visited: 0, phase: 'idle' }).current
  const inputs = useRef(); inputs.current = { walls, start, end, algo, onDone, speed }

  const setP = (p) => { r.phase = p; setPhase(p) }
  useEffect(() => () => cancelAnimationFrame(r.raf), [r])

  const reset = () => {
    cancelAnimationFrame(r.raf)
    r.mark.fill(0); r.cur = -1; r.steps = []; r.pos = 0; r.res = null; r.visited = 0
    setP('idle'); setStats(EMPTY); force((n) => n + 1)
  }
  const prepare = () => {
    reset()
    const { walls, start, end, algo } = inputs.current
    r.res = ALGOS[algo](walls, start, end)
    r.steps = r.res.order.map((i) => [1, i])
    if (r.res.found) r.res.path.forEach((i) => r.steps.push([2, i]))
  }
  const finish = () => {
    cancelAnimationFrame(r.raf); r.cur = -1; setP('done')
    const { res } = r
    setStats({ visited: res.visitedCount, path: res.found ? `${res.pathLength} steps` : '—', time: `${res.time.toFixed(2)} ms`, status: res.found ? 'Path found' : 'No path' })
    inputs.current.onDone?.(res)
  }
  const applyStep = () => {
    const { start, end } = inputs.current
    const [type, i] = r.steps[r.pos++]
    if (type === 1) { r.cur = i; if (i !== start && i !== end) r.mark[i] = 1; r.visited++ }
    else { r.cur = -1; if (i !== start && i !== end) r.mark[i] = 2 }
    if (r.pos >= r.steps.length) finish()
    else setStats((s) => ({ ...s, visited: r.visited, path: '…', time: '…', status: r.phase === 'running' ? 'Searching' : 'Paused' }))
    force((n) => n + 1)
  }
  const tick = (ts) => {
    if (r.phase !== 'running') return
    r.acc += ((ts - r.last) / 1000) * RATES[inputs.current.speed - 1]; r.last = ts
    while (r.acc >= 1 && r.phase === 'running' && r.pos < r.steps.length) { applyStep(); r.acc-- }
    if (r.phase === 'running') r.raf = requestAnimationFrame(tick)
  }
  const play = () => { setP('running'); r.last = performance.now(); r.acc = 1; r.raf = requestAnimationFrame(tick) }

  return {
    phase, stats, speed, setSpeed, mark: r.mark, cur: r.cur, reset,
    start: () => { if (r.phase === 'running' || r.phase === 'paused') return; prepare(); play() },
    pause: () => { if (r.phase !== 'running') return; cancelAnimationFrame(r.raf); setP('paused'); setStats((s) => ({ ...s, status: 'Paused' })) },
    resume: () => { if (r.phase === 'paused') play() },
    step: () => { if (r.phase === 'idle') prepare(); else if (r.phase !== 'paused') return; setP('paused'); if (r.pos < r.steps.length) applyStep() },
  }
}
