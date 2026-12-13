import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const description =
  'Ernst Naezer on leading technology teams, modernising IT and keeping essential services running. Also demoscene, tabletop games and photography.'

export const metadata: Metadata = {
  metadataBase: new URL('https://ernstnaezer.nl'),
  title: 'Ernst Naezer',
  description,
  openGraph: {
    title: 'Ernst Naezer',
    description,
    url: 'https://ernstnaezer.nl',
    siteName: 'Ernst Naezer',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>{children}</body>
    </html>
  )
}
