import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AyeAyeSkipper Boats — Buy & Sell Boats',
  description: 'Browse verified boat listings with detailed specs. Buy and sell boats with confidence.',
  openGraph: {
    title: 'AyeAyeSkipper Boats',
    description: 'Buy and sell boats with verified specs.',
    type: 'website',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
