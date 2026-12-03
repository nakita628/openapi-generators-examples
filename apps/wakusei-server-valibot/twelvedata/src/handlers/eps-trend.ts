import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetEpsTrend200ResponseSchema } from '../components'

export const getEpsTrend = os
  .route({
    method: 'GET',
    path: '/eps_trend',
    tags: ['analysis'],
    summary: 'EPS trend',
    description:
      "The EPS trend endpoint provides detailed historical data on Earnings Per Share (EPS) trends over specified periods. It returns a comprehensive breakdown of estimated EPS changes, allowing users to track and analyze the progression of a company's earnings performance over time. This endpoint is ideal for users seeking to understand historical EPS fluctuations and assess financial growth patterns.",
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
  .output(GetEpsTrend200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
