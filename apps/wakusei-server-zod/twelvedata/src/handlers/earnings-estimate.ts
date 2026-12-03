import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(GetEarningsEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
