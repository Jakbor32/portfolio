import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import Script from 'next/script'
import { defaultMetadata, jsonLdPerson } from '@/lib/seo'
import { ThemeProvider } from 'next-themes'
import ThemeToggle from '@/components/ThemeToggle'
import { Squares } from '@/components/ui/SquaresBackground'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = defaultMetadata

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-bg text-ink min-h-screen">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          enableColorScheme={false}
        >
          <div className="absolute top-4 right-4 z-20 print:hidden noscript:hidden">
            <ThemeToggle />
          </div>

          <div className="pointer-events-none fixed inset-0 -z-10 select-none">
            <Squares />
          </div>

          <div className="flex min-h-screen flex-1 items-center justify-center">
            {children}
          </div>

          <Script
            id="json-ld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLdPerson, null, 2),
            }}
          />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
