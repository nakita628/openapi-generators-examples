import { os } from '@orpc/server'
import * as v from 'valibot'
import { DailyStatsSchema } from '../components'

export const getStatsCar = os
  .route({
    method: 'GET',
    path: '/stats/car',
    tags: ['Cars Market API'],
    summary: 'Price, Miles and Days on Market stats',
    description: 'National, state and city level stats for price, miles and dom',
    successDescription: 'Data with Market averages and stats',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      country: v.optional(v.optional(v.picklist(['us', 'ca']), 'us')),
      car_type: v.optional(v.optional(v.picklist(['new', 'used']), 'used')),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
    }),
  )
  .output(DailyStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
