import { Layers, ArrowDownToLine } from 'lucide-react'
const OPTIONS = [
  { id: 'bfs', name: 'BFS — Breadth-First Search', sub: 'Level by level, queue based', Icon: Layers, desc: 'Explores neighboring cells level by level and guarantees the shortest path in an unweighted maze.' },
  { id: 'dfs', name: 'DFS — Depth-First Search', sub: 'Dives deep, stack based', Icon: ArrowDownToLine, desc: 'Explores one path deeply before backtracking. Finds a path but does not guarantee the shortest path.' },
]
export default function AlgorithmSelector({ algo, onChange }) {
  return (
    <div className="card"><h3>Algorithm</h3>
      {OPTIONS.map(({ id, name, sub, Icon }) => (
        <button key={id} className={`opt ${algo === id ? 'on' : ''}`} onClick={() => onChange(id)}><Icon size={16} className="mt-0.5 shrink-0" /><div><b>{name}</b><span>{sub}</span></div></button>
      ))}
      <p className="note">{OPTIONS.find((o) => o.id === algo).desc}</p>
    </div>
  )
}
