import { Suspense } from "react"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"
import AnnouncementBar from "@modules/layout/components/announcement-bar"
import { User, ShoppingBag } from "lucide-react"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group font-sans">
      <AnnouncementBar />

      <header className="relative bg-nur-ivory/95 backdrop-blur-md border-b border-nur-border duration-200 transition-colors">
        <nav className="content-container flex items-center justify-between w-full h-20 text-xs tracking-wider">
          {/* Mobile hamburger menu & left categories on desktop */}
          <div className="flex-1 basis-0 h-full flex items-center gap-6">
            <div className="h-full flex items-center">
              <SideMenu
                regions={regions}
                locales={locales}
                currentLocale={currentLocale}
              />
            </div>

            {/* Desktop primary fashion links */}
            <div className="hidden medium:flex items-center gap-7 uppercase text-[12px] tracking-[0.16em] font-medium text-nur-charcoal/80">
              <LocalizedClientLink
                href="/store"
                className="hover:text-nur-rose-dark transition-colors duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-nur-rose hover:after:w-full after:transition-all after:duration-200"
              >
                Shop All
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="hover:text-nur-rose-dark transition-colors duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-nur-rose hover:after:w-full after:transition-all after:duration-200"
              >
                New Arrivals
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="hover:text-nur-rose-dark transition-colors duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-nur-rose hover:after:w-full after:transition-all after:duration-200"
              >
                Dresses
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="hover:text-nur-rose-dark transition-colors duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-nur-rose hover:after:w-full after:transition-all after:duration-200"
              >
                Clothing
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="hover:text-nur-rose-dark transition-colors duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-nur-rose hover:after:w-full after:transition-all after:duration-200"
              >
                Collections
              </LocalizedClientLink>
            </div>
          </div>

          {/* Center Brand Identity */}
          <div className="flex flex-col items-center justify-center">
            <LocalizedClientLink
              href="/"
              className="group flex flex-col items-center"
              data-testid="nav-store-link"
            >
              <span className="font-serif text-3xl sm:text-4xl tracking-[0.22em] text-nur-charcoal font-semibold hover:text-nur-rose-dark transition-colors duration-200 uppercase">
                Nùr
              </span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-nur-muted -mt-1 font-sans">
                Haute Femininity
              </span>
            </LocalizedClientLink>
          </div>

          {/* Right Action Icons: Search, Account, Cart */}
          <div className="flex items-center gap-x-5 h-full flex-1 basis-0 justify-end">
            <div className="text-nur-charcoal/80 hover:text-nur-charcoal transition-colors p-1">
              <Search />
            </div>

            <div className="flex items-center gap-x-4 h-full">
              <LocalizedClientLink
                className="hidden small:flex items-center gap-1.5 text-nur-charcoal/80 hover:text-nur-charcoal transition-colors text-[11px] uppercase tracking-wider font-medium p-1"
                href="/account"
                data-testid="nav-account-link"
              >
                <User className="w-4 h-4 text-nur-charcoal/80" />
                <span className="hidden large:inline">Account</span>
              </LocalizedClientLink>
            </div>

            <Suspense
              fallback={
                <LocalizedClientLink
                  className="flex items-center gap-1.5 text-nur-charcoal hover:text-nur-rose-dark transition-colors p-1"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="text-xs font-semibold">(0)</span>
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
