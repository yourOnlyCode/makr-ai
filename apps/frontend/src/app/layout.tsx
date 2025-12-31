import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const spaceGrotesk = localFont({
  src: '../../public/fonts/Space_Grotesk/SpaceGrotesk-VariableFont_wght.ttf',
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Makr AI - Intelligent Job Connections',
  description: 'AI-powered platform connecting job seekers with recruiters',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
