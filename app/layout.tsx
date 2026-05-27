import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://bidcoindustry.com'),
  title: 'Bidco Industry | Manufacturing Excellence in Africa',
  description: 'Leading FMCG and industrial manufacturing company in Kenya.',
  openGraph: { title: 'Bidco Industry', description: 'Powering Africa through innovation.', url: 'https://bidcoindustry.com', siteName: 'Bidco Industry', type: 'website' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
