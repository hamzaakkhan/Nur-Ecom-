"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Sparkles, Truck, ShieldCheck, Heart } from "lucide-react"

const announcements = [
  { text: "Complimentary Express Shipping on Orders Over $150", icon: Truck },
  { text: "Nùr Haute Collection 2026 — New Silks & Linens Just Arrived", icon: Sparkles },
  { text: "Elegance in Every Detail — Handcrafted Modern Femininity", icon: Heart },
  { text: "Seamless Returns & Exchanges within 30 Days", icon: ShieldCheck },
]

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const current = announcements[index]
  const Icon = current.icon

  return (
    <div className="bg-nur-charcoal text-nur-blush-light text-[11px] sm:text-xs tracking-widest uppercase font-medium py-2 px-4 border-b border-nur-charcoal/20 select-none overflow-hidden">
      <div className="content-container flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-nur-blush/70 text-[10px] tracking-widest">
          <span>PARIS</span>
          <span>•</span>
          <span>MILAN</span>
          <span>•</span>
          <span>NEW YORK</span>
        </div>

        <div className="flex-1 flex justify-center items-center h-4 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-center gap-2 text-center"
            >
              <Icon className="w-3.5 h-3.5 text-nur-rose" />
              <span>{current.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden md:flex items-center gap-4 text-nur-blush/70 text-[10px] tracking-widest">
          <span>CURATED LUXURY</span>
        </div>
      </div>
    </div>
  )
}
