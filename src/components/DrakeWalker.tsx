import Link from 'next/link'
import { DRAKE_FRAMES, DRAKE_H, DRAKE_W } from './drake-frames'

// Walks along the line under the first screen of the home page and links to
// the game. Pure CSS animation, no client JavaScript. It appears 2 s after
// the first paint, after the main content has loaded. SVG shapes are never an
// LCP candidate, so it does not change how the page's speed is measured.
export default function DrakeWalker() {
  return (
    <div className="drake-road">
      <Link
        href="/game"
        prefetch={false}
        aria-label="Borka.exe, a small pixel art game"
        className="drake-walker"
      >
        <svg
          viewBox={`0 0 ${DRAKE_W} ${DRAKE_H}`}
          width={DRAKE_W * 2}
          height={DRAKE_H * 2}
          shapeRendering="crispEdges"
          aria-hidden="true"
          focusable="false"
          className="drake-sprite"
        >
          {DRAKE_FRAMES.map((frame, i) => (
            <g key={i} className={`drake-frame drake-frame-${i}`}>
              {frame.map(([fill, d]) => (
                <path key={fill} fill={fill} d={d} />
              ))}
            </g>
          ))}
        </svg>
      </Link>
    </div>
  )
}
