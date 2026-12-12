import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <BookOpen size={56} className="text-primary/30 mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
        <p className="text-gray-500 mb-6">हे पान सापडले नाही.</p>
        <Link
          href="/"
          className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
        >
          होमपेजवर परत जा
        </Link>
      </main>
      <Footer />
    </>
  );
}
