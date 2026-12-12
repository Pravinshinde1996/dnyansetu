'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FileText, User, ArrowRight } from 'lucide-react';
import { Book } from '@/types';

interface Props {
  book: Book;
}

export default function BookCard({ book }: Props) {
  const isPaid = book.isPaid && book.buyUrl;

  const discountPct = isPaid && book.originalPrice && book.price
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : null;

  const cardContent = (
    <div className={`bg-white rounded-xl overflow-hidden h-full border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group ${isPaid ? 'border-orange-200' : 'border-gray-100'}`}>
      {/* Cover */}
      <div className="relative h-44 bg-gray-50 flex items-center justify-center overflow-hidden">
        <Image
          src={book.coverImage}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <FileText size={40} className="text-gray-200 relative z-0" />

        {/* Badges */}
        {discountPct && (
          <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">
            {discountPct}% OFF
          </div>
        )}
        {isPaid && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">
            ₹{book.price}
          </div>
        )}
        {!isPaid && (
          <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-md">
            मोफत
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1">
        <span className="text-xs text-gray-400 font-medium">{book.subcategory}</span>

        <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {book.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
          <User size={11} />
          <span className="line-clamp-1">{book.author}</span>
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
          {isPaid ? (
            <div className="flex items-center gap-1.5">
              {book.originalPrice && (
                <span className="text-xs text-gray-300 line-through">₹{book.originalPrice}</span>
              )}
              <span className="text-sm font-bold text-orange-600">₹{book.price}</span>
            </div>
          ) : (
            <span className="text-xs text-green-600 font-semibold">विनामूल्य</span>
          )}
          <ArrowRight size={13} className="text-gray-300 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </div>
  );

  if (isPaid) {
    if (book.landingUrl) {
      return (
        <Link href={book.landingUrl} className="block">
          {cardContent}
        </Link>
      );
    }
    return (
      <a href={book.buyUrl} target="_blank" rel="noopener noreferrer" className="block">
        {cardContent}
      </a>
    );
  }

  return (
    <Link href={`/books/${book.id}`} className="block">
      {cardContent}
    </Link>
  );
}
