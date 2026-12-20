import type { Metadata, Viewport } from 'next';
import { AppProviders } from '../components/providers/AppProviders';
import { SiteFooter } from '../components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kinesislaboratories.com'),
  applicationName: 'Kinesis',
  title: 'Kinesis | Training Infrastructure for Humanoid Robots',
  description: 'Kinesis is building the training infrastructure that turns real-world activity into humanoid intelligence.',
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'Kinesis — Robots learn from the world.',
    description: 'Training infrastructure for humanoid robots.',
    type: 'website',
    images: ['/og.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kinesis — Robots learn from the world.',
    description: 'Training infrastructure for humanoid robots.',
    images: ['/og.svg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#f0ede5',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><AppProviders>{children}</AppProviders><SiteFooter/></body></html>;
}
