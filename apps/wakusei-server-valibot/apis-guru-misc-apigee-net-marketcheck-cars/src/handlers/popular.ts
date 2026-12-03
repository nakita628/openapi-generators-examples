import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      car_type: v.picklist(['new', 'used']),
      country: v.optional(v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us')),
    }),
  )
  .output(PopularCarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
