import Link from 'next/link'
import BuiltWith from '@/components/BuiltWith'
import JsonLd from '@/components/JsonLd'
import ProjectLink from '@/components/ProjectLink'
import Story from '@/components/Story'
import Wire from '@/components/ui/Wire'
import { bySlug, projects } from '@/constants/projects'
import { me, NAME, pageMetadata, SITE } from '@/lib/seo'
import { handFont, headlineFont, socialFont } from '@/styles/fonts'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const p = bySlug((await params).slug)
  return pageMetadata({
    title: p.seoTitle,
    description: p.description,
    path: `/projects/${p.slug}`,
    picture: `/og/${p.slug}.png`,
    type: 'article',
  })
}

export default async function ProjectPage({ params }: Props) {
  const p = bySlug((await params).slug)
  const url = `${SITE}/projects/${p.slug}`
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  return (
    <main className="relative overflow-x-clip">
      <JsonLd
        graph={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              ['Home', `${SITE}/`],
              ['Projects', `${SITE}/projects`],
              [p.title, url],
            ].map(([name, item], i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item,
            })),
          },
          {
            '@type': 'Article',
            headline: p.seoTitle,
            description: p.description,
            url,
            mainEntityOfPage: url,
            image: `${SITE}/og/${p.slug}.png`,
            dateModified: p.updated,
            inLanguage: 'en',
            keywords: p.stack.join(', '),
            author: {
              '@type': 'Person',
              '@id': me['@id'],
              name: me.name,
              url: me.url,
            },
          },
        ]}
      />
      <div className="mx-auto max-w-2xl px-4 pt-6 lg:max-w-6xl">
        <nav
          aria-label="Breadcrumb"
          className={`${socialFont.className} pr-14`}
        >
          <Link href="/" className="inline-block py-1 hover:underline">
            {NAME}
          </Link>{' '}
          /{' '}
          <Link href="/projects" className="inline-block py-1 hover:underline">
            Projects
          </Link>
        </nav>

        <div className="mt-8 flex items-end gap-4 md:mt-12 md:gap-8">
          <Wire
            name={p.wire}
            start="screen"
            end="screen"
            className="w-[min(6rem,26vw)] md:w-44"
          />
          <h1
            className={`${headlineFont.className} pb-3 text-[min(2.25rem,12vw)] leading-tight tracking-tight text-wrap md:pb-5 md:text-6xl md:leading-tight`}
          >
            {p.title}
          </h1>
        </div>
        <p className="mt-6 max-w-2xl text-xl md:mt-8 md:text-2xl">{p.line}</p>
        <p className="text-soft mt-5 max-w-2xl md:text-lg">{p.problem}</p>
        {p.links && (
          <p className="mt-6 flex flex-wrap gap-3">
            {p.links.map(({ label, href }) => (
              <a key={href} href={href} className="button">
                {label}
              </a>
            ))}
          </p>
        )}

        <h2
          className={`${handFont.className} text-soft mt-14 text-xl md:text-2xl`}
        >
          - How it works
        </h2>
      </div>
      <Story steps={p.steps} />

      <div className="mx-auto max-w-2xl px-4 pb-10 lg:max-w-6xl">
        <div className="max-w-2xl md:text-lg">
          {p.notes?.map((note) => (
            <p key={note} className="text-soft mt-5">
              {note}
            </p>
          ))}
          <h2
            className={`${handFont.className} text-soft mt-14 text-xl md:text-2xl`}
          >
            - Built with
          </h2>
          <BuiltWith names={p.stack} />
        </div>

        <footer className="mt-16">
          <p className={`${handFont.className} text-soft text-xl md:text-2xl`}>
            - Next
          </p>
          <ProjectLink
            slug={next.slug}
            wire={next.wire}
            title={next.title}
            line={next.line}
          />
          <Link href="/projects" className="mt-6 inline-block py-1 underline">
            All projects
          </Link>
        </footer>
      </div>
    </main>
  )
}
