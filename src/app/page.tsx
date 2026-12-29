import Image from 'next/image'
import DrakeWalker from '@/components/DrakeWalker'
import JsonLd from '@/components/JsonLd'
import SocialLinks from '@/components/SocialLinks'
import Strings from '@/components/ui/Strings'
import { CONTENT } from '@/constants/content'
import { me, NAME, pageMetadata, ROLE, SITE, updated } from '@/lib/seo'
import { withLinks } from '@/lib/withLinks'
import { handFont, headlineFont, socialFont } from '@/styles/fonts'

export const metadata = pageMetadata({
  description:
    'Portfolio of Jakub Borowy, Cloud, AI & Automation Engineer from Warsaw: Microsoft 365, SharePoint, Power Platform, Azure, web apps and AI tools.',
  path: '/',
})

export default function HomePage() {
  const { headline, intro, follow, socials, location } = CONTENT

  return (
    <main className="relative min-h-svh overflow-x-clip">
      <JsonLd
        graph={[
          {
            '@type': 'WebSite',
            '@id': `${SITE}/#site`,
            url: `${SITE}/`,
            name: NAME,
            inLanguage: 'en',
            publisher: { '@id': me['@id'] },
          },
          {
            '@type': 'ProfilePage',
            '@id': `${SITE}/#page`,
            url: `${SITE}/`,
            dateModified: updated,
            isPartOf: { '@id': `${SITE}/#site` },
            mainEntity: { '@id': me['@id'] },
          },
          me,
        ]}
      />

      <div className="mx-auto grid min-h-svh max-w-2xl grid-cols-1 content-center gap-8 px-4 pt-14 pb-16 sm:pb-24 lg:max-w-6xl">
        <div>
          <header className="flex flex-col">
            <h1
              className={`${socialFont.className} text-soft order-2 sm:text-lg`}
            >
              {NAME} <span className="max-sm:hidden">- </span>
              <span className="max-sm:block">{ROLE}</span>
            </h1>
            <p
              className={`${headlineFont.className} order-1 mb-6 text-5xl leading-tight tracking-tight whitespace-pre-line md:text-6xl md:leading-tight`}
            >
              {headline}
            </p>
          </header>
          {intro.map((text) => (
            <p key={text} className="text-soft mt-4 max-w-2xl md:text-lg">
              {withLinks(text)}
            </p>
          ))}
        </div>

        <div>
          <p className={`${handFont.className} text-soft text-xl md:text-2xl`}>
            {follow}
          </p>
          {/* It draws itself, so it is an SVG file and not a part of the page. */}
          <Image
            src="/signature.svg"
            alt=""
            width={246}
            height={111}
            unoptimized
            loading="eager"
            className="ml-6 dark:invert"
          />
          <SocialLinks socials={socials} location={location} />
        </div>
      </div>
      <DrakeWalker />
      <Strings />
    </main>
  )
}
