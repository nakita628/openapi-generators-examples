import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      make: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  )
  .output(SalesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
