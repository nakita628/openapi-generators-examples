import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(GetEpsTrend200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
