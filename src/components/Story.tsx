'use client'

import { useEffect, useRef } from 'react'
import Wire from '@/components/ui/Wire'
import type { Step } from '@/constants/projects'

const share = (part: number) => Math.min(1, Math.max(0, part))

/** The whole story hangs on one line. Scrolling goes along it from drawing to drawing. */
export default function Story({ steps }: { steps: Step[] }) {
  const story = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = story.current!
    const track = root.querySelector<HTMLElement>('[data-track]')!
    const bead = root.querySelector<HTMLElement>('[data-bead]')!
    const wires = [
      ...track.querySelectorAll<SVGPathElement>('path:first-child'),
    ]
    const texts = [...root.querySelectorAll('li')]
    let way = 0
    let frame = 0
    let rest = 0

    const draw = (time: number) => {
      const { top, height } = root.getBoundingClientRect()
      const goal = share(-top / (height - innerHeight)) * (steps.length - 1)
      way = Math.abs(goal - way) < 0.002 ? goal : way + (goal - way) * 0.16
      const now = Math.round(way)
      const off = way - now
      // It stays at a drawing for a while and hurries to the next one.
      const middle = now + 4 * off ** 3
      track.style.transform = `translateX(${(-(middle + 0.5) * 100) / steps.length}%)`
      texts.forEach((text, i) => text.toggleAttribute('data-now', i === now))

      const line = wires[now]
      const total = line.getTotalLength()
      // The first and the last line go on to the edge of the screen, the bead does not.
      const before = -line.getPointAtLength(0).x
      const after = line.getPointAtLength(total).x - 100
      const side = Math.min(before, after)
      const { x, y } = line.getPointAtLength(
        before - side + (off + 0.5) * (total - before - after + 2 * side)
      )
      const box = line.ownerSVGElement!.getBoundingClientRect()
      const stage = bead.parentElement!.getBoundingClientRect()
      bead.style.transform = `translate(${box.left - stage.left + (x * box.width) / 100}px, ${box.top - stage.top + (y * box.width) / 100}px)`
      bead.style.opacity = '1'
      frame = way !== goal || time < rest ? requestAnimationFrame(draw) : 0
    }
    const wake = () => {
      // The wires need two seconds to bend.
      rest = performance.now() + 2500
      frame ||= requestAnimationFrame(draw)
    }
    wake()
    addEventListener('scroll', wake, { passive: true })
    addEventListener('resize', wake)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', wake)
      removeEventListener('resize', wake)
    }
  }, [steps])

  return (
    <div
      ref={story}
      style={{ height: `${100 + (steps.length - 1) * 65}svh` }}
      className="relative -my-[18svh] md:-my-[10svh] print:my-0 print:h-auto! noscript:my-0 noscript:h-auto!"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-10 overflow-x-clip print:static print:h-auto noscript:static noscript:h-auto">
        <div className="relative print:hidden noscript:hidden">
          <div data-track className="relative left-1/2 flex w-max">
            {steps.map(({ wire, text }, i) => (
              <div
                key={text}
                className="flex w-[80vw] justify-center md:w-[max(34rem,44vw)]"
              >
                <Wire
                  tied
                  name={wire}
                  start={i ? undefined : 'screen'}
                  end={i < steps.length - 1 ? undefined : 'screen'}
                  className="h-[min(30svh,58vw)] md:h-[min(46svh,34rem)]"
                />
              </div>
            ))}
          </div>
          <span
            data-bead
            className="bg-link absolute -top-1.5 -left-1.5 size-3 rounded-full opacity-0"
          />
        </div>
        <ol className="mx-auto grid w-full max-w-2xl px-4 text-center text-xl text-balance md:text-2xl">
          {steps.map(({ text }, i) => (
            <li
              key={text}
              data-now={i ? undefined : ''}
              className="late:animate-[show_0s_8s_forwards]! opacity-0 transition-opacity duration-300 [grid-area:1/1] data-now:opacity-100 print:mt-5 print:opacity-100 print:[grid-area:auto] noscript:mt-5 noscript:opacity-100 noscript:[grid-area:auto]"
            >
              {text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
