import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://drjainshealthclinic.in'),
  title: 'Dr Jain’s Family Health Center | Family Physician in Baner, Pune',
  description: 'Visit Dr Jain’s Family Health Center in Baner, Pune for family medicine, diabetes care and comprehensive healthcare consultation.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://drjainshealthclinic.in/',
    siteName: "Dr Jain's Family Health Center",
    title: 'Dr Jain’s Family Health Center | Family Physician in Baner, Pune',
    description: 'Family medicine, diabetes care and comprehensive healthcare consultation in Baner, Pune.',
  },
  twitter: { card: 'summary_large_image', title: 'Dr Jain’s Family Health Center | Family Physician in Baner, Pune', description: 'Family medicine and healthcare consultation in Baner, Pune.' },
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5faff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
