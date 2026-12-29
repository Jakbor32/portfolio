import type { MetadataRoute } from 'next'
import { SITE, updated as last } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: last },
    { url: `${SITE}/projects`, lastModified: last },
  ]
}
