import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/next'
import ThemeToggle from '@/components/ThemeToggle'
import { Squares } from '@/components/ui/SquaresBackground'
import { NAME, SITE } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: NAME, url: SITE }],
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
  // Without it Google may show only a small picture next to a page.
  robots: { 'max-image-preview': 'large' },
}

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
          {children}
        </ThemeProvider>
        {/* The script exists only on Vercel. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
