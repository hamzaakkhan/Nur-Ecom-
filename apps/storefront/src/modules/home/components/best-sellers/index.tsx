import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"
import { ArrowRight, Sparkles } from "lucide-react"

export default async function BestSellers({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      limit: 4,
      fields: "*variants.calculated_price",
    },
  }).catch(() => ({ response: { products: [] } }))

  if (!products || products.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-nur-blush-light/60 border-b border-nur-border">
      <div className="content-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-nur-rose-dark font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-nur-rose" />
              <span>Iconic Silhouettes</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-nur-charcoal font-medium">
              Best Sellers & New Arrivals
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="group text-xs uppercase tracking-[0.2em] font-semibold text-nur-charcoal hover:text-nur-rose-dark transition-colors inline-flex items-center gap-2"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </LocalizedClientLink>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product) => (
            <div key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
