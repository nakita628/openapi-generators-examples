import { os } from '@orpc/server'
import * as z from 'zod'
import { GetRevenueEstimate200ResponseSchema } from '../components'

export const getRevenueEstimate = os
  .route({
    method: 'GET',
    path: '/revenue_estimate',
    tags: ['analysis'],
    summary: 'Revenue estimate',
    description:
      "The revenue estimate endpoint provides a company's projected quarterly and annual revenue figures based on analysts' estimates. This data is useful for users seeking insights into expected company performance, allowing them to compare forecasted sales with historical data or other companies' estimates.",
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
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  )
  .output(GetRevenueEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
