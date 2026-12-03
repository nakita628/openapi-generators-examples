import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      car_type: v.optional(v.optional(v.picklist(['new', 'used']), 'used')),
      make: v.optional(v.string()),
      mm: v.optional(v.string()),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      vin: v.optional(v.string()),
      country: v.optional(v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us')),
    }),
  )
  .output(SalesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
