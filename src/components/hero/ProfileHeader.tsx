'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  FileText,
  Globe,
  Mail,
  MapPin,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { ProfileData, ThemePreset, ThemePresetId } from '@/lib/types';
import { THEME_LIST } from '@/lib/themes';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { HeroCanvasWrapper } from '@/components/canvas/HeroCanvasWrapper';
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '@/components/ui/BrandIcons';

interface ProfileHeaderProps {
  profile: ProfileData;
  theme: ThemePreset;
  onSelectTheme: (id: ThemePresetId) => void;
  onOpenQrDialog: () => void;
  prefersReducedMotion: boolean;
}

export function ProfileHeader({
  profile,
  theme,
  onSelectTheme,
  onOpenQrDialog,
  prefersReducedMotion,
}: ProfileHeaderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <header className="relative mx-auto w-full max-w-[1320px] px-4 pt-5 sm:px-6 lg:px-10 lg:pt-8">
      {/* Top Utility Navigation */}
      <nav
        aria-label="Primary profile navigation"
        className="glass-surface relative z-20 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <div className="flex items-center gap-3">
          <span className="bg-accent-gradient inline-flex size-8 items-center justify-center rounded-xl text-xs font-extrabold text-[var(--on-accent)] shadow-sm">
            TB
          </span>
          <div className="flex flex-col">
            <span className="font-code text-xs font-semibold tracking-tight text-[var(--ink-primary)]">
              {profile.handle}
            </span>
            <span className="text-[11px] text-[var(--ink-muted)]">
              {profile.alternateName} · Official Links
            </span>
          </div>
        </div>

        <ul
          role="list"
          className="hidden items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] md:flex"
        >
          <li>
            <a
              href="#connect-links"
              className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-[var(--ink-primary)]"
            >
              All Links
            </a>
          </li>
          <li>
            <a
              href="#portfolio-projects"
              className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-[var(--ink-primary)]"
            >
              Portfolio Projects
            </a>
          </li>
        </ul>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Color palette presets"
            className="flex items-center gap-1.5 rounded-full bg-[var(--surface-inset)] px-2.5 py-1.5 ring-1 ring-white/10"
          >
            {THEME_LIST.map((preset) => {
              const active = preset.id === theme.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectTheme(preset.id)}
                  aria-label={`Switch theme to ${preset.name}`}
                  aria-pressed={active}
                  className={`relative size-6 rounded-full transition-transform focus-visible:outline-offset-2 ${
                    active
                      ? 'scale-110 ring-2 ring-white'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ background: preset.swatchGradient }}
                />
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main 3D Glassmorphic Profile Card */}
      <section className="glass-surface-strong relative overflow-hidden rounded-[2rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <HeroCanvasWrapper
          theme={theme}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090c14]/92 via-[#090c14]/72 to-transparent lg:via-[#090c14]/50"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
          <div className="flex flex-col items-start gap-5">
            {/* Avatar + Status */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <motion.div
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.05, rotate: -2 }
                }
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="relative shrink-0"
              >
                <div
                  aria-hidden="true"
                  className="bg-accent-gradient absolute -inset-1 rounded-full opacity-80 blur-sm"
                />
                {!imgFailed ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.name} — ${profile.jobTitle}`}
                    width={104}
                    height={104}
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    className="relative size-22 rounded-full border-2 border-white/25 bg-[#0e1320] object-cover object-top shadow-xl sm:size-26"
                  />
                ) : (
                  <div
                    aria-label={`${profile.name} monogram`}
                    className="bg-accent-gradient relative flex size-22 items-center justify-center rounded-full border-2 border-white/25 text-2xl font-extrabold text-[var(--on-accent)] shadow-xl sm:size-26"
                  >
                    TB
                  </div>
                )}
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 end-1 size-4 rounded-full border-2 border-[#0c101a] bg-[var(--accent-tertiary)]"
                />
              </motion.div>

              <div className="flex flex-col gap-2">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--surface-inset)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] ring-1 ring-white/15">
                  <ShieldCheck
                    className="size-3.5 text-[var(--accent-tertiary)]"
                    aria-hidden="true"
                  />
                  <span>{profile.tagline}</span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="size-3.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    {profile.location}
                  </span>
                  {profile.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="font-code rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)] ring-1 ring-white/10"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Name, Profession & Bio */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-hero-fluid font-extrabold text-[var(--ink-primary)]">
                  {profile.name}
                </h1>
                <BadgeCheck
                  aria-label="Verified Portfolio"
                  className="size-7 text-[var(--accent-primary)] sm:size-8"
                />
              </div>

              <p className="font-heading text-accent-gradient text-lg font-bold sm:text-xl">
                {profile.jobTitle}
              </p>

              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {profile.bio}
              </p>
            </div>

            {/* Primary Direct Link CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
              <MagneticButton
                as="a"
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent-gradient touch-target inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[var(--on-accent)] shadow-lg shadow-black/40 transition-shadow hover:shadow-xl"
              >
                <Globe className="size-4" aria-hidden="true" />
                <span>Full Portfolio</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile.linkedinUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
              >
                <LinkedInIcon className="size-4 text-[var(--accent-primary)]" />
                <span>LinkedIn</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile.githubUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
              >
                <GitHubIcon className="size-4 text-[var(--ink-primary)]" />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)]"
              >
                <WhatsAppIcon className="size-4 text-[var(--accent-tertiary)]" />
                <span>WhatsApp</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenQrDialog}
                className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              >
                <QrCode className="size-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>QR</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Quick-Access Contact & Resume Card */}
          <div className="flex flex-col gap-3 self-end lg:items-end">
            <div className="glass-surface w-full max-w-xs space-y-3 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Direct Access
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-tertiary)]/15 px-2.5 py-0.5 font-code text-[11px] font-semibold text-[var(--accent-tertiary)]">
                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                  Open to Work
                </span>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl bg-[var(--surface-inset)] p-3 text-xs text-[var(--ink-primary)] ring-1 ring-white/10 transition hover:ring-white/25"
              >
                <Mail
                  className="size-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span className="truncate font-code">{profile.email}</span>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-inset)] p-3 text-xs font-semibold text-[var(--ink-primary)] ring-1 ring-white/10 transition hover:ring-white/25"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText
                    className="size-4 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                  <span>Download Resume (PDF)</span>
                </span>
                <ArrowUpRight className="size-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
