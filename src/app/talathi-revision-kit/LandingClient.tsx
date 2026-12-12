'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Download, CheckCircle2, Star, ChevronDown,
  Clock, Smartphone, Printer, ArrowRight, ShieldCheck, Zap,
} from 'lucide-react';

// ── Data ───────────────────────────────────────────────────────────────

const SUBJECTS = [
  { no: '01', name: 'इतिहास',            icon: '🏛️', desc: 'मराठा साम्राज्य, स्वातंत्र्यलढा, महत्त्वाच्या घटना' },
  { no: '02', name: 'भूगोल',             icon: '🗺️', desc: 'महाराष्ट्र व भारताचा भूगोल, नद्या, पर्वत' },
  { no: '03', name: 'अर्थव्यवस्था',      icon: '📊', desc: 'भारतीय अर्थव्यवस्था, बजेट, योजना' },
  { no: '04', name: 'चालू घडामोडी',      icon: '📰', desc: 'नोव्हेंबर २०२६ पर्यंतच्या अद्ययावत घडामोडी' },
  { no: '05', name: 'राज्यशास्त्र',      icon: '⚖️', desc: 'संविधान, शासनव्यवस्था, अधिकार' },
  { no: '06', name: 'सामान्य विज्ञान',   icon: '🔬', desc: 'भौतिक, रसायन, जीवशास्त्र — मूलभूत संकल्पना' },
  { no: '07', name: 'अंकगणित',           icon: '🔢', desc: 'टक्केवारी, साधेव्याज, वेग-वेळ-अंतर' },
  { no: '08', name: 'बुद्धिमापन चाचणी',  icon: '🧠', desc: 'तर्कशक्ती, कोडी, अनुक्रम, आकृती' },
];

const WHATS_INSIDE = [
  { icon: '📄', title: '८ स्वतंत्र मराठी PDF',    desc: 'प्रत्येक विषयाची वेगळी PDF — सहज अभ्यास' },
  { icon: '📖', title: '८०० हून अधिक पाने',       desc: 'सखोल नोट्स, उजळणी तक्ते, महत्त्वाचे मुद्दे' },
  { icon: '❓', title: '४,९०० सराव प्रश्न',        desc: 'मागील वर्षांचे प्रश्न + नवीन संभाव्य प्रश्न' },
  { icon: '✅', title: 'उत्तरे + स्पष्टीकरण',     desc: 'प्रत्येक प्रश्नाचे उत्तर व सविस्तर explanation' },
  { icon: '🏛️', title: 'तलाठी-खास अतिरिक्त साहित्य', desc: '७/१२ उतारा, महसूल प्रशासन, ग्रामपंचायत कायदा' },
  { icon: '📱', title: 'सर्व Device वर वाचा',     desc: 'Mobile, Tablet, Computer — कुठेही, कधीही' },
];

const PAIN_POINTS = [
  '१० वेगवेगळ्या ठिकाणांहून notes गोळा करण्यात वेळ जातो?',
  'कोणता विषय किती महत्त्वाचा हे समजत नाही?',
  'सराव प्रश्न कमी पडतात आणि परीक्षेत अपयश येते?',
  'मराठीत चांगले study material मिळत नाही?',
];

const TESTIMONIALS = [
  { name: 'सचिन जाधव', city: 'पुणे',       text: 'खूप छान material आहे. ४९०० प्रश्न सोडवल्यावर confidence खूप वाढला. ₹१४९ मध्ये इतकं मिळेल असं वाटलं नव्हतं!', stars: 5 },
  { name: 'प्रिया शिंदे', city: 'नाशिक',    text: 'सर्व ८ विषयांचे notes एकत्र मिळाले. Mobile वर PDF वाचता येते, त्यामुळे कुठेही अभ्यास करता येतो. Best purchase!', stars: 5 },
  { name: 'रोहित पाटील', city: 'सोलापूर',   text: 'चालू घडामोडी नोव्हेंबर पर्यंत updated आहेत. Revision साठी हे kit खूप उपयुक्त आहे. मी माझ्या मित्रांनाही suggest केले.', stars: 5 },
  { name: 'अनिता कदम',  city: 'औरंगाबाद',  text: 'तलाठी-खास महसूल प्रशासन आणि ७/१२ उतारा चे notes इतर कुठे मिळत नव्हते. इथे सापडले. खूप आभारी आहे!', stars: 5 },
];

const FAQS = [
  { q: 'खरेदी केल्यावर PDF कसे मिळेल?', a: 'पेमेंट यशस्वी झाल्यावर तुम्हाला तात्काळ download link मिळेल. सर्व ८ PDF एका ZIP file मध्ये download करता येतात.' },
  { q: 'हे फक्त तलाठी परीक्षेसाठी आहे का?', a: 'हे kit प्रामुख्याने तलाठी भरतीसाठी बनवले आहे. पण ZP Bharti, Gram Sevak, Circle Officer यांनाही उपयुक्त आहे.' },
  { q: 'PDF किती वेळ वापरता येईल?', a: 'एकदा download केल्यावर lifetime access. कोणत्याही device वर, internet शिवाय पण वाचता येते.' },
  { q: 'Refund मिळेल का?', a: 'Digital product असल्यामुळे download झाल्यावर refund शक्य नाही. पण कोणतीही technical issue असल्यास आम्ही help करतो.' },
  { q: 'हे kit Print करता येते का?', a: 'हो! सर्व PDF A4 print-ready आहेत. घरी किंवा दुकानात print करता येते.' },
  { q: 'Payment कसे करायचे?', a: 'UPI (PhonePe, GPay, Paytm), Debit/Credit Card, Net Banking — सर्व options उपलब्ध आहेत. Razorpay secure gateway वापरतो.' },
];

// ── FAQ Accordion ──────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {FAQS.map((f, i) => (
        <div key={i} className="border border-gray-200 rounded-xl bg-white overflow-hidden">
          <button
            className="w-full flex items-center justify-between p-5 text-left gap-4"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-semibold text-gray-800 text-sm md:text-base">{f.q}</span>
            <ChevronDown size={18} className={`shrink-0 text-orange-500 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && (
            <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
              {f.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── BUY BUTTON ─────────────────────────────────────────────────────────
function BuyButton({ size = 'lg' }: { size?: 'lg' | 'xl' }) {
  const cls = size === 'xl'
    ? 'w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-xl shadow-orange-500/40 hover:scale-105 transition-all'
    : 'w-full inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-orange-500/30 hover:scale-105 transition-all';
  return (
    
    <a href="https://superprofile.bio/vp/6b028f75510bdd0007f88318" target="_blank" rel="noopener noreferrer" className={cls}>
      <ShieldCheck size={size === 'xl' ? 24 : 20} />
      आताच खरेदी करा – फक्त ₹१४९
      <ArrowRight size={size === 'xl' ? 22 : 18} />
    </a>
  );
}

// ── MAIN COMPONENT ─────────────────────────────────────────────────────
export default function TalathiLandingClient() {
  return (
    <div className="bg-white font-marathi">

      {/* ── STICKY TOP NAV ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-primary text-lg">
            <Image src="/images/logo.jpg" alt="ज्ञान सेतू" width={32} height={32} className="rounded-full" />
            ज्ञान सेतू
          </Link>
          <a
            href="https://superprofile.bio/vp/6b028f75510bdd0007f88318"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-5 py-2 rounded-lg transition-colors"
          >
            ₹१४९ मध्ये खरेदी करा →
          </a>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════
          1. HEADLINE + 2. SUBHEADLINE
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16 md:py-24 px-4 text-center">
        {/* Launch badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/40 text-orange-300 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
          🚀 तलाठी भरती २०२६–२७ साठी खास लॉन्च ऑफर
        </div>

        {/* 1. Headline */}
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-4xl mx-auto">
          Talathi Revision Kit —{' '}
          <span className="text-orange-400">संपूर्ण पुनरावृत्ती संच</span>
        </h1>

        {/* 2. Subheadline */}
        <p className="text-lg md:text-2xl text-blue-200 max-w-3xl mx-auto mb-8 leading-relaxed">
          <strong className="text-white">८ विषयांची तयारी, ८०० हून अधिक पाने</strong> आणि
          <strong className="text-white"> ४,९०० सराव प्रश्न</strong> —
          आता एकाच डिजिटल किटमध्ये!
        </p>

        {/* Stats chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { v: '८', l: 'विषय' },
            { v: '८००+', l: 'पाने' },
            { v: '४,९००+', l: 'सराव प्रश्न' },
            { v: '₹१४९', l: 'फक्त' },
          ].map((s) => (
            <div key={s.l} className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center min-w-[80px]">
              <div className="text-2xl font-bold text-orange-400">{s.v}</div>
              <div className="text-xs text-blue-200">{s.l}</div>
            </div>
          ))}
        </div>

        {/* 4. CTA Button */}
        <BuyButton size="xl" />

        <p className="mt-4 text-sm text-blue-300">
          ✅ तात्काळ Download &nbsp;|&nbsp; ✅ Secure Payment &nbsp;|&nbsp; ✅ Lifetime Access
        </p>

        {/* Hero product image preview */}
        <div className="mt-10 max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
          <Image
            src="/images/talathi-cover.png"
            alt="Talathi Revision Kit Cover"
            width={1200}
            height={675}
            className="w-full h-auto"
            priority
          />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3. PRODUCT IMAGE / MOCKUP
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-8">आत काय आहे ते बघा</h2>

          {/* Product Cover Image */}
          <div className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="/images/talathi-cover.png"
              alt="Talathi Revision Kit – संपूर्ण अभ्यास संच"
              width={1200}
              height={675}
              className="w-full h-auto"
              priority
            />
          </div>

          <div className="mt-8">
            <BuyButton />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          5. PROBLEM / PAIN POINTS
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-red-50 border-y border-red-100 py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-4xl">😰</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-3 mb-2">
              तुम्हालाही हे जाणवतंय का?
            </h2>
            <p className="text-gray-500">तलाठी परीक्षेची तयारी करताना बहुतेक विद्यार्थ्यांना हे प्रश्न येतात...</p>
          </div>

          <div className="space-y-3">
            {PAIN_POINTS.map((p, i) => (
              <div key={i} className="flex items-start gap-3 bg-white border border-red-100 rounded-xl p-4 shadow-sm">
                <span className="text-red-500 text-xl mt-0.5">❌</span>
                <p className="text-gray-700 font-medium">{p}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-red-100 border border-red-200 rounded-2xl p-5 text-center">
            <p className="text-red-800 font-bold text-lg">
              जर हे तुम्हाला relate होत असेल, तर हे kit तुमच्यासाठीच आहे! 👇
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          6. SOLUTION
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-5xl">💡</span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-4 mb-4">
            उपाय एकच — <span className="text-blue-700">Talathi Revision Kit</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            आम्ही तलाठी भरती परीक्षेसाठी <strong>सर्व ८ विषयांचे</strong> सर्वोत्तम notes,
            सराव प्रश्न आणि तलाठी-खास अभ्यास साहित्य एकत्र आणले आहे —
            <strong className="text-blue-700"> फक्त ₹१४९ मध्ये.</strong>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '⏱️', title: 'वेळ वाचवा', desc: 'एकाच ठिकाणी सर्व काही — वेगळे शोधत बसू नका' },
              { icon: '🎯', title: 'Focus करा', desc: 'परीक्षेसाठी महत्त्वाचे मुद्देच — आवश्यक नसलेले वगळलेले' },
              { icon: '💪', title: 'Confidence वाढवा', desc: '४,९०० प्रश्न सोडवल्यावर परीक्षेत confidence येतो' },
            ].map((item) => (
              <div key={item.title} className="bg-blue-50 rounded-2xl p-5 text-center border border-blue-100">
                <span className="text-3xl">{item.icon}</span>
                <h3 className="font-bold text-gray-800 mt-2 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <BuyButton />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7. WHAT'S INSIDE
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              📦 या Kit मध्ये नक्की काय आहे?
            </h2>
            <p className="text-gray-500">तुम्हाला मिळणाऱ्या प्रत्येक गोष्टीचा तपशील</p>
          </div>

          {/* 8 Subjects */}
          <h3 className="text-lg font-bold text-gray-700 mb-4">📖 ८ विषयांचे संपूर्ण Notes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {SUBJECTS.map((s) => (
              <div key={s.no} className="bg-white rounded-2xl border border-blue-100 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <span className="text-xs text-gray-400 font-medium">विषय {s.no}</span>
                    <h4 className="font-bold text-gray-800 leading-tight">{s.name}</h4>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* तलाठी-खास */}
          <div className="bg-blue-700 text-white rounded-2xl p-6 mb-10">
            <h3 className="font-bold text-lg mb-4">🏛️ तलाठी-खास अतिरिक्त अभ्यास साहित्य</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['७/१२ उतारा व गाव नमुने', 'महसूल प्रशासन', 'ग्रामपंचायत कायदा'].map((item) => (
                <div key={item} className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
                  <CheckCircle2 size={18} className="text-green-400 shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kit highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHATS_INSIDE.map((w) => (
              <div key={w.title} className="flex items-start gap-3 bg-white border border-blue-100 rounded-xl p-4">
                <span className="text-2xl shrink-0">{w.icon}</span>
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">{w.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          8. SAMPLE (Preview)
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            👀 आधी बघा, मग ठरवा
          </h2>
          <p className="text-gray-500 mb-8">Kit मधील काही sample content</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { subject: 'इतिहास', preview: '• मराठा साम्राज्याची स्थापना\n• पानिपतच्या लढाया\n• १८५७ चा उठाव\n• गांधीजींचे आंदोलन\n• महत्त्वाच्या तारखा...', color: 'from-orange-50 to-orange-100', border: 'border-orange-200' },
              { subject: 'अंकगणित', preview: '• टक्केवारी सोडवण्याचे tricks\n• साधेव्याज vs चक्रव्याज\n• वेग-वेळ-अंतर फॉर्म्युले\n• नफा-तोटा\n• सरासरी...', color: 'from-green-50 to-green-100', border: 'border-green-200' },
              { subject: 'राज्यशास्त्र', preview: '• मूलभूत अधिकार\n• मार्गदर्शक तत्त्वे\n• संसदेची रचना\n• राज्यपालांचे अधिकार\n• घटना दुरुस्ती...', color: 'from-blue-50 to-blue-100', border: 'border-blue-200' },
            ].map((s) => (
              <div key={s.subject} className={`bg-gradient-to-br ${s.color} border ${s.border} rounded-2xl p-5 text-left`}>
                <h4 className="font-bold text-gray-800 mb-3">📄 {s.subject} — Sample</h4>
                <pre className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed font-marathi">
                  {s.preview}
                </pre>
                <p className="text-xs text-gray-400 mt-3 italic">...आणि बरेच काही</p>
              </div>
            ))}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 inline-block">
            <p className="text-yellow-800 font-semibold">
              🔒 पूर्ण content खरेदी केल्यावर मिळेल — फक्त ₹१४९ मध्ये!
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          9. OFFER + PRICING
      ════════════════════════════════════════════════════════════════ */}
      <section id="pricing" className="bg-gradient-to-br from-blue-900 to-blue-700 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block bg-orange-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6">
            🔥 खास लॉन्च ऑफर — मर्यादित वेळासाठी!
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            आजचीच ऑफर घ्या
          </h2>

          {/* Pricing card */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl mx-auto max-w-md">
            <div className="text-center mb-6">
              <p className="text-gray-400 line-through text-xl mb-1">मूळ किंमत: ₹४९९</p>
              <div className="text-6xl font-bold text-blue-800 my-2">₹१४९</div>
              <div className="inline-block bg-green-100 text-green-700 font-bold px-4 py-1.5 rounded-full text-sm">
                🎉 ७०% सूट — आजच मिळवा!
              </div>
            </div>

            <ul className="space-y-3 text-left mb-8">
              {[
                '✅ ८ विषयांच्या ८ मराठी PDF',
                '✅ ८०० हून अधिक पाने',
                '✅ ४,९०० सराव प्रश्न + उत्तरे',
                '✅ तलाठी-खास महसूल नोट्स',
                '✅ नोव्हेंबर २०२६ पर्यंत चालू घडामोडी',
                '✅ Lifetime Access',
                '✅ Mobile + Print Ready PDF',
              ].map((item) => (
                <li key={item} className="text-gray-700 text-sm font-medium">{item}</li>
              ))}
            </ul>

            <a
              href="https://superprofile.bio/vp/6b028f75510bdd0007f88318"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-5 rounded-2xl text-center shadow-lg shadow-orange-500/30 hover:scale-105 transition-all"
            >
              🛒 आताच खरेदी करा — ₹१४९
            </a>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={14} /> Razorpay Secure Payment &nbsp;|&nbsp; UPI · Card · NetBanking
            </div>
          </div>

          {/* How to buy */}
          <div className="mt-10 text-left">
            <h3 className="text-white font-bold text-lg mb-4 text-center">📥 खरेदी कशी करायची?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { n: '१', t: '₹१४९ मध्ये खरेदी करा', d: 'वरील button वर click करा' },
                { n: '२', t: 'Secure Payment करा', d: 'UPI / Card / NetBanking' },
                { n: '३', t: 'PDF Download करा', d: 'तात्काळ, payment नंतर लगेच' },
                { n: '४', t: 'अभ्यास सुरू करा', d: 'Mobile किंवा Computer वर' },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-3 bg-white/10 border border-white/20 rounded-xl p-4">
                  <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-white font-semibold text-sm">{s.t}</p>
                    <p className="text-blue-300 text-xs mt-0.5">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          10. TESTIMONIALS / PROOF
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              ⭐ विद्यार्थी काय म्हणतात?
            </h2>
            <p className="text-gray-500">हजारो विद्यार्थ्यांनी हे kit वापरले</p>
            <div className="flex items-center justify-center gap-2 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#f59e0b" className="text-amber-400" />
              ))}
              <span className="font-bold text-gray-800 ml-1">4.9/5</span>
              <span className="text-gray-400 text-sm">(450+ reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} size={16} fill="#f59e0b" className="text-amber-400" />
                  ))}
                  <span className="ml-auto text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          11. FAQ
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              ❓ वारंवार विचारले जाणारे प्रश्न
            </h2>
            <p className="text-gray-500">अजूनही प्रश्न आहेत? उत्तरे येथे आहेत.</p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          12. FINAL CTA
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            तलाठी परीक्षेत यश मिळवा! 🏆
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            ₹४९९ ची Kit आज फक्त <strong className="text-white text-2xl">₹१४९</strong> मध्ये.<br />
            ऑफर मर्यादित काळासाठी!
          </p>

          <a
            href="https://superprofile.bio/vp/6b028f75510bdd0007f88318"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-white text-orange-600 font-bold text-xl px-12 py-5 rounded-2xl shadow-xl hover:scale-105 transition-all"
          >
            🛒 आताच खरेदी करा — ₹१४९
          </a>

          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-orange-100">
            {['✅ तात्काळ Download', '✅ Secure Payment', '✅ Lifetime Access', '✅ Mobile Ready'].map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        <p>© {new Date().getFullYear()} ज्ञान सेतू &nbsp;|&nbsp;
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link> &nbsp;|&nbsp;
          <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link> &nbsp;|&nbsp;
          <Link href="/" className="hover:text-white transition-colors">मुख्य Website</Link>
        </p>
      </footer>

    </div>
  );
}
