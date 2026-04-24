import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { GlobalProvider } from '@/components/providers/GlobalProvider'
import { getProperties, getInquiries, getContent } from '@/lib/data-service'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Choudhary Properties | Elite Real Estate',
  description: 'Find your perfect direction home. Premium properties curated for your success.',
  openGraph: {
    title: 'Choudhary Properties | Elite Real Estate',
    description: 'Find your perfect direction home. Premium properties curated for your success.',
    url: 'https://choudhary-properties-i9zb.vercel.app',
    siteName: 'Choudhary Properties',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Choudhary Properties',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Choudhary Properties | Elite Real Estate',
    description: 'Find your perfect direction home. Premium properties curated for your success.',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80'],
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const initialProperties = await getProperties();
  const initialInquiries = await getInquiries();
  const initialContent = await getContent();

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased text-text-primary bg-obsidian selection:bg-gold-primary selection:text-obsidian">
        <GlobalProvider initialProperties={initialProperties} initialInquiries={initialInquiries} initialContent={initialContent}>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </GlobalProvider>
      </body>
    </html>
  )
}
