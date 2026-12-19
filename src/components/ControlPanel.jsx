import AlgorithmSelector from './AlgorithmSelector'
import MazeTools from './MazeTools'
import VisualizationControls from './VisualizationControls'
export default function ControlPanel({ algo, onAlgo, tool, setTool, gen, viz }) {
  return (
    <aside className="sticky top-[68px] flex flex-col gap-3.5 self-start">
      <VisualizationControls viz={viz} />
      <AlgorithmSelector algo={algo} onChange={onAlgo} />
      <MazeTools tool={tool} setTool={setTool} {...gen} />
    </aside>
  )
}
