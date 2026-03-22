'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { companyInfo } from '@/data/products';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Kontakta <span className="text-red-700">Oss</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Har du frågor? Vi hjälper dig gärna! Skriv till oss eller ring så svarar vi så snart vi kan.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-zinc-900 rounded-2xl p-8 shadow-sm border border-zinc-800">
              <h3 className="text-2xl font-bold text-white mb-6">Skicka ett meddelande</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Namn</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 outline-none transition-all"
                      placeholder="Ditt namn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">E-post</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 outline-none transition-all"
                      placeholder="din@epost.se"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Telefon</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 outline-none transition-all"
                    placeholder="031-339 13 13"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Meddelande</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 outline-none transition-all resize-none"
                    placeholder="Hur kan vi hjälpa dig?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-700 text-white font-semibold rounded-xl hover:bg-red-800 transition-colors"
                >
                  Skicka Meddelande
                  <Send size={20} />
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-zinc-900 rounded-2xl p-8 text-white border border-zinc-800">
              <h3 className="text-2xl font-bold mb-6">Kontaktinformation</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                    <Phone className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-sm">Telefon</p>
                    <p className="font-semibold text-white">{companyInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                    <Mail className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-sm">E-post</p>
                    <p className="font-semibold text-white">{companyInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                    <MapPin className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-sm">Adress</p>
                    <p className="font-semibold text-white">{companyInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                    <Clock className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-sm">Öppettider</p>
                    <p className="font-semibold text-white">{companyInfo.openingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-2xl p-8 text-white border border-red-800">
              <h3 className="text-2xl font-bold mb-4">Gratis designhjälp!</h3>
              <p className="text-white/80 mb-4">
                Vid beställning av visitkort får du gratis designhjälp av våra duktiga grafiker. Vi ser till att din design blir perfekt!
              </p>
              <a
                href="tel:0313391313"
                className="inline-flex items-center gap-2 text-white font-semibold hover:underline"
              >
                Ring oss nu: {companyInfo.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
