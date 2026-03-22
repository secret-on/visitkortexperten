'use client';

import { motion } from 'framer-motion';
import { FileText, Upload, Palette, Printer, Truck, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    title: "Välj Produkt",
    description: "Välj bland våra 20+ olika visitkortstyper den som passar dig bäst."
  },
  {
    icon: Upload,
    title: "Ladda Upp Filer",
    description: "Ladda upp din egen design eller låt oss hjälpa dig med designen."
  },
  {
    icon: Palette,
    title: "Gratis Designkontroll",
    description: "Vi granskar din design och kontaktar dig om något behöver justeras."
  },
  {
    icon: Printer,
    title: "Vi Producerar",
    description: "Dina visitkort trycks med högsta kvalitet och omsorg."
  },
  {
    icon: Truck,
    title: "Leverans",
    description: "Dina visitkort levereras direkt till din dörr inom 2-5 arbetsdagar."
  },
  {
    icon: CheckCircle,
    title: "Klart!",
    description: "Ta emot dina professionella visitkort och gör intryck!"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Så <span className="text-red-700">Fungerar Det</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Enkelt att beställa visitkort hos oss. Följ dessa steg så har du snart dina nya kort!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-zinc-900 rounded-2xl p-8 shadow-sm border border-zinc-800 hover:border-red-900/50 hover:shadow-lg hover:shadow-red-900/10 transition-all h-full">
                <div className="w-14 h-14 bg-red-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <step.icon className="text-red-600" size={28} />
                </div>
                <div className="absolute top-6 right-6 w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-sm font-bold text-zinc-400">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
