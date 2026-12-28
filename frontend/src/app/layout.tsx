import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { ThemeProvider } from '@/lib/theme';

export const metadata: Metadata = {
  title: {
    default: 'Tops Bound Elevation Tutors',
    template: '%s | Tops Bound Elevation Tutors',
  },
  description: 'Tops Bound Elevation Tutors provides structured teaching, examination preparation, CBT practice and digital learning resources to help students achieve their academic goals.',
  keywords: ['education', 'JAMB', 'Post-UTME', 'WAEC', 'NECO', 'tutorial', 'Nigeria', 'admission', 'TOPSBOUND'],
  authors: [{ name: 'Tops Bound Elevation Tutors' }],
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Tops Bound Elevation Tutors',
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Tops Bound Elevation Tutors',
    title: 'Tops Bound Elevation Tutors',
    description: 'Learning with direction. Progress with purpose.',
  },
};

export const viewport = {
  themeColor: '#12345a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="font-sans">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthProvider>
        <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
        <Script src="/app.js" defer />
      </body>
    </html>
  );
}
