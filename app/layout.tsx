// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ALTA BARBERSTUDIO — Lumiar, Lisboa',
  description:
    'Uma experiência de barbearia premium no coração de Lisboa. Agende a sua marcação online.',
  openGraph: {
    title: 'ALTA BARBERSTUDIO',
    description: 'Elevamos o teu estilo. Barbearia premium em Lisboa.',
    siteName: 'ALTA BARBERSTUDIO',
    locale: 'pt_PT',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  )
}
