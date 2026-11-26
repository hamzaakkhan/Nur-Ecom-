import { Radio as RadioGroupOption } from "@headlessui/react"
import { Text, clx } from "@modules/common/components/ui"
import React, { useContext } from "react"

import Radio from "@modules/common/components/radio"

import { getPaymentInfo, isManual } from "@lib/constants"
import { getPaymentErrorMessage } from "@lib/util/payment-error"
import SkeletonCardDetails from "@modules/skeletons/components/skeleton-card-details"
import { PaymentElement } from "@stripe/react-stripe-js"
import { StripePaymentElementChangeEvent, StripePaymentElementOptions } from "@stripe/stripe-js"
import PaymentTest from "../payment-test"
import { StripeContext } from "../payment-wrapper/stripe-wrapper"

type PaymentContainerProps = {
  paymentProviderId: string
  selectedPaymentOptionId: string | null
  disabled?: boolean
  children?: React.ReactNode
}

const PaymentContainer: React.FC<PaymentContainerProps> = ({
  paymentProviderId,
  selectedPaymentOptionId,
  disabled = false,
  children,
}) => {
  const isDevelopment = process.env.NODE_ENV === "development"
  const paymentInfo = getPaymentInfo(paymentProviderId)

  return (
    <RadioGroupOption
      key={paymentProviderId}
      value={paymentProviderId}
      disabled={disabled}
      className={clx(
        "flex flex-col gap-y-3 text-small-regular cursor-pointer p-5 border rounded-lg mb-3 transition-all duration-200 bg-white hover:border-ui-border-interactive",
        {
          "border-2 border-ui-border-interactive shadow-sm ring-1 ring-ui-border-interactive/20":
            selectedPaymentOptionId === paymentProviderId,
          "border-ui-border-base":
            selectedPaymentOptionId !== paymentProviderId,
        }
      )}
    >
      <div className="flex items-center justify-between ">
        <div className="flex items-center gap-x-4">
          <Radio checked={selectedPaymentOptionId === paymentProviderId} />
          <Text className="text-base-regular">
            {paymentInfo?.title || paymentProviderId}
          </Text>
          {isManual(paymentProviderId) && isDevelopment && (
            <PaymentTest className="hidden small:block" />
          )}
        </div>
        <span className="justify-self-end text-ui-fg-base">
          {paymentInfo?.icon}
        </span>
      </div>
      {isManual(paymentProviderId) && isDevelopment && (
        <PaymentTest className="small:hidden text-[10px]" />
      )}
      {children}
    </RadioGroupOption>
  )
}

export default PaymentContainer

export const StripePaymentContainer = ({
  paymentProviderId,
  selectedPaymentOptionId,
  disabled = false,
  setError,
  setPaymentComplete,
}: Omit<PaymentContainerProps, "children"> & {
  setError: (error: string | null) => void
  setPaymentComplete: (complete: boolean) => void
}) => {
  const { ready: stripeReady, cart } = useContext(StripeContext)

  const address = cart?.shipping_address || cart?.billing_address

  const paymentElementOptions: StripePaymentElementOptions = {
    layout: {
      type: "tabs",
      defaultCollapsed: false,
    },
    fields: {
      billingDetails: {
        name: "never",
        email: "never",
        phone: "never",
        address: {
          country: "never",
          postalCode: "auto",
        },
      },
    },
    defaultValues: {
      billingDetails: {
        name: address
          ? `${address.first_name || ""} ${address.last_name || ""}`.trim()
          : undefined,
        email: cart?.email || undefined,
        phone: address?.phone || undefined,
        address: {
          line1: address?.address_1 || undefined,
          line2: address?.address_2 || undefined,
          city: address?.city || undefined,
          state: address?.province || undefined,
          postal_code: address?.postal_code || undefined,
          country: address?.country_code?.toUpperCase() || "CA",
        },
      },
    },
  }

  return (
    <PaymentContainer
      paymentProviderId={paymentProviderId}
      selectedPaymentOptionId={selectedPaymentOptionId}
      disabled={disabled}
    >
      {selectedPaymentOptionId === paymentProviderId &&
        (stripeReady ? (
          <div className="pt-3 pb-1 border-t border-ui-border-subtle mt-3 transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <Text className="txt-compact-small-plus text-ui-fg-base">
                Card details
              </Text>
              <span className="flex items-center gap-x-1 text-ui-fg-muted text-[11px]">
                <svg
                  className="w-3.5 h-3.5 inline-block text-ui-fg-subtle"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Encrypted & Secure 256-bit SSL
              </span>
            </div>
            <PaymentElement
              options={paymentElementOptions}
              onChange={(e: StripePaymentElementChangeEvent) => {
                setError(null)
                setPaymentComplete(e.complete)
              }}
              // Without a handler Stripe.js reports a failed mount as an
              // unhandled "payment Element loaderror" and the option renders
              // blank with no explanation. Surface it in the checkout's own
              // error slot instead.
              onLoadError={(e) => {
                setPaymentComplete(false)
                setError(
                  getPaymentErrorMessage(e.error) ??
                    "Could not load the payment methods."
                )
              }}
            />
          </div>
        ) : (
          <SkeletonCardDetails />
        ))}
    </PaymentContainer>
  )
}
