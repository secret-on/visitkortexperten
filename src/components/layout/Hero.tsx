'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, Shield, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-red-900/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 text-red-500 rounded-full text-sm font-medium mb-6">
              <Star size={16} />
              Sveriges ledande inom visitkort
            </span>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Snygga visitkort som{' '}
              <span className="text-red-700">gör intryck</span>
            </h1>
            
            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              Vi skapar professionella visitkort som sticker ut. Välj bland över 20 olika varianter - från klassiska till lyxiga metallic-kort. Gratis designhjälp included!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-700 text-white font-semibold rounded-xl hover:bg-red-800 transition-all hover:scale-105"
              >
                Se Våra Visitkort
                <ArrowRight size={20} />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-zinc-700 text-white font-semibold rounded-xl hover:border-red-700 hover:text-red-600 transition-all"
              >
                Få Offert
              </Link>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                  <Clock className="text-red-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-white">Snabb Leverans</p>
                  <p className="text-sm text-zinc-500">2-5 arbetsdagar</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                  <Shield className="text-red-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-white">Kvalitetsgaranti</p>
                  <p className="text-sm text-zinc-500">100% nöjd-kund-garanti</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 to-zinc-800/30 rounded-3xl transform rotate-3" />
              <div className="relative bg-zinc-900 rounded-3xl shadow-2xl p-8 transform -rotate-2 hover:rotate-0 transition-transform duration-500 border border-zinc-800">
                <div className="aspect-[4/2.5] bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-6 flex flex-col justify-between mb-4 border border-zinc-700">
                  <div className="w-12 h-12 bg-red-700 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">V</span>
                  </div>
                  <div>
                    <p className="text-white/90 font-semibold text-lg">VisitkortExperten AB</p>
                    <p className="text-white/50 text-sm">Dina professionella visitkort</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-zinc-500">Kontakta oss</p>
                  <p className="font-medium text-white">031-339 13 13</p>
                  <p className="text-sm text-zinc-600">info@visitkortexperten.se</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
