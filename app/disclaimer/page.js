import Link from 'next/link';
import { PROJECT_INFO } from '@/data/project';

export const metadata = {
  title: 'Disclaimer | Blu Marina by Madhav Constructions',
  description: 'Legal Disclaimer for Blu Marina by Madhav Constructions.',
};

export default function DisclaimerPage() {
  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '4rem 1.25rem', display: 'grid', gap: '1.25rem' }}>
      <Link href="/" style={{ fontSize: '0.875rem', textDecoration: 'underline' }}>
        ← Back to Blu Marina
      </Link>
      <h1 className="title">Legal Disclaimer</h1>
      <p>{PROJECT_INFO.legal.fullDisclaimer}</p>
      <p>
        {PROJECT_INFO.compliance.registrationText}
        <a href={PROJECT_INFO.compliance.portalUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
          {PROJECT_INFO.compliance.portalLabel}
        </a>
      </p>
    </main>
  );
}
