import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const inter = localFont({
  src: [
    { path: '../public/fonts/Light.otf',    weight: '300', style: 'normal' },
    { path: '../public/fonts/Regular.otf',  weight: '400', style: 'normal' },
    { path: '../public/fonts/Medium.otf',   weight: '500', style: 'normal' },
    { path: '../public/fonts/SemiBold.otf', weight: '600', style: 'normal' },
    { path: '../public/fonts/Bold.otf',     weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TreeSyt — Farmer Support',
  description: 'Farmer support management tool by TreeSyt',
  generator: 'v0.app',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
