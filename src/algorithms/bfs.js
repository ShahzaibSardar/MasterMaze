import { N, neighbors } from '../utils/mazeUtils'
import { buildResult } from '../utils/pathUtils'

/** Queue-based BFS. Returns exploration order, shortest path and statistics. */
export function bfs(walls, start, end) {
  const t0 = performance.now()
  const parent = new Int32Array(N).fill(-2) // -2 = unvisited, -1 = root
  const order = [], queue = [start]
  parent[start] = -1
  let head = 0, found = false
  while (head < queue.length) {
    const u = queue[head++]            // dequeue (FIFO)
    order.push(u)
    if (u === end) { found = true; break }
    for (const v of neighbors(u)) {
      if (!walls[v] && parent[v] === -2) { parent[v] = u; queue.push(v) }
    }
  }
  return buildResult(order, parent, found, end, t0)
}
