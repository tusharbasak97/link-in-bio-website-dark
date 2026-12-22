'use client';

import { useId, useMemo } from 'react';
import QRCode from 'qrcode';

interface QrSvgProps {
  value: string;
  size?: number;
  label?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export function QrSvg({
  value,
  size = 180,
  label = 'QR Code',
  primaryColor = '#1fe8d8',
  secondaryColor = '#9d5cff',
}: QrSvgProps) {
  const gradientId = useId();

  const matrix = useMemo(() => {
    try {
      const qr = QRCode.create(
        value || 'https://tusharbasak97.github.io/link-in-bio-website-dark/',
        {
        errorCorrectionLevel: 'M',
      });
      const count = qr.modules.size;
      const cells: { x: number; y: number; finder: boolean }[] = [];
      for (let row = 0; row < count; row += 1) {
        for (let col = 0; col < count; col += 1) {
          if (qr.modules.get(row, col)) {
            const inTopLeft = row < 7 && col < 7;
            const inTopRight = row < 7 && col >= count - 7;
            const inBottomLeft = row >= count - 7 && col < 7;
            cells.push({
              x: col,
              y: row,
              finder: inTopLeft || inTopRight || inBottomLeft,
            });
          }
        }
      }
      return { count, cells };
    } catch {
      return { count: 21, cells: [] };
    }
  }, [value]);

  const quietZone = 2;
  const viewBoxSize = matrix.count + quietZone * 2;

  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      className="block rounded-2xl bg-[#090c14] p-2 shadow-inner ring-1 ring-white/15"
    >
      <title>{label}</title>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>
      </defs>
      <rect
        x={0}
        y={0}
        width={viewBoxSize}
        height={viewBoxSize}
        rx={1.5}
        fill="#0b0f19"
      />
      {matrix.cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + quietZone + 0.06}
          y={cell.y + quietZone + 0.06}
          width={0.88}
          height={0.88}
          rx={cell.finder ? 0.16 : 0.34}
          fill={cell.finder ? '#f4f7fb' : `url(#${gradientId})`}
        />
      ))}
    </svg>
  );
}
