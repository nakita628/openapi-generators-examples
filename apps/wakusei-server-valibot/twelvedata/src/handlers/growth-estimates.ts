import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetGrowthEstimates200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
