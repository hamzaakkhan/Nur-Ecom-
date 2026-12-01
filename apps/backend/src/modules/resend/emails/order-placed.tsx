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

  return React.createElement(
    Tailwind as any,
    null,
    React.createElement(
      Html as any,
      { className: "font-sans bg-gray-100" },
      React.createElement(Head as any, null),
      React.createElement(Preview as any, null, "Thank you for your order"),
      React.createElement(
        Body as any,
        { className: "bg-white my-10 mx-auto w-full max-w-2xl" },
        // Header
        React.createElement(
          Section as any,
          { className: "bg-[#27272a] text-white px-6 py-4" },
          React.createElement(
            "svg",
            {
              width: "20",
              height: "20",
              viewBox: "0 0 20 20",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
            },
            React.createElement("path", {
              d: "M16.2447 3.92183L12.1688 1.57686C10.8352 0.807712 9.20112 0.807712 7.86753 1.57686L3.77285 3.92183C2.45804 4.69098 1.63159 6.11673 1.63159 7.63627V12.345C1.63159 13.8833 2.45804 15.2903 3.77285 16.0594L7.84875 18.4231C9.18234 19.1923 10.8165 19.1923 12.15 18.4231L16.2259 16.0594C17.5595 15.2903 18.3672 13.8833 18.3672 12.345V7.63627C18.4048 6.11673 17.5783 4.69098 16.2447 3.92183ZM10.0088 14.1834C7.69849 14.1834 5.82019 12.3075 5.82019 10C5.82019 7.69255 7.69849 5.81657 10.0088 5.81657C12.3191 5.81657 14.2162 7.69255 14.2162 10C14.2162 12.3075 12.3379 14.1834 10.0088 14.1834Z",
              fill: "currentColor",
            })
          )
        ),
        // Thank You Container
        React.createElement(
          Container as any,
          { className: "p-6" },
          React.createElement(
            Heading as any,
            { className: "text-2xl font-bold text-center text-gray-800" },
            `Thank you for your order, ${order.customer?.first_name || order.shipping_address?.first_name || "Valued Customer"}`
          ),
          React.createElement(
            Text as any,
            { className: "text-center text-gray-600 mt-2" },
            "We're processing your order and will notify you when it ships."
          )
        ),
        // Promotional Banner
        shouldDisplayBanner
          ? React.createElement(
              Container as any,
              {
                className: "mb-4 rounded-lg p-7",
                style: {
                  background: "linear-gradient(to right, #3b82f6, #4f46e5)",
                },
              },
              React.createElement(
                Section as any,
                null,
                React.createElement(
                  Row as any,
                  null,
                  React.createElement(
                    Column as any,
                    { align: "left" },
                    React.createElement(
                      Heading as any,
                      { className: "text-white text-xl font-semibold" },
                      email_banner.title
                    ),
                    React.createElement(
                      Text as any,
                      { className: "text-white mt-2" },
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
                        className: "font-semibold px-2 text-white underline",
                      },
                      "Shop Now"
                    )
                  )
                )
              )
            )
          : null,
        // Items Container
        React.createElement(
          Container as any,
          { className: "px-6" },
          React.createElement(
            Heading as any,
            { className: "text-xl font-semibold text-gray-800 mb-4" },
            "Your Items"
          ),
          React.createElement(
            Row as any,
            null,
            React.createElement(
              Column as any,
              null,
              React.createElement(
                Text as any,
                { className: "text-sm m-0 my-2 text-gray-500" },
                `Order ID: #${order.display_id}`
              )
            )
          ),
          order.items?.map((item) =>
            React.createElement(
              Section as any,
              { key: item.id, className: "border-b border-gray-200 py-4" },
              React.createElement(
                Row as any,
                null,
                React.createElement(
                  Column as any,
                  { className: "w-1/3" },
                  item.thumbnail
                    ? React.createElement(Img as any, {
                        src: item.thumbnail,
                        alt: item.product_title ?? "",
                        className: "rounded-lg",
                        width: "100%",
                      })
                    : null
                ),
                React.createElement(
                  Column as any,
                  { className: "w-2/3 pl-4" },
                  React.createElement(
                    Text as any,
                    { className: "text-lg font-semibold text-gray-800" },
                    item.product_title
                  ),
                  React.createElement(
                    Text as any,
                    { className: "text-gray-600" },
                    item.variant_title
                  ),
                  React.createElement(
                    Text as any,
                    { className: "text-gray-800 mt-2 font-bold" },
                    formatPrice(item.total)
                  )
                )
              )
            )
          ),
          // Order Summary
          React.createElement(
            Section as any,
            { className: "mt-8" },
            React.createElement(
              Heading as any,
              { className: "text-xl font-semibold text-gray-800 mb-4" },
              "Order Summary"
            ),
            React.createElement(
              Row as any,
              { className: "text-gray-600" },
              React.createElement(
                Column as any,
                { className: "w-1/2" },
                React.createElement(Text as any, { className: "m-0" }, "Subtotal")
              ),
              React.createElement(
                Column as any,
                { className: "w-1/2 text-right" },
                React.createElement(
                  Text as any,
                  { className: "m-0" },
                  formatPrice(order.item_total)
                )
              )
            ),
            order.shipping_methods?.map((method) =>
              React.createElement(
                Row as any,
                { key: method.id, className: "text-gray-600" },
                React.createElement(
                  Column as any,
                  { className: "w-1/2" },
                  React.createElement(Text as any, { className: "m-0" }, method.name)
                ),
                React.createElement(
                  Column as any,
                  { className: "w-1/2 text-right" },
                  React.createElement(
                    Text as any,
                    { className: "m-0" },
                    formatPrice(method.total)
                  )
                )
              )
            ),
            React.createElement(
              Row as any,
              { className: "text-gray-600" },
              React.createElement(
                Column as any,
                { className: "w-1/2" },
                React.createElement(Text as any, { className: "m-0" }, "Tax")
              ),
              React.createElement(
                Column as any,
                { className: "w-1/2 text-right" },
                React.createElement(
                  Text as any,
                  { className: "m-0" },
                  formatPrice(order.tax_total || 0)
                )
              )
            ),
            React.createElement(
              Row as any,
              { className: "border-t border-gray-200 mt-4 text-gray-800 font-bold" },
              React.createElement(
                Column as any,
                { className: "w-1/2" },
                React.createElement(Text as any, null, "Total")
              ),
              React.createElement(
                Column as any,
                { className: "w-1/2 text-right" },
                React.createElement(Text as any, null, formatPrice(order.total))
              )
            )
          )
        ),
        // Footer
        React.createElement(
          Section as any,
          { className: "bg-gray-50 p-6 mt-10" },
          React.createElement(
            Text as any,
            { className: "text-center text-gray-500 text-sm" },
            "If you have any questions, reply to this email."
          ),
          React.createElement(
            Text as any,
            { className: "text-center text-gray-500 text-sm" },
            `Order Reference: ${order.id}`
          ),
          React.createElement(
            Text as any,
            { className: "text-center text-gray-400 text-xs mt-4" },
            `© ${new Date().getFullYear()} All rights reserved.`
          )
        )
      )
    )
  )
}

export const orderPlacedEmail = async (props: OrderPlacedEmailProps): Promise<string> => {
  return await render(OrderPlacedEmailComponent(props) as any)
}
