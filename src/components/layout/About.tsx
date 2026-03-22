'use client';

import { motion } from 'framer-motion';
import { Award, Users, Clock, Leaf } from 'lucide-react';

const stats = [
  { icon: Award, value: "15+", label: "Års erfarenhet" },
  { icon: Users, value: "5000+", label: "Nöjda kunder" },
  { icon: Clock, value: "24h", label: "Svarstid" },
  { icon: Leaf, value: "100%", label: "Miljömärkt" }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-red-600 font-medium mb-4 block">OM OSS</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              VisitkortExperten - Din partner för professionella visitkort
            </h2>
            <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
              Välkommen till VisitkortExperten AB som dagligen hjälper företag att ta fram professionella trycksaker till rimliga priser. Vi har sedan starten 2009 skapat tusentals exklusiva visitkort åt våra kunder i hela landet.
            </p>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Det är enkelt och smidigt att beställa visitkort av oss och du behöver inte göra jobbet själv, vi tar hand om hela processen åt dig.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center">
                    <stat.icon className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-zinc-500">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 to-zinc-800/30 rounded-3xl transform rotate-3" />
              <div className="relative bg-zinc-900 rounded-3xl p-8 text-white border border-zinc-800">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center py-8 border border-zinc-700 rounded-2xl">
                    <p className="text-4xl font-bold text-red-600 mb-2">15+</p>
                    <p className="text-zinc-400">År i branschen</p>
                  </div>
                  <div className="text-center py-8 border border-zinc-700 rounded-2xl">
                    <p className="text-4xl font-bold text-red-600 mb-2">5000+</p>
                    <p className="text-zinc-400">Kunder</p>
                  </div>
                  <div className="text-center py-8 border border-zinc-700 rounded-2xl">
                    <p className="text-4xl font-bold text-red-600 mb-2">20+</p>
                    <p className="text-zinc-400">Produkter</p>
                  </div>
                  <div className="text-center py-8 border border-zinc-700 rounded-2xl">
                    <p className="text-4xl font-bold text-red-600 mb-2">4.9</p>
                    <p className="text-zinc-400">Betyg</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
