import type { Metadata, Viewport } from 'next';
import {
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  'https://tusharbasak97.github.io/link-in-bio-website-dark/';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Tushar Basak (@tusharbasak97) — Cybersecurity Analyst & Web Developer | Links',
    template: '%s | Tushar Basak',
  },
  description:
    'All official links for Tushar Basak (CyberBasak) — Cybersecurity Analyst & Web Developer. Portfolio, LinkedIn, GitHub, TryHackMe, Medium, Resume, WhatsApp, PassG, TodoPomo, and live projects.',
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
    title: 'Tushar Basak (@tusharbasak97) — Cybersecurity Analyst & Web Developer',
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
      className={`${syne.variable} ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-theme-preset="aurora"
    >
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--on-accent)]">
        {children}
      </body>
    </html>
  );
}
