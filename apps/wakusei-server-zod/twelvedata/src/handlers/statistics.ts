import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetStatistics200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
