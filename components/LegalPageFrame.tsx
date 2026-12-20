import Link from 'next/link';

export function LegalPageFrame({
  index,
  title,
  intro,
  children,
}: {
  index: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return <main className="legal-page">
    <Link className="legal-back" href="/">← Back to Kinesis</Link>
    <header className="legal-heading">
      <p className="legal-kicker">KINESIS / INFORMATION {index}</p>
      <h1>{title}</h1>
      <p className="legal-intro">{intro}</p>
    </header>
    <div className="legal-content">{children}</div>
  </main>;
}
