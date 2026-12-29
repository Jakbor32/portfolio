import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Jersey_15 } from 'next/font/google'
import JsonLd from '@/components/JsonLd'
import { me, pageMetadata, SITE } from '@/lib/seo'

const pixelFont = Jersey_15({ subsets: ['latin'], weight: '400' })

const image = {
  src: '/projects/borka-roads.png',
  width: 1200,
  height: 630,
  alt: 'Pixel art night: a man with a duck on a hill, and glowing roads in all colours that begin at his feet',
}
const description =
  'Borka.exe is a calm pixel art game by Jakub Borowy: climbing, swimming, fishing, a quiz and a crossroads of IT terms. Free, in the browser, without an account.'

export const metadata: Metadata = pageMetadata({
  title: 'Borka.exe, a pixel art game in the browser',
  description,
  path: '/game',
  picture: image.src,
})

export default function GamePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-5 px-4 py-10 text-center">
      <JsonLd
        graph={[
          {
            '@type': 'VideoGame',
            name: 'Borka.exe',
            description,
            url: `${SITE}/game`,
            image: SITE + image.src,
            genre: 'Casual',
            gamePlatform: 'Web browser',
            operatingSystem: 'Any',
            applicationCategory: 'Game',
            playMode: 'SinglePlayer',
            inLanguage: 'en',
            isAccessibleForFree: true,
            author: {
              '@type': 'Person',
              '@id': me['@id'],
              name: me.name,
              url: me.url,
            },
          },
        ]}
      />
      <h1 className={`${pixelFont.className} text-6xl sm:text-7xl`}>
        Borka<span className="text-[#b00020] dark:text-[#e84860]">.exe</span>
      </h1>
      <p className="max-w-xl text-lg">
        A calm pixel art game about what I do after hours. There is a climbing
        wall, a lake, a quiz and a crossroads of IT terms.
      </p>
      {/* The game is a file of its own, so this is a plain link. */}
      <a href="/borka.html" className="flex w-full flex-col items-center gap-5">
        <Image
          {...image}
          alt={image.alt}
          sizes="(max-width: 768px) 100vw, 736px"
          className="h-auto w-full rounded-lg"
          preload
        />
        <span className="button">Play</span>
      </a>
      <Link href="/" className="mt-3 py-1 underline">
        Back to Home
      </Link>
    </main>
  )
}
