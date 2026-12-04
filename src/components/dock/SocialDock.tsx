'use client';

import { ArrowUp, Globe, Mail, QrCode } from 'lucide-react';
import { DOCK_SOCIAL_LINKS } from '@/lib/data';
import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  TryHackMeIcon,
  WhatsAppIcon,
} from '@/components/ui/BrandIcons';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';

function getDockIcon(id: string) {
  switch (id) {
    case 'dock-linkedin':
      return LinkedInIcon;
    case 'dock-github':
      return GitHubIcon;
    case 'dock-tryhackme':
      return TryHackMeIcon;
    case 'dock-medium':
      return MediumIcon;
    case 'dock-whatsapp':
      return WhatsAppIcon;
    case 'dock-email':
      return Mail;
    default:
      return Globe;
  }
}

export function SocialDock({ onOpenQr }: { onOpenQr: () => void }) {
  const { scrollTo } = useSmoothScroll();

  return (
    <nav
      aria-label="Social and quick links"
      className="flex flex-wrap items-center gap-1.5"
    >
      <ul className="flex flex-wrap items-center gap-1.5" role="list">
        {DOCK_SOCIAL_LINKS.map((item) => {
          const Icon = getDockIcon(item.id);
          const isMail = item.url.startsWith('mailto:');
          return (
            <li key={item.id}>
              <a
                href={item.url}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'me noopener noreferrer'}
                aria-label={`${item.label} (${item.handle})`}
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-(--ink-secondary) transition hover:border-white/25 hover:text-(--ink-primary)"
              >
                <Icon className="size-4" />
              </a>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={onOpenQr}
        aria-label="Open Tushar Basak QR Code"
        className="flex size-9 items-center justify-center rounded-full border border-white/10 text-(--ink-secondary) transition hover:border-white/25 hover:text-(--ink-primary)"
      >
        <QrCode className="size-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => scrollTo(0)}
        aria-label="Scroll back to top"
        className="flex size-9 items-center justify-center rounded-full border border-white/10 text-(--ink-secondary) transition hover:border-white/25 hover:text-(--ink-primary)"
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
