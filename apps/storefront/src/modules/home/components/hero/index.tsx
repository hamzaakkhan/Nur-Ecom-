"use client"

import { motion } from "motion/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-nur-blush-light via-nur-blush/30 to-nur-ivory py-12 md:py-20 lg:py-24 border-b border-nur-border">
      {/* Decorative ambient blurred glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-nur-rose/10 rounded-full blur-3xl pointer-events-none" />

      <div className="content-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Narrative & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start gap-6 max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nur-blush border border-nur-rose/30 text-nur-rose-dark text-[11px] uppercase tracking-[0.2em] font-medium shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-nur-rose" />
              <span>Spring / Summer 2026 Collection</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.08] text-nur-charcoal font-medium tracking-tight">
              Elegance in <br />
              <span className="italic font-normal text-nur-rose-dark">Every Detail.</span>
            </h1>

            <p className="text-sm sm:text-base text-nur-muted leading-relaxed font-sans">
              Discover timeless styles, thoughtfully curated for the modern woman. From effortless everyday essentials to statement-making dresses, find pieces that make every moment yours.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <LocalizedClientLink
                href="/store"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-nur-charcoal text-white hover:bg-nur-rose-dark text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-md hover:shadow-lg rounded-sm"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </LocalizedClientLink>

              <LocalizedClientLink
                href="/store"
                className="inline-flex items-center gap-2 px-7 py-4 bg-transparent border border-nur-charcoal/30 hover:border-nur-charcoal text-nur-charcoal text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 rounded-sm"
              >
                Explore Collection
              </LocalizedClientLink>
            </div>

            {/* Quick value badges */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-nur-border w-full text-left">
              <div>
                <p className="font-serif text-2xl font-semibold text-nur-charcoal">100%</p>
                <p className="text-[11px] text-nur-muted uppercase tracking-wider mt-0.5">Pure Mulberry Silk</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-nur-charcoal">Atelier</p>
                <p className="text-[11px] text-nur-muted uppercase tracking-wider mt-0.5">Hand-Finished Drapes</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-nur-charcoal">Global</p>
                <p className="text-[11px] text-nur-muted uppercase tracking-wider mt-0.5">Express Delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Fashion Visual Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-[480px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 group">
              {/* Editorial fashion photo */}
              <img
                src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85"
                alt="Nùr Haute Couture - Elegant woman wearing a tailored pastel dress"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay for magazine editorial feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-nur-charcoal/60 via-transparent to-transparent opacity-80" />

              {/* Floating campaign tag */}
              <div className="absolute top-6 right-6 backdrop-blur-md bg-white/85 text-nur-charcoal px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-semibold border border-white/50 shadow-md">
                Campaign 01
              </div>

              {/* Bottom editorial caption */}
              <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-nur-rose opacity-90 block">The Rose Dust Maxi</span>
                  <h3 className="font-serif text-2xl font-light">The Signature Silhouette</h3>
                </div>
                <LocalizedClientLink
                  href="/store"
                  className="w-10 h-10 rounded-full bg-white text-nur-charcoal flex items-center justify-center hover:bg-nur-rose hover:text-white transition-colors duration-200 shadow-lg"
                  aria-label="View look"
                >
                  <ArrowRight className="w-4 h-4" />
                </LocalizedClientLink>
              </div>
            </div>

            {/* Subtle decorative side badge */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-nur-blush-light p-4 rounded-xl shadow-lg border border-nur-border items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-nur-rose/20 flex items-center justify-center text-nur-rose-dark font-serif text-lg font-bold">
                N
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-nur-muted">Featured in</p>
                <p className="font-serif text-sm font-semibold text-nur-charcoal">Vogue & Harper’s Bazaar</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
