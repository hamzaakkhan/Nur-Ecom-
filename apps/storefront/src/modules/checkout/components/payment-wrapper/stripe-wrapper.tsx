"use client"

import { Stripe, StripeElementsOptions } from "@stripe/stripe-js"
import { Elements } from "@stripe/react-stripe-js"
import { HttpTypes } from "@medusajs/types"
import { createContext } from "react"

type StripeWrapperProps = {
  paymentSession: HttpTypes.StorePaymentSession
  stripeKey?: string
  stripePromise: Promise<Stripe | null> | null
  cart?: HttpTypes.StoreCart
  children: React.ReactNode
}

export const StripeContext = createContext<{
  ready: boolean
  cart?: HttpTypes.StoreCart
}>({ ready: false })

const StripeWrapper: React.FC<StripeWrapperProps> = ({
  paymentSession,
  stripeKey,
  stripePromise,
  cart,
  children,
}) => {
  const address = cart?.shipping_address || cart?.billing_address

  const options: StripeElementsOptions = {
    clientSecret: paymentSession!.data?.client_secret as string | undefined,
    appearance: {
      theme: "stripe",
      variables: {
        colorPrimary: "#000000",
        colorBackground: "#ffffff",
        colorText: "#18181b",
        colorDanger: "#df1b41",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        borderRadius: "8px",
        fontSizeBase: "14px",
      },
      rules: {
        ".Tab": {
          border: "1px solid #e4e4e7",
          boxShadow: "none",
        },
        ".Tab:hover": {
          border: "1px solid #a1a1aa",
        },
        ".Tab--selected": {
          borderColor: "#000000",
          boxShadow: "0 0 0 1px #000000",
        },
        ".Input": {
          border: "1px solid #e4e4e7",
          boxShadow: "none",
        },
        ".Input:focus": {
          borderColor: "#000000",
          boxShadow: "0 0 0 1px #000000",
        },
      },
    },
    locale: "en",
  }

  if (!stripeKey) {
    throw new Error(
      "Stripe key is missing. Set the NEXT_PUBLIC_STRIPE_KEY (Stripe) or NEXT_PUBLIC_MEDUSA_PAYMENTS_PUBLISHABLE_KEY (Medusa Payments) environment variable."
    )
  }

  if (!stripePromise) {
    throw new Error(
      "Stripe promise is missing. Make sure you have provided a valid Stripe key."
    )
  }

  if (!paymentSession?.data?.client_secret) {
    throw new Error(
      "Stripe client secret is missing. Cannot initialize Stripe."
    )
  }

  return (
    <StripeContext.Provider value={{ ready: true, cart }}>
      <Elements options={options} stripe={stripePromise}>
        {children}
      </Elements>
    </StripeContext.Provider>
  )
}

export default StripeWrapper
