import type { Metadata } from 'next'
import Script from 'next/script'
import '@/styles/globals.css'
import { ThemeProvider }  from '@/hooks/useTheme'
import { ToastProvider }  from '@/components/ui/Toast'
import ClientShell        from '@/components/layout/ClientShell'

export const metadata: Metadata = {
  title:       { default: 'SCSI Academy — Engineering Balanced Giants', template: '%s | SCSI Academy' },
  description: 'Student Counseling Services International. Mindset Engineering & Strategic Counseling for the next generation of leaders.',
  keywords:    ['SCSI Academy', 'mindset coaching Nigeria', 'student counseling', 'Eze Tochukwu Precious', 'leadership mentorship'],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://scsi-academy.vercel.app'),
  openGraph: {
    title:       'SCSI Academy — Engineering Balanced Giants',
    description: 'Mindset Engineering & Strategic Counseling for the next generation of leaders.',
    siteName: 'SCSI Academy', locale: 'en_NG', type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'SCSI Academy' },
  robots:  { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        {/* Paystack inline.js — loaded globally so it's available on ALL pages */}
        <Script
          src="https://js.paystack.co/v1/inline.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <ClientShell>{children}</ClientShell>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
