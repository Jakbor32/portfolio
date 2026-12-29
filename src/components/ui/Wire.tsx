'use client'

import { useEffect, useRef } from 'react'
import { swing } from '@/lib/swing'
import { type Point, trace, type WireName, WIRES } from '@/lib/wires'

type Props = {
  name: WireName
  className: string
  /** Where the line comes from and where it goes: the edges of the box around it, unless it says something else. */
  start?: 'screen'
  end?: 'screen'
  /** It is a part of a longer line, so it does not run in from the edge of the screen. */
  tied?: boolean
  /** Called when its turn comes. */
  onTurn?: (now: true) => void
}

let queue = 0
/** The lines on the screen take turns from the top, so they do not come all at once. */
const next = () => {
  const first = document.querySelector('[data-waits]')
  // Calmly when the page opens, but somebody who scrolls does not want to wait.
  queue = first ? window.setTimeout(next, scrollY ? 250 : 600) : 0
  first?.dispatchEvent(new Event('turn'))
}

/** Points on each straight end. */
const ENDS = 30

/** It bends like a wire, so there are no sharp corners. Where the pen turns back, the end stays where it is. */
const soften = (points: Point[]) =>
  points.map((point, i): Point => {
    const [before, after] = [points[i - 1], points[i + 1]]
    return before &&
      after &&
      Math.hypot(before[0] - after[0], before[1] - after[1]) > 0.5
      ? [
          (before[0] + 2 * point[0] + after[0]) / 4,
          (before[1] + 2 * point[1] + after[1]) / 4,
        ]
      : point
  })

/** Goes a little too far and comes back. */
const spring = (time: number) =>
  time < 0 ? 0 : 1 - Math.exp(-7 * time) * Math.cos(9 * time)

/** A straight line that bends into a drawing when it gets on the screen. It swings when somebody touches it, and now and then. */
export default function Wire({
  name,
  className,
  start,
  end,
  tied,
  onTurn,
}: Props) {
  const wire = useRef<SVGPathElement>(null)

  useEffect(() => {
    document.documentElement.dataset.alive = ''
    const line = wire.current!
    const svg = line.ownerSVGElement!
    const box = svg.parentElement!

    const drawing = soften(soften(trace(WIRES[name])))
    const count = drawing.length - 1
    const flat = drawing.map((_, i): Point => [(100 * i) / count, 100])

    let [from, to] = [flat, flat]
    let bent = -1e6
    let struck = -1e6
    let ran = tied ? -1e6 : Infinity
    let frame = 0
    let timer = 0

    const place = (i: number, now: number): Point => {
      const share = spring((now - bent) / 1000 - (0.5 * i) / count)
      return [
        from[i][0] + (to[i][0] - from[i][0]) * share,
        from[i][1] + (to[i][1] - from[i][1]) * share,
      ]
    }
    const draw = (now: number) => {
      const [inner, outer] = [svg, box].map((e) => e.getBoundingClientRect())
      const size = inner.width / 100
      // It is hidden, for example on paper.
      if (!size) {
        frame = 0
        return
      }
      const left =
        (start === 'screen' ? -innerWidth : outer.left - inner.left) / size
      const right =
        (end === 'screen' ? 2 * innerWidth : outer.right - inner.left) / size
      const time = (now - struck) / 1000
      // How far the end of the line has got from the edge of the screen: it starts fast and slows down.
      const run = Math.max(0, now - ran) / 600
      const edge = (-inner.left - 5) / size
      const long = Math.min(right - edge, (innerWidth + 10) / size)
      const reach = run < 1 ? edge + long * (1 - (1 - run) ** 3) : Infinity
      const all = 2 * ENDS + count
      const points = Array.from({ length: all + 1 }, (_, i) => {
        const k = i - ENDS
        const [x, y] =
          k < 0
            ? [(left * -k) / ENDS, 100]
            : k > count
              ? [100 + ((right - 100) * (k - count)) / ENDS, 100]
              : place(k, now)
        const by = time < 3 ? (5 * swing(i / all, time)) / size : 0
        return `${Math.min(x, reach).toFixed(1)} ${(y + by).toFixed(1)}`
      })
      line.setAttribute('d', `M${points.join('L')}`)
      frame = now - bent < 2000 || time < 3 ? requestAnimationFrame(draw) : 0
    }
    const wake = () => (frame ||= requestAnimationFrame(draw))

    const bend = (goal: Point[]) => {
      if (to === goal) return
      const now = performance.now()
      from = from.map((_, i) => place(i, now))
      to = goal
      bent = now
      wake()
    }
    const pluck = () => {
      if (performance.now() - struck > 700) struck = performance.now()
      wake()
    }
    const live = () => {
      clearTimeout(timer)
      timer = window.setTimeout(
        () => {
          pluck()
          live()
        },
        6000 + Math.random() * 10000
      )
    }
    const turn = () => {
      svg.removeAttribute('data-waits')
      bend(drawing)
      if (ran === Infinity) {
        ran = bent
        // The end of the line has to pass before the drawing bends.
        bent += 150
      }
      live()
      onTurn?.(true)
    }
    const watch = new IntersectionObserver(
      (entries) => {
        const seen = entries.at(-1)!.intersectionRatio
        if (seen > 0.25) {
          if (to === drawing) return live()
          svg.setAttribute('data-waits', '')
          queue ||= window.setTimeout(next)
        } else if (!seen) {
          svg.removeAttribute('data-waits')
          clearTimeout(timer)
          // In a story it bends again every time somebody comes back to it.
          if (tied) bend(flat)
        }
      },
      { threshold: [0, 0.26] }
    )
    svg.addEventListener('turn', turn)
    // Words may wait for the line, so in a link the whole link counts.
    watch.observe(svg.closest('a') ?? svg)
    wake()
    addEventListener('resize', wake)
    box.addEventListener('pointerenter', pluck)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      watch.disconnect()
      svg.removeEventListener('turn', turn)
      removeEventListener('resize', wake)
      box.removeEventListener('pointerenter', pluck)
    }
  }, [name, start, end, tied, onTurn])

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`block shrink-0 overflow-visible ${className}`}
    >
      <path
        ref={wire}
        d={tied ? 'M-3000 100H3000' : undefined}
        vectorEffect="non-scaling-stroke"
        className="print:hidden noscript:hidden"
      />
      {/* On paper and without JavaScript it is already bent. */}
      <path
        d={WIRES[name]}
        vectorEffect="non-scaling-stroke"
        className="hidden print:inline noscript:inline"
      />
    </svg>
  )
}
