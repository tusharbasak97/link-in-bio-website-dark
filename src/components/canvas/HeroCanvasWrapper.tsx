'use client';

import React, { Component, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ThemePreset } from '@/lib/types';

const CyberThreatGlobeCanvas = dynamic(
  () => import('./CyberThreatGlobeCanvas'),
  {
    ssr: false,
    loading: () => null,
  }
);

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function HeroCanvasWrapper({
  theme,
  prefersReducedMotion,
}: {
  theme: ThemePreset;
  prefersReducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleVisibilityChange = () => {
      setIsTabActive(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const supportsContentVisibility =
      'contentVisibility' in document.documentElement.style;

    const handleContentVisibility = (event: Event) => {
      const cvEvent = event as Event & { skipped?: boolean };
      if (typeof cvEvent.skipped === 'boolean') {
        setIsVisible(!cvEvent.skipped);
      }
    };

    if (supportsContentVisibility) {
      el.addEventListener(
        'contentvisibilityautostatechange',
        handleContentVisibility
      );
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '180px' }
    );
    observer.observe(el);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (supportsContentVisibility) {
        el.removeEventListener(
          'contentvisibilityautostatechange',
          handleContentVisibility
        );
      }
      observer.disconnect();
    };
  }, []);

  const shouldAnimate = isVisible && isTabActive && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
      style={{ contentVisibility: 'auto' }}
    >
      {/* Instant CSS fallback aura for zero-CLS LCP before WebGL hydrates */}
      <div
        className="absolute -end-24 -top-24 size-[32rem] rounded-full opacity-35 blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${theme.primaryOklch}, ${theme.secondaryOklch} 55%, transparent 72%)`,
        }}
      />
      <WebGLErrorBoundary>
        <CyberThreatGlobeCanvas theme={theme} animate={shouldAnimate} />
      </WebGLErrorBoundary>
    </div>
  );
}
