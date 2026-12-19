const Chip = ({ children }) => <i className="rounded-md px-2.5 py-1.5 text-xs font-semibold not-italic" style={{ background: 'var(--bg2)', border: '1px solid var(--bd)' }}>{children}</i>
function AlgoCard({ title, how, ds, guarantee, children }) {
  return (
    <div className="card"><h3 className="!text-base !text-white">{title}</h3>
      <p className="muted">{how}</p>
      <ul className="muted my-2 list-disc pl-5"><li>Data structure: <span style={{ color: 'var(--cy)' }} className="font-semibold">{ds}</span></li><li>Shortest path in unweighted graphs: {guarantee}</li><li>Time complexity: O(V + E)</li><li>Space complexity: O(V)</li></ul>
      {children}
    </div>
  )
}
export default function AlgorithmExplanation() {
  return (
    <section id="learn" className="mt-11">
      <h2 className="text-[22px] font-bold tracking-tight">Understand the algorithms</h2>
      <p className="muted mb-4 max-w-2xl">Each open grid cell is a vertex. Each valid connection between neighboring open cells is an edge. Walls block movement, so they remove edges from the graph.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <AlgoCard title="Breadth-First Search" how="Visits every cell at distance 1, then distance 2, and so on, so the first time it reaches the destination is along a shortest route." ds="Queue (FIFO)" guarantee="guaranteed">
          <div className="muted flex flex-wrap items-center gap-1.5 text-xs">dequeue<Chip>A</Chip><Chip>B</Chip><Chip>C</Chip><Chip>D</Chip>enqueue</div>
        </AlgoCard>
        <AlgoCard title="Depth-First Search" how="Follows one corridor as far as it can, then backtracks to the most recent branch. It finds a path, not necessarily the shortest." ds="Stack (LIFO)" guarantee="not guaranteed">
          <div className="muted flex items-center gap-3 text-xs"><div className="flex flex-col-reverse gap-1"><Chip>A</Chip><Chip>B</Chip><Chip>C</Chip></div>push and pop at the top</div>
        </AlgoCard>
      </div>
    </section>
  )
}
