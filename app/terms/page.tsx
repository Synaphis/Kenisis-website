import Link from 'next/link';
import { LegalPageFrame } from '../../components/LegalPageFrame';

export const metadata = {
  title: 'Terms | Kinesis',
  description: 'Terms for using the Kinesis website.',
};

export default function TermsPage() {
  return <LegalPageFrame index="02" title="Terms" intro="The basics for using the Kinesis website.">
    <section>
      <h2>About this site</h2>
      <p>Kinesis is an unincorporated project operating across Delaware, USA and Pakistan. This website shares information about training infrastructure for humanoid robots. It is not a product purchase, service agreement, or public enrollment for early access.</p>
    </section>
    <section>
      <h2>Using the site</h2>
      <p>You may browse and link to the public pages for lawful purposes. Do not interfere with the site, attempt to gain unauthorized access, or use it to distribute harmful code or unlawful material.</p>
    </section>
    <section>
      <h2>Content and availability</h2>
      <p>Site copy, drawings, and other materials are provided for general information. Project descriptions and plans may change. The site is provided as available, without a promise that it will be uninterrupted, error-free, or suitable for a particular purpose.</p>
      <p>Nothing on this site grants a license to reproduce its materials or use Kinesis branding. Ask for permission before reusing them, except where applicable law allows otherwise.</p>
    </section>
    <section>
      <h2>Changes</h2>
      <p>These terms may be updated as the project and website change. The version available on this page applies while you use the site.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>For questions about these terms, email <a href="mailto:info@kinesislaboratories.com">info@kinesislaboratories.com</a>. Kinesis operates from separate locations in Lahore, Pakistan and Delaware, USA. See the <Link href="/contact">Contact page</Link>.</p>
    </section>
    <p className="legal-note">These are general website terms for the current informational site. They do not select a governing law or describe terms for a future product or service.</p>
  </LegalPageFrame>;
}
