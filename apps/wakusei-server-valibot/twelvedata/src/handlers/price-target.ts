import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetPriceTarget200ResponseSchema } from '../components'

export const getPriceTarget = os
  .route({
    method: 'GET',
    path: '/price_target',
    tags: ['analysis'],
    summary: 'Price target',
    description:
      "The price target endpoint provides detailed projections of a security's future price as estimated by financial analysts. It returns data including the high, low, and average price targets. This endpoint is useful for users seeking to understand potential future valuations of specific securities based on expert analysis.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      country: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
    }),
  )
  .output(GetPriceTarget200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
