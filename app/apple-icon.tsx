import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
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
          background: '#f0ede5',
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '8px solid #bd542e',
            color: '#bd542e',
            fontSize: 58,
            fontWeight: 700,
            fontFamily: 'Arial',
            lineHeight: 1,
          }}
        >
          K
        </div>
      </div>
    ),
    size,
  );
}
