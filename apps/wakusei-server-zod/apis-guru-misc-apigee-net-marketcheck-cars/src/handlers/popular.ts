import { os } from '@orpc/server'
import * as z from 'zod'
import { PopularCarsSchema } from '../components'

export const getPopularCars = os
  .route({
    method: 'GET',
    path: '/popular/cars',
    tags: ['Cars Market API'],
    summary: 'Get make model wise top 50 popular cars on national, state, city level',
    description: 'Get make model wise top 50 popular cars on national, state, city level',
    successDescription: 'List of most popular top 50 cars',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  )
  .output(PopularCarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
