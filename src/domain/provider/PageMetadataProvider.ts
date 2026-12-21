import { UrlProvider } from '@/domain/provider/UrlProvider'

export interface PageMetadata {
  title: string
  description: string
  path: string
}

/** What search engines and link previews show for each page. */
export const PageMetadataProvider = {
  about: {
    title: 'About',
    description: 'About Luke Needham: who I am and what I do.',
    path: '/',
  },
  projects: {
    title: 'Projects',
    description: 'The apps and websites that Luke Needham has built.',
    path: UrlProvider.projects,
  },
  blog: {
    title: 'Blog',
    description: 'Articles by Luke Needham about building software.',
    path: UrlProvider.blog,
  },
  socials: {
    title: 'Socials',
    description: 'Where to find Luke Needham online.',
    path: UrlProvider.socials,
  },
} satisfies Record<string, PageMetadata>
