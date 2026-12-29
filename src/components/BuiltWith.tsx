'use client'

import { type CSSProperties, useEffect, useRef, useState } from 'react'
import DecryptText from '@/components/ui/DecryptText'
import { socialFont } from '@/styles/fonts'
import { waiting } from '@/styles/waiting'

/** Written like the addresses on the home page. The names come one after another when somebody gets here. */
export default function BuiltWith({ names }: { names: string[] }) {
  const list = useRef<HTMLUListElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => entries.at(-1)!.isIntersecting && setSeen(true),
      { rootMargin: '0% 0% -15%' }
    )
    watch.observe(list.current!)
    return () => watch.disconnect()
  }, [])

  return (
    <ul
      ref={list}
      className={`${socialFont.className} mt-4 space-y-2 text-[13px] tracking-[0.12em] uppercase md:text-[16px] md:tracking-[0.18em]`}
    >
      {names.map((name, i) => (
        <li
          key={name}
          style={{ '--wait': `${140 * i}ms` } as CSSProperties}
          className={
            seen ? 'transition-opacity! delay-(--wait)! duration-300!' : waiting
          }
        >
          {seen ? (
            <DecryptText text={name} maskLength={24} delay={400 + 140 * i} />
          ) : (
            name
          )}
        </li>
      ))}
    </ul>
  )
}
