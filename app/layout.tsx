import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Manrope } from 'next/font/google'
import './globals.css'

const displayFont = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-display', display: 'swap' })
const bodyFont = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://drjainshealthclinic.in'),
  title: "Dr. Jinal Jain | Family Physician in Baner, Pune",
  description: "Meet Dr. Jinal Jain, General and Family Physician at Dr. Jain's Family Health Center in Baner, Pune. Call or message to arrange an appointment.",
  keywords: ['family physician in Baner Pune', 'diabetes doctor Baner', 'geriatric care Pune', 'general physician Baner'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://drjainshealthclinic.in/',
    siteName: "Dr. Jain's Family Health Center",
    title: 'Dr. Jinal Jain | Family Physician in Baner, Pune',
    description: "Family medicine consultations at Dr. Jain's Family Health Center in Baner, Pune. Appointments by call or message.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Jinal Jain | Family Physician in Baner, Pune',
    description: "Family medicine consultations in Baner, Pune. Appointments by call or message.",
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
    <body className={`${displayFont.variable} ${bodyFont.variable}`}>
      {children}
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </body>
  </html>
}
