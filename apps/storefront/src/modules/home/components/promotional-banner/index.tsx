"use client"

import { motion } from "motion/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowRight, Tag } from "lucide-react"

export default function PromotionalBanner() {
  return (
    <section className="py-16 bg-nur-blush-light border-b border-nur-border">
      <div className="content-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-nur-charcoal via-[#2A2426] to-[#3B2F33] text-white p-8 sm:p-14 md:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Subtle background fashion drape imagery */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-25 mix-blend-luminosity pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1000&q=80"
              alt="Silk fabric drape"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nur-rose/25 text-nur-rose text-[10px] uppercase tracking-widest font-semibold mb-4 border border-nur-rose/30">
              <Tag className="w-3 h-3" />
              <span>Privé Seasonal Event</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
              Enjoy 15% Off Your First Couture Order
            </h3>
            <p className="text-xs sm:text-sm text-nur-blush/80 mt-3 font-sans leading-relaxed">
              Use code <span className="font-mono text-white font-semibold tracking-widest px-2 py-0.5 bg-white/10 rounded">NUR15</span> at checkout. Includes complimentary gift packaging and signature scented tissue paper.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <LocalizedClientLink
              href="/store"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-white text-nur-charcoal hover:bg-nur-rose hover:text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm shadow-lg"
            >
              <span>Claim Offer</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </LocalizedClientLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
