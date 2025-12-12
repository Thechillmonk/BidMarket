import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { CategoriesNavbar } from '@/components/categories-navbar'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthSessionProvider } from '@/components/session-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BidMarket - Buy & Sell with Auctions',
  description: 'A modern marketplace with auction features. Buy and sell items with real-time bidding.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthSessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <CategoriesNavbar />
            <main className="min-h-screen">
              {children}
            </main>
          </ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
