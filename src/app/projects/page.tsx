import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import ProjectLink from '@/components/ProjectLink'
import { projects } from '@/constants/projects'
import { pageMetadata, SITE } from '@/lib/seo'
import { withLinks } from '@/lib/withLinks'
import { handFont, headlineFont } from '@/styles/fonts'

const description =
  'Projects by Jakub Borowy for Microsoft 365, SharePoint, Power Automate, Azure and local AI. Each one has a use case and drawings of how it works.'

export const metadata = pageMetadata({
  title: 'Projects: Microsoft 365, Power Automate, AI',
  description,
  path: '/projects',
  picture: '/og/projects.png',
})

export default function ProjectsPage() {
  return (
    <main className="relative overflow-x-clip">
      <JsonLd
        graph={[
          {
            '@type': 'CollectionPage',
            url: `${SITE}/projects`,
            name: 'Projects',
            description,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: projects.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${SITE}/projects/${p.slug}`,
                name: p.title,
              })),
            },
          },
        ]}
      />
      <div className="mx-auto max-w-2xl px-4 pt-14 pb-16 lg:max-w-6xl">
        <h1
          className={`${headlineFont.className} text-5xl leading-tight tracking-tight md:text-6xl md:leading-tight`}
        >
          Projects
        </h1>
        <p className="text-soft mt-4 max-w-2xl text-lg">
          Things I built at work and after hours. Open one and follow the line.
        </p>

        <ul className="mt-6">
          {projects.map(({ slug, wire, title, line }) => (
            <li key={slug}>
              <ProjectLink slug={slug} wire={wire} title={title} line={line} />
            </li>
          ))}
        </ul>

        <p
          className={`${handFont.className} text-soft mt-14 text-xl md:text-2xl`}
        >
          - {withLinks('Many more on [GitHub](https://github.com/Jakbor32)')}
        </p>

        <footer className="mt-16">
          <Link href="/" className="inline-block py-1 underline">
            Back to Home
          </Link>
        </footer>
      </div>
    </main>
  )
}
