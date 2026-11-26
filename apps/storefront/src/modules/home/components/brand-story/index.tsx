"use client"

import { motion } from "motion/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Feather, Heart, Sparkles, Gem } from "lucide-react"

export default function BrandStory() {
  return (
    <section className="py-24 bg-nur-ivory border-b border-nur-border">
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Editorial Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 w-4/5 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=80"
                alt="Nùr design studio atelier"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping smaller image */}
            <div className="absolute -bottom-10 right-0 w-3/5 aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80"
                alt="Model draped in luxury gown"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Subtle quote badge */}
            <div className="absolute top-1/2 -left-6 -translate-y-1/2 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-xl border border-nur-border z-30 max-w-[200px] hidden md:block">
              <p className="font-serif italic text-sm text-nur-charcoal">
                “Femininity is not delicate fragility; it is confident, quiet strength.”
              </p>
              <span className="text-[10px] uppercase tracking-widest text-nur-rose-dark font-semibold mt-2 block">
                — Nùr Philosophy
              </span>
            </div>
          </div>

          {/* Story Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col items-start gap-6"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-nur-rose-dark font-semibold">
              The Maison Heritage
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal font-medium leading-tight">
              Designed to Celebrate the Grace of Every Woman
            </h2>

            <p className="text-sm sm:text-base text-nur-muted leading-relaxed font-sans">
              Founded on the idea that luxury should feel effortless and deeply personal, Nùr creates wardrobe treasures that seamlessly transition from morning light to candlelit evenings.
            </p>

            <p className="text-sm text-nur-muted leading-relaxed font-sans">
              Every seam is considered. We work closely with boutique mills across Europe and Asia, selecting traceable organic fibers, lustrous mulberry silks, and lightweight wools that caress rather than constrain.
            </p>

            {/* 4 Pillars */}
            <div className="grid grid-cols-2 gap-6 pt-4 w-full">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-nur-blush text-nur-rose-dark shrink-0">
                  <Feather className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-nur-charcoal">Weightless Comfort</h4>
                  <p className="text-[11px] text-nur-muted mt-0.5">Silhouettes designed for free motion and ease.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-nur-blush text-nur-rose-dark shrink-0">
                  <Gem className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-nur-charcoal">Artisanal Purity</h4>
                  <p className="text-[11px] text-nur-muted mt-0.5">French seams and hand-stitched hem finishes.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-nur-blush text-nur-rose-dark shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-nur-charcoal">Modern Romance</h4>
                  <p className="text-[11px] text-nur-muted mt-0.5">Gentle pinks, warm ivories, and timeless cuts.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-nur-blush text-nur-rose-dark shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-nur-charcoal">Ethical Luxury</h4>
                  <p className="text-[11px] text-nur-muted mt-0.5">Consciously sourced natural textiles.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <LocalizedClientLink
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-nur-charcoal hover:text-nur-rose-dark border-b border-nur-charcoal hover:border-nur-rose-dark pb-1 transition-colors"
              >
                Read The Full Brand Story
              </LocalizedClientLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
