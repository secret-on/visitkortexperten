'use client';

import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

export function Products() {
  return (
    <section id="products" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Våra <span className="text-red-700">Visitkort</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Välj bland vårt breda utbud av visitkort. Alla våra kort tillverkas med högsta kvalitet och omsorg.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-zinc-900 rounded-2xl border border-zinc-800 shadow-sm hover:shadow-xl hover:border-red-900/50 transition-all duration-300 overflow-hidden"
            >
              {product.popular && (
                <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-red-700 text-white text-sm font-medium rounded-full flex items-center gap-1">
                  <Star size={14} fill="white" />
                  Populär
                </div>
              )}

              <div className="aspect-[4/3] bg-zinc-800 relative overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {product.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-zinc-500">
                      <div className="w-1.5 h-1.5 bg-red-700 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">
                    {product.price}
                  </span>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white font-medium rounded-lg hover:bg-red-700 transition-colors border border-zinc-700 hover:border-red-700"
                  >
                    Beställ
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
