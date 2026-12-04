import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '38px',
          background: '#090b10',
          border: '4px solid #1fe8d8',
          color: '#1fe8d8',
          fontSize: '74px',
          fontWeight: 800,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        TB
      </div>
    ),
    { ...size }
  );
}
