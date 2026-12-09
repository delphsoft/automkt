import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'BYD Drivers Argentina',
  description:
    'Comprá tu BYD a través de quien ya maneja uno. Dueños-embajadores, reserva online y retiro en concesionaria oficial.',
  icons: {
    icon: '/brand/icon.svg',
    apple: '/brand/apple-touch.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navigation />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
