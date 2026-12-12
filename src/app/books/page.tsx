import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import { getAllBooks } from '@data/books';
import { categories } from '@data/categories';
import Link from 'next/link';

export const metadata = {
  title: 'सर्व पुस्तके — ज्ञान सेतू',
};

export default function BooksPage() {
  const books = getAllBooks();

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            सर्व पुस्तके <span className="text-base text-gray-500 font-normal">({books.length})</span>
          </h1>
        </div>

        {/* Category filter tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          <Link
            href="/books"
            className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-white"
          >
            सर्व
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-primary hover:bg-primary hover:text-white transition-colors"
            >
              {cat.nameMarathi}
            </Link>
          ))}
        </div>

        {books.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">अद्याप कोणतेही पुस्तक जोडलेले नाही.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
