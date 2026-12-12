import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import { getAllBooks } from '@data/books';
import { BookOpen } from 'lucide-react';

export default function HomePage() {
  const books = getAllBooks();

  return (
    <>
      <Navbar />
      <main>

        {/* ── HERO ── */}
        <section className="bg-gradient-to-b from-[#EEF4FB] to-white py-16 md:py-24 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <BookOpen size={14} />
              मराठी ई-पुस्तक संग्रह
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
              मराठी पुस्तके<br />
              <span className="text-primary">आता मोफत वाचा</span>
            </h1>

            <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
              शालेय पुस्तके, स्पर्धा परीक्षा नोट्स आणि बरेच काही —
              एकाच ठिकाणी, विनामूल्य.
            </p>
          </div>
        </section>

        {/* ── TALATHI KIT PROMO ── */}
        <section className="bg-gradient-to-r from-orange-500 to-amber-400 py-5 px-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-white text-center sm:text-left">
              <div className="font-bold text-lg">🎯 Talathi Revision Kit — संपूर्ण पुनरावृत्ती संच</div>
              <div className="text-sm text-orange-100 mt-0.5">८ विषय · ८०० पाने · तलाठी भरती २०२६–२७</div>
            </div>
            <Link
              href="/talathi-revision-kit"
              className="shrink-0 bg-white text-orange-600 font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-orange-50 transition-colors shadow"
            >
              फक्त ₹१४९ — आताच पहा →
            </Link>
          </div>
        </section>

        {/* ── POLICE BHARTI PROMO ── */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-5 px-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-white text-center sm:text-left">
              <div className="font-bold text-lg">🚔 पोलीस भरती साथी २०२७ — संपूर्ण तयारी पॅक</div>
              <div className="text-sm text-blue-200 mt-0.5">6 PDF + Bonus Tricks + 10 Mock Tests</div>
            </div>
            <Link
              href="/police-bharti-pack-2027"
              className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors shadow"
            >
              फक्त ₹१४९ — आताच पहा →
            </Link>
          </div>
        </section>

        {/* ── ALL BOOKS ── */}
        <section className="bg-surface py-14 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-7">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">📚 सर्व पुस्तके</h2>
                <p className="text-gray-400 text-sm mt-0.5">उपलब्ध सर्व मराठी पुस्तके</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
