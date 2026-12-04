import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background:
            'radial-gradient(circle at 18% 18%, rgba(31, 232, 216, 0.28), transparent 55%), radial-gradient(circle at 82% 75%, rgba(157, 92, 255, 0.28), transparent 58%), #090b10',
          color: '#f4f7fb',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #1fe8d8, #9d5cff)',
              color: '#090b10',
              fontSize: '22px',
              fontWeight: 800,
            }}
          >
            TB
          </div>
          <span style={{ fontSize: '24px', color: '#9fb0c8' }}>
            @tusharbasak97 · CyberBasak
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
            }}
          >
            Tushar Basak
          </div>
          <div
            style={{
              fontSize: '34px',
              fontWeight: 600,
              color: '#1fe8d8',
            }}
          >
            Cybersecurity Analyst &amp; Web Developer
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#b8c4d9',
              maxWidth: '880px',
              lineHeight: 1.4,
            }}
          >
            All official links in one place — Portfolio, LinkedIn, GitHub,
            TryHackMe, Medium, Resume, WhatsApp &amp; live security &amp; web
            projects.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            fontSize: '20px',
            color: '#3ef29c',
          }}
        >
          <span>tusharbasak.vercel.app</span>
          <span style={{ color: '#475569' }}>·</span>
          <span>linkedin.com/in/tusharbasak97</span>
          <span style={{ color: '#475569' }}>·</span>
          <span>github.com/tusharbasak97</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
