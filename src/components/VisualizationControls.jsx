import { Play, Pause, StepForward, RotateCcw } from 'lucide-react'
import SpeedSlider from './SpeedSlider'
export default function VisualizationControls({ viz }) {
  const { phase } = viz
  return (
    <div className="card"><h3>Visualization</h3>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn pri col-span-2" data-tip="Run the selected algorithm (Space)" disabled={phase === 'running' || phase === 'paused'} onClick={viz.start}><Play size={15} />{phase === 'done' ? 'Run again' : 'Start visualization'}</button>
        <button className="btn" data-tip="Pause (Space)" disabled={phase !== 'running'} onClick={viz.pause}><Pause size={15} />Pause</button>
        <button className="btn" data-tip="Continue (Space)" disabled={phase !== 'paused'} onClick={viz.resume}><Play size={15} />Resume</button>
        <button className="btn" data-tip="Advance one step (S)" disabled={phase !== 'idle' && phase !== 'paused'} onClick={viz.step}><StepForward size={15} />Step forward</button>
        <button className="btn" data-tip="Clear the search, keep walls (R)" disabled={phase === 'idle'} onClick={viz.reset}><RotateCcw size={15} />Reset</button>
      </div>
      <SpeedSlider speed={viz.speed} setSpeed={viz.setSpeed} />
    </div>
  )
}
