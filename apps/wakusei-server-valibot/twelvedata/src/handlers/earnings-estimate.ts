import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetEarningsEstimate200ResponseSchema } from '../components'

export const getEarningsEstimate = os
  .route({
    method: 'GET',
    path: '/earnings_estimate',
    tags: ['analysis'],
    summary: 'Earnings estimate',
    description:
      "The earnings estimate endpoint provides access to analysts' projected earnings per share (EPS) for a specific company, covering both upcoming quarterly and annual periods. This data is crucial for users who need to track and compare expected financial performance across different timeframes, aiding in the evaluation of a company's future profitability.",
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
  .output(GetEarningsEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
