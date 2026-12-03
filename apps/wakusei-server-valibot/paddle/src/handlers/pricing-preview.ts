import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  TransactionPricingPreviewRequestSchema,
  TransactionPricingPreviewResponseSchema,
} from '../components'

export const postPricingPreview = os
  .route({
    method: 'POST',
    path: '/pricing-preview',
    tags: ['Pricing preview'],
    summary: 'Preview prices',
    description:
      "Previews calculations for one or more prices. Typically used for building pricing pages.\n\nYou can provide location information when previewing prices. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of:\n\n* `customer_ip_address`: Paddle fetches location using the IP address to calculate totals.\n* `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals.\n* `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.\n\nIf successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices.\n\nEach line item includes `formatted_unit_totals` and `formatted_totals` objects that return totals formatted for the country or region you're working with, including the currency symbol.\n\nYou can work with the preview prices operation using the [`Paddle.PricePreview()`](https://developer.paddle.com/paddlejs/methods/paddle-pricepreview) method in Paddle.js. When working with `Paddle.PricePreview()`, request and response fields are `camelCase` rather than `snake_case`.",
    successDescription: 'The request has succeeded.',
  })
  .input(TransactionPricingPreviewRequestSchema)
  .output(v.object({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
