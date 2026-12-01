"use client"

import { motion } from "motion/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Dresses",
    description: "Flowing maxis, evening gowns & day silouhettes",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "Essential",
  },
  {
    name: "Tops & Shirts",
    description: "Crisp cotton poplin, draped silk blouses",
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "New In",
  },
  {
    name: "Trousers & Pants",
    description: "Tailored high-rise trousers & relaxed linen culottes",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "Trending",
  },
  {
    name: "Casual Wear",
    description: "Elevated knitwear, lounge coords & everyday staples",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "Comfort",
  },
  {
    name: "Formal Wear",
    description: "Architectural blazers and structured cocktail attire",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "Occasion",
  },
  {
    name: "Skirts & Sets",
    description: "Pleated midis, pencil cuts & tonal two-piece sets",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    href: "/store",
    tag: "Atelier",
  },
]

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-nur-ivory border-b border-nur-border">
      <div className="content-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-nur-rose-dark font-semibold">
              The Wardrobe
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal font-medium mt-1">
              Shop by Category
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="text-xs uppercase tracking-[0.2em] font-semibold text-nur-charcoal hover:text-nur-rose-dark transition-colors inline-flex items-center gap-1.5 group"
          >
            <span>View All Categories</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </LocalizedClientLink>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <LocalizedClientLink
                href={cat.href}
                className="group relative flex flex-col overflow-hidden rounded-xl bg-nur-blush-light border border-nur-border shadow-sm hover:shadow-xl transition-all duration-500 h-[420px]"
              >
                {/* Background image */}
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  {/* Soft blush & dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-nur-charcoal/80 via-nur-charcoal/20 to-transparent opacity-85 transition-opacity group-hover:opacity-90" />
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-nur-charcoal text-[10px] uppercase tracking-widest font-semibold rounded-full shadow-sm">
                    {cat.tag}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-normal group-hover:text-nur-blush transition-colors duration-200">
                      {cat.name}
                    </h3>
                    <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-nur-charcoal transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-xs text-white/75 mt-1 line-clamp-1 font-sans">
                    {cat.description}
                  </p>
                </div>
              </LocalizedClientLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
