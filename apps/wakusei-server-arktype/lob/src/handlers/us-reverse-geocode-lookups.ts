import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReverseGeocodeSchema } from '../components'

export const postUsReverseGeocodeLookups = os
  .route({
    method: 'POST',
    path: '/us_reverse_geocode_lookups',
    tags: ['Reverse Geocode Lookups'],
    summary: 'Reverse Geocode Lookup',
    description: 'Reverse geocode a valid US location with a live API key.',
    successDescription: 'Returns a zip lookup object if a valid zip was provided.',
  })
  .input(
    type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      latitude: type(
        type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-90)
          .atMost(90),
      )
        .or('null')
        .describe(
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
        ),
      longitude: type(
        type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-180)
          .atMost(180),
      )
        .or('null')
        .describe(
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
        ),
    }),
  )
  .output(ReverseGeocodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
