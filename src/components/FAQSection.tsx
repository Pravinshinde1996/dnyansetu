'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'ज्ञान सेतू वापरण्यासाठी पैसे लागतात का?',
    a: 'नाही! ज्ञान सेतू पूर्णपणे मोफत आहे. कोणतीही नोंदणी किंवा पेमेंट न करता सर्व पुस्तके वाचता आणि download करता येतात.',
  },
  {
    q: 'PDF download करता येते का?',
    a: 'हो. प्रत्येक पुस्तकाच्या page वर "PDF Download करा" button आहे. एकदा download केल्यावर internet शिवाय पण वाचता येते.',
  },
  {
    q: 'कोणत्या class ची पुस्तके मिळतात?',
    a: '1ली ते 12वी पर्यंत महाराष्ट्र बोर्डाची (बालभारती) सर्व पुस्तके येथे उपलब्ध आहेत.',
  },
  {
    q: 'MPSC / स्पर्धा परीक्षेची notes आहेत का?',
    a: 'हो! MPSC, UPSC, Police Bharti, TET, ZP Bharti साठी मराठीत notes आणि study material आहे.',
  },
  {
    q: 'Mobile वर वाचता येते का?',
    a: 'हो. ही website mobile-friendly आहे. Android / iPhone दोन्हीवर PDF browser मध्ये सहज वाचता येते.',
  },
  {
    q: 'नवीन पुस्तके किती वेळाने add होतात?',
    a: 'आम्ही नियमितपणे नवीन पुस्तके add करत असतो. Homepage वर "नवीन जोडलेली पुस्तके" section मध्ये latest books दिसतात.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="max-w-3xl mx-auto px-4 py-14">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        वारंवार विचारले जाणारे प्रश्न
      </h2>
      <p className="text-center text-gray-500 mb-10">काही प्रश्न आहेत? उत्तरे येथे आहेत.</p>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="border border-blue-100 rounded-xl bg-white overflow-hidden shadow-sm"
          >
            <button
              className="w-full flex items-center justify-between p-5 text-left gap-4"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-semibold text-gray-800 text-sm md:text-base">{faq.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-primary transition-transform duration-200 ${
                  open === i ? 'rotate-180' : ''
                }`}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-blue-50 pt-3">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
