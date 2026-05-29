import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tayyab Hussain Shah | Full-Stack Software Engineer',
  description: 'Professional portfolio of Tayyab Hussain Shah - Software Engineer specializing in Full-Stack Development, Cloud, DevOps, AI/LLM Systems, and Cybersecurity Solutions. 4+ years of experience building scalable software solutions.',
  keywords: 'Software Engineer, Full-Stack Developer, Cloud Architect, DevOps, AI/LLM, Cybersecurity, React, Next.js, Node.js, Python, Django, Flutter',
  authors: [{ name: 'Tayyab Hussain Shah' }],
  openGraph: {
    title: 'Tayyab Hussain Shah | Software Engineer',
    description: 'Full-Stack Software Engineer specializing in Cloud, DevOps, AI/LLM Systems',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tayyab Hussain Shah | Software Engineer',
    description: 'Full-Stack Software Engineer specializing in Cloud, DevOps, AI/LLM Systems',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}