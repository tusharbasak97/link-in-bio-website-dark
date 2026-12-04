'use client';

import {
  type MouseEventHandler,
  type PointerEvent,
  type ReactNode,
  type RefObject,
  useRef,
  useState,
} from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: 'button' | 'a' | 'div';
  onClick?: MouseEventHandler<HTMLElement>;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  ariaPressed?: boolean;
  ariaExpanded?: boolean;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  ariaPressed,
  ariaExpanded,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 320, damping: 20, mass: 0.4 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const canMagnetize = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    );
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!ref.current || !canMagnetize() || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const resetPosition = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const sharedMotionProps = {
    ref: ref as RefObject<never>,
    style: { x, y },
    onPointerEnter: () => setHovered(true),
    onPointerMove: handlePointerMove,
    onPointerLeave: resetPosition,
    onBlur: resetPosition,
    ...(!disabled && { whileTap: { scale: 0.96 } }),
    transition: { type: 'spring' as const, stiffness: 420, damping: 26 },
    className: `${className} ${hovered ? 'will-change-transform' : ''}`,
    ...(onClick !== undefined && { onClick }),
    ...(ariaLabel !== undefined && { 'aria-label': ariaLabel }),
    ...(ariaPressed !== undefined && { 'aria-pressed': ariaPressed }),
    ...(ariaExpanded !== undefined && { 'aria-expanded': ariaExpanded }),
  };

  if (as === 'a') {
    return (
      <motion.a
        {...sharedMotionProps}
        {...(href !== undefined && { href })}
        {...(target !== undefined && { target })}
        {...(rel !== undefined && { rel })}
      >
        {children}
      </motion.a>
    );
  }

  if (as === 'div') {
    return <motion.div {...sharedMotionProps}>{children}</motion.div>;
  }

  return (
    <motion.button
      {...sharedMotionProps}
      type={type}
      {...(disabled !== undefined && { disabled })}
    >
      {children}
    </motion.button>
  );
}
