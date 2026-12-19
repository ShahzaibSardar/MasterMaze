export const ROWS = 17, COLS = 25, N = ROWS * COLS
export const DEFAULT_START = 8 * COLS + 4, DEFAULT_END = 8 * COLS + 20

export function neighbors(i) {
  const r = (i / COLS) | 0, c = i % COLS, out = []
  if (r > 0) out.push(i - COLS)
  if (c < COLS - 1) out.push(i + 1)
  if (r < ROWS - 1) out.push(i + COLS)
  if (c > 0) out.push(i - 1)
  return out
}
const rnd = (n) => Math.floor(Math.random() * n)
const snapEven = (i) => { const r = (i / COLS) | 0, c = i % COLS; return (r - (r % 2)) * COLS + (c - (c % 2)) }

export function randomMaze(start, end, density = 0.3) {
  const walls = new Uint8Array(N)
  for (let i = 0; i < N; i++) walls[i] = Math.random() < density ? 1 : 0
  walls[start] = walls[end] = 0
  return { walls, start, end }
}
// Recursive division: rooms sit on even rows/cols, walls on odd ones, so start/end are snapped to even cells.
export function divisionMaze(start, end) {
  const walls = new Uint8Array(N)
  start = snapEven(start); end = snapEven(end)
  if (start === end) end = DEFAULT_END
  const divide = (r1, r2, c1, c2) => {
    const h = r2 - r1 + 1, w = c2 - c1 + 1
    if (h < 3 || w < 3) return
    if (h > w || (h === w && Math.random() < 0.5)) {
      const wr = r1 + 1 + 2 * rnd((h - 1) / 2), pc = c1 + 2 * rnd((w + 1) / 2)
      for (let c = c1; c <= c2; c++) if (c !== pc) walls[wr * COLS + c] = 1
      divide(r1, wr - 1, c1, c2); divide(wr + 1, r2, c1, c2)
    } else {
      const wc = c1 + 1 + 2 * rnd((w - 1) / 2), pr = r1 + 2 * rnd((h + 1) / 2)
      for (let r = r1; r <= r2; r++) if (r !== pr) walls[r * COLS + wc] = 1
      divide(r1, r2, c1, wc - 1); divide(r1, r2, wc + 1, c2)
    }
  }
  divide(0, ROWS - 1, 0, COLS - 1)
  walls[start] = walls[end] = 0
  return { walls, start, end }
}
