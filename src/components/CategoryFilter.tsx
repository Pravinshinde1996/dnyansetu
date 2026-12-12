'use client';
import { useState } from 'react';
import BookCard from './BookCard';
import Link from 'next/link';
import { Book, Category } from '@/types';

interface Props {
  category: Category;
  allBooks: Book[];
}

export default function CategoryFilter({ category, allBooks }: Props) {
  const [activeSub, setActiveSub] = useState<string | null>(null);

  const books = activeSub
    ? allBooks.filter((b) => b.subcategory === activeSub)
    : allBooks;

  return (
    <>
      {/* Subcategory filter */}
      <div className="flex gap-2 flex-wrap mb-8">
        <button
          onClick={() => setActiveSub(null)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !activeSub ? 'bg-primary text-white' : 'bg-blue-50 text-primary hover:bg-primary hover:text-white'
          }`}
        >
          सर्व ({allBooks.length})
        </button>
        {category.subcategories.map((sub) => {
          const count = allBooks.filter((b) => b.subcategory === sub).length;
          if (count === 0) return null;
          return (
            <button
              key={sub}
              onClick={() => setActiveSub(sub)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeSub === sub
                  ? 'bg-primary text-white'
                  : 'bg-blue-50 text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {sub} ({count})
            </button>
          );
        })}
      </div>

      {/* Books grid */}
      {books.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>या विभागात अद्याप पुस्तके जोडलेली नाहीत.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </>
  );
}
