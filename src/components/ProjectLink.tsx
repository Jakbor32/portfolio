'use client'

import Link from 'next/link'
import { useState } from 'react'
import DecryptText from '@/components/ui/DecryptText'
import Wire from '@/components/ui/Wire'
import type { Project } from '@/constants/projects'
import { socialFont } from '@/styles/fonts'
import { waiting } from '@/styles/waiting'

/** One line: it bends into the drawing, underlines the title and leads to the button. The words wait for the line. */
export default function ProjectLink({
  slug,
  wire,
  title,
  line,
}: Pick<Project, 'slug' | 'wire' | 'title' | 'line'>) {
  const [drawn, setDrawn] = useState(false)
  const words = title.split(' ')

  return (
    <Link
      href={`/projects/${slug}`}
      className="group block max-w-4xl py-6 md:py-8"
    >
      <div className="relative mr-17 flex items-end gap-4 md:gap-8">
        <Wire
          name={wire}
          start="screen"
          onTurn={setDrawn}
          className="w-[min(6rem,26vw)] md:w-36"
        />
        <h2
          className={`${socialFont.className} group-hover:text-link -mr-17 pb-6 text-[min(1.25rem,7.5vw)] leading-snug md:pb-4 md:text-3xl ${drawn ? 'transition-opacity! delay-200! duration-150!' : waiting}`}
        >
          {/* Word by word, so a long title can take two lines. */}
          {words.map((word, i) => (
            <span key={i}>
              <span className="relative inline-block">
                <span className={drawn ? 'invisible' : undefined}>{word}</span>
                {drawn && (
                  <DecryptText
                    text={word}
                    delay={350 + 28 * words.slice(0, i).join(' ').length}
                    className="absolute inset-0 overflow-visible!"
                  />
                )}
              </span>{' '}
            </span>
          ))}
        </h2>
        <span
          className={`button absolute bottom-0 left-full translate-y-1/2 group-hover:brightness-110 ${drawn ? 'transition-opacity! delay-600! duration-300!' : waiting}`}
        >
          Open
        </span>
      </div>
      <p
        className={`text-soft mt-9 max-w-xl md:mt-4 md:ml-44 md:text-lg ${drawn ? 'transition-opacity! delay-300! duration-700!' : waiting}`}
      >
        {line}
      </p>
    </Link>
  )
}
