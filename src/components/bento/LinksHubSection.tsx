'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Globe,
  Mail,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  DirectLinkItem,
  LinkCategory,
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
  prefersReducedMotion: boolean;
  onPreviewProject: (project: PortfolioProjectItem) => void;
}

const CATEGORIES: { id: LinkCategory; label: string }[] = [
  { id: 'all', label: 'All Links (15)' },
  { id: 'social', label: 'Profiles & Contact' },
  { id: 'projects', label: 'Live Projects' },
  { id: 'credentials', label: 'Resume & Certs' },
];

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
  prefersReducedMotion,
  onPreviewProject,
}: LinksHubSectionProps) {
  const [activeCategory, setActiveCategory] = useState<LinkCategory>('all');

  const visibleDirectLinks = directLinks.filter((item) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'projects') return false;
    return item.category === activeCategory;
  });

  const showProjects =
    activeCategory === 'all' || activeCategory === 'projects';

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-12 px-4 py-4 sm:px-6 lg:px-10 lg:py-8">
      {/* Header + Filter Bar */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="font-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            All My Links in One Place
          </p>
          <h2 className="font-display text-h2-fluid font-bold text-[var(--ink-primary)]">
            Profiles, Contact &amp; Portfolio Drops
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter links by section"
          className="glass-surface flex w-fit flex-wrap items-center gap-1 rounded-full p-1"
        >
          {CATEGORIES.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? 'text-[var(--on-accent)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="links-category-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="bg-accent-gradient absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: Social Profiles, Contact & Credentials */}
      {visibleDirectLinks.length > 0 && (
        <section id="connect-links" aria-labelledby="connect-links-heading">
          <h3
            id="connect-links-heading"
            className="font-code mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]"
          >
            Connect · Social · Credentials ({visibleDirectLinks.length})
          </h3>

          <div className="links-subgrid">
            {visibleDirectLinks.map((item) => {
              const Icon = getLinkIcon(item.iconKey);
              const isExternal = item.url.startsWith('http');
              const isMail = item.url.startsWith('mailto:');

              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReducedMotion}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -4, scale: 1.008 }
                  }
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  style={
                    {
                      '--card-accent': item.accentOklch,
                    } as React.CSSProperties
                  }
                  className="bento-card glass-surface overflow-hidden p-5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full opacity-20 blur-2xl"
                    style={{ background: item.accentOklch }}
                  />

                  <header className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/15"
                      style={{
                        background: `color-mix(in oklab, ${item.accentOklch} 18%, oklch(0.14 0.02 260))`,
                        color: item.accentOklch,
                      }}
                    >
                      <Icon className="size-5" />
                    </span>

                    {item.badge && (
                      <span className="rounded-full bg-[var(--surface-inset)] px-2.5 py-1 font-code text-[11px] font-medium text-[var(--ink-secondary)] ring-1 ring-white/10">
                        {item.badge}
                      </span>
                    )}
                  </header>

                  <div className="bento-region-body space-y-1.5">
                    <h4 className="bento-card-title font-heading font-bold text-[var(--ink-primary)]">
                      <a
                        href={item.url}
                        target={isMail ? undefined : '_blank'}
                        rel={
                          isExternal
                            ? item.id.includes('linkedin') ||
                              item.id.includes('github') ||
                              item.id.includes('tryhackme') ||
                              item.id.includes('medium')
                              ? 'me noopener noreferrer'
                              : 'noopener noreferrer'
                            : isMail
                              ? undefined
                              : 'noopener noreferrer'
                        }
                        className="card-primary-link inline-flex items-center gap-1.5 text-inherit no-underline"
                      >
                        <span>{item.title}</span>
                      </a>
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>

                  <footer className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="truncate font-code text-xs text-[var(--ink-muted)]">
                      {item.displayUrl}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-[var(--ink-primary)]"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </footer>
                </motion.article>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2: Portfolio Projects Showcase */}
      {showProjects && (
        <section
          id="portfolio-projects"
          aria-labelledby="portfolio-projects-heading"
        >
          <h3
            id="portfolio-projects-heading"
            className="font-code mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]"
          >
            Portfolio Projects ({projects.length})
          </h3>

          <div className="links-subgrid">
            {projects.map((project) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4, scale: 1.008 }
                }
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                style={
                  {
                    '--card-accent': project.accentOklch,
                  } as React.CSSProperties
                }
                className="bento-card glass-surface overflow-hidden p-5 sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-10 -top-10 size-36 rounded-full opacity-20 blur-2xl"
                  style={{ background: project.accentOklch }}
                />

                <header className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 font-code text-[11px] font-semibold ring-1 ring-white/10"
                    style={{
                      background: `color-mix(in oklab, ${project.accentOklch} 16%, oklch(0.14 0.02 260))`,
                      color: project.accentOklch,
                    }}
                  >
                    {project.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => onPreviewProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-inset)] px-2.5 py-1 font-code text-[11px] font-medium text-[var(--ink-primary)] ring-1 ring-white/15 transition hover:bg-white/15"
                  >
                    <Play className="size-3 fill-current text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>
                      Demo
                      <span className="visually-hidden"> for {project.title}</span>
                    </span>
                  </button>
                </header>

                <div className="bento-region-body flex flex-col gap-3.5">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070a12]">
                    <img
                      src={project.posterUrl}
                      alt={`${project.title} preview screenshot`}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="aspect-video w-full object-cover object-top transition duration-300"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="bento-card-title font-heading font-bold text-[var(--ink-primary)]">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-primary-link inline-flex items-center gap-1.5 text-inherit no-underline"
                      >
                        <span>{project.title}</span>
                      </a>
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="truncate font-code text-xs text-[var(--ink-muted)]">
                    {project.liveLabel}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-code text-[11px] font-semibold text-[var(--ink-primary)] ring-1 ring-white/10 transition hover:bg-white/20"
                      >
                        <GitHubIcon className="size-3" />
                        <span>
                          Code
                          <span className="visually-hidden"> for {project.title}</span>
                        </span>
                      </a>
                    )}
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-[var(--ink-primary)]"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </footer>
              </motion.article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
