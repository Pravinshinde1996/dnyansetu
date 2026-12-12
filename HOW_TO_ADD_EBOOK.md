# नवीन Ebook कसे Add करायचे?

## Step 1 — PDF file टाका
PDF file योग्य folder मध्ये ठेवा:

```
public/pdfs/
├── school/
│   ├── 1vi/        ← 1ली ते 4थी
│   ├── 5vi/        ← 5वी ते 7वी
│   ├── 8vi/
│   ├── 10vi/       ← 10वी
│   └── 12vi/       ← 11वी - 12वी
├── competitive/
│   ├── mpsc/       ← MPSC books
│   ├── upsc/
│   ├── police/
│   └── tet/
├── literature/     ← मराठी साहित्य
├── history/        ← इतिहास
└── science/        ← विज्ञान
```

**उदा:** 10वी मराठी PDF → `public/pdfs/school/10vi/marathi-kumarbharati.pdf`

## Step 2 — Cover image टाका (optional)
```
public/covers/your-book-id.jpg
```
(नसल्यास default icon दिसतो)

## Step 3 — `data/books.ts` मध्ये entry add करा

```typescript
{
  id: 'unique-book-slug',           // ← URL मध्ये येतो, e.g. "class10-marathi"
  title: 'पुस्तकाचे संपूर्ण नाव',
  author: 'लेखकाचे नाव',
  category: 'school',               // school | competitive | literature | science | history | general
  subcategory: '10वी',              // categories.ts मधील subcategories यादीतून
  language: 'marathi',              // marathi | english | hindi
  classLevel: '10वी',               // फक्त शालेय पुस्तकांसाठी
  subject: 'मराठी',                 // विषय
  description: 'थोडक्यात वर्णन...',
  coverImage: '/covers/unique-book-slug.jpg',
  pdfPath: '/pdfs/school/10vi/marathi-kumarbharati.pdf',
  fileSize: '5.1 MB',
  pages: 198,
  publishedYear: 2024,
  publisher: 'बालभारती',
  tags: ['10वी', 'मराठी', 'SSC'],
  isFeatured: true,                 // Homepage वर दिसण्यासाठी
  addedOn: '2025-01-15',
},
```

## Step 4 — Build करा आणि deploy करा

```bash
npm run build
# out/ folder तयार होईल — हा Hostinger वर upload करा
```

---

## नवीन Category किंवा Subcategory जोडायची असल्यास
`data/categories.ts` मध्ये edit करा.
