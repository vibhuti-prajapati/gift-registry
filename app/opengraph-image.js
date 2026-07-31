import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'My Birthday Registry — you gift, i grin!';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FFF8EE',
        }}
      >
        <div style={{ fontSize: 40, color: '#9478E0', fontWeight: 600 }}>welcome to my</div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, color: '#F4657F', marginTop: 4 }}>
          BIRTHDAY
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, color: '#9478E0' }}>
          REGISTRY
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontSize: 32,
            color: '#7a5a1f',
            backgroundColor: '#F9D77E',
            padding: '10px 32px',
            borderRadius: 999,
          }}
        >
          you gift, i grin! 💗
        </div>
      </div>
    ),
    { ...size }
  );
}
