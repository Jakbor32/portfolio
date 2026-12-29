import type { NextConfig } from 'next'

const live = process.env.NODE_ENV === 'production'

const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  // Everything comes from this address. Next.js and next-themes need the small inline scripts.
  ...(live
    ? [
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data:",
            "font-src 'self' data:",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
          ].join('; '),
        },
      ]
    : []),
  // PREVIEW=1 npm run build: a copy that search engines must not keep.
  ...(process.env.PREVIEW
    ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
    : []),
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [
    { source: '/:path*', headers },
    // The game itself is one bare screen. People should find /game, which says what it is.
    {
      source: '/borka.html',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    },
  ],
  // Links that were shared with the old site still ask for its picture.
  redirects: async () => [
    { source: '/og-image.png', destination: '/og/home.png', permanent: true },
  ],
}

export default nextConfig
