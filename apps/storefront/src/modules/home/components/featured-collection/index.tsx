"use client"

import { motion } from "motion/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowRight, Sparkles } from "lucide-react"

export default function FeaturedCollection() {
  return (
    <section className="py-20 bg-nur-blush/25 border-b border-nur-border overflow-hidden">
      <div className="content-container">
        <div className="bg-white rounded-2xl border border-nur-border overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Area */}
          <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-[580px] overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"
              alt="The Rose Silk Atelier Capsule"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-nur-charcoal/40 via-transparent to-transparent" />
            <div className="absolute top-6 left-6 backdrop-blur-md bg-white/90 text-nur-charcoal px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-semibold border border-white/60 shadow-sm">
              Limited Edition • 250 Pieces Worldwide
            </div>
          </div>

          {/* Right Editorial Story Area */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center items-start bg-nur-blush-light/50"
          >
            <div className="flex items-center gap-2 text-nur-rose-dark text-xs uppercase tracking-[0.25em] font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-nur-rose" />
              <span>Editorial Spotlight</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal leading-tight font-medium">
              The Silk & Rose Atelier Capsule
            </h2>

            <p className="text-sm text-nur-muted leading-relaxed mt-4 mb-6">
              An intimate conversation between fluid draping and understated structural elegance. Crafted from pure organic peace silk and tinted with subtle botanical pigments of rose petal and warm sand.
            </p>

            <div className="space-y-3 mb-8 w-full border-t border-b border-nur-border py-4 text-xs text-nur-charcoal">
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-wider text-nur-muted">Material</span>
                <span className="font-medium">100% Organic Habotai Silk</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-wider text-nur-muted">Palette</span>
                <span className="font-medium">Blush Rose, Warm Alabaster, Noir</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-wider text-nur-muted">Origin</span>
                <span className="font-medium">Lyon Atelier, France</span>
              </div>
            </div>

            <LocalizedClientLink
              href="/store"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-nur-charcoal text-white hover:bg-nur-rose-dark text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm shadow-md"
            >
              <span>Explore The Lookbook</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </LocalizedClientLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
