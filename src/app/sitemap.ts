import type { MetadataRoute } from 'next'
import { BlogArticleProvider } from '@/domain/provider/BlogArticleProvider'
import { PageMetadataProvider } from '@/domain/provider/PageMetadataProvider'
import { SiteProvider } from '@/domain/provider/SiteProvider'
import { UrlProvider } from '@/domain/provider/UrlProvider'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(PageMetadataProvider).map((it) => ({
    url: SiteProvider.url + it.path,
  }))
  const articles = BlogArticleProvider.articles.map((it) => ({
    url: SiteProvider.url + UrlProvider.blogArticle(it.id),
    lastModified: new Date(it.publishDate.year, it.publishDate.month - 1, it.publishDate.day),
  }))
  return [...pages, ...articles]
}
