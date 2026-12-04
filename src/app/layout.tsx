import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { withBasePath } from '@/lib/site';
import './globals.css';

const plusJakarta = localFont({
  src: [
    {
      path: '../../public/fonts/plus-jakarta-sans.woff2',
      style: 'normal',
    },
    {
      path: '../../public/fonts/plus-jakarta-sans-ext.woff2',
      style: 'normal',
    },
  ],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [
    {
      path: '../../public/fonts/jetbrains-mono.woff2',
      style: 'normal',
    },
    {
      path: '../../public/fonts/jetbrains-mono-ext.woff2',
      style: 'normal',
    },
  ],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  'https://tusharbasak97.github.io/link-in-bio-website-dark/';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'Tushar Basak (@tusharbasak97) — Cybersecurity Analyst & Web Developer | Links',
    template: '%s | Tushar Basak',
  },
  description:
    'All official links for Tushar Basak (CyberBasak) — Cybersecurity Analyst & Web Developer. Portfolio, LinkedIn, GitHub, TryHackMe, Medium, Resume, WhatsApp, and live projects.',
  applicationName: 'Tushar Basak — Link in Bio',
  authors: [{ name: 'Tushar Basak', url: 'https://tusharbasak.vercel.app/' }],
  creator: 'Tushar Basak',
  publisher: 'Tushar Basak',
  category: 'technology',
  keywords: [
    'Tushar Basak',
    'CyberBasak',
    'tusharbasak97',
    'Cybersecurity Analyst',
    'Web Developer',
    'SOC Analyst',
    'Penetration Tester',
    'PassG',
    'TodoPomo',
    'BVDB',
    'Link in Bio',
  ],
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    apple: withBasePath('/apple-icon.png'),
  },
  manifest: withBasePath('/manifest.webmanifest'),
  other: {
    'msapplication-config': withBasePath('/browserconfig.xml'),
  },
  openGraph: {
    type: 'profile',
    firstName: 'Tushar',
    lastName: 'Basak',
    username: 'tusharbasak97',
    title: 'Tushar Basak — Cybersecurity Analyst & Web Developer | All Links',
    description:
      'Connect with Tushar Basak across LinkedIn, GitHub, TryHackMe, Medium, WhatsApp, Resume, and live security & web development projects.',
    url: siteUrl,
    siteName: 'Tushar Basak — Link in Bio',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Tushar Basak (@tusharbasak97) — Cybersecurity Analyst & Web Developer',
    description:
      'Portfolio, LinkedIn, GitHub, TryHackMe, Medium, Resume, and live web & security projects by Tushar Basak.',
    creator: '@tusharbasak97',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090b10',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      data-theme-preset="aurora"
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="author" href={withBasePath('/humans.txt')} />
      </head>
      <body className="antialiased selection:bg-(--accent-primary) selection:text-(--on-accent)">
        {children}
      </body>
    </html>
  );
}
