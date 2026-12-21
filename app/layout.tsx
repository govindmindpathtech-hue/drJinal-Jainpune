import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.drjainshealthclinic.in'),
  title: "Dr. Jain's Family Health Center | Family Physician in Baner, Pune",
  description: 'Consult Dr. Jinal Jain (MBBS, DNB Family Medicine) at Dr. Jain\'s Family Health Center, Baner, Pune for diabetes, family, acute & chronic care. Call +91 74105 92065.',
  keywords: ['family physician in Baner Pune', 'family doctor Pashan Pune', 'diabetes doctor Sus Road', 'geriatric care Balewadi', 'Pancard Club Road physician'],
  alternates: { canonical: 'https://www.drjainshealthclinic.in/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.drjainshealthclinic.in/',
    siteName: "Dr. Jain's Family Health Center",
    title: "Dr. Jain's Family Health Center | Family Physician in Baner, Pune",
    description: 'Consult Dr. Jinal Jain (MBBS, DNB Family Medicine) at Dr. Jain\'s Family Health Center, Baner, Pune for diabetes, family, acute & chronic care. Call +91 74105 92065.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Dr. Jain's Family Health Center | Family Physician in Baner, Pune",
    description: 'Consult Dr. Jinal Jain (MBBS, DNB Family Medicine) in Baner, Pune for family, diabetes, acute and chronic care.',
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fff9f3',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN">
    <body>
      {children}
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </body>
  </html>
}
