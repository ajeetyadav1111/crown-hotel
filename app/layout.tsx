import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700', '900'],
  style: ['normal', 'italic'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'The Crown Business Hotel | Ashwini Banquet Hall',
  description: 'Luxurious AC Party Halls in Bhayandar. Capacity 50 to 500 guests. Weddings, Receptions, Conferences & more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${cormorant.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  )
}
