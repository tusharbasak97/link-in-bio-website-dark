'use client';

import React from 'react';
import { ArrowUp, Globe, Mail, QrCode } from 'lucide-react';
import { DOCK_SOCIAL_LINKS } from '@/lib/data';
import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  TryHackMeIcon,
  WhatsAppIcon,
} from '@/components/ui/BrandIcons';
import { MagneticButton } from '@/components/ui/MagneticButton';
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
      aria-label="Floating quick social links"
      className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 flex justify-center px-2 sm:bottom-4 sm:px-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="glass-surface-strong pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full px-2 py-1.5 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1.5 sm:px-3.5 sm:py-2">
        <ul className="flex items-center gap-0.5 sm:gap-1.5" role="list">
          {DOCK_SOCIAL_LINKS.map((item) => {
            const Icon = getDockIcon(item.id);
            const isMail = item.url.startsWith('mailto:');
            return (
              <li key={item.id}>
                <MagneticButton
                  as="a"
                  href={item.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'me noopener noreferrer'}
                  ariaLabel={`${item.label} (${item.handle})`}
                  strength={0.34}
                  className="group relative flex size-9 items-center justify-center rounded-full bg-white/5 text-[var(--ink-secondary)] transition hover:bg-white/15 hover:text-[var(--ink-primary)] sm:size-11"
                >
                  <Icon className="size-4 sm:size-4.5" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 hidden rounded-full bg-[#090d16] px-2.5 py-1 font-code text-[11px] font-medium whitespace-nowrap text-[var(--ink-primary)] opacity-0 ring-1 ring-white/15 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
                  >
                    {item.label}
                  </span>
                </MagneticButton>
              </li>
            );
          })}
        </ul>

        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px shrink-0 bg-white/15 sm:mx-1 sm:h-6"
        />

        <MagneticButton
          onClick={onOpenQr}
          ariaLabel="Open Tushar Basak QR Code"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-[var(--accent-secondary)] transition hover:bg-white/15 sm:size-11"
        >
          <QrCode className="size-4 sm:size-4.5" aria-hidden="true" />
        </MagneticButton>

        <MagneticButton
          onClick={() => scrollTo(0)}
          ariaLabel="Scroll back to top"
          className="bg-accent-gradient flex size-9 shrink-0 items-center justify-center rounded-full text-[var(--on-accent)] shadow-md sm:size-11"
        >
          <ArrowUp className="size-4 sm:size-4.5" aria-hidden="true" />
        </MagneticButton>
      </div>
    </nav>
  );
}
