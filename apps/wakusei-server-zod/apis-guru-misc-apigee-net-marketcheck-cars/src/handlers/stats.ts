import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      country: z.enum(['us', 'ca']).default('us').exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
    }),
  )
  .output(DailyStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
