export function reconstructPath(parent, end) {
  const path = []
  for (let c = end; c !== -1; c = parent[c]) path.push(c)
  return path.reverse()
}
export function buildResult(order, parent, found, end, t0) {
  const path = found ? reconstructPath(parent, end) : []
  return { order, path, found, visitedCount: order.length, pathLength: found ? path.length - 1 : 0, time: performance.now() - t0 }
}
