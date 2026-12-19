<<<<<<< HEAD
# MazeMaster

MazeMaster is an interactive pathfinding visualization lab for comparing Breadth-First Search (BFS) and Depth-First Search (DFS). Build a maze, choose an algorithm, and watch the search and shortest path animations in real time.

## Features

- Animated BFS and DFS visualization
- 25-column interactive maze grid
- Draw, erase, and reposition start/destination markers
- Random maze and recursive division generation
- Pause, resume, step, and reset controls
- BFS/DFS side-by-side comparison after both algorithms run
- Dark and light themes
- Keyboard shortcuts and responsive layout

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 4
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite in a browser.

### Production Build

```bash
npm run build
npm run preview
```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Start, pause, or resume visualization |
| `R` | Reset visualization |
| `C` | Clear walls |
| `G` | Generate a random maze |
| `B` | Select BFS |
| `D` | Select DFS |
| `S` | Step forward |

## Project Structure

```text
src/
  algorithms/          BFS and DFS implementations
  components/          Interface and visualization components
  hooks/               Maze, theme, and animation state
  utils/               Maze and path utilities
  App.jsx              Application layout and state
  index.css            Theme variables and global styles
```

## Algorithm Complexity

| Algorithm | Time | Auxiliary Space |
| --- | --- | --- |
| BFS | O(V + E) | O(V) |
| DFS | O(V + E) | O(V) |

BFS guarantees the shortest path in an unweighted maze. DFS may find a valid route, but not necessarily the shortest one.
=======
# MasterMaze
Interactive Maze Solver and Pathfinding Visualizer using BFS and DFS algorithms.
>>>>>>> bd6040dc01cba19aa6d30e30a57870c1503b215f
