import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Healthcare & Transportation Services Across Europe',
  description:
    'Professional healthcare support and transportation services across Europe. Government certified, 24/7 availability, over 400 dedicated employees.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
