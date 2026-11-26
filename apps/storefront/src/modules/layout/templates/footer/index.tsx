import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Mail, ArrowRight, ShieldCheck, RefreshCw, Sparkles, Heart } from "lucide-react"

export default async function Footer() {
  const [{ collections: _collections }, _productCategories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields:
        "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])

  return (
    <footer className="bg-nur-ivory border-t border-nur-border w-full text-nur-charcoal font-sans">
      {/* Brand value pillars */}
      <div className="border-b border-nur-border bg-nur-blush/40 py-8">
        <div className="content-container grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center gap-2 p-2">
            <Sparkles className="w-5 h-5 text-nur-rose-dark" />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Exquisite Craft</h4>
            <p className="text-[12px] text-nur-muted">Artisanal finishes and refined natural textiles</p>
          </div>
          <div className="flex flex-col items-center gap-2 p-2">
            <RefreshCw className="w-5 h-5 text-nur-rose-dark" />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Complimentary Returns</h4>
            <p className="text-[12px] text-nur-muted">30 days prepaid effortless exchange service</p>
          </div>
          <div className="flex flex-col items-center gap-2 p-2">
            <ShieldCheck className="w-5 h-5 text-nur-rose-dark" />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Bespoke Concierge</h4>
            <p className="text-[12px] text-nur-muted">Dedicated client stylists 7 days a week</p>
          </div>
          <div className="flex flex-col items-center gap-2 p-2">
            <Heart className="w-5 h-5 text-nur-rose-dark" />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Modern Femininity</h4>
            <p className="text-[12px] text-nur-muted">Thoughtfully shaped silhouettes for every woman</p>
          </div>
        </div>
      </div>

      <div className="content-container py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand info & mission */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <LocalizedClientLink href="/" className="inline-block">
              <span className="font-serif text-3xl sm:text-4xl tracking-[0.2em] font-semibold uppercase text-nur-charcoal">
                Nùr
              </span>
            </LocalizedClientLink>
            <p className="text-xs sm:text-sm text-nur-muted leading-relaxed max-w-sm">
              Discover timeless silhouettes, thoughtful tailoring, and an empowering expression of modern femininity. Designed in Paris, worn worldwide.
            </p>

            {/* Newsletter Subscription */}
            <div className="mt-4 flex flex-col gap-2 max-w-sm">
              <label htmlFor="newsletter-email" className="text-[11px] uppercase tracking-widest font-medium text-nur-charcoal">
                Join the Nùr Society
              </label>
              <p className="text-xs text-nur-muted">
                Receive private collection previews, runway invitations, and 10% off your initial order.
              </p>
              <div className="flex items-center mt-1 border-b border-nur-charcoal py-1">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email address"
                  className="bg-transparent text-xs w-full focus:outline-none placeholder:text-nur-muted"
                />
                <button
                  aria-label="Subscribe to newsletter"
                  className="p-1 hover:text-nur-rose-dark transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-4 text-nur-charcoal/70 text-xs font-medium tracking-wider">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-nur-rose-dark transition-colors">
                Instagram
              </a>
              <span>•</span>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-nur-rose-dark transition-colors">
                Facebook
              </a>
              <span>•</span>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest" className="hover:text-nur-rose-dark transition-colors">
                Pinterest
              </a>
              <span>•</span>
              <a href="mailto:concierge@nur-fashion.com" aria-label="Email Concierge" className="hover:text-nur-rose-dark transition-colors inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-nur-charcoal">
              Shop Collections
            </span>
            <ul className="flex flex-col gap-2 text-xs text-nur-muted">
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  All Collections
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  New Arrivals
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  Dresses & Gowns
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  Trousers & Tailoring
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  Silk Tops & Shirts
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/store" className="hover:text-nur-charcoal transition-colors">
                  Capsule Wardrobes
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Client Concierge */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-nur-charcoal">
              Client Concierge
            </span>
            <ul className="flex flex-col gap-2 text-xs text-nur-muted">
              <li>
                <LocalizedClientLink href="/shipping" className="hover:text-nur-charcoal transition-colors">
                  Complimentary Shipping
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/returns" className="hover:text-nur-charcoal transition-colors">
                  Returns & Exchanges
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/account" className="hover:text-nur-charcoal transition-colors">
                  Order Tracking
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/contact" className="hover:text-nur-charcoal transition-colors">
                  Book a Virtual Stylist
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/contact" className="hover:text-nur-charcoal transition-colors">
                  Contact Us
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Maison Nùr */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-nur-charcoal">
              Maison Nùr
            </span>
            <ul className="flex flex-col gap-2 text-xs text-nur-muted">
              <li>
                <LocalizedClientLink href="/about" className="hover:text-nur-charcoal transition-colors">
                  Our Philosophy
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/terms" className="hover:text-nur-charcoal transition-colors">
                  Sustainable Sourcing
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/privacy" className="hover:text-nur-charcoal transition-colors">
                  Privacy Policy
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/terms" className="hover:text-nur-charcoal transition-colors">
                  Terms of Service
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-nur-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-nur-muted gap-4">
          <p>© {new Date().getFullYear()} Nùr Couture. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>American Express</span>
            <span>Apple Pay</span>
            <span>Klarna</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
