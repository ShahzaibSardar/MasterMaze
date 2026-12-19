import { useEffect, useState } from 'react'
import { bfs } from '../algorithms/bfs'
import { dfs } from '../algorithms/dfs'

const avgTime = (fn, w, s, e) => { let t = 0; for (let k = 0; k < 30; k++) t += fn(w, s, e).time; return t / 30 }
const Bar = ({ v, max, color }) => <div className="my-1.5 mb-3 h-2 overflow-hidden rounded" style={{ background: 'var(--bg2)' }}><i className="block h-full rounded" style={{ width: `${Math.max(4, (v / Math.max(max, 1e-9)) * 100)}%`, background: color }} /></div>
const Row = ({ l, v }) => <div className="muted flex justify-between text-xs"><span>{l}</span><b className="text-white">{v}</b></div>

export default function ComparisonPanel({ walls, start, end, onCompare, ranAlgorithms }) {
  const [out, setOut] = useState(null)
  const canCompare = ranAlgorithms?.has('bfs') && ranAlgorithms?.has('dfs')
  useEffect(() => { setOut(null) }, [walls, start, end])
  const run = () => {
    if (!canCompare) return
    onCompare?.()
    const b = bfs(walls, start, end), d = dfs(walls, start, end)
    b.time = avgTime(bfs, walls, start, end); d.time = avgTime(dfs, walls, start, end)
    setOut({ b, d })
  }
  const verdict = () => {
    const { b, d } = out
    if (!b.found) return 'Neither algorithm can reach the destination: the maze is blocked.'
    const dp = d.pathLength - b.pathLength, dv = d.visitedCount - b.visitedCount
    return (dp > 0 ? `DFS found a path ${dp} steps longer than BFS's shortest path. ` : 'On this maze both found a shortest path. ') +
      (dv < 0 ? `DFS visited ${-dv} fewer nodes than BFS.` : dv > 0 ? `BFS visited ${dv} fewer nodes than DFS.` : 'Both visited the same number of nodes.')
  }
  const Card = ({ name, color, r, o }) => (
    <div className="stat"><b style={{ color, fontSize: 14 }}>{name}</b><div className="mt-2">
      <Row l="Visited nodes" v={r.visitedCount} /><Bar v={r.visitedCount} max={Math.max(r.visitedCount, o.visitedCount)} color={color} />
      <Row l="Path length" v={r.found ? `${r.pathLength} steps` : 'none'} /><Bar v={r.pathLength} max={Math.max(r.pathLength, o.pathLength)} color={color} />
      <Row l="Avg. time (30 runs)" v={`${r.time.toFixed(3)} ms`} /><Bar v={r.time} max={Math.max(r.time, o.time)} color={color} />
    </div></div>
  )
  return (
    <section id="compare" className="mt-11">
      <h2 className="text-[22px] font-bold tracking-tight">Compare BFS and DFS</h2>
      <p className="muted mb-4 max-w-2xl">Run both algorithms on the current maze. Results are calculated, not assumed: DFS can visit fewer nodes, but its path is rarely the shortest.</p>
      <div className="card">
        <button className="btn pri inline-flex" disabled={!canCompare} data-tip={!canCompare ? 'Run both BFS and DFS first' : 'Compare both algorithms on the current maze'} onClick={run}>Compare on current maze</button>
        {!out ? <p className="note mt-3">{canCompare ? 'Both algorithms have been run. Compare them on the current maze.' : 'Run both BFS and DFS first.'}</p> : (
          <div className="mt-3.5 grid gap-3 md:grid-cols-3">
            <Card name="BFS" color="var(--cy)" r={out.b} o={out.d} /><Card name="DFS" color="var(--vio)" r={out.d} o={out.b} />
            <div className="stat"><b style={{ fontSize: 14 }}>What this means</b><p className="note mt-2">{verdict()}</p>
              <p className="note">BFS guarantees a shortest path in an unweighted maze; DFS does not. Both run in O(V + E) time and use O(V) auxiliary space.</p></div>
          </div>
        )}
      </div>
    </section>
  )
}
