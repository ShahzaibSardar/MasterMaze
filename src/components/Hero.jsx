export default function Hero() {
  const Badge = ({ c, children }) => <span className="muted mr-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs" style={{ border: '1px solid var(--bd)', background: 'var(--card)' }}><i className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{children}</span>
  return (
    <header className="pt-8 pb-5">
      <h1 className="mb-2 text-[clamp(26px,4vw,38px)] leading-tight font-bold tracking-tight">See how algorithms find their way.</h1>
      <p className="muted mb-3 max-w-xl">Build mazes, explore search algorithms, and visualize the shortest path in real time.</p>
      <Badge c="var(--vio)">Interactive Algorithm Lab</Badge><Badge c="var(--cy)">BFS &amp; DFS Supported</Badge>
    </header>
  )
}
