import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MazeGrid from './components/MazeGrid'
import Legend from './components/Legend'
import StatisticsPanel from './components/StatisticsPanel'
import ControlPanel from './components/ControlPanel'
import ComparisonPanel from './components/ComparisonPanel'
import AlgorithmExplanation from './components/AlgorithmExplanation'
import Toasts, { useToasts } from './components/Toast'
import { useMaze } from './hooks/useMaze'
import { useVisualization } from './hooks/useVisualization'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const maze = useMaze()
  const [algo, setAlgo] = useState('bfs')
  const [tool, setTool] = useState('draw')
  const [ranAlgorithms, setRanAlgorithms] = useState(() => new Set())
  const { toasts, push } = useToasts()
  const viz = useVisualization({
    walls: maze.walls, start: maze.start, end: maze.end, algo,
    onDone: (r) => {
      setRanAlgorithms((ran) => new Set([...ran, algo]))
      r.found ? push(`Path found in ${r.pathLength} steps after visiting ${r.visitedCount} cells.`, 'ok') : push('No route exists. Remove a wall or move the markers.', 'er')
    },
  })

  // Editing is allowed when idle; a finished/paused run is cleared first; a running one blocks edits.
  const canEdit = () => {
    if (viz.phase === 'running') { push('Pause or reset the visualization to edit the maze.'); return false }
    if (viz.phase !== 'idle') viz.reset()
    return true
  }
  const guard = (fn, msg) => () => { if (canEdit()) { fn(); if (msg) push(msg, 'ok') } }
  const gen = {
    onRandom: guard(maze.generateRandom, 'Random maze generated.'),
    onDivision: guard(maze.generateDivision, 'Recursive division maze generated.'),
    onClear: guard(maze.clearWalls, 'Walls cleared.'),
    onReset: guard(maze.resetAll, 'Maze reset to defaults.'),
  }
  const changeAlgo = (a) => { if (viz.phase !== 'idle') viz.reset(); setAlgo(a) }

  const keys = useRef(); keys.current = (e) => {
    if (e.target.matches('input:not([type=range]),textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return
    const k = e.key.toLowerCase()
    if (k === ' ') { if (e.target.tagName === 'BUTTON') return; e.preventDefault(); viz.phase === 'running' ? viz.pause() : viz.phase === 'paused' ? viz.resume() : viz.start() }
    else if (k === 'r') viz.reset()
    else if (k === 'c') gen.onClear()
    else if (k === 'g') gen.onRandom()
    else if (k === 's') viz.step()
    else if (k === 'b') changeAlgo('bfs')
    else if (k === 'd') changeAlgo('dfs')
  }
  useEffect(() => { const h = (e) => keys.current(e); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [])
  useEffect(() => { setRanAlgorithms(new Set()) }, [maze.walls, maze.start, maze.end])

  return (
    <>
      <Navbar phase={viz.phase} theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto max-w-[1280px] px-5 pb-16">
        <Hero />
        <div id="visualizer" className="grid scroll-mt-20 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="card" style={{ padding: 14 }}>
            <MazeGrid walls={maze.walls} start={maze.start} end={maze.end} mark={viz.mark} cur={viz.cur} tool={tool} running={viz.phase === 'running'} canEdit={canEdit}
              setCell={maze.setCell} moveStart={maze.moveStart} moveEnd={maze.moveEnd} />
            <Legend />
            <StatisticsPanel stats={viz.stats} algo={algo} />
          </div>
          <ControlPanel algo={algo} onAlgo={changeAlgo} tool={tool} setTool={setTool} gen={gen} viz={viz} />
        </div>
        <ComparisonPanel walls={maze.walls} start={maze.start} end={maze.end} ranAlgorithms={ranAlgorithms} />
        <AlgorithmExplanation />
      </main>
      <Toasts toasts={toasts} />
    </>
  )
}
