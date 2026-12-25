import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy and terms',
  description: 'What liteshow does with your music, searches and visits, and the terms for using it.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <main id="legal-page">
      <Link href="/">&larr; Back to liteshow</Link>
      <h1>Privacy and terms</h1>

      <h2>Privacy</h2>
      <ul>
        <li>There are no accounts, and liteshow has no database.</li>
        <li>Audio files you drop in are played in your browser. They are not uploaded.</li>
        <li>
          When you search for or play a Jamendo track, the request goes through our server to Jamendo.
          Track artwork loads from Jamendo directly, so Jamendo can see your IP address.
        </li>
        <li>
          We use Vercel Web Analytics to count visits. The site is hosted by Vercel, which processes
          requests, including IP addresses, to deliver it.
        </li>
        <li>The links in the corner go to other sites with their own policies. The Gemini Card link is a referral link.</li>
      </ul>

      <h2>Terms</h2>
      <ul>
        <li>liteshow is free and provided as is, with no guarantee that it will always work.</li>
        <li>Only use audio you have the right to play. Jamendo tracks are covered by their own licences.</li>
        <li><strong>Photosensitivity warning:</strong> the show includes flashing lights and strobe effects.</li>
      </ul>

      <h2>Contact</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </main>
  );
}
