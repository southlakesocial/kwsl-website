import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Keller Williams Southlake | Premier Real Estate Agency',
  description: 'Join the leading real estate team in Southlake. Discover exceptional service, cutting-edge tools, and unparalleled career opportunities.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <div className="relative min-h-screen">
          {/* Background gradient overlay */}
          <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black -z-10" />
          
          {/* Animated background circles */}
          <div className="fixed top-20 left-10 w-96 h-96 bg-kw-red/10 rounded-full blur-3xl -z-10 animate-pulse" />
          <div className="fixed bottom-20 right-10 w-96 h-96 bg-kw-red/5 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }} />
          
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}