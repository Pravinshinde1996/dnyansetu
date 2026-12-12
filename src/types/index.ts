export interface Book {
  id: string;             // unique slug — URL मध्ये वापरला जातो, e.g. "class10-marathi"
  title: string;
  author: string;
  category: CategoryId;
  subcategory: string;    // e.g. "10वी", "MPSC", "कादंबरी"
  language: 'marathi' | 'english' | 'hindi';
  classLevel?: string;    // शालेय पुस्तकांसाठी — "10वी"
  subject?: string;       // "मराठी", "गणित", "इतिहास"
  description: string;
  coverImage: string;     // /covers/book-id.jpg  (public/covers/ मधील)
  pdfPath: string;        // /pdfs/school/10vi/marathi.pdf  (public/pdfs/ मधील)
  fileSize: string;       // "3.2 MB"
  pages?: number;
  publishedYear?: number;
  publisher?: string;
  tags: string[];
  isFeatured?: boolean;
  addedOn: string;        // ISO date — "2025-01-15"
  // Paid product fields
  isPaid?: boolean;
  price?: number;         // ₹149
  originalPrice?: number; // ₹499
  buyUrl?: string;        // SuperProfile / Razorpay checkout URL
  landingUrl?: string;    // internal landing page — e.g. /talathi-revision-kit
}

export type CategoryId =
  | 'school'
  | 'competitive'
  | 'literature'
  | 'science'
  | 'history'
  | 'general';

export interface Category {
  id: CategoryId;
  name: string;           // English
  nameMarathi: string;    // मराठी
  icon: string;           // emoji
  color: string;          // Tailwind bg class
  subcategories: string[];
}
