import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'SaaSFlow | Modern SaaS Landing Page',
  description: 'A polished, responsive SaaS landing page built with Next.js and Tailwind.',
  keywords: ['SaaS', 'Next.js', 'landing page', 'startup', 'product'],
  metadataBase: new URL('https://saasflow.example.com'),
  alternates: { canonical: 'https://saasflow.example.com' },
  openGraph: {
    title: 'SaaSFlow | Modern SaaS Landing Page',
    description: 'A polished, responsive SaaS landing page built with Next.js and Tailwind.',
    url: 'https://saasflow.example.com',
    siteName: 'SaaSFlow',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SaaSFlow product preview' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SaaSFlow | Modern SaaS Landing Page',
    description: 'A polished, responsive SaaS landing page built with Next.js and Tailwind.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
