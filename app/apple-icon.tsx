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
        <svg width="104" height="104" viewBox="0 0 64 64" fill="none">
          <path d="M11 23V11h12M41 11h12v12M53 41v12H41M23 53H11V41" stroke="#bd542e" strokeWidth="4" strokeLinecap="square" />
          <path d="M23 41 41 23" stroke="#292721" strokeWidth="3.5" />
          <circle cx="23" cy="41" r="3.5" fill="#bd542e" />
          <circle cx="41" cy="23" r="3.5" fill="#bd542e" />
        </svg>
      </div>
    ),
    size,
  );
}
