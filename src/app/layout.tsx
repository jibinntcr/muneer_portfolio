import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollRevealInit } from '@/components/ScrollRevealInit';

export const metadata: Metadata = {
  title: 'Muneer KH | Manufacturing, Technology & Speaking',
  description:
    'Explore Muneer KH’s work across engineered wood manufacturing, technology, applied AI, and youth sports, and enquire about speaking or workshops.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,500;1,500;1,600&family=Urbanist:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <ScrollRevealInit />
        {children}
        <Footer />
      </body>
    </html>
  );
}
