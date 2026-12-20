import Link from 'next/link';
import { LegalPageFrame } from '../../components/LegalPageFrame';

export const metadata = {
  title: 'Privacy | Kinesis',
  description: 'How the Kinesis website handles information.',
};

export default function PrivacyPage() {
  return <LegalPageFrame index="01" title="Privacy" intro="A clear account of the information this early-stage website handles.">
    <section>
      <h2>What this site collects</h2>
      <p>The current Kinesis website is informational. It has no account, newsletter, contact form, checkout, or early-access registration, and it does not ask you to submit personal details.</p>
      <p>The site does not currently use analytics or advertising tracking. The Early Access link leads to an announcement on this website; it does not submit information.</p>
    </section>
    <section>
      <h2>Technical requests</h2>
      <p>When a browser requests a website, the hosting and network services that deliver it may process ordinary connection data, such as an IP address, browser information, requested pages, and request times. This can be needed to serve and protect the site. Kinesis has not configured a separate analytics or advertising data collection system on this website.</p>
      <p>Any technical logs held by infrastructure providers are subject to their own retention and privacy practices. The hosting provider and its log-retention settings are not identified on this site.</p>
    </section>
    <section>
      <h2>Cookies and outside links</h2>
      <p>The current site does not set cookies for analytics or advertising. If you follow a link to another service in the future, that service’s privacy terms will apply to your activity there.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>For questions about this notice or the website’s information practices, email <a href="mailto:info@kinesislaboratories.com">info@kinesislaboratories.com</a>. Kinesis operates from separate locations in Lahore, Pakistan and Delaware, USA. See the <Link href="/contact">Contact page</Link>.</p>
    </section>
    <p className="legal-note">Kinesis is an unincorporated project. This page describes the current website and should be updated if data collection, hosting, analytics, or registration features change.</p>
  </LegalPageFrame>;
}
