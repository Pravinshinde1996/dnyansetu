import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryFilter from '@/components/CategoryFilter';
import { getCategoryById, categories } from '@data/categories';
import { getBooksByCategory } from '@data/books';

export async function generateStaticParams() {
  return categories.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cat = getCategoryById(id);
  return { title: cat ? `${cat.nameMarathi} — ज्ञान सेतू` : 'ज्ञान सेतू' };
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = getCategoryById(id);
  if (!category) notFound();

  const allBooks = getBooksByCategory(id);

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className={`${category.color} text-white rounded-2xl p-6 mb-8`}>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{category.icon}</span>
            <div>
              <h1 className="text-2xl font-bold">{category.nameMarathi}</h1>
              <p className="text-sm opacity-80">{allBooks.length} पुस्तके उपलब्ध</p>
            </div>
          </div>
        </div>

        <CategoryFilter category={category} allBooks={allBooks} />
      </main>
      <Footer />
    </>
  );
}
