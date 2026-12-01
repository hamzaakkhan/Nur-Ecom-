import React from "react"
import {
  Text,
  Column,
  Container,
  Heading,
  Html,
  Img,
  Row,
  Section,
  Tailwind,
  Head,
  Preview,
  Body,
  Link,
  Hr,
  render,
} from "@react-email/components"
import { BigNumberValue, CustomerDTO, OrderDTO } from "@medusajs/framework/types"

type OrderPlacedEmailProps = {
  order: OrderDTO & {
    customer?: CustomerDTO
  }
  email_banner?: {
    body: string
    title: string
    url: string
  }
}

export function OrderPlacedEmailComponent({ order, email_banner }: OrderPlacedEmailProps) {
  const shouldDisplayBanner = email_banner && "title" in email_banner

  const formatter = new Intl.NumberFormat([], {
    style: "currency",
    currencyDisplay: "narrowSymbol",
    currency: order.currency_code || "CAD",
  })

  const formatPrice = (price: BigNumberValue) => {
    if (typeof price === "number") {
      return formatter.format(price)
    }
    if (typeof price === "string") {
      return formatter.format(parseFloat(price))
    }
    return price?.toString() || ""
  }

  const firstName =
    order.customer?.first_name ||
    order.shipping_address?.first_name ||
    "Valued Client"

  const shippingAddress = order.shipping_address

  const isPublicImageUrl = (url?: string | null): url is string => {
    if (!url) return false
    return (
      (url.startsWith("https://") || url.startsWith("http://")) &&
      !url.includes("localhost") &&
      !url.includes("127.0.0.1")
    )
  }

  const serifFont = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
  const sansFont = "'Montserrat', 'Helvetica Neue', Arial, sans-serif"

  return React.createElement(
    Tailwind as any,
    null,
    React.createElement(
      Html as any,
      { lang: "en" },
      React.createElement(Head as any, null),
      React.createElement(
        Preview as any,
        null,
        `Order #${order.display_id} Confirmed — Thank you for shopping with NUR`
      ),
      React.createElement(
        Body as any,
        {
          style: {
            backgroundColor: "#FAFAF9",
            fontFamily: sansFont,
            margin: "0",
            padding: "32px 16px",
            color: "#1C1917",
          },
        },
        React.createElement(
          Container as any,
          {
            style: {
              backgroundColor: "#FFFFFF",
              maxWidth: "600px",
              margin: "0 auto",
              border: "1px solid #E7E5E4",
            },
          },
          // Brand Header
          React.createElement(
            Section as any,
            {
              style: {
                backgroundColor: "#1C1917",
                padding: "32px 40px",
                textAlign: "center" as const,
              },
            },
            React.createElement(
              Text as any,
              {
                style: {
                  fontFamily: serifFont,
                  fontSize: "28px",
                  fontWeight: "600",
                  letterSpacing: "0.35em",
                  color: "#FFFFFF",
                  margin: "0",
                  textTransform: "uppercase" as const,
                },
              },
              "NUR"
            ),
            React.createElement(
              Text as any,
              {
                style: {
                  fontFamily: sansFont,
                  fontSize: "10px",
                  letterSpacing: "0.25em",
                  color: "#D6D3D1",
                  margin: "6px 0 0 0",
                  textTransform: "uppercase" as const,
                },
              },
              "ATELIER & READY-TO-WEAR"
            )
          ),

          // Gold Accent Line
          React.createElement(Section as any, {
            style: {
              height: "2px",
              backgroundColor: "#A16207",
              width: "100%",
            },
          }),

          // Confirmation Hero
          React.createElement(
            Section as any,
            {
              style: {
                padding: "40px 40px 28px 40px",
                textAlign: "center" as const,
              },
            },
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase" as const,
                  color: "#A16207",
                  fontWeight: "600",
                  margin: "0 0 12px 0",
                },
              },
              "Order Confirmed"
            ),
            React.createElement(
              Heading as any,
              {
                style: {
                  fontFamily: serifFont,
                  fontSize: "30px",
                  fontWeight: "500",
                  color: "#1C1917",
                  margin: "0 0 12px 0",
                  lineHeight: "1.25",
                },
              },
              `Thank you, ${firstName}`
            ),
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "14px",
                  lineHeight: "1.6",
                  color: "#57534E",
                  margin: "0 auto",
                  maxWidth: "420px",
                },
              },
              "We have received your order and our atelier is preparing your pieces with care. You will receive a shipping confirmation as soon as your parcel is on its way."
            ),
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "12px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase" as const,
                  color: "#78716C",
                  margin: "20px 0 0 0",
                },
              },
              `Order No. #${order.display_id}`
            )
          ),

          // Optional Promotional Banner
          shouldDisplayBanner
            ? React.createElement(
                Section as any,
                {
                  style: {
                    margin: "0 40px 28px 40px",
                    padding: "20px 24px",
                    backgroundColor: "#F5F5F4",
                    borderLeft: "3px solid #A16207",
                  },
                },
                React.createElement(
                  Row as any,
                  null,
                  React.createElement(
                    Column as any,
                    { align: "left" },
                    React.createElement(
                      Text as any,
                      {
                        style: {
                          fontFamily: serifFont,
                          fontSize: "18px",
                          fontWeight: "600",
                          color: "#1C1917",
                          margin: "0 0 4px 0",
                        },
                      },
                      email_banner.title
                    ),
                    React.createElement(
                      Text as any,
                      {
                        style: {
                          fontSize: "13px",
                          color: "#57534E",
                          margin: "0",
                        },
                      },
                      email_banner.body
                    )
                  ),
                  React.createElement(
                    Column as any,
                    { align: "right" },
                    React.createElement(
                      Link as any,
                      {
                        href: email_banner.url,
                        style: {
                          fontSize: "11px",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase" as const,
                          color: "#1C1917",
                          fontWeight: "600",
                          textDecoration: "underline",
                        },
                      },
                      "Explore"
                    )
                  )
                )
              )
            : null,

          React.createElement(Hr as any, {
            style: {
              borderColor: "#E7E5E4",
              margin: "0 40px",
            },
          }),

          // Order Items
          React.createElement(
            Section as any,
            {
              style: {
                padding: "28px 40px 12px 40px",
              },
            },
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase" as const,
                  color: "#78716C",
                  fontWeight: "600",
                  margin: "0 0 16px 0",
                },
              },
              "Your Selection"
            ),
            order.items?.map((item) =>
              React.createElement(
                Row as any,
                {
                  key: item.id,
                  style: {
                    paddingBottom: "20px",
                    marginBottom: "20px",
                    borderBottom: "1px solid #F5F5F4",
                  },
                },
                React.createElement(
                  Column as any,
                  {
                    style: {
                      width: "96px",
                      verticalAlign: "top",
                    },
                  },
                  isPublicImageUrl(item.thumbnail)
                    ? React.createElement(Img as any, {
                        src: item.thumbnail,
                        alt: item.product_title ?? "Product",
                        width: "96",
                        height: "120",
                        style: {
                          width: "96px",
                          height: "120px",
                          objectFit: "cover" as const,
                          borderRadius: "4px",
                          display: "block",
                          backgroundColor: "#F5F5F4",
                          border: "1px solid #E7E5E4",
                        },
                      })
                    : React.createElement(
                        "div",
                        {
                          style: {
                            width: "96px",
                            height: "120px",
                            backgroundColor: "#F5F5F4",
                            borderRadius: "4px",
                            border: "1px solid #E7E5E4",
                            textAlign: "center" as const,
                            lineHeight: "120px",
                            fontFamily: serifFont,
                            fontSize: "14px",
                            letterSpacing: "0.25em",
                            color: "#A8A29E",
                          },
                        },
                        "NUR"
                      )
                ),
                React.createElement(
                  Column as any,
                  {
                    style: {
                      paddingLeft: "20px",
                      verticalAlign: "top",
                    },
                  },
                  React.createElement(
                    Text as any,
                    {
                      style: {
                        fontFamily: serifFont,
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "#1C1917",
                        margin: "0 0 4px 0",
                      },
                    },
                    item.product_title
                  ),
                  item.variant_title
                    ? React.createElement(
                        Text as any,
                        {
                          style: {
                            fontSize: "12px",
                            color: "#78716C",
                            margin: "0 0 4px 0",
                            letterSpacing: "0.04em",
                          },
                        },
                        `Size / Option: ${item.variant_title}`
                      )
                    : null,
                  React.createElement(
                    Text as any,
                    {
                      style: {
                        fontSize: "12px",
                        color: "#78716C",
                        margin: "0",
                      },
                    },
                    `Qty: ${item.quantity}`
                  )
                ),
                React.createElement(
                  Column as any,
                  {
                    align: "right",
                    style: {
                      verticalAlign: "top",
                      width: "100px",
                    },
                  },
                  React.createElement(
                    Text as any,
                    {
                      style: {
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1C1917",
                        margin: "0",
                      },
                    },
                    formatPrice(item.total)
                  )
                )
              )
            )
          ),

          // Order Summary
          React.createElement(
            Section as any,
            {
              style: {
                padding: "8px 40px 28px 40px",
              },
            },
            React.createElement(
              Row as any,
              { style: { marginBottom: "8px" } },
              React.createElement(
                Column as any,
                { style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  { style: { fontSize: "13px", color: "#57534E", margin: "0" } },
                  "Subtotal"
                )
              ),
              React.createElement(
                Column as any,
                { align: "right", style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  { style: { fontSize: "13px", color: "#1C1917", margin: "0" } },
                  formatPrice(order.item_total)
                )
              )
            ),
            order.shipping_methods?.map((method) =>
              React.createElement(
                Row as any,
                { key: method.id, style: { marginBottom: "8px" } },
                React.createElement(
                  Column as any,
                  { style: { width: "50%" } },
                  React.createElement(
                    Text as any,
                    { style: { fontSize: "13px", color: "#57534E", margin: "0" } },
                    method.name || "Shipping"
                  )
                ),
                React.createElement(
                  Column as any,
                  { align: "right", style: { width: "50%" } },
                  React.createElement(
                    Text as any,
                    { style: { fontSize: "13px", color: "#1C1917", margin: "0" } },
                    formatPrice(method.total)
                  )
                )
              )
            ),
            React.createElement(
              Row as any,
              { style: { marginBottom: "16px" } },
              React.createElement(
                Column as any,
                { style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  { style: { fontSize: "13px", color: "#57534E", margin: "0" } },
                  "Estimated Tax"
                )
              ),
              React.createElement(
                Column as any,
                { align: "right", style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  { style: { fontSize: "13px", color: "#1C1917", margin: "0" } },
                  formatPrice(order.tax_total || 0)
                )
              )
            ),
            React.createElement(Hr as any, {
              style: { borderColor: "#E7E5E4", margin: "0 0 16px 0" },
            }),
            React.createElement(
              Row as any,
              null,
              React.createElement(
                Column as any,
                { style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  {
                    style: {
                      fontSize: "14px",
                      fontWeight: "600",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase" as const,
                      color: "#1C1917",
                      margin: "0",
                    },
                  },
                  "Total"
                )
              ),
              React.createElement(
                Column as any,
                { align: "right", style: { width: "50%" } },
                React.createElement(
                  Text as any,
                  {
                    style: {
                      fontFamily: serifFont,
                      fontSize: "20px",
                      fontWeight: "600",
                      color: "#1C1917",
                      margin: "0",
                    },
                  },
                  formatPrice(order.total)
                )
              )
            )
          ),

          // Shipping Address
          shippingAddress
            ? React.createElement(
                Section as any,
                {
                  style: {
                    backgroundColor: "#FAFAF9",
                    padding: "24px 40px",
                    borderTop: "1px solid #E7E5E4",
                  },
                },
                React.createElement(
                  Text as any,
                  {
                    style: {
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase" as const,
                      color: "#78716C",
                      fontWeight: "600",
                      margin: "0 0 8px 0",
                    },
                  },
                  "Shipping Destination"
                ),
                React.createElement(
                  Text as any,
                  {
                    style: {
                      fontSize: "13px",
                      lineHeight: "1.6",
                      color: "#44403C",
                      margin: "0",
                    },
                  },
                  `${shippingAddress.first_name || ""} ${shippingAddress.last_name || ""}`.trim(),
                  React.createElement("br", null),
                  shippingAddress.address_1 || "",
                  shippingAddress.address_2 ? `, ${shippingAddress.address_2}` : "",
                  React.createElement("br", null),
                  `${shippingAddress.city || ""}${shippingAddress.province ? `, ${shippingAddress.province}` : ""} ${shippingAddress.postal_code || ""}`.trim(),
                  React.createElement("br", null),
                  (shippingAddress.country_code || "").toUpperCase()
                )
              )
            : null,

          // Footer
          React.createElement(
            Section as any,
            {
              style: {
                backgroundColor: "#1C1917",
                padding: "28px 40px",
                textAlign: "center" as const,
              },
            },
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "12px",
                  color: "#D6D3D1",
                  margin: "0 0 8px 0",
                },
              },
              "Questions about your order? Simply reply to this email to reach our concierge."
            ),
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "11px",
                  color: "#78716C",
                  margin: "0 0 12px 0",
                },
              },
              `Reference: ${order.id}`
            ),
            React.createElement(
              Text as any,
              {
                style: {
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  color: "#78716C",
                  margin: "0",
                },
              },
              `© ${new Date().getFullYear()} NUR. All rights reserved.`
            )
          )
        )
      )
    )
  )
}

export const orderPlacedEmail = async (props: OrderPlacedEmailProps): Promise<string> => {
  return await render(OrderPlacedEmailComponent(props) as any)
}
