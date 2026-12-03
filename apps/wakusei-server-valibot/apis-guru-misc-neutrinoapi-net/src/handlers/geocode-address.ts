import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      address: v.optional(v.string()),
      'house-number': v.optional(v.string()),
      street: v.optional(v.string()),
      city: v.optional(v.string()),
      county: v.optional(v.string()),
      state: v.optional(v.string()),
      'postal-code': v.optional(v.string()),
      'country-code': v.optional(v.string()),
      'language-code': v.optional(v.optional(v.string(), 'en')),
      'fuzzy-search': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GeocodeAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
