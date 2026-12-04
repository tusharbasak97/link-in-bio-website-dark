import { LinkInBioStudio } from '@/components/LinkInBioStudio';
import {
  DIRECT_LINKS,
  PORTFOLIO_PROJECTS,
  TUSHAR_PROFILE,
} from '@/lib/data';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateCreated: '2025-08-29T00:00:00Z',
  dateModified: '2026-12-04T00:00:00Z',
  mainEntity: {
    '@type': 'Person',
    name: TUSHAR_PROFILE.name,
    alternateName: TUSHAR_PROFILE.alternateName,
    jobTitle: TUSHAR_PROFILE.jobTitle,
    description: TUSHAR_PROFILE.bio,
    url: TUSHAR_PROFILE.portfolioUrl,
    email: `mailto:${TUSHAR_PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      addressRegion: 'India',
    },
    knowsAbout: [
      'Cybersecurity Analysis',
      'SOC Operations',
      'Penetration Testing',
      'Vulnerability Management',
      'Network Security',
      'Python',
      'Bash',
      'React',
      'Next.js',
      'TypeScript',
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Master of Computer Applications (MCA)',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Manipal University Jaipur',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Cybersecurity Trainee',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Tata Strive | SAP India',
        },
      },
    ],
    sameAs: [
      'https://www.linkedin.com/in/tusharbasak97/',
      'https://github.com/tusharbasak97/',
      'https://tryhackme.com/p/tusharbasak97',
      'https://medium.com/@tusharbasak97/',
      TUSHAR_PROFILE.portfolioUrl,
      TUSHAR_PROFILE.bioPageUrl,
    ],
  },
  hasPart: {
    '@type': 'ItemList',
    name: 'Tushar Basak Links & Portfolio Projects',
    itemListElement: [
      ...DIRECT_LINKS.filter((l) => l.url.startsWith('http')).map(
        (link, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: link.title,
          description: link.subtitle,
          url: link.url,
        })
      ),
      ...PORTFOLIO_PROJECTS.map((proj, idx) => ({
        '@type': 'ListItem',
        position: DIRECT_LINKS.filter((l) => l.url.startsWith('http')).length + idx + 1,
        name: proj.title,
        description: proj.description,
        url: proj.liveUrl,
      })),
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <LinkInBioStudio />
    </>
  );
}
