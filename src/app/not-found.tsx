import type { Metadata } from 'next'
import Link from 'next/link'
import { FuzzyText } from '@/components/ui/FuzzyText'

export const metadata: Metadata = { title: 'Page not found | Jakub Borowy' }

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center space-y-6 text-center">
      <FuzzyText
        fontSize="6rem"
        fontWeight={900}
        baseIntensity={0.2}
        hoverIntensity={0.5}
        enableHover={true}
        className="h-auto w-auto"
      >
        404
      </FuzzyText>

      <div>
        <h1 className="mb-4">Page not found</h1>
        <Link href="/" className="inline-block py-1 underline">
          Go back home
        </Link>
      </div>
    </main>
  )
}
