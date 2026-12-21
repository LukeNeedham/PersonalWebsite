import type { Metadata } from 'next'
import type { PageMetadata } from '@/domain/provider/PageMetadataProvider'

/** Title, description, canonical link and link-preview tags of a page. */
export function toMetadata(page: PageMetadata): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: page.title, description: page.description, url: page.path },
  }
}
