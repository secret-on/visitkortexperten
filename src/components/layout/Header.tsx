'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#products', label: 'Våra Visitkort' },
  { href: '#how-it-works', label: 'Så Fungerar Det' },
  { href: '#about', label: 'Om Oss' },
  { href: '#contact', label: 'Kontakt' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="text-xl font-semibold text-white">Visitkort<span className="text-red-600">Experten</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-300 hover:text-red-600 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="https://www.visitkortexperten.se/visitkort-bestallning.asp"
            target="_blank"
            className="hidden md:inline-flex items-center px-6 py-2.5 bg-red-700 text-white font-medium rounded-lg hover:bg-red-800 transition-colors"
          >
            Beställ Nu
          </Link>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-t border-zinc-800">
          <nav className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-300 hover:text-red-600 transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://www.visitkortexperten.se/visitkort-bestallning.asp"
              target="_blank"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-red-700 text-white font-medium rounded-lg hover:bg-red-800 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Beställ Nu
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
