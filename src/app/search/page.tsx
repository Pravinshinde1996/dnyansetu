'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import { searchBooks } from '@data/books';
import { Search } from 'lucide-react';

const QUICK_SEARCHES = ['MPSC', '10वी', 'मराठी', 'इतिहास', 'गणित', 'विज्ञान', 'कादंबरी', 'TET'];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const results = query.trim().length >= 2 ? searchBooks(query.trim()) : [];

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">पुस्तक शोधा</h1>

        {/* Search input */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="पुस्तकाचे नाव, लेखक, विषय, वर्ग..."
            className="w-full pl-11 pr-4 py-3 border border-blue-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            autoFocus
          />
        </div>

        {/* Quick search chips */}
        {query.length === 0 && (
          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-3">लवकर शोधा:</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_SEARCHES.map((q) => (
                <button
                  key={q}
                  onClick={() => setQuery(q)}
                  className="px-4 py-1.5 bg-blue-50 text-primary text-sm font-medium rounded-full border border-blue-100 hover:bg-primary hover:text-white transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {query.trim().length >= 2 && (
          <>
            <p className="text-sm text-gray-500 mb-4">
              "{query}" साठी {results.length} परिणाम
            </p>
            {results.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <Search size={40} className="mx-auto mb-3 opacity-30" />
                <p>कोणतेही पुस्तक सापडले नाही.</p>
                <p className="text-xs mt-1">वेगळे शब्द वापरून पहा.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {results.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
