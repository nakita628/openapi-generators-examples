import { os } from '@orpc/server'
import { type } from 'arktype'
import { SalesSchema } from '../components'

export const getSalesCar = os
  .route({
    method: 'GET',
    path: '/sales/car',
    tags: ['Cars Market API'],
    summary: 'Get sales count by make, model, year, trim or taxonomy vin',
    description:
      'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
    successDescription: 'Sales count for given parameters',
  })
  .input(
    type({
      'api_key?': type('string'),
      'car_type?': type("'new' | 'used'"),
      'make?': type('string'),
      'mm?': type('string'),
      'ymm?': type('string'),
      'ymmt?': type('string'),
      'taxonomy_vin?': type('string'),
      'state?': type('string'),
      'city_state?': type('string'),
      'vin?': type('string'),
      'country?': type("'us' | 'ca' | 'US' | 'CA'"),
    }),
  )
  .output(SalesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
