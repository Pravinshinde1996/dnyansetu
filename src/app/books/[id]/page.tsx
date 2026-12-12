import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PDFViewer from '@/components/PDFViewer';
import { getBookById, getAllBooks } from '@data/books';
import { getCategoryById } from '@data/categories';
import { FileText, User } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  return getAllBooks().map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = getBookById(id);
  return {
    title: book ? `${book.title} — ज्ञान सेतू` : 'ज्ञान सेतू',
  };
}

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) notFound();

  const category = getCategoryById(book.category);

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-primary">होम</Link>
          <span>/</span>
          <Link href={`/categories/${book.category}`} className="hover:text-primary">
            {category?.nameMarathi}
          </Link>
          <span>/</span>
          <span className="text-gray-700 font-medium line-clamp-1">{book.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Book info */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5 sticky top-20">
              <div className="bg-blue-50 rounded-lg h-56 flex items-center justify-center mb-4">
                <FileText size={56} className="text-primary/30" />
              </div>

              <h1 className="text-lg font-bold text-gray-800 leading-snug mb-1">{book.title}</h1>

              <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
                <User size={14} /> {book.author}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-blue-50 text-primary text-xs font-medium px-2.5 py-1 rounded-full">
                  {book.subcategory}
                </span>
                {book.classLevel && (
                  <span className="bg-blue-50 text-primary text-xs font-medium px-2.5 py-1 rounded-full">
                    {book.classLevel}
                  </span>
                )}
                <span className="bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  मोफत
                </span>
              </div>

              <ul className="space-y-2 text-sm text-gray-600 border-t pt-4">
                {book.subject && (
                  <li className="flex justify-between">
                    <span className="text-gray-400">विषय</span>
                    <span className="font-medium">{book.subject}</span>
                  </li>
                )}
                {book.pages && (
                  <li className="flex justify-between">
                    <span className="text-gray-400">पाने</span>
                    <span className="font-medium">{book.pages}</span>
                  </li>
                )}
                <li className="flex justify-between">
                  <span className="text-gray-400">आकार</span>
                  <span className="font-medium">{book.fileSize}</span>
                </li>
                {book.publisher && (
                  <li className="flex justify-between">
                    <span className="text-gray-400">प्रकाशक</span>
                    <span className="font-medium">{book.publisher}</span>
                  </li>
                )}
                {book.publishedYear && (
                  <li className="flex justify-between">
                    <span className="text-gray-400">वर्ष</span>
                    <span className="font-medium">{book.publishedYear}</span>
                  </li>
                )}
              </ul>

              <a
                href={book.pdfPath}
                download
                className="mt-4 w-full block text-center bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-colors text-sm"
              >
                📥 PDF Download करा
              </a>
            </div>
          </aside>

          {/* Right — PDF Viewer */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">पुस्तक वाचा</h2>
            <PDFViewer pdfPath={book.pdfPath} title={book.title} />

            {book.description && (
              <div className="bg-white rounded-xl border border-blue-100 p-5 mt-6">
                <h3 className="font-semibold text-gray-800 mb-2">वर्णन</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{book.description}</p>
              </div>
            )}

            {book.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {book.tags.map((tag) => (
                  <span key={tag} className="bg-blue-50 text-primary text-xs px-3 py-1 rounded-full">
                    # {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
