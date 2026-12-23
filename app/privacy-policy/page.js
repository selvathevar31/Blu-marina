import Link from 'next/link';
import { PROJECT_INFO } from '@/data/project';

export const metadata = {
  title: 'Privacy Policy | Blu Marina by Madhav Constructions',
  description: 'Privacy Policy for Blu Marina by Madhav Constructions.',
};

export default function PrivacyPolicyPage() {
  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '4rem 1.25rem', display: 'grid', gap: '1.25rem' }}>
      <Link href="/" style={{ fontSize: '0.875rem', textDecoration: 'underline' }}>
        ← Back to Blu Marina
      </Link>
      <h1 className="title">Privacy Policy</h1>
      <p>{PROJECT_INFO.legal.privacy}</p>
      <h2>Information Collected</h2>
      <p>
        When you submit an enquiry form, we collect your full name, email address, mobile number, and enquiry consent solely to respond to your request regarding {PROJECT_INFO.brand.projectName}.
      </p>
      <h2>Contact</h2>
      <p>
        {PROJECT_INFO.contact.officeAddress}
        <br />
        Email: {PROJECT_INFO.contact.email} | Phone: {PROJECT_INFO.contact.phone}
      </p>
    </main>
  );
}
