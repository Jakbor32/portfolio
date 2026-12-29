import { CONTENT } from '@/constants/content'
import { headlineFont, socialFont, followFont } from '@/styles/fonts'

import Headline from '@/components/Headline'
import Title from '@/components/Title'
import Paragraph from '@/components/ui/Paragraph'
import Follow from '@/components/Follow'
import Signature from '@/components/Signature'
import SocialLinks from '@/components/SocialLinks'
import DrakeWalker from '@/components/DrakeWalker'
import JsonLd from '@/components/JsonLd'
import { me, NAME, pageMetadata, SITE, updated } from '@/lib/seo'

export const metadata = pageMetadata({
  description:
    'Portfolio of Jakub Borowy, Cloud, AI & Automation Engineer from Warsaw: Microsoft 365, SharePoint, Power Platform, Azure, web apps and AI tools.',
  path: '/',
})

export default function HomePage() {
  const { headline, title, description, follow, socials, location } = CONTENT

  return (
    <main className="flex min-h-screen flex-col items-start justify-start px-4 py-10">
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

      <div className="animate-fadeInBlur container mx-auto text-left">
        <header className="flex flex-col">
          <Title
            title={title}
            font={socialFont.className}
            className="order-2"
          />
          <Headline
            headline={headline}
            font={headlineFont.className}
            className="order-1"
          />
        </header>

        {description.map((para) => (
          <Paragraph key={para}>{para}</Paragraph>
        ))}

        <Follow follow={follow} font={followFont.className} />
        <Signature />
        <SocialLinks
          socials={socials}
          location={location}
          className={socialFont.className}
        />
      </div>
      <DrakeWalker />
    </main>
  )
}
