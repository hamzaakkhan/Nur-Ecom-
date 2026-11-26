"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Mail, ArrowRight, Check } from "lucide-react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-nur-ivory to-nur-blush-light border-b border-nur-border text-center">
      <div className="content-container max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-12 h-12 rounded-full bg-nur-blush border border-nur-border flex items-center justify-center mx-auto mb-4 text-nur-rose-dark">
            <Mail className="w-5 h-5" />
          </div>

          <span className="text-[11px] uppercase tracking-[0.28em] text-nur-rose-dark font-semibold">
            Private Invitations
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal font-medium mt-1 mb-3">
            Subscribe to the Nùr Gazette
          </h2>

          <p className="text-xs sm:text-sm text-nur-muted leading-relaxed max-w-md mx-auto mb-8 font-sans">
            Be the first to preview seasonal capsule releases, intimate runway notes, and enjoy exclusive invitations to our private salon events.
          </p>

          {submitted ? (
            <div className="p-4 rounded-xl bg-nur-blush border border-nur-border text-nur-charcoal inline-flex items-center gap-2 text-xs font-medium">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Thank you for subscribing. Your exclusive welcome gift has been sent to your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full sm:flex-1 px-5 py-3.5 rounded-sm bg-white border border-nur-border text-xs focus:outline-none focus:border-nur-rose text-nur-charcoal placeholder:text-nur-muted shadow-sm"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 bg-nur-charcoal hover:bg-nur-rose-dark text-white text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 rounded-sm shadow-md inline-flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          <p className="text-[11px] text-nur-muted mt-4">
            We value your privacy. You may unsubscribe effortlessly at any time.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
