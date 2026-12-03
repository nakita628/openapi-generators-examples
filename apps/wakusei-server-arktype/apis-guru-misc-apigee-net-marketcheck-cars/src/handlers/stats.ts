import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'api_key?': type('string'),
      'country?': type("'us' | 'ca'"),
      'car_type?': type("'new' | 'used'"),
      'ymm?': type('string'),
      'ymmt?': type('string'),
      'taxonomy_vin?': type('string'),
      'vin?': type('string'),
      'state?': type('string'),
      'city_state?': type('string'),
    }),
  )
  .output(DailyStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
