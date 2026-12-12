import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { categories } from '@data/categories';
import { getBooksByCategory } from '@data/books';
import Link from 'next/link';

export const metadata = { title: 'विभाग — ज्ञान सेतू' };

export default function CategoriesPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">विभाग</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = getBooksByCategory(cat.id).length;
            return (
              <Link key={cat.id} href={`/categories/${cat.id}`}>
                <div className={`${cat.color} text-white rounded-2xl p-6 hover:opacity-90 transition-opacity`}>
                  <span className="text-4xl mb-3 block">{cat.icon}</span>
                  <h2 className="text-xl font-bold">{cat.nameMarathi}</h2>
                  <p className="text-sm opacity-80 mt-1">{cat.name}</p>
                  <p className="text-sm font-semibold mt-3 opacity-90">{count} पुस्तके</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {cat.subcategories.slice(0, 4).map((s) => (
                      <span key={s} className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                    {cat.subcategories.length > 4 && (
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                        +{cat.subcategories.length - 4} अधिक
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
