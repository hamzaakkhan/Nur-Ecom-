import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <div className="group relative flex flex-col bg-white rounded-xl border border-nur-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <LocalizedClientLink href={`/products/${product.handle}`} className="block relative overflow-hidden bg-nur-blush-light">
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          alt={product.title}
          size="full"
          isFeatured={isFeatured}
          className="!rounded-none !border-none !shadow-none group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Fashion badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-nur-charcoal text-[9px] uppercase tracking-widest font-semibold rounded-full border border-nur-border shadow-xs">
            Nùr Atelier
          </span>
          {cheapestPrice?.price_type === "sale" && (
            <span className="px-2.5 py-1 bg-rose-600 text-white text-[9px] uppercase tracking-widest font-semibold rounded-full shadow-xs">
              Special Privé
            </span>
          )}
        </div>

        {/* Quick view button overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hidden sm:block">
          <div className="w-full py-2.5 bg-white/95 backdrop-blur-md text-nur-charcoal hover:bg-nur-charcoal hover:text-white text-[11px] uppercase tracking-[0.16em] font-semibold text-center rounded-sm shadow-md transition-colors duration-200">
            View Details
          </div>
        </div>
      </LocalizedClientLink>

      {/* Details Area */}
      <div className="p-4 flex flex-col justify-between flex-1 bg-white border-t border-nur-border/60">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-nur-muted mb-1 font-medium">
            <span>Couture</span>
            <span className="text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              In Stock
            </span>
          </div>

          <LocalizedClientLink href={`/products/${product.handle}`}>
            <h3
              className="font-serif text-base sm:text-lg text-nur-charcoal font-medium hover:text-nur-rose-dark transition-colors line-clamp-1"
              data-testid="product-title"
            >
              {product.title}
            </h3>
          </LocalizedClientLink>
        </div>

        <div className="mt-3 pt-3 border-t border-nur-border/40 flex items-center justify-between">
          <div className="flex items-center gap-x-2 text-xs font-semibold text-nur-charcoal">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
          <LocalizedClientLink
            href={`/products/${product.handle}`}
            className="text-[11px] uppercase tracking-wider text-nur-rose-dark hover:text-nur-charcoal font-medium transition-colors"
          >
            Select Size →
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
