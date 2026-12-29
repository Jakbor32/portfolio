'use client'

import { useEffect, useRef } from 'react'
import { swing } from '@/lib/swing'

const SIZE = 40
const PARTS = 60

/** Now and then one line of the squared paper swings like a plucked string. */
export default function Strings() {
  const still = useRef<SVGPathElement>(null)
  const string = useRef<SVGPathElement>(null)

  useEffect(() => {
    let timer: number
    let frame: number

    const pluck = () => {
      const upright = Math.random() < 0.5
      const [across, along] = upright
        ? [innerWidth, innerHeight]
        : [innerHeight, innerWidth]
      // Only a line that can be seen: the circle of .mask-fade, without its pale rim.
      const [far, end] = upright ? [1.3, 0.4] : [1.4, 0.3]
      const reach = 0.4 * Math.hypot(1.3 * innerWidth, 1.4 * innerHeight)
      const first = Math.max(
        0,
        far * across - Math.sqrt(reach ** 2 - (end * along) ** 2)
      )
      const at =
        SIZE *
          Math.ceil((first + Math.random() * (across - first)) / SIZE - 0.5) +
        0.5
      const point = (side: number, way: number) =>
        upright ? `${side} ${way}` : `${way} ${side}`

      // Hides the still line, except where another one crosses it.
      still.current!.setAttribute('d', `M${point(at, 1)}L${point(at, along)}`)
      const line = string.current!
      const start = performance.now()
      const draw = (now: number) => {
        const time = Math.max(0, now - start) / 1000
        // It is tied to one edge of the screen and a little beyond the other one.
        const points = Array.from({ length: PARTS + 1 }, (_, i) =>
          point(at + 6 * swing(i / PARTS, time), (1.25 * along * i) / PARTS)
        )
        line.setAttribute('d', `M${points.join('L')}`)
        if (time < 4) frame = requestAnimationFrame(draw)
        else {
          still.current!.removeAttribute('d')
          line.removeAttribute('d')
          timer = window.setTimeout(pluck, 1500 + Math.random() * 3500)
        }
      }
      frame = requestAnimationFrame(draw)
    }
    timer = window.setTimeout(pluck, 1500)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 print:hidden"
    >
      <svg className="absolute h-full w-full">
        <path ref={still} stroke="var(--bg)" strokeDasharray="39 1" />
      </svg>
      <svg className="mask-fade absolute h-full w-full" fill="none">
        <path ref={string} stroke="#888" />
      </svg>
    </div>
  )
}
