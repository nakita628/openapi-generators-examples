import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetStatistics200ResponseSchema } from '../components'

export const getStatistics = os
  .route({
    method: 'GET',
    path: '/statistics',
    tags: ['fundamentals'],
    summary: 'Statistics',
    description:
      "The statistics endpoint provides a comprehensive snapshot of a company's key financial statistics, including valuation metrics, revenue figures, profit margins, and other essential financial data. This endpoint is ideal for users seeking detailed insights into a company's financial health and performance metrics.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(GetStatistics200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
