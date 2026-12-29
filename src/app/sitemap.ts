import type { MetadataRoute } from 'next'
import { projects } from '@/constants/projects'
import { SITE, updated as last } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: last },
    { url: `${SITE}/projects`, lastModified: last },
    { url: `${SITE}/game`, lastModified: last },
    ...projects.map(({ slug, updated }) => ({
      url: `${SITE}/projects/${slug}`,
      lastModified: updated,
    })),
  ]
}
