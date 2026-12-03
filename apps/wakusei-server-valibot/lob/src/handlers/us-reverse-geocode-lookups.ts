import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '5',
          ),
          v.metadata({ examples: [5], default: 5 }),
        ),
      ),
      latitude: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-90),
            v.maxValue(90),
          ),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
        ),
      ),
      longitude: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-180),
            v.maxValue(180),
          ),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
        ),
      ),
    }),
  )
  .output(ReverseGeocodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
