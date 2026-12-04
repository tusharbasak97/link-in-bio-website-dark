'use client';

import React, { useRef } from 'react';
import { ArrowUpRight, Film, X } from 'lucide-react';
import { PortfolioProjectItem } from '@/lib/types';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import { useDialogModal } from './useDialogModal';

interface MediaPreviewDialogProps {
  project: PortfolioProjectItem | null;
  onClose: () => void;
}

export function MediaPreviewDialog({
  project,
  onClose,
}: MediaPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { handleNativeClose } = useDialogModal(
    dialogRef,
    Boolean(project),
    onClose
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="media-dialog-title"
      onClose={handleNativeClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="studio-dialog"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Film
            className="size-5 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <h1 id="media-dialog-title" className="font-heading text-lg font-bold">
            {project?.title ?? 'Project Preview'}
          </h1>
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Close project preview"
          className="rounded-full bg-white/10 p-2 text-[var(--ink-secondary)] transition hover:bg-white/15 hover:text-[var(--ink-primary)]"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      {project && (
        <div className="space-y-4 p-6">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
            <video
              key={project.id}
              controls
              playsInline
              preload="metadata"
              poster={project.posterUrl}
              width={1280}
              height={720}
              className="aspect-video w-full object-cover"
            >
              <source src={project.videoUrl} type="video/webm" />
            </video>
          </div>

          <div className="space-y-1">
            <span className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              {project.category}
            </span>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface touch-target inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
              >
                <GitHubIcon className="size-3.5" />
                <span>Source Code</span>
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent-gradient touch-target inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[var(--on-accent)]"
            >
              <span>Open Live Site</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
