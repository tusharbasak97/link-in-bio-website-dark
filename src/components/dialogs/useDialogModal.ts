'use client';

import { useCallback, useEffect } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';

export function useDialogModal(
  dialogRef: React.RefObject<HTMLDialogElement | null>,
  open: boolean,
  onClose: () => void
) {
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      pauseScroll();
    } else {
      if (dialog.open) {
        dialog.close();
      }
      resumeScroll();
    }
  }, [dialogRef, open, pauseScroll, resumeScroll]);

  // Fallback light-dismiss for browsers without native dialog closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [dialogRef]);

  const handleNativeClose = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    resumeScroll();
    onClose();
  }, [dialogRef, resumeScroll, onClose]);

  return { handleNativeClose };
}
