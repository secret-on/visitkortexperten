import Link from 'next/link';
import { Facebook, Youtube, Linkedin, Video } from 'lucide-react';
import { companyInfo } from '@/data/products';

const footerLinks = {
  products: [
    { label: 'Standard Visitkort', url: 'https://www.visitkortexperten.se/bestallning/standardvisitkort-bestallning.asp' },
    { label: 'Lux Visitkort', url: 'https://www.visitkortexperten.se/bestallning/luxvisitkort-bestallning.asp' },
    { label: 'Lackerade Visitkort', url: 'https://www.visitkortexperten.se/bestallning/lackeradevisitkort-bestallning.asp' },
    { label: 'Guldfolierade Visitkort', url: 'https://www.visitkortexperten.se/bestallning/guldfolieradevisitkort-bestallning.asp' },
    { label: 'Metall Visitkort', url: 'https://www.visitkortexperten.se/bestallning/metallvisitkort-bestallning.asp' },
  ],
  company: [
    { label: 'Om Oss', url: '#about' },
    { label: 'Så Fungerar Det', url: '#how-it-works' },
    { label: 'Kontakt', url: '#contact' },
    { label: 'Få Offert', url: '#contact' },
  ],
  support: [
    { label: 'Vanliga Frågor (FAQ)', url: 'https://www.visitkortexperten.se/faq.asp' },
    { label: 'Prislista', url: 'https://www.visitkortexperten.se/visitkort-prislista.asp' },
    { label: 'Leveransinfo', url: 'https://www.visitkortexperten.se/frakt/frakt.asp' },
    { label: 'Villkor', url: 'https://www.visitkortexperten.se/villkor.asp' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="text-xl font-semibold">Visitkort<span className="text-red-600">Experten</span></span>
            </Link>
            <p className="text-zinc-400 mb-6 max-w-sm">
              Vi skapar professionella visitkort åt företag i hela Sverige. Med över 15 års erfarenhet levererar vi kvalitet varje gång.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/visitkortexperten" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-red-700 transition-colors border border-zinc-800">
                <Facebook size={20} />
              </a>
              <a href="https://vimeo.com/visitkort" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-red-700 transition-colors border border-zinc-800">
                <Video size={20} />
              </a>
              <a href="https://youtube.com/user/visitkortexperten" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-red-700 transition-colors border border-zinc-800">
                <Youtube size={20} />
              </a>
              <a href="https://linkedin.com/company/visitkortexperten-ab" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-red-700 transition-colors border border-zinc-800">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Produkter</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-red-600 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Företag</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.url} className="text-zinc-500 hover:text-red-600 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-red-600 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm">
              © {new Date().getFullYear()} VisitkortExperten AB. Alla rättigheter reserverade.
            </p>
            <div className="flex items-center gap-6 text-sm text-zinc-600">
              <span>{companyInfo.address}</span>
              <span>•</span>
              <a href="tel:0313391313" className="hover:text-red-600 transition-colors">{companyInfo.phone}</a>
              <span>•</span>
              <a href={`mailto:${companyInfo.email}`} className="hover:text-red-600 transition-colors">{companyInfo.email}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
