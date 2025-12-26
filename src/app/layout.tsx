import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'FoodLens | AI-Native Ingredient Co-Pilot',
  description: 'Understand what you\'re eating without the PhD. An AI-native experience for making sense of food ingredients.',
  keywords: ['food', 'ingredients', 'health', 'AI', 'nutrition', 'labels'],
  authors: [{ name: 'FoodLens Team' }],
  openGraph: {
    title: 'FoodLens | AI-Native Ingredient Co-Pilot',
    description: 'Understand what you\'re eating without the PhD',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
