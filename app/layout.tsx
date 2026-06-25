import { Analytics } from '@vercel/analytics/next'
import { SplashScreen } from '@/components/splash-screen'
import { ThemeProvider } from '@/components/theme-provider'
import type { Metadata } from 'next'
import './globals.css'
import { BottomNav } from '@/components/bottom-nav'

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://komiku.pro'
const SITE_NAME = 'KOMIKU'
const TITLE = 'KOMIKU - Baca komik Online Manhwa, Manga, Manhua Gratis, tanpa Iklan'
const DESCRIPTION = 'Komiku Pro merupakan situs web Asli penerus situs baca komik online Komiku yang pertama kali dikenal melalui domain komiku.com sejak sekitar tahun 2018, menyediakan koleksi manga, manhwa, dan manhua lengkap yang dapat dibaca gratis dengan pembaruan chapter setiap hari.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'baca komik online', 'baca manga', 'baca manhwa', 'baca manhua',
    'komik gratis', 'manga bahasa indonesia', 'manhwa indonesia',
    'komiku', 'komiku pro', 'komiku.pro', 'komik online', 'manga indo',
    'baca manga gratis', 'baca manhwa gratis', 'baca manhua gratis',
    'baca komik', 'komiku plus', 'komikid', 'komik indo', 'shinigami', 'komikcast', 'webtoon',
    'baca one piece', 'baca solo leveling', 'baca naruto', 'baca bleach',
    'manhwaindo', 'westmanga', 'mangaindo', 'bacamanga', 'kiryuu', 'mangaku', 'komikhid',
    'baca komik sub indo', 'komik online gratis tanpa iklan',
    'manga terbaru', 'manhwa terbaru', 'chapter terbaru',
    'komik action', 'komik romance', 'komik fantasy',
    'situs baca komik gratis tanpa iklan', 'manga update setiap hari',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/logo.jpg', width: 512, height: 512, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/logo.jpg'],
  },
  verification: {
    google: "5ac244b252c05de1",
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png',  sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)'  },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="bg-background">
      <head>
        {/* Anti-flash: terapkan theme sebelum render agar tidak kedip */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try {
              var t = localStorage.getItem('komiku-theme');
              if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              if (t === 'dark') document.documentElement.classList.add('dark');
            } catch(e){}
          })();
        `}} />
      </head>
      <body className="font-sans antialiased pb-16 md:pb-0">
        <ThemeProvider>
          <SplashScreen />
          {children}
          <BottomNav />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}