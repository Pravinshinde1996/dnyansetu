'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/books',      label: 'सर्व पुस्तके' },
    { href: '/categories', label: 'विभाग' },
    { href: '/search',     label: 'शोधा' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.jpg"
            alt="ज्ञान सेतू"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-bold text-lg text-primary hidden sm:block">ज्ञान सेतू</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-gray-600 hover:text-primary transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/search" className="text-gray-500 hover:text-primary transition-colors">
            <Search size={18} />
          </Link>
          <Link
            href="/talathi-revision-kit"
            className="bg-accent hover:bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
          >
            🔥 Talathi Kit
          </Link>
          <Link
            href="/police-bharti-pack-2027"
            className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
          >
            🚔 Police Pack
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block py-2.5 text-sm text-gray-700 border-b border-gray-100 hover:text-primary"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/talathi-revision-kit"
            className="mt-3 block text-center bg-accent text-white text-sm font-bold px-4 py-2.5 rounded-xl"
            onClick={() => setOpen(false)}
          >
            🔥 Talathi Revision Kit — ₹१४९
          </Link>
        </div>
      )}
    </nav>
  );
}
