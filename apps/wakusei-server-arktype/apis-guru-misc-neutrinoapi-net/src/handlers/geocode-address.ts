import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'address?': type('string'),
      'house-number?': type('string'),
      'street?': type('string'),
      'city?': type('string'),
      'county?': type('string'),
      'state?': type('string'),
      'postal-code?': type('string'),
      'country-code?': type('string'),
      'language-code?': type('string'),
      'fuzzy-search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GeocodeAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
