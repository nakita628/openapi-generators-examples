import { os } from '@orpc/server'
import * as v from 'valibot'
import { AirportResponseSchema } from '../components'

export const getReferencesAircraftAircraftCode = os
  .route({
    method: 'GET',
    path: '/references/aircraft/{aircraftCode}',
    tags: ['Reference Data'],
    summary: 'Aircraft',
    description: 'List all aircraft types or one specific aircraft type.',
  })
  .input(
    v.object({
      aircraftCode: v.optional(v.string(), '33P'),
      limit: v.optional(v.optional(v.string(), '20')),
      offset: v.optional(v.optional(v.string(), '0')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesAirlinesAirlineCode = os
  .route({
    method: 'GET',
    path: '/references/airlines/{airlineCode}',
    tags: ['Reference Data'],
    summary: 'Airlines',
    description: 'List all airlines or one specific airline.',
  })
  .input(
    v.object({
      airlineCode: v.optional(v.string(), 'LH'),
      limit: v.optional(v.optional(v.string(), '20')),
      offset: v.optional(v.optional(v.string(), '0')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesAirportsNearestLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/references/airports/nearest/{latitude},{longitude}',
    tags: ['Reference Data'],
    summary: 'Nearest Airports',
    description:
      'List the 5 closest airports to the given latitude and longitude, irrespective of the radius of the reference point.',
  })
  .input(
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesAirportsAirportCode = os
  .route({
    method: 'GET',
    path: '/references/airports/{airportCode}',
    tags: ['Reference Data'],
    summary: 'Airports',
    description:
      'List all airports or one specific airport. All airports response is very large. It is possible to request the response in a specific language.',
  })
  .input(
    v.object({
      airportCode: v.optional(v.string(), 'TXL'),
      lang: v.optional(v.string()),
      limit: v.optional(v.optional(v.string(), '20')),
      offset: v.optional(v.optional(v.string(), '0')),
      LHoperated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AirportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesCitiesCityCode = os
  .route({
    method: 'GET',
    path: '/references/cities/{cityCode}',
    tags: ['Reference Data'],
    summary: 'Cities',
    description:
      'List all cities or one specific city. It is possible to request the response in a specific language.',
  })
  .input(
    v.object({
      cityCode: v.optional(v.string(), 'BER'),
      lang: v.optional(v.string()),
      limit: v.optional(v.optional(v.string(), '20')),
      offset: v.optional(v.optional(v.string(), '0')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesCountriesCountryCode = os
  .route({
    method: 'GET',
    path: '/references/countries/{countryCode}',
    tags: ['Reference Data'],
    summary: 'Countries',
    description:
      'List all countries or one specific country. It is possible to request the response in a specific language.',
  })
  .input(
    v.object({
      countryCode: v.optional(v.string(), 'DK'),
      lang: v.optional(v.string()),
      limit: v.optional(v.optional(v.string(), '20')),
      offset: v.optional(v.optional(v.string(), '0')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
