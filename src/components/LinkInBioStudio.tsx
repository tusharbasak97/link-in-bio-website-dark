'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import {
  DIRECT_LINKS,
  PORTFOLIO_PROJECTS,
  TUSHAR_PROFILE,
} from '@/lib/data';
import { THEME_PRESETS } from '@/lib/themes';
import { ThemePresetId } from '@/lib/types';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from '@/components/providers/SmoothScrollProvider';
import { HeroCanvasWrapper } from '@/components/canvas/HeroCanvasWrapper';
import { ProfileHeader } from '@/components/hero/ProfileHeader';
import { LinksHubSection } from '@/components/bento/LinksHubSection';
import { ShareQrDialog } from '@/components/dialogs/ShareQrDialog';

const THEME_STORAGE_KEY = 'tushar-bio-theme-v1';
const THEME_EVENT = 'tushar-theme-change';

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemePresetId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemePresetId | null;
    if (saved && THEME_PRESETS[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'aurora';
}

function getThemeServerSnapshot(): ThemePresetId {
  return 'aurora';
}

function LinkInBioContent() {
  const { prefersReducedMotion } = useSmoothScroll();

  const themeId = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.themePreset = themeId;
  }, [themeId]);

  const handleSelectTheme = useCallback((nextId: ThemePresetId) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextId);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      document.documentElement.dataset.themePreset = nextId;
    }
  }, []);

  const activeTheme = THEME_PRESETS[themeId];

  return (
    <div className="relative min-h-dvh w-full">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to links
      </a>

      {/* Full-Viewport 3D Cyber Threat Globe Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <HeroCanvasWrapper
          theme={activeTheme}
          prefersReducedMotion={prefersReducedMotion}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,11,16,0.38)_0%,rgba(9,11,16,0.82)_72%,rgba(9,11,16,0.94)_100%)]" />
      </div>

      {/* Centered Link-in-Bio Card */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex min-h-dvh w-full items-center justify-center px-0 py-0 sm:px-6 sm:py-10"
      >
        <div className="glass-surface-strong min-h-dvh w-full px-5 py-7 shadow-[0_24px_80px_oklch(0_0_0/0.62)] sm:min-h-0 sm:max-w-[540px] sm:rounded-[18px] sm:px-10 sm:py-9">
          <ProfileHeader
            profile={TUSHAR_PROFILE}
            theme={activeTheme}
            onSelectTheme={handleSelectTheme}
            onOpenQrDialog={() => setQrOpen(true)}
            prefersReducedMotion={prefersReducedMotion}
          />

          <LinksHubSection
            directLinks={DIRECT_LINKS}
            projects={PORTFOLIO_PROJECTS}
          />

          <footer className="mt-7 border-t border-white/10 pt-5 text-center">
            <p className="text-xs text-(--ink-muted)">
              © 2026{' '}
              <a
                href={TUSHAR_PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-(--ink-secondary) transition hover:text-(--ink-primary)"
              >
                {TUSHAR_PROFILE.name}
              </a>{' '}
              · {TUSHAR_PROFILE.location}
            </p>
          </footer>
        </div>
      </main>

      <ShareQrDialog
        open={qrOpen}
        url={TUSHAR_PROFILE.bioPageUrl}
        label={`${TUSHAR_PROFILE.name} Link in Bio`}
        theme={activeTheme}
        onClose={() => setQrOpen(false)}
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
