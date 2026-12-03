import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'api_key?': type('string'),
      'state?': type('string'),
      'city_state?': type('string'),
      car_type: type("'new' | 'used'"),
      'country?': type("'us' | 'ca' | 'US' | 'CA'"),
    }),
  )
  .output(PopularCarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
