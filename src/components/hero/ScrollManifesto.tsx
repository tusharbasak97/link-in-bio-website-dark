'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { ThemePreset } from '@/lib/types';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

const FULL_MANIFESTO =
  'Cybersecurity is not optional. I bridge defensive infrastructure and modern web engineering — building resilient apps, security tools, and interactive digital experiences.';

const HIGHLIGHT_WORDS = new Set([
  'cybersecurity',
  'defensive',
  'infrastructure',
  'resilient',
  'security',
]);

export function ScrollManifesto({ theme }: { theme: ThemePreset }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = textRef.current;
    const triggerEl = sectionRef.current;
    if (!el || !triggerEl) return;

    const split = new SplitType(el, {
      types: 'words,chars',
      tagName: 'span',
    });

    const isHighlightedChar = (charEl: HTMLElement) => {
      const wordEl = charEl.closest('.word');
      const wordText = wordEl?.textContent?.trim().toLowerCase() ?? '';
      return HIGHLIGHT_WORDS.has(wordText);
    };

    if (prefersReducedMotion) {
      split.chars?.forEach((charEl) => {
        charEl.style.opacity = '1';
        charEl.style.color = isHighlightedChar(charEl)
          ? theme.threePrimaryHex
          : '#f4f7fb';
      });
      return () => {
        split.revert();
      };
    }

    const ctx = gsap.context(() => {
      if (!split.chars || split.chars.length === 0) return;

      gsap.set(split.chars, {
        opacity: 0.28,
        color: '#73829e',
      });

      gsap.to(split.chars, {
        opacity: 1,
        color: (_index: number, target: HTMLElement) =>
          isHighlightedChar(target) ? theme.threePrimaryHex : '#f4f7fb',
        stagger: 0.03,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 90%',
          end: 'top 38%',
          scrub: 0.45,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [prefersReducedMotion, theme.threePrimaryHex]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="w-full border-b border-white/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20 2xl:px-24"
    >
      <h2 id="manifesto-heading" className="visually-hidden">
        Engineering Philosophy
      </h2>

      <p className="visually-hidden">{FULL_MANIFESTO}</p>

      <p
        ref={textRef}
        aria-hidden="true"
        className="font-display text-manifesto-fluid max-w-6xl font-bold tracking-tight text-(--ink-primary)"
      >
        {FULL_MANIFESTO}
      </p>
    </section>
  );
}
