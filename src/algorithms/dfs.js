import { N, neighbors } from '../utils/mazeUtils'
import { buildResult } from '../utils/pathUtils'

/** Stack-based DFS (LIFO). Finds a path, not necessarily the shortest. */
export function dfs(walls, start, end) {
  const t0 = performance.now()
  const parent = new Int32Array(N).fill(-1)
  const seen = new Uint8Array(N)
  const order = [], stack = [[start, -1]]
  let found = false
  while (stack.length) {
    const [u, p] = stack.pop()          // pop (LIFO)
    if (seen[u]) continue
    seen[u] = 1; parent[u] = p; order.push(u)
    if (u === end) { found = true; break }
    const ns = neighbors(u)
    for (let k = ns.length - 1; k >= 0; k--) if (!walls[ns[k]] && !seen[ns[k]]) stack.push([ns[k], u])
  }
  return buildResult(order, parent, found, end, t0)
}
