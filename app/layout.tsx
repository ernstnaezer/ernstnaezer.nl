import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const description =
  'Product and technology leader: platforms, developer experience and digital transformation. Also demoscene and photography.'

export const metadata: Metadata = {
  metadataBase: new URL('https://ernstnaezer.nl'),
  title: 'Ernst Naezer',
  description,
  openGraph: {
    title: 'Ernst Naezer',
    description,
    url: 'https://ernstnaezer.nl',
    images: ['/e-lvl-019.jpeg'],
    type: 'profile',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>{children}</body>
    </html>
  )
}
