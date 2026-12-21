import { BlogPage } from '@/presentation/feature/blog/BlogPage'
import type { Metadata } from 'next'
import { PageMetadataProvider } from '@/domain/provider/PageMetadataProvider'
import { toMetadata } from '@/app/pageMetadata'

export const metadata: Metadata = toMetadata(PageMetadataProvider.blog)

// A route file only renders the page of its feature: the page is in presentation/feature
export default function Page() {
  return <BlogPage />
}
