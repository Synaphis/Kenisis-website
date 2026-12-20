import type { Metadata } from 'next';
import { AppProviders } from '../components/providers/AppProviders';
import { SiteFooter } from '../components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kinesis | Training Infrastructure for Humanoid Robots',
  description: 'Kinesis is building the training infrastructure that turns real-world activity into humanoid intelligence.',
  openGraph: {
    title: 'Kinesis — Robots learn from the world.',
    description: 'Training infrastructure for humanoid robots.',
    type: 'website',
    images: ['/og.svg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><AppProviders>{children}</AppProviders><SiteFooter/></body></html>;
}
