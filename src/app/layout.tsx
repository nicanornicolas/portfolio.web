import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import { ThemeProvider } from './providers'

// Initialize the Inter font with specific subsets and weights
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

// Define metadata for the entire site
export const metadata: Metadata = {
  title: {
    default: 'Nicanor Nicolas | Portfolio',
    template: '%s | Nicanor Nicolas'
  },
  description: 'Nicanor Nicolas, Backend & Network Systems Engineer and Google Cloud Professional Cloud Architect. Production ISP billing, property-tech SaaS, payments, cloud infrastructure and applied AI.',
  metadataBase: new URL(process.env.VERCEL_URL 
    ? `https://${process.env.VERCEL_URL}` 
    : 'https://nicanor-nicolas.vercel.app'),
  keywords: ['backend engineer', 'network systems', 'payments', 'M-Pesa', 'Spring Boot', 'Next.js', 'Google Cloud', 'Terraform', 'AI', 'Kenya'],
  authors: [{ name: 'Nicanor Nicolas' }],
  creator: 'Nicanor Nicolas',
  publisher: 'Nicanor Nicolas',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Nicanor Nicolas | Professional Portfolio',
    description: 'Nicanor Nicolas, Backend & Network Systems Engineer and Google Cloud Professional Cloud Architect. Production ISP billing, property-tech SaaS, payments, cloud infrastructure and applied AI.',
    siteName: 'Nicanor Nicolas Portfolio',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nicanor Nicolas - Professional Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nicanor Nicolas | Professional Portfolio',
    description: 'Nicanor Nicolas, Backend & Network Systems Engineer and Google Cloud Professional Cloud Architect. Production ISP billing, property-tech SaaS, payments, cloud infrastructure and applied AI.',
    creator: '@Nik_aNo',
    images: ['/images/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.8/css/line.css" />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
} 