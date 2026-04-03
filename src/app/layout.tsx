import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Sora } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nutriplan.app'),
  title: 'NutriPlan — Smarter Nutrition. Better Outcomes.',
  description: 'Build personalised meal plans in seconds, track client progress effortlessly, and grow your nutrition practice — all from one beautiful platform.',
  openGraph: {
    title: 'NutriPlan — Smarter Nutrition. Better Outcomes.',
    description: 'AI-powered nutrition planning for modern dietitians, nutritionists, and wellness coaches.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans text-navy bg-white leading-relaxed">
        {children}
      </body>
    </html>
  )
}
