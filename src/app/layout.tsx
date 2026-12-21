import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SiteProvider } from '@/domain/provider/SiteProvider'
import { Providers } from '@/app/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SiteProvider.url),
  title: { default: SiteProvider.name, template: `%s | ${SiteProvider.name}` },
  description: SiteProvider.description,
  openGraph: { siteName: SiteProvider.name, type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
