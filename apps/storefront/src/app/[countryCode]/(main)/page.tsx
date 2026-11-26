import { Metadata } from "next"

import Hero from "@modules/home/components/hero"
import CategoryGrid from "@modules/home/components/category-grid"
import FeaturedCollection from "@modules/home/components/featured-collection"
import BestSellers from "@modules/home/components/best-sellers"
import BrandStory from "@modules/home/components/brand-story"
import PromotionalBanner from "@modules/home/components/promotional-banner"
import CustomerReviews from "@modules/home/components/customer-reviews"
import Newsletter from "@modules/home/components/newsletter"
import FeaturedProducts from "@modules/home/components/featured-products"

import { listCollections } from "@lib/data/collections"
import { getRegion, listRegions } from "@lib/data/regions"
import { toJsonLd } from "@lib/util/product-structured-data"
import { getSiteOrigin, listCountryCodes, STORE_NAME } from "@lib/util/site"
import { buildRegionsReturnPolicies } from "@lib/util/store-policies"

export const dynamic = "force-static"
export const revalidate = 60

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])

  return {
    title: "Nùr — Modern Women's Fashion & Luxury Haute Couture",
    description:
      "Discover timeless styles and elegant silhouettes thoughtfully curated for the modern woman. Shop dresses, tops, tailoring, and capsule collections at Nùr.",
    alternates: {
      canonical: `${origin}/${countryCode}`,
      languages: {
        ...Object.fromEntries(
          listCountryCodes(regions).map((code) => [
            `en-${code.toUpperCase()}`,
            `${origin}/${code}`,
          ])
        ),
        "x-default": origin,
      },
    },
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  }).catch(() => ({ collections: [] }))

  if (!region) {
    return null
  }

  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])
  const homeUrl = `${origin}/${countryCode}`
  const returnPolicies = buildRegionsReturnPolicies(regions)
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STORE_NAME,
      url: origin,
      ...(returnPolicies.length
        ? { hasMerchantReturnPolicy: returnPolicies }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: homeUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${homeUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <div className="bg-nur-ivory text-nur-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />

      {/* C. Hero Section */}
      <Hero />

      {/* D. Shop by Category */}
      <CategoryGrid />

      {/* E. Best Sellers & New Arrivals from Live Medusa API */}
      <BestSellers region={region} />

      {/* F. Featured Collection Editorial */}
      <FeaturedCollection />

      {/* Dynamic Collection Rails from Medusa (if configured) */}
      {collections && collections.length > 0 && (
        <FeaturedProducts collections={collections} region={region} />
      )}

      {/* H. Brand Story */}
      <BrandStory />

      {/* I. Promotional Banner */}
      <PromotionalBanner />

      {/* J. Customer Reviews */}
      <CustomerReviews />

      {/* K. Newsletter Subscription */}
      <Newsletter />
    </div>
  )
}
