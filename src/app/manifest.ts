import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tushar Basak (@tusharbasak97) — Link in Bio',
    short_name: 'Tushar Basak',
    description:
      'Official links and portfolio projects for Tushar Basak (CyberBasak) — Cybersecurity Analyst & Web Developer.',
    start_url: '/',
    display: 'standalone',
    background_color: '#090b10',
    theme_color: '#090b10',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
