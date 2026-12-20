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
        <p>For general inquiries, reach the Kinesis team by email.</p>
      </div>
    </section>
    <section>
      <h2>Contact</h2>
      <p><a href="mailto:info@kinesislaboratories.com">info@kinesislaboratories.com</a></p>
    </section>
    <section>
      <h2>Locations</h2>
      <p>Lahore, Pakistan</p>
      <p>Delaware, USA</p>
      <p className="legal-note">Kinesis is currently unincorporated. These are separate operating locations, not mailing addresses.</p>
    </section>
    <Link className="legal-cta" href="/#chapter-9">View Early Access status <span aria-hidden="true">↗</span></Link>
  </LegalPageFrame>;
}
