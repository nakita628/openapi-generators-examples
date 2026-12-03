import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ aircraftCode: type('string'), 'limit?': type('string'), 'offset?': type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReferencesAirlinesAirlineCode = os
  .route({
    method: 'GET',
    path: '/references/airlines/{airlineCode}',
    tags: ['Reference Data'],
    summary: 'Airlines',
    description: 'List all airlines or one specific airline.',
  })
  .input(type({ airlineCode: type('string'), 'limit?': type('string'), 'offset?': type('string') }))
  .output(type({}))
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
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lang?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      airportCode: type('string'),
      'lang?': type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
      'LHoperated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      cityCode: type('string'),
      'lang?': type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      countryCode: type('string'),
      'lang?': type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
