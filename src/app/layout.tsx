import type { Metadata } from 'next';
import './globals.css';
import { InsforgeProvider } from './providers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'GITNESS - Level Up Your Game',
  description: 'Futuristic gaming store with the latest games and deals',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <InsforgeProvider>
          <Header />
          <main className="pt-20">{children}</main>
          <Footer />
        </InsforgeProvider>
      </body>
    </html>
  );
}
