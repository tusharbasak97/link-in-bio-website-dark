'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { QrCode } from 'lucide-react';
import { ProfileData, ThemePreset, ThemePresetId } from '@/lib/types';
import { THEME_LIST } from '@/lib/themes';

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
    <header className="text-center">
      {/* Compact Top Utility Row (Handle + Accent Swatches + Share QR) */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="font-code text-xs font-medium text-(--ink-muted)">
          {profile.handle}
        </span>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Color palette presets"
            className="flex items-center gap-1.5"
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
                  className={`size-4 rounded-full transition-transform ${
                    active
                      ? 'scale-115 ring-2 ring-white/90'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                  style={{ background: preset.swatchGradient }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenQrDialog}
            aria-label="Open share QR code"
            className="inline-flex size-8 items-center justify-center rounded-full border border-white/12 bg-white/4 text-(--ink-secondary) transition hover:border-white/30 hover:text-(--ink-primary)"
          >
            <QrCode className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Centered Avatar */}
      <div className="flex flex-col items-center">
        <motion.div
          {...(!prefersReducedMotion && { whileHover: { scale: 1.05 } })}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="relative mb-4"
        >
          {!imgFailed ? (
            <Image
              src={profile.avatarUrl}
              alt={`${profile.name} — ${profile.jobTitle}`}
              width={120}
              height={120}
              sizes="(max-width: 639px) 104px, 120px"
              preload
              onError={() => setImgFailed(true)}
              className="size-26 rounded-full border-2 border-white/18 bg-[#0d121d] object-cover object-top shadow-[0_0_0_4px_rgba(0,0,0,0.4),0_10px_28px_rgba(0,0,0,0.45)] sm:size-30"
            />
          ) : (
            <div
              aria-label={`${profile.name} monogram`}
              className="bg-accent-gradient flex size-26 items-center justify-center rounded-full text-2xl font-extrabold text-(--on-accent) shadow-[0_0_0_4px_rgba(0,0,0,0.4),0_10px_28px_rgba(0,0,0,0.45)] sm:size-30"
            >
              TB
            </div>
          )}
          <span
            aria-hidden="true"
            className="absolute right-1.5 bottom-1.5 size-3.5 rounded-full border-2 border-[#0d131d] bg-(--accent-tertiary)"
          />
        </motion.div>

        <h1 className="font-display text-2xl font-extrabold tracking-tight text-(--ink-primary) sm:text-[2rem]">
          {profile.name}
        </h1>

        <p className="mt-1.5 text-sm font-medium text-(--ink-secondary) sm:text-base">
          {profile.jobTitle}
        </p>

        <p className="mt-1.5 max-w-[44ch] text-xs italic text-(--ink-muted) sm:text-[13px]">
          {profile.alternateName} · {profile.tagline}
        </p>
      </div>
    </header>
  );
}
