'use client';

import React, { useRef, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { ThemePreset } from '@/lib/types';
import { QrSvg } from '@/components/ui/QrSvg';
import { useDialogModal } from './useDialogModal';

interface ShareQrDialogProps {
  open: boolean;
  url: string;
  label: string;
  theme: ThemePreset;
  onClose: () => void;
}

export function ShareQrDialog({
  open,
  url,
  label,
  theme,
  onClose,
}: ShareQrDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const { handleNativeClose } = useDialogModal(dialogRef, open, onClose);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Ignore restricted clipboard
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    const svgEl = dialogRef.current?.querySelector('svg[role="img"]');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'link-in-bio-qr.svg';
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="qr-dialog-title"
      onClose={handleNativeClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="studio-dialog"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Share2 className="size-5 text-[var(--accent-primary)]" aria-hidden="true" />
          <h1 id="qr-dialog-title" className="font-heading text-lg font-bold">
            Share &amp; Scannable QR
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close share dialog"
          className="rounded-full bg-white/10 p-2 text-[var(--ink-secondary)] transition hover:bg-white/15 hover:text-[var(--ink-primary)]"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-5 p-6 text-center">
        <p className="text-sm text-[var(--ink-secondary)]">
          Scan with any mobile camera to open{' '}
          <strong className="text-[var(--ink-primary)]">{label}</strong>
        </p>

        <QrSvg
          value={url}
          size={210}
          label={`Scannable QR code for ${url}`}
          primaryColor={theme.threePrimaryHex}
          secondaryColor={theme.threeSecondaryHex}
        />

        <div className="flex w-full items-center justify-between gap-2 rounded-2xl bg-[var(--surface-inset)] px-4 py-3 ring-1 ring-white/10">
          <span className="truncate font-code text-xs text-[var(--ink-primary)]">
            {url}
          </span>
          <button
            type="button"
            autoFocus
            onClick={handleCopy}
            className="bg-accent-gradient shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--on-accent)]"
          >
            {copied ? (
              <span className="inline-flex items-center gap-1">
                <Check className="size-3.5" aria-hidden="true" /> Copied
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Copy className="size-3.5" aria-hidden="true" /> Copy
              </span>
            )}
          </button>
        </div>

        <div className="flex w-full justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>Download SVG QR</span>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="touch-target rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Done
          </button>
        </div>
      </div>
    </dialog>
  );
}
