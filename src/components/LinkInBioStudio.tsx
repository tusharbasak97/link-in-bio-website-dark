'use client';

import React, { useEffect, useState } from 'react';
import {
  DIRECT_LINKS,
  PORTFOLIO_PROJECTS,
  TUSHAR_PROFILE,
} from '@/lib/data';
import { THEME_PRESETS } from '@/lib/themes';
import { PortfolioProjectItem, ThemePresetId } from '@/lib/types';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from '@/components/providers/SmoothScrollProvider';
import { ProfileHeader } from '@/components/hero/ProfileHeader';
import { ScrollManifesto } from '@/components/hero/ScrollManifesto';
import { LinksHubSection } from '@/components/bento/LinksHubSection';
import { SocialDock } from '@/components/dock/SocialDock';
import { ShareQrDialog } from '@/components/dialogs/ShareQrDialog';
import { MediaPreviewDialog } from '@/components/dialogs/MediaPreviewDialog';

const THEME_STORAGE_KEY = 'tushar-bio-theme-v1';

function LinkInBioContent() {
  const { prefersReducedMotion } = useSmoothScroll();

  const [themeId, setThemeId] = useState<ThemePresetId>('aurora');
  const [qrOpen, setQrOpen] = useState(false);
  const [previewProject, setPreviewProject] =
    useState<PortfolioProjectItem | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as
        | ThemePresetId
        | null;
      if (savedTheme && THEME_PRESETS[savedTheme]) {
        setThemeId(savedTheme);
      }
    } catch {
      // Ignore storage restriction
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.themePreset = themeId;
    if (hydrated) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, themeId);
      } catch {
        // Ignore
      }
    }
  }, [themeId, hydrated]);

  const activeTheme = THEME_PRESETS[themeId];

  return (
    <div className="relative min-h-dvh">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <ProfileHeader
        profile={TUSHAR_PROFILE}
        theme={activeTheme}
        onSelectTheme={setThemeId}
        onOpenQrDialog={() => setQrOpen(true)}
        prefersReducedMotion={prefersReducedMotion}
      />

      <main id="main-content" tabIndex={-1}>
        <ScrollManifesto theme={activeTheme} />

        <LinksHubSection
          directLinks={DIRECT_LINKS}
          projects={PORTFOLIO_PROJECTS}
          prefersReducedMotion={prefersReducedMotion}
          onPreviewProject={setPreviewProject}
        />
      </main>

      <footer className="mx-auto max-w-[1320px] px-4 pb-28 pt-10 sm:px-6 lg:px-10">
        <div className="glass-surface flex flex-col items-center justify-between gap-3 rounded-2xl px-6 py-4 text-xs text-[var(--ink-muted)] sm:flex-row">
          <p>
            © 2026{' '}
            <a
              href={TUSHAR_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
            >
              {TUSHAR_PROFILE.name}
            </a>{' '}
            ({TUSHAR_PROFILE.alternateName}) · Cybersecurity Analyst &amp; Web
            Developer
          </p>
          <p className="font-code text-[11px] text-[var(--ink-secondary)]">
            {activeTheme.name} · All Links Hub
          </p>
        </div>
      </footer>

      <SocialDock onOpenQr={() => setQrOpen(true)} />

      <ShareQrDialog
        open={qrOpen}
        url={TUSHAR_PROFILE.portfolioUrl}
        label={`${TUSHAR_PROFILE.name} Portfolio`}
        theme={activeTheme}
        onClose={() => setQrOpen(false)}
      />

      <MediaPreviewDialog
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}

export function LinkInBioStudio() {
  return (
    <SmoothScrollProvider>
      <LinkInBioContent />
    </SmoothScrollProvider>
  );
}
