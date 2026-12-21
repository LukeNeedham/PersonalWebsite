import { BlogArticlePage } from '@/presentation/feature/blog/article/BlogArticlePage'
import { BlogArticleProvider } from '@/domain/provider/BlogArticleProvider'
import type { Metadata } from 'next'
import { toMetadata } from '@/app/pageMetadata'
import { UrlProvider } from '@/domain/provider/UrlProvider'
import blogHtml from '@/generated/blog-html.json'

interface Props {
  params: Promise<{ id: string }>
}

// Only the known articles exist; each is a static page (see `scripts/build-blog.ts`).
export const dynamicParams = false

export function generateStaticParams() {
  return BlogArticleProvider.articles.map((it) => ({ id: it.id }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params
  const article = BlogArticleProvider.getArticle(id)
  if (article === undefined) return {}
  const metadata = toMetadata({
    title: article.title,
    description: `${article.title}: an article by Luke Needham, published ${article.publishDate.format()}.`,
    path: UrlProvider.blogArticle(id),
  })
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', images: [article.image] },
  }
}

export default async function Page(props: Props) {
  const { id } = await props.params
  const article = BlogArticleProvider.getArticle(id)
  const contentHtml = (blogHtml as Record<string, string>)[id]
  if (article !== undefined && contentHtml === undefined) {
    throw new Error(
      `No generated HTML for article '${article.id}': is content/blog/${article.id}.md missing?`,
    )
  }
  return <BlogArticlePage articleId={id} contentHtml={contentHtml} />
}
