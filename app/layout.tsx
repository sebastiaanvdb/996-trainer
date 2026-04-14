import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/ui/Nav'

export const metadata: Metadata = {
  title: '996 Trainer',
  description: 'Become a proficient hobby mechanic for your Porsche 996',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="blueprint-grid min-h-screen">
        <Nav />
        <main className="pt-14">
          {children}
        </main>
      </body>
    </html>
  )
}
