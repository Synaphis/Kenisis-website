import Link from 'next/link';
import { LegalPageFrame } from '../../components/LegalPageFrame';

export const metadata = {
  title: 'Contact | Kinesis',
  description: 'Contact information and operating territories for Kinesis.',
};

export default function ContactPage() {
  return <LegalPageFrame index="03" title="Contact" intro="Kinesis is building training infrastructure for humanoid robots.">
    <section className="contact-status">
      <span className="contact-status-light" aria-hidden="true"/>
      <div>
        <h2>Early access is in development</h2>
        <p>There is no public contact email or contact form yet. We’ll add a direct contact channel here when one is available.</p>
      </div>
    </section>
    <section>
      <h2>Operating territories</h2>
      <p>Delaware, USA<br/>Pakistan</p>
      <p className="legal-note">Kinesis is currently unincorporated. These are operating territories, not a mailing address.</p>
    </section>
    <Link className="legal-cta" href="/#chapter-9">View Early Access status <span aria-hidden="true">↗</span></Link>
  </LegalPageFrame>;
}
