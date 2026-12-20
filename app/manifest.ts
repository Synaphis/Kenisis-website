import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kinesis | Training Infrastructure for Humanoid Robots',
    short_name: 'Kinesis',
    description: 'Training infrastructure that turns real-world activity into humanoid intelligence.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f0ede5',
    theme_color: '#f0ede5',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
