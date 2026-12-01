import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Checkout",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="bg-[#FAFAF9] min-h-screen py-12">
      <div className="grid grid-cols-1 small:grid-cols-[1fr_416px] content-container gap-y-8 gap-x-12 large:gap-x-20">
        <div className="bg-white border border-stone-200 rounded-lg p-6 small:p-8">
          <PaymentWrapper cart={cart}>
            <CheckoutForm cart={cart} customer={customer} />
          </PaymentWrapper>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-6 small:p-8 h-fit">
          <CheckoutSummary cart={cart} />
        </div>
      </div>
    </div>
  )
}
