import { Book } from '@/types';

// =====================================================================
// नवीन book add करताना हे format follow करा:
//
//  {
//    id: 'unique-slug',              ← URL साठी — lowercase, hyphens only
//    title: 'पुस्तकाचे नाव',
//    author: 'लेखक',
//    category: 'school',             ← categories.ts मधील id
//    subcategory: '10वी',
//    language: 'marathi',
//    classLevel: '10वी',             ← फक्त शालेय पुस्तकांसाठी
//    subject: 'मराठी',
//    description: 'थोडक्यात वर्णन',
//    coverImage: '/covers/unique-slug.jpg',   ← public/covers/ मध्ये ठेवा
//    pdfPath: '/pdfs/school/10vi/marathi.pdf', ← public/pdfs/ मध्ये ठेवा
//    fileSize: '3.2 MB',
//    pages: 198,
//    publishedYear: 2024,
//    publisher: 'बालभारती',
//    tags: ['10वी', 'मराठी', 'बालभारती'],
//    isFeatured: true,
//    addedOn: '2025-01-15',
//  },
// =====================================================================

export const books: Book[] = [
  {
    id: 'talathi-revision-kit',
    title: 'Talathi Revision Kit – संपूर्ण पुनरावृत्ती संच',
    author: 'ज्ञान सेतू टीम',
    category: 'competitive',
    subcategory: 'ZP Bharti',
    language: 'marathi',
    subject: 'तलाठी भरती',
    description:
      'तलाठी भरती परीक्षा २०२६–२७ साठी खास! ८ विषयांच्या ८ स्वतंत्र मराठी PDF, ८०० हून अधिक पाने, ४,९०० सराव प्रश्न, उत्तरे व स्पष्टीकरण, ७/१२ उतारा, महसूल प्रशासन, ग्रामपंचायत कायदा — सर्व एकाच किटमध्ये.',
    coverImage: '/images/talathi-cover.png',
    pdfPath: '',               // paid product — PDF buyUrl वरून मिळेल
    fileSize: '~25 MB',
    pages: 800,
    publishedYear: 2026,
    publisher: 'ज्ञान सेतू',
    tags: ['तलाठी', 'ZP Bharti', 'महसूल', 'स्पर्धा परीक्षा', 'MPSC', 'revision kit'],
    isFeatured: true,
    addedOn: '2026-12-10',
    isPaid: true,
    price: 149,
    originalPrice: 499,
    buyUrl: 'https://superprofile.bio/vp/6b028f75510bdd0007f88318',
    landingUrl: '/talathi-revision-kit',
  },
  {
    id: 'police-bharti-pack-2027',
    title: 'पोलीस भरती साथी २०२७ – संपूर्ण पॅक (6 PDF + Bonus)',
    author: 'ज्ञान सेतू टीम',
    category: 'competitive',
    subcategory: 'Police Bharti',
    language: 'marathi',
    subject: 'पोलीस भरती',
    description:
      'महाराष्ट्र पोलीस भरती (शिपाई) लेखी परीक्षेच्या तयारीसाठी 6 PDF पुस्तके आणि Bonus Simple Tricks – गणित, बुद्धिमत्ता, मराठी व्याकरण, GK, 10 Mock Tests. Payment नंतर तात्काळ PDF Download.',
    coverImage: '/images/police-bharti-cover.jpg',
    pdfPath: '',
    fileSize: '~20 MB',
    pages: 600,
    publishedYear: 2027,
    publisher: 'ज्ञान सेतू',
    tags: ['पोलीस भरती', 'Police Bharti', 'शिपाई', 'Maharashtra Police', 'Mock Test', 'स्पर्धा परीक्षा'],
    isFeatured: true,
    addedOn: '2026-12-12',
    isPaid: true,
    price: 149,
    originalPrice: 399,
    buyUrl: 'https://superprofile.bio/vp/6b1cf31a751c7e00073c9057',
    landingUrl: '/police-bharti-pack-2027',
  },
];

// ── Utility functions ──────────────────────────────────────────────────

export const getAllBooks = (): Book[] => books;

export const getBookById = (id: string): Book | undefined =>
  books.find((b) => b.id === id);

export const getBooksByCategory = (categoryId: string): Book[] =>
  books.filter((b) => b.category === categoryId);

export const getBooksBySubcategory = (categoryId: string, sub: string): Book[] =>
  books.filter((b) => b.category === categoryId && b.subcategory === sub);

export const getFeaturedBooks = (): Book[] =>
  books.filter((b) => b.isFeatured);

export const searchBooks = (query: string): Book[] => {
  const q = query.toLowerCase();
  return books.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.subject?.toLowerCase().includes(q) ||
      b.subcategory.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q))
  );
};

// नवीन book add केल्यावर हे automatically updated होते — manually edit करू नका
export const getRecentBooks = (limit = 8): Book[] =>
  [...books]
    .sort((a, b) => new Date(b.addedOn).getTime() - new Date(a.addedOn).getTime())
    .slice(0, limit);
