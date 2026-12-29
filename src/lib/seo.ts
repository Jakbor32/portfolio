import type { Metadata } from 'next'
import { CONTENT } from '@/constants/content'
import { projects } from '@/constants/projects'

export const SITE = 'https://jakubborowy.com'
export const { name: NAME, role: ROLE } = CONTENT
/** The day the texts last changed, not the day of the build. */
export const updated = projects
  .map((p) => p.updated)
  .sort()
  .at(-1)

type Page = {
  /** Without the name, which is added at the end. */
  title?: string
  description: string
  /** '/' or a path without a slash at the end, exactly as people open it. */
  path: string
  /** The picture people see when the link is shared, 1200 x 630. */
  picture?: string
  type?: 'website' | 'article'
}

/** Every page has its own title, address and share picture. */
export function pageMetadata({
  title,
  description,
  path,
  picture = '/og/home.png',
  type = 'website',
}: Page): Metadata {
  const full = title ? `${title} | ${NAME}` : `${NAME} | ${ROLE}`
  const images = [{ url: picture, width: 1200, height: 630, alt: full }]
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: full,
      description,
      siteName: NAME,
      locale: 'en_GB',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description,
      images,
    },
  }
}

export const me = {
  '@type': 'Person',
  '@id': `${SITE}/#me`,
  name: NAME,
  jobTitle: ROLE,
  // The first sentence of the home page, without the link after it.
  description: CONTENT.intro[0].split(' [')[0],
  url: `${SITE}/`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Warsaw',
    addressCountry: 'PL',
  },
  sameAs: [
    'https://github.com/Jakbor32',
    'https://www.linkedin.com/in/jakubborowy/',
  ],
}
