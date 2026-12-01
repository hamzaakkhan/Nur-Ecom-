"use client"

import { motion } from "motion/react"
import { Star, Quote, CheckCircle2 } from "lucide-react"

const reviews = [
  {
    name: "Camille Laurent",
    city: "Paris, France",
    item: "Purchased Rose Dust Maxi Dress",
    rating: 5,
    text: "The silk quality is beyond comparison. The drape falls like liquid around the waist, and the subtle blush tone has an ethereal softness in natural daylight. Truly exceptional craftsmanship.",
  },
  {
    name: "Elena Rostova",
    city: "Milan, Italy",
    item: "Purchased Atelier Silk Blouse",
    rating: 5,
    text: "From the delicate hand-stitching to the tissue wrapping and bespoke notes, unboxing Nùr feels like stepping into a private rue Saint-Honoré showroom. Pure elegance.",
  },
  {
    name: "Sophia Kensington",
    city: "London, UK",
    item: "Purchased High-Rise Pleated Trouser",
    rating: 5,
    text: "Impeccably tailored. The fit is flattering, comfortable, and structured all at once. I received endless compliments at my gala. Nùr is now my staple designer.",
  },
]

export default function CustomerReviews() {
  return (
    <section className="py-20 bg-nur-blush/20 border-b border-nur-border">
      <div className="content-container">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[11px] uppercase tracking-[0.28em] text-nur-rose-dark font-semibold">
            Patron Reflections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal font-medium mt-1">
            Words from the Nùr Woman
          </h2>
          <div className="flex items-center justify-center gap-1 mt-3 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-xs text-nur-muted ml-2 font-medium">4.98 / 5 from over 1,400 verified clients</span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-nur-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <Quote className="w-8 h-8 text-nur-rose/30 absolute top-6 right-6" />

              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-nur-charcoal/85 font-sans leading-relaxed italic mb-6">
                  “{r.text}”
                </p>
              </div>

              <div className="pt-4 border-t border-nur-border flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-serif text-base font-semibold text-nur-charcoal">{r.name}</h4>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-nur-muted">{r.city}</p>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-nur-rose-dark font-medium bg-nur-blush-light px-2.5 py-1 rounded-full border border-nur-border">
                  Verified
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
