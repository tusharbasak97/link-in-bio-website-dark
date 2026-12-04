'use client';

import {
  ArrowUpRight,
  FileText,
  Globe,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  DirectLinkItem,
  LinkIconKey,
  PortfolioProjectItem,
} from '@/lib/types';
import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  TryHackMeIcon,
  WhatsAppIcon,
} from '@/components/ui/BrandIcons';

interface LinksHubSectionProps {
  directLinks: DirectLinkItem[];
  projects: PortfolioProjectItem[];
}

function getLinkIcon(iconKey: LinkIconKey) {
  switch (iconKey) {
    case 'linkedin':
      return LinkedInIcon;
    case 'github':
      return GitHubIcon;
    case 'tryhackme':
      return TryHackMeIcon;
    case 'medium':
      return MediumIcon;
    case 'whatsapp':
      return WhatsAppIcon;
    case 'mail':
      return Mail;
    case 'file-text':
      return FileText;
    case 'shield':
      return ShieldCheck;
    default:
      return Globe;
  }
}

export function LinksHubSection({
  directLinks,
  projects,
}: LinksHubSectionProps) {
  return (
    <div className="mt-7 space-y-6">
      {/* Primary Vertical Link-in-Bio Stack */}
      <nav aria-label="Official profile links">
        <ul className="space-y-3">
          {directLinks.map((item, idx) => {
            const Icon = getLinkIcon(item.iconKey);
            const isExternal = item.url.startsWith('http');
            const isMail = item.url.startsWith('mailto:');
            const isPrimary = idx === 0;
            const relValue = isExternal
              ? item.id.includes('linkedin') ||
                item.id.includes('github') ||
                item.id.includes('tryhackme') ||
                item.id.includes('medium')
                ? 'me noopener noreferrer'
                : 'noopener noreferrer'
              : isMail
                ? undefined
                : 'noopener noreferrer';

            return (
              <li key={item.id}>
                <a
                  href={item.url}
                  {...(!isMail && { target: '_blank' })}
                  {...(relValue !== undefined && { rel: relValue })}
                  className={
                    isPrimary
                      ? 'bg-accent-gradient touch-target flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-bold text-(--on-accent) shadow-[0_10px_28px_oklch(0_0_0/0.35)] transition hover:-translate-y-0.5 hover:brightness-105'
                      : 'bio-link-pill touch-target flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-(--ink-primary)'
                  }
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className="inline-flex shrink-0 items-center justify-center"
                      {...(!isPrimary && { style: { color: item.accentOklch } })}
                    >
                      <Icon className="size-4.5" />
                    </span>
                    <span className="truncate">{item.title}</span>
                  </span>

                  <span
                    className={`flex shrink-0 items-center gap-1.5 font-code text-[11px] font-normal ${
                      isPrimary ? 'text-(--on-accent)/80' : 'text-(--ink-muted)'
                    }`}
                  >
                    <span className="hidden sm:inline">{item.displayUrl}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Compact Project Links Section */}
      {projects.length > 0 && (
        <div className="border-t border-white/10 pt-5">
          <p className="mb-3 text-center font-code text-[11px] font-medium uppercase tracking-[0.16em] text-(--ink-muted)">
            Live Builds
          </p>
          <ul role="list" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {projects.map((project) => {
              const shortTitle = project.title.split(' — ')[0];
              return (
                <li key={project.id}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bio-link-pill touch-target flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-(--ink-primary)"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accentOklch }}
                      />
                      <span className="truncate">{shortTitle}</span>
                    </span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-(--ink-muted)"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
