import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      aircraftCode: z.string().default('33P'),
      limit: z.string().default('20').exactOptional(),
      offset: z.string().default('0').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      airlineCode: z.string().default('LH'),
      limit: z.string().default('20').exactOptional(),
      offset: z.string().default('0').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      latitude: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      longitude: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      lang: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      airportCode: z.string().default('TXL'),
      lang: z.string().exactOptional(),
      limit: z.string().default('20').exactOptional(),
      offset: z.string().default('0').exactOptional(),
      LHoperated: z.stringbool().exactOptional(),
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
    z.object({
      cityCode: z.string().default('BER'),
      lang: z.string().exactOptional(),
      limit: z.string().default('20').exactOptional(),
      offset: z.string().default('0').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      countryCode: z.string().default('DK'),
      lang: z.string().exactOptional(),
      limit: z.string().default('20').exactOptional(),
      offset: z.string().default('0').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
