import { os } from '@orpc/server'
import * as z from 'zod'
import { GeocodeAddressResponseSchema } from '../components'

export const getGeocodeAddress = os
  .route({
    method: 'GET',
    path: '/geocode-address',
    tags: ['Geolocation'],
    summary: 'Geocode Address',
    description: 'Geocode an address, partial address or just the name of a place',
  })
  .input(
    z.object({
      address: z.string().exactOptional(),
      'house-number': z.string().exactOptional(),
      street: z.string().exactOptional(),
      city: z.string().exactOptional(),
      county: z.string().exactOptional(),
      state: z.string().exactOptional(),
      'postal-code': z.string().exactOptional(),
      'country-code': z.string().exactOptional(),
      'language-code': z.string().default('en').exactOptional(),
      'fuzzy-search': z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GeocodeAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
