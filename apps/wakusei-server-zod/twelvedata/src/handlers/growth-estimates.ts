import { os } from '@orpc/server'
import * as z from 'zod'
import { GetGrowthEstimates200ResponseSchema } from '../components'

export const getGrowthEstimates = os
  .route({
    method: 'GET',
    path: '/growth_estimates',
    tags: ['analysis'],
    summary: 'Growth estimates',
    description:
      'Consensus analyst estimates of EPS growth (adjusted, diluted) for the current and next quarter, current and next year, and the next 5 years, plus actual growth over the past 5 years.',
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
  .output(GetGrowthEstimates200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
