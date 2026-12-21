import type { MetadataRoute } from 'next'
import { SiteProvider } from '@/domain/provider/SiteProvider'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SiteProvider.url}/sitemap.xml`,
  }
}
