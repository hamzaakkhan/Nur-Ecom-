import { Heading } from "@modules/common/components/ui"
import { cookies as nextCookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const cookies = await nextCookies()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  return (
    <div className="py-12 bg-[#FAFAF9] min-h-[calc(100vh-64px)]">
      <div className="content-container flex flex-col justify-center items-center gap-y-8 max-w-4xl h-full w-full">
        {isOnboarding && <OnboardingCta orderId={order.id} />}
        <div
          className="flex flex-col gap-6 max-w-4xl h-full bg-white border border-stone-200 rounded-lg w-full p-8 small:p-12 shadow-sm"
          data-testid="order-complete-container"
        >
          <div className="border-b border-stone-200 pb-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A16207] font-semibold block mb-2">
              Order Confirmed
            </span>
            <Heading
              level="h1"
              className="flex flex-col gap-y-2 text-[#1C1917] text-3xl font-normal tracking-tight"
            >
              <span>Thank you for your order.</span>
              <span className="text-lg text-[#57534E] font-normal">
                Your order was placed successfully and is being prepared.
              </span>
            </Heading>
          </div>
          <OrderDetails order={order} />
          <div className="border-t border-stone-200 pt-6">
            <Heading level="h2" className="flex flex-row text-2xl font-normal text-[#1C1917] mb-4">
              Order Summary
            </Heading>
            <Items order={order} />
            <div className="mt-4">
              <CartTotals totals={order} />
            </div>
          </div>
          <div className="border-t border-stone-200 pt-6">
            <ShippingDetails order={order} />
          </div>
          <div className="border-t border-stone-200 pt-6">
            <PaymentDetails order={order} />
          </div>
          <div className="border-t border-stone-200 pt-6">
            <Help />
          </div>
        </div>
      </div>
    </div>
  )
}
