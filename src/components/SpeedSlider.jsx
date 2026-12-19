import { SPEED_LABELS } from '../hooks/useVisualization'
export default function SpeedSlider({ speed, setSpeed }) {
  return (
    <div className="mt-3.5">
      <div className="muted flex justify-between text-xs"><span>Slow</span><b className="text-white">{SPEED_LABELS[speed - 1]}</b><span>Fast</span></div>
      <input type="range" min="1" max="10" value={speed} onChange={(e) => setSpeed(+e.target.value)} aria-label="Animation speed" />
    </div>
  )
}
