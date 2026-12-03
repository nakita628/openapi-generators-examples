import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
    }),
  )
  .output(GetPriceTarget200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
