import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ज्ञान सेतू — मराठी ई-पुस्तक संग्रह',
  description: 'मोफत मराठी ई-पुस्तके — शालेय पुस्तके, स्पर्धा परीक्षा साहित्य, मराठी साहित्य आणि बरेच काही.',
  keywords: ['मराठी ebook', 'free marathi books', 'MPSC books', 'balbharati pdf', 'शालेय पुस्तके'],
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  openGraph: {
    title: 'ज्ञान सेतू',
    description: 'मोफत मराठी ई-पुस्तक संग्रह',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-marathi bg-surface antialiased">{children}</body>
    </html>
  );
}
