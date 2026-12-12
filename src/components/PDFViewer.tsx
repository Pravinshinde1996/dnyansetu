'use client';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  pdfPath: string;   // e.g. /pdfs/school/10vi/marathi.pdf
  title: string;
}

export default function PDFViewer({ pdfPath, title }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full" style={{ height: '80vh' }}>
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-blue-50 rounded-lg gap-3">
          <Loader2 size={32} className="animate-spin text-primary" />
          <p className="text-sm text-gray-500">पुस्तक लोड होत आहे...</p>
        </div>
      )}
      <iframe
        src={pdfPath}
        title={title}
        className="w-full h-full rounded-lg border border-blue-100"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
