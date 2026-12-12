import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
            <Image src="/images/logo.jpg" alt="ज्ञान सेतू" width={36} height={36} className="rounded-full" />
            ज्ञान सेतू
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            मोफत मराठी ई-पुस्तक संग्रह. शालेय पुस्तके ते स्पर्धा परीक्षा नोट्स — एकाच ठिकाणी.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">द्रुत दुवे</h4>
          <ul className="space-y-2 text-sm">
            {[
              { href: '/books', label: 'सर्व पुस्तके' },
              { href: '/categories', label: 'विभाग' },
              { href: '/search', label: 'पुस्तक शोधा' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4">विभाग</h4>
          <ul className="space-y-2 text-sm">
            {[
              { href: '/categories/school', label: 'शालेय पुस्तके' },
              { href: '/categories/competitive', label: 'स्पर्धा परीक्षा' },
              { href: '/categories/literature', label: 'मराठी साहित्य' },
              { href: '/categories/history', label: 'इतिहास' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-semibold mb-4">माहिती</h4>
          <ul className="space-y-2 text-sm">
            {[
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/terms',   label: 'Terms & Conditions' },
              { href: '/contact', label: 'संपर्क' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 px-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ज्ञान सेतू. सर्व हक्क राखीव. &nbsp;|&nbsp; Made with ❤️ for Marathi readers
      </div>
    </footer>
  );
}
