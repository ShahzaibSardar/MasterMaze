import { memo } from 'react'
import { Play, Target } from 'lucide-react'
// type: 's' start | 'e' end | 'w' wall | 'p' path | 'cur' current | 'v' visited | '' empty
export default memo(function MazeCell({ i, type }) {
  return (
    <div data-i={i} className={`cell ${type}`}>
      {type === 's' ? <Play size={12} fill="currentColor" /> : type === 'e' ? <Target size={12} /> : null}
    </div>
  )
})
