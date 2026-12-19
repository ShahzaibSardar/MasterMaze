const TONE = { 'Path found': 'var(--ok)', 'No path': 'var(--err)', Searching: 'var(--cy)', Paused: '#F59E0B' }

export default function StatisticsPanel({ stats, algo }) {
  const items = [['Visited Nodes', stats.visited], ['Path Length', stats.path], ['Execution Time', stats.time], ['Algorithm', algo.toUpperCase()], ['Status', stats.status]]
  return (
    <>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5" aria-live="polite">
        {items.map(([l, v]) => (
          <div key={l} className="stat"><small>{l}</small><b style={l === 'Status' ? { color: TONE[v] } : undefined}>{v}</b></div>
        ))}
      </div>
      {stats.status === 'Ready' && <p className="note">Press Start visualization (or Space) to watch the algorithm explore your maze.</p>}
    </>
  )
}
