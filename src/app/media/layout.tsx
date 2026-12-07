import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events & Engagements | Muneer KH',
  description:
    'Photos from speaking engagements, business events, and industry meetings in India and the UAE, including the MSME Clinic, Super SBI 2.0, and GITEX GLOBAL 2025.',
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
