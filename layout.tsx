import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CookieBanner } from '@/components/cookie-banner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'DeepDollz - Premium AI Creator Platform',
    template: '%s | DeepDollz'
  },
  description: 'Discover exclusive AI models and creators. Premium content, custom scenes, and elite experiences.',
  keywords: ['AI models', 'creators', 'premium content', 'adult', 'exclusive'],
  authors: [{ name: 'DeepDollz' }],
  creator: 'DeepDollz',
  publisher: 'DeepDollz',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://deepdollz.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://deepdollz.com',
    title: 'DeepDollz - Premium AI Creator Platform',
    description: 'Discover exclusive AI models and creators. Premium content, custom scenes, and elite experiences.',
    siteName: 'DeepDollz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeepDollz - Premium AI Creator Platform',
    description: 'Discover exclusive AI models and creators. Premium content, custom scenes, and elite experiences.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <CookieBanner />
        </Providers>
      </body>
    </html>
  )
}